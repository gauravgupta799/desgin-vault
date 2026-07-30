import React from 'react';
import { Plus, Command, Heart, Shuffle, Compass } from 'lucide-react';
import { Category } from '../types';

interface NavbarProps {
  totalCount: number;
  favoritesCount: number;
  onOpenAddModal: () => void;
  onOpenShortcutsModal: () => void;
  onRandomPick: () => void;
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalCount,
  favoritesCount,
  onOpenAddModal,
  onOpenShortcutsModal,
  onRandomPick,
  onlyFavorites,
  onToggleFavorites,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#141414] bg-[#000000]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-[12px] border border-[#262626] bg-[#141414] text-white">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold tracking-tight text-white text-base">
                Design Vault
              </span>
              <span className="rounded-[9999px] border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] font-medium text-[#adadad]">
                Discover Sites
              </span>
            </div>
          </div>
        </div>

        {/* Center Quick Stats */}
        <div className="hidden md:flex items-center gap-3 rounded-[9999px] border border-[#262626] bg-[#141414] px-3.5 py-1.5 text-xs text-[#adadad]">
          <span className="flex items-center gap-1.5 text-white font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
            {totalCount} Designs
          </span>
          <span className="text-[#707070]">•</span>
          <button
            onClick={onToggleFavorites}
            className={`flex items-center gap-1.5 font-medium transition-colors duration-150 hover:text-white ${
              onlyFavorites ? 'text-white font-semibold' : 'text-[#adadad]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-white text-white' : 'text-[#adadad]'}`} />
            {favoritesCount} Saved
          </button>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Inspire Random button */}
          <button
            onClick={onRandomPick}
            title="Pick a random design reference"
            className="hidden sm:flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#141414] px-3 py-2 text-xs font-medium text-[#adadad] transition-all duration-150 hover:border-[#3f3f46] hover:bg-[#1c1c1c] hover:text-white"
          >
            <Shuffle className="h-3.5 w-3.5 text-[#adadad]" />
            <span>Random</span>
          </button>

          {/* Keyboard Shortcuts Trigger */}
          <button
            onClick={onOpenShortcutsModal}
            title="Keyboard Shortcuts"
            className="hidden lg:flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#141414] px-2.5 py-2 text-xs font-medium text-[#707070] transition-colors duration-150 hover:border-[#3f3f46] hover:text-[#adadad]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="text-[10px] uppercase font-mono tracking-wider">⌘K</span>
          </button>

          {/* Add Website primary button */}
          <button
            onClick={onOpenAddModal}
            className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-[#333333] bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#262626] hover:border-[#444444] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Website</span>
          </button>
        </div>

      </div>
    </header>
  );
};
