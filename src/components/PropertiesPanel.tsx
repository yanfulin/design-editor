import React from 'react';
import { useEditor } from '../context/EditorContext';

const PropertiesPanel: React.FC = () => {
  const { shapes, updateShapes, selectedId } = useEditor();
  const selectedShape = shapes.find(s => s.id === selectedId);

  if (!selectedShape) {
    return (
      <div className="h-1/2 p-4 text-gray-500 text-sm text-center flex items-center justify-center border-b border-gray-700">
        Select a shape
      </div>
    );
  }

  const handleChange = (key: string, value: any) => {
    updateShapes(shapes.map(s => s.id === selectedId ? { ...s, [key]: value } : s));
  };

  return (
    <div className="h-1/2 p-4 bg-gray-850 overflow-y-auto custom-scrollbar border-b border-gray-700">
       <h3 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Properties</h3>
       
       <div className="space-y-4">
          <div className="space-y-1">
             <label className="text-xs text-gray-500">Position</label>
             <div className="flex gap-2">
                <input 
                   type="number" 
                   value={Math.round(selectedShape.x)} 
                   onChange={(e) => handleChange('x', Number(e.target.value))}
                   className="w-1/2 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                   placeholder="X"
                />
                <input 
                   type="number" 
                   value={Math.round(selectedShape.y)} 
                   onChange={(e) => handleChange('y', Number(e.target.value))}
                   className="w-1/2 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                   placeholder="Y"
                />
             </div>
          </div>

          <div className="space-y-1">
             <label className="text-xs text-gray-500">Opacity</label>
             <input 
                type="range" 
                min="0" max="1" step="0.1"
                value={selectedShape.opacity} 
                onChange={(e) => handleChange('opacity', Number(e.target.value))}
                className="w-full accent-blue-500"
             />
          </div>

          <div className="space-y-1">
             <label className="text-xs text-gray-500">Fill</label>
             <div className="flex gap-2 items-center">
                 <input 
                    type="color" 
                    value={selectedShape.fill} 
                    onChange={(e) => handleChange('fill', e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-none bg-transparent p-0"
                 />
                 <input 
                    type="text" 
                    value={selectedShape.fill} 
                    onChange={(e) => handleChange('fill', e.target.value)}
                    className="flex-1 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                 />
             </div>
          </div>
          
           <div className="space-y-1">
             <label className="text-xs text-gray-500">Stroke</label>
             <div className="flex gap-2 items-center">
                 <input 
                    type="color" 
                    value={selectedShape.stroke} 
                    onChange={(e) => handleChange('stroke', e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-none bg-transparent p-0"
                 />
                 <input 
                    type="number" 
                    value={selectedShape.strokeWidth} 
                    onChange={(e) => handleChange('strokeWidth', Number(e.target.value))}
                    className="w-16 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                    min="0"
                 />
             </div>
          </div>

          {selectedShape.type === 'text' && (
             <div className="space-y-1">
               <label className="text-xs text-gray-500">Text Content</label>
               <textarea 
                  value={(selectedShape as any).text} 
                  onChange={(e) => handleChange('text', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none min-h-[60px]"
               />
               <label className="text-xs text-gray-500 mt-2 block">Font Size</label>
               <input 
                  type="number" 
                  value={(selectedShape as any).fontSize} 
                  onChange={(e) => handleChange('fontSize', Number(e.target.value))}
                  className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
               />
             </div>
          )}
          
           {(selectedShape.type === 'rectangle' || selectedShape.type === 'ellipse') && (
               <div className="space-y-1">
                 <label className="text-xs text-gray-500">Size</label>
                 <div className="flex gap-2">
                    <input 
                       type="number" 
                       value={Math.round((selectedShape as any).width || (selectedShape as any).radiusX * 2)} 
                       onChange={(e) => {
                           const val = Number(e.target.value);
                           if (selectedShape.type === 'rectangle') handleChange('width', val);
                           else handleChange('radiusX', val / 2);
                       }}
                       className="w-1/2 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                       placeholder="W"
                    />
                    <input 
                       type="number" 
                       value={Math.round((selectedShape as any).height || (selectedShape as any).radiusY * 2)} 
                       onChange={(e) => {
                           const val = Number(e.target.value);
                           if (selectedShape.type === 'rectangle') handleChange('height', val);
                           else handleChange('radiusY', val / 2);
                       }}
                       className="w-1/2 bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-gray-200 focus:border-blue-500 outline-none"
                       placeholder="H"
                    />
                 </div>
               </div>
          )}
       </div>
    </div>
  );
};
export default PropertiesPanel;
