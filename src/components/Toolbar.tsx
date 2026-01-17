import React from 'react';
import { 
  MousePointer2, Square, Circle, Minus, Pencil, Type, 
  Undo2, Redo2, Download, Trash2 
} from 'lucide-react';
import { useEditor } from '../context/EditorContext';
import type { ToolType } from '../types';
import { exportToImage } from '../utils/export';
import clsx from 'clsx';

const Toolbar: React.FC = () => {
  const { tool, setTool, undo, redo, canUndo, canRedo, stageRef, shapes, selectedId, updateShapes, setSelectedId } = useEditor();

  const tools: { type: ToolType; icon: React.ReactNode; label: string }[] = [
    { type: 'select', icon: <MousePointer2 size={20} />, label: 'Select' },
    { type: 'rectangle', icon: <Square size={20} />, label: 'Rectangle' },
    { type: 'ellipse', icon: <Circle size={20} />, label: 'Ellipse' },
    { type: 'line', icon: <Minus size={20} />, label: 'Line' },
    { type: 'pencil', icon: <Pencil size={20} />, label: 'Pencil' },
    { type: 'text', icon: <Type size={20} />, label: 'Text' },
  ];

  const handleExport = () => {
    if (stageRef.current) {
      exportToImage(stageRef.current);
    }
  };
  
  const handleDelete = () => {
      if(selectedId) {
          const newShapes = shapes.filter(s => s.id !== selectedId);
          updateShapes(newShapes);
          setSelectedId(null);
      }
  };

  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gray-850 border border-gray-700 rounded-lg shadow-xl p-2 flex items-center gap-2 z-50">
      <div className="flex items-center gap-1 border-r border-gray-700 pr-2">
        <button
          onClick={undo}
          disabled={!canUndo}
          className="p-2 hover:bg-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed"
          title="Undo (Ctrl+Z)"
        >
          <Undo2 size={18} />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className="p-2 hover:bg-gray-700 rounded disabled:opacity-50 disabled:cursor-not-allowed"
          title="Redo (Ctrl+Y)"
        >
          <Redo2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 border-r border-gray-700 pr-2">
        {tools.map((t) => (
          <button
            key={t.type}
            onClick={() => setTool(t.type)}
            className={clsx(
              "p-2 rounded transition-colors",
              tool === t.type ? "bg-blue-600 text-white" : "hover:bg-gray-700 text-gray-300"
            )}
            title={t.label}
          >
            {t.icon}
          </button>
        ))}
      </div>
      
       <div className="flex items-center gap-1 pl-2">
         <button
            onClick={handleDelete}
            disabled={!selectedId}
            className="p-2 hover:bg-red-900/50 text-red-400 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete Selected"
          >
            <Trash2 size={18} />
          </button>
          <button
            onClick={handleExport}
            className="p-2 hover:bg-gray-700 rounded text-green-400"
            title="Export to PNG"
          >
            <Download size={18} />
          </button>
       </div>
    </div>
  );
};

export default Toolbar;
