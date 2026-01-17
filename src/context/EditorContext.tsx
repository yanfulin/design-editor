import React, { createContext, useContext } from 'react';
import type { ToolType, Shape } from '../types';

export interface EditorContextType {
  shapes: Shape[];
  updateShapes: (shapes: Shape[]) => void; // Uses history
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  tool: ToolType;
  setTool: (tool: ToolType) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  stageRef: React.RefObject<any>;
}

export const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
};
