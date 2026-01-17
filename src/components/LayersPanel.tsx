import React from 'react';
import { useEditor } from '../context/EditorContext';
import { Eye, EyeOff, Lock, Unlock, ChevronUp, ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const LayersPanel: React.FC = () => {
  const { shapes, updateShapes, selectedId, setSelectedId } = useEditor();

  // Reversed for display (top layer at top of list)
  const displayShapes = [...shapes].reverse();

  const toggleVisibility = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    updateShapes(shapes.map(s => s.id === id ? { ...s, isVisible: !s.isVisible } : s));
  };

  const toggleLock = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    updateShapes(shapes.map(s => s.id === id ? { ...s, isLocked: !s.isLocked } : s));
  };

  const moveLayer = (id: string, direction: 'up' | 'down', e: React.MouseEvent) => {
    e.stopPropagation();
    const index = shapes.findIndex(s => s.id === id);
    if (index === -1) return;
    
    // Logic for "Up" in list means "Forward" in Z-index (higher index in array)
    // Wait, the list is displayed reversed. 
    // Top of list = Last in array (Highest Z).
    // "Up" arrow visually moves item up the list -> Higher Z-index -> Higher index in array.
    // "Down" arrow visually moves item down the list -> Lower Z-index -> Lower index in array.
    
    if (direction === 'up' && index < shapes.length - 1) {
        const newShapes = [...shapes];
        [newShapes[index], newShapes[index + 1]] = [newShapes[index + 1], newShapes[index]];
        updateShapes(newShapes);
    } else if (direction === 'down' && index > 0) {
        const newShapes = [...shapes];
        [newShapes[index], newShapes[index - 1]] = [newShapes[index - 1], newShapes[index]];
        updateShapes(newShapes);
    }
  };

  return (
    <div className="flex flex-col h-1/2 bg-gray-850 p-4 overflow-hidden border-t border-gray-700">
      <h3 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Layers</h3>
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
        {displayShapes.map((shape) => (
          <div
            key={shape.id}
            onClick={() => setSelectedId(shape.id)}
            className={clsx(
              "flex items-center justify-between p-2 rounded cursor-pointer group border border-transparent transition-all",
              selectedId === shape.id ? "bg-blue-900/40 border-blue-500/50" : "hover:bg-gray-800 border-transparent"
            )}
          >
            <div className="flex items-center gap-2 truncate">
               <span className="text-xs text-gray-500 font-mono w-4 text-center">
                  {shape.type.charAt(0).toUpperCase()}
               </span>
               <span className="text-sm text-gray-300 truncate max-w-[80px]">
                 {shape.type === 'text' ? (shape as any).text : shape.type}
               </span>
            </div>
            
            <div className="flex items-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
               <button onClick={(e) => moveLayer(shape.id, 'up', e)} className="p-1 hover:text-white" title="Bring Forward">
                  <ChevronUp size={14} />
               </button>
               <button onClick={(e) => moveLayer(shape.id, 'down', e)} className="p-1 hover:text-white" title="Send Backward">
                  <ChevronDown size={14} />
               </button>
               <button onClick={(e) => toggleLock(shape.id, e)} className="p-1 hover:text-white">
                  {shape.isLocked ? <Lock size={14} /> : <Unlock size={14} />}
               </button>
               <button onClick={(e) => toggleVisibility(shape.id, e)} className="p-1 hover:text-white">
                  {shape.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
               </button>
            </div>
          </div>
        ))}
        {shapes.length === 0 && (
           <div className="text-center text-gray-600 py-10 text-sm italic">No layers</div>
        )}
      </div>
    </div>
  );
};

export default LayersPanel;
