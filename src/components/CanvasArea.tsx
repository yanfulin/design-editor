import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Rect, Ellipse, Line, Text, Transformer } from 'react-konva';
import { useEditor } from '../context/EditorContext';
import { createShape } from '../utils/shapes';
import Konva from 'konva';

const CanvasArea: React.FC = () => {
  const { 
    shapes, updateShapes, selectedId, setSelectedId, tool, setTool, stageRef 
  } = useEditor();
  
  const [newShapeId, setNewShapeId] = useState<string | null>(null);
  const isDrawing = useRef(false);
  const trRef = useRef<Konva.Transformer>(null);
  
  // Selection transformer logic
  useEffect(() => {
    if (selectedId && trRef.current && stageRef.current) {
       const node = stageRef.current.findOne('#' + selectedId);
       if (node) {
         trRef.current.nodes([node]);
         trRef.current.getLayer()?.batchDraw();
       } else {
         trRef.current.nodes([]);
       }
    } else if (trRef.current) {
       trRef.current.nodes([]);
    }
  }, [selectedId, shapes]);

  const handleMouseDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (e.target === e.target.getStage()) {
      setSelectedId(null);
      if (tool === 'select') {
         return;
      }
    }
    
    // If clicking on transformer, do nothing
    if (e.target.getParent()?.className === 'Transformer') {
      return;
    }

    if (tool === 'select') {
       const id = e.target.id();
       if (id) {
         setSelectedId(id);
         return;
       }
    }

    const stage = e.target.getStage();
    if (!stage) return;
    
    const pos = stage.getRelativePointerPosition();
    if (!pos) return;

    const shape = createShape(tool, pos.x, pos.y);
    if (!shape) return;

    updateShapes([...shapes, shape]);
    setNewShapeId(shape.id);
    isDrawing.current = true;
    setSelectedId(null);
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!isDrawing.current || !newShapeId) return;
    
    const stage = e.target.getStage();
    if (!stage) return;
    
    const pos = stage.getRelativePointerPosition();
    if (!pos) return;
    
    const updatedShapes = shapes.map(s => {
      if (s.id === newShapeId) {
        if (s.type === 'rectangle') {
            return { ...s, width: pos.x - s.x, height: pos.y - s.y };
        } else if (s.type === 'ellipse') {
            const rx = Math.abs(pos.x - s.x);
            const ry = Math.abs(pos.y - s.y);
            return { ...s, radiusX: rx, radiusY: ry };
        } else if (s.type === 'line') {
            const points = [0, 0, pos.x - s.x, pos.y - s.y];
            return { ...s, points };
        } else if (s.type === 'pencil') {
            return { ...s, points: [...s.points, pos.x - s.x, pos.y - s.y] };
        }
      }
      return s;
    });
    
    updateShapes(updatedShapes);
  };

  const handleMouseUp = () => {
    if (isDrawing.current) {
        isDrawing.current = false;
        if (newShapeId) {
             setNewShapeId(null);
             if (tool === 'text') {
                 setTool('select');
                 setSelectedId(newShapeId);
             }
        }
    }
  };
  
  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
     const id = e.target.id();
     if (id) {
         const newShapes = shapes.map(s => {
             if (s.id === id) {
                 return { ...s, x: e.target.x(), y: e.target.y() };
             }
             return s;
         });
         updateShapes(newShapes);
     }
  };

  const handleTransformEnd = (e: Konva.KonvaEventObject<Event>) => {
      const node = e.target;
      const id = node.id();
      const scaleX = node.scaleX();
      const scaleY = node.scaleY();
      
      node.scaleX(1);
      node.scaleY(1);
      
      const newShapes = shapes.map(s => {
          if (s.id === id) {
              const base = { x: node.x(), y: node.y(), rotation: node.rotation() };
              
              if (s.type === 'rectangle') {
                  return { ...s, ...base, width: s.width * scaleX, height: s.height * scaleY };
              } else if (s.type === 'ellipse') {
                  return { ...s, ...base, radiusX: s.radiusX * scaleX, radiusY: s.radiusY * scaleY };
              } else if (s.type === 'text') {
                  return { ...s, ...base, fontSize: s.fontSize * scaleX };
              }
              return { ...s, ...base };
          }
          return s;
      });
      updateShapes(newShapes);
  };

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    if (!stage) return;

    const scaleBy = 1.1;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();

    if (!pointer) return;

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };

    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;

    stage.scale({ x: newScale, y: newScale });

    const newPos = {
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    };
    stage.position(newPos);
  };

  return (
    <div className="flex-1 bg-gray-900 overflow-hidden relative" style={{ cursor: tool === 'select' ? 'default' : 'crosshair' }}>
      <Stage
        width={window.innerWidth}
        height={window.innerHeight}
        ref={stageRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        draggable={tool === 'select' && !selectedId}
        className="bg-gray-950"
      >
        <Layer>
          {shapes.map((shape) => {
             if (!shape.isVisible) return null;
             
             const commonProps = {
                 key: shape.id,
                 id: shape.id,
                 x: shape.x,
                 y: shape.y,
                 rotation: shape.rotation,
                 fill: shape.fill,
                 stroke: shape.stroke,
                 strokeWidth: shape.strokeWidth,
                 opacity: shape.opacity,
                 draggable: tool === 'select' && !shape.isLocked,
                 onDragEnd: handleDragEnd,
                 onTransformEnd: handleTransformEnd,
                 onClick: (e: any) => {
                     e.cancelBubble = true;
                     setSelectedId(shape.id);
                 },
                 onTap: (e: any) => {
                     e.cancelBubble = true;
                     setSelectedId(shape.id);
                 }
             };

             if (shape.type === 'rectangle') {
                 return <Rect {...commonProps} width={shape.width} height={shape.height} />;
             }
             if (shape.type === 'ellipse') {
                 return <Ellipse {...commonProps} radiusX={shape.radiusX} radiusY={shape.radiusY} />;
             }
             if (shape.type === 'line' || shape.type === 'pencil') {
                 return <Line {...commonProps} points={shape.points} tension={shape.type === 'pencil' ? 0.5 : 0} lineCap="round" lineJoin="round" />;
             }
             if (shape.type === 'text') {
                 return <Text {...commonProps} text={shape.text} fontSize={shape.fontSize} fill={shape.fill} />;
             }
             return null;
          })}
          
          <Transformer
             ref={trRef}
             boundBoxFunc={(oldBox, newBox) => {
                if (newBox.width < 5 || newBox.height < 5) {
                   return oldBox;
                }
                return newBox;
             }}
          />
        </Layer>
      </Stage>
      
      <div className="absolute bottom-4 left-4 bg-gray-800/80 p-2 rounded text-xs text-gray-400 pointer-events-none">
          Scroll to Zoom • Drag to Pan (Select Tool)
      </div>
    </div>
  );
};

export default CanvasArea;
