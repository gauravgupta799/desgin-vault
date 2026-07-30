import React from 'react';
import { X, Command } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘ K or /', description: 'Focus centered search bar' },
    { key: 'A', description: 'Open "Add Website" modal' },
    { key: 'F', description: 'Toggle Saved filter' },
    { key: 'R', description: 'Pick a random design reference' },
    { key: 'Esc', description: 'Close modals & overlays' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md rounded-[28px] border border-[#262626] bg-[#000000] p-6 shadow-2xl space-y-4">
        
        <div className="flex items-center justify-between border-b border-[#262626] pb-3">
          <div className="flex items-center gap-2">
            <Command className="h-5 w-5 text-white" />
            <h3 className="font-bold text-white text-base">Keyboard Shortcuts</h3>
          </div>
          <button onClick={onClose} className="rounded-[12px] p-1 text-[#adadad] hover:text-white hover:bg-[#262626]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2">
          {shortcuts.map((sc) => (
            <div
              key={sc.key}
              className="flex items-center justify-between rounded-[12px] border border-[#262626] bg-[#141414] p-3 text-xs"
            >
              <span className="text-[#adadad]">{sc.description}</span>
              <kbd className="rounded-[8px] border border-[#262626] bg-[#000000] px-2 py-1 font-mono text-[11px] text-white">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center text-[11px] text-[#707070]">
          Press <kbd className="text-[#adadad]">Esc</kbd> anytime to dismiss
        </div>

      </div>
    </div>
  );
};
