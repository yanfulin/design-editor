import { useEffect } from 'react';

export const useKeyboardShortcuts = (
  onUndo: () => void,
  onRedo: () => void,
  onDelete: () => void,
  onDuplicate: () => void
) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;

      if (isCtrlOrCmd && e.key === 'z') {
        if (e.shiftKey) {
             e.preventDefault();
             onRedo();
        } else {
             e.preventDefault();
             onUndo();
        }
      } else if (isCtrlOrCmd && e.key === 'y') {
        e.preventDefault();
        onRedo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const target = e.target as HTMLElement;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
           onDelete();
        }
      } else if (isCtrlOrCmd && e.key === 'd') {
        e.preventDefault();
        onDuplicate();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onUndo, onRedo, onDelete, onDuplicate]);
};
