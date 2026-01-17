export type ToolType = 'select' | 'rectangle' | 'ellipse' | 'line' | 'pencil' | 'text';

export interface Point {
  x: number;
  y: number;
}

export interface ShapeStyle {
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
}

export interface BaseShape extends ShapeStyle {
  id: string;
  type: ToolType;
  x: number;
  y: number;
  rotation: number;
  isLocked: boolean;
  isVisible: boolean;
}

export interface RectangleShape extends BaseShape {
  type: 'rectangle';
  width: number;
  height: number;
}

export interface EllipseShape extends BaseShape {
  type: 'ellipse';
  radiusX: number;
  radiusY: number;
}

export interface LineShape extends BaseShape {
  type: 'line' | 'pencil';
  points: number[];
}

export interface TextShape extends BaseShape {
  type: 'text';
  text: string;
  fontSize: number;
  width?: number; // for wrapping if needed, though simple text usually doesn't need it
}

export type Shape = RectangleShape | EllipseShape | LineShape | TextShape;

export interface CanvasState {
  shapes: Shape[];
  selectedId: string | null;
  tool: ToolType;
  stagePos: Point;
  stageScale: number;
}
