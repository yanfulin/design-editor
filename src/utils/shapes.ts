import type { ToolType, Shape, ShapeStyle } from '../types';
import { generateId } from './id';

export const DEFAULT_STYLE: ShapeStyle = {
  fill: '#3b82f6', // blue-500
  stroke: '#ffffff',
  strokeWidth: 2,
  opacity: 1,
};

export const createShape = (
  type: ToolType, 
  x: number, 
  y: number, 
  style: ShapeStyle = DEFAULT_STYLE
): Shape | null => {
  const base = {
    id: generateId(),
    x,
    y,
    rotation: 0,
    isLocked: false,
    isVisible: true,
    ...style,
  };

  switch (type) {
    case 'rectangle':
      return { ...base, type: 'rectangle', width: 1, height: 1 };
    case 'ellipse':
      return { ...base, type: 'ellipse', radiusX: 1, radiusY: 1 };
    case 'line':
    case 'pencil':
      return { ...base, type, points: [0, 0] };
    case 'text':
      return { ...base, type: 'text', text: 'Double click to edit', fontSize: 24 };
    default:
      return null;
  }
};
