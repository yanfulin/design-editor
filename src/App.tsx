import { useRef, useState } from 'react';
import { EditorContext } from './context/EditorContext';
import { useHistory } from './hooks/useHistory';
import type { ToolType, Shape } from './types';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import Toolbar from './components/Toolbar';
import PropertiesPanel from './components/PropertiesPanel';
import LayersPanel from './components/LayersPanel';
import CanvasArea from './components/CanvasArea';
import { generateId } from './utils/id';

export default function App() {
  const { state: shapes, pushState, undo, redo, canUndo, canRedo } = useHistory<Shape[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tool, setTool] = useState<ToolType>('select');
  const stageRef = useRef<any>(null);

  const updateShapes = (newShapes: Shape[]) => {
    pushState(newShapes);
  };
  
  const handleDelete = () => {
    if (selectedId) {
      const newShapes = shapes.filter(s => s.id !== selectedId);
      updateShapes(newShapes);
      setSelectedId(null);
    }
  };

  const handleDuplicate = () => {
    if (selectedId) {
       const shape = shapes.find(s => s.id === selectedId);
       if (shape) {
         const newShape = { ...shape, id: generateId(), x: shape.x + 20, y: shape.y + 20 };
         updateShapes([...shapes, newShape]);
         setSelectedId(newShape.id);
       }
    }
  };

  useKeyboardShortcuts(undo, redo, handleDelete, handleDuplicate);

  return (
    <EditorContext.Provider value={{
      shapes, updateShapes, selectedId, setSelectedId, tool, setTool,
      undo, redo, canUndo, canRedo, stageRef
    }}>
       <div className="flex flex-col h-screen w-screen bg-gray-900 text-white overflow-hidden">
          <Toolbar />
          <div className="flex flex-1 overflow-hidden relative">
             <CanvasArea />
             <div className="absolute right-0 top-0 bottom-0 flex flex-col w-64 bg-gray-850 border-l border-gray-700 pointer-events-auto shadow-2xl z-40">
                <PropertiesPanel />
                <LayersPanel />
             </div>
          </div>
       </div>
    </EditorContext.Provider>
  );
}
