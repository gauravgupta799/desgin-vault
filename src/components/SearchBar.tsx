import React from 'react';
import { Search, X, SlidersHorizontal, LayoutGrid, Grid3x3, Rows3, Heart, Plus, Edit2, Check, Trash2 } from 'lucide-react';
import { Category, SortOption, ViewMode } from '../types';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: string[];
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  onAddCategory: (category: string) => void;
  onEditCategory: (oldCat: string, newCat: string) => void;
  onDeleteCategory: (catToDelete: string) => void;
  tags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
  onAddTag: (tag: string) => void;
  onEditTag: (oldTag: string, newTag: string) => void;
  onDeleteTag: (tagToDelete: string) => void;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  activeCount: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onSelectCategory,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  tags,
  selectedTags,
  onToggleTag,
  onClearTags,
  onAddTag,
  onEditTag,
  onDeleteTag,
  onlyFavorites,
  onToggleFavorites,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  activeCount,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Category Edit State
  const [isManagingCategories, setIsManagingCategories] = React.useState(false);
  const [newCatInput, setNewCatInput] = React.useState('');
  const [editingCategory, setEditingCategory] = React.useState<string | null>(null);
  const [editingCatValue, setEditingCatValue] = React.useState('');

  // Tag Edit State
  const [isManagingTags, setIsManagingTags] = React.useState(false);
  const [newTagInput, setNewTagInput] = React.useState('');
  const [editingTag, setEditingTag] = React.useState<string | null>(null);
  const [editingTagValue, setEditingTagValue] = React.useState('');

  // Focus search when pressing Cmd+K or /
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Submit New Category
  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCatInput.trim()) {
      onAddCategory(newCatInput.trim());
      setNewCatInput('');
    }
  };

  // Submit Category Edit
  const handleEditCategorySubmit = (oldCat: string) => {
    if (editingCatValue.trim() && editingCatValue.trim() !== oldCat) {
      onEditCategory(oldCat, editingCatValue.trim());
    }
    setEditingCategory(null);
  };

  // Submit New Tag
  const handleAddTagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagInput.trim()) {
      const formatted = newTagInput.trim().replace(/^#/, '');
      onAddTag(formatted);
      setNewTagInput('');
    }
  };

  // Submit Tag Edit
  const handleEditTagSubmit = (oldTag: string) => {
    const formatted = editingTagValue.trim().replace(/^#/, '');
    if (formatted && formatted !== oldTag) {
      onEditTag(oldTag, formatted);
    }
    setEditingTag(null);
  };

  return (
    <div className="w-full space-y-6 pt-6 pb-2">
      {/* Large Centered Search Bar */}
      <div className="mx-auto max-w-3xl">
        <div className="relative flex items-center rounded-[24px] border border-[#262626] bg-[#141414] px-4 py-3.5 shadow-xl transition-all duration-150 focus-within:border-[#444444]">
          <Search className="h-5 w-5 text-[#707070] transition-colors" />
          
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search design vault by name, style, layout or tag... (e.g., 'bento', 'dark mode')"
            className="w-full bg-transparent px-3 text-sm text-white placeholder-[#707070] focus:outline-none sm:text-base"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="mr-2 rounded-[12px] p-1 text-[#adadad] hover:bg-[#262626] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1 rounded-[12px] border border-[#262626] bg-[#000000] px-2.5 py-1 text-[11px] font-mono text-[#adadad]">
            <span>⌘K</span>
          </div>
        </div>
      </div>

      {/* Category Navigation Pills & Category Management */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const isEditingThis = editingCategory === cat;

            if (isEditingThis) {
              return (
                <div key={cat} className="flex items-center gap-1 rounded-[9999px] border border-white bg-[#141414] px-3 py-1 text-xs">
                  <input
                    type="text"
                    autoFocus
                    value={editingCatValue}
                    onChange={(e) => setEditingCatValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleEditCategorySubmit(cat)}
                    className="w-24 bg-transparent text-white focus:outline-none"
                  />
                  <button
                    onClick={() => handleEditCategorySubmit(cat)}
                    className="text-white hover:text-[#adadad]"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setEditingCategory(null)}
                    className="text-[#707070] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            }

            return (
              <div key={cat} className="group/cat relative flex items-center">
                <button
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-[9999px] px-4 py-1.5 text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-md'
                      : 'bg-[#141414] text-[#adadad] border border-[#262626] hover:border-[#3f3f46] hover:text-white'
                  }`}
                >
                  {cat}
                </button>

                {/* Edit Controls in Category Management mode */}
                {isManagingCategories && cat !== 'All' && (
                  <div className="ml-1 flex items-center gap-1 rounded-[9999px] border border-[#262626] bg-[#000000] px-1.5 py-0.5">
                    <button
                      onClick={() => {
                        setEditingCategory(cat);
                        setEditingCatValue(cat);
                      }}
                      title="Rename Category"
                      className="text-[#707070] hover:text-white p-0.5"
                    >
                      <Edit2 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => onDeleteCategory(cat)}
                      title="Delete Category"
                      className="text-[#707070] hover:text-white p-0.5"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {/* Manage / Add Category Buttons */}
          {!isManagingCategories ? (
            <button
              onClick={() => setIsManagingCategories(true)}
              title="Edit / Manage Categories"
              className="flex items-center gap-1 rounded-[9999px] border border-[#262626] bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#707070] hover:border-[#3f3f46] hover:text-[#adadad] transition-colors"
            >
              <Edit2 className="h-3 w-3" />
              <span>Edit Categories</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <form onSubmit={handleAddCategorySubmit} className="flex items-center gap-1.5">
                <input
                  type="text"
                  placeholder="+ New Category"
                  value={newCatInput}
                  onChange={(e) => setNewCatInput(e.target.value)}
                  className="w-32 rounded-[9999px] border border-[#262626] bg-[#141414] px-3 py-1 text-xs text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-[9999px] border border-[#333333] bg-[#141414] px-2.5 py-1 text-xs text-white hover:bg-[#262626]"
                >
                  Add
                </button>
              </form>
              <button
                onClick={() => setIsManagingCategories(false)}
                className="rounded-[9999px] border border-[#262626] bg-[#000000] px-3 py-1 text-xs text-white font-medium hover:bg-[#141414]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Popular Tags Bar & Tag Management */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 max-w-5xl mx-auto px-2">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none w-full justify-center">
          <span className="text-[11px] font-medium text-[#707070] uppercase tracking-wider shrink-0">
            Tags:
          </span>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {tags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              const isEditingThisTag = editingTag === tag;

              if (isEditingThisTag) {
                return (
                  <div key={tag} className="flex items-center gap-1 shrink-0 rounded-[12px] border border-white bg-[#141414] px-2 py-0.5 text-[11px]">
                    <span className="text-[#707070]">#</span>
                    <input
                      type="text"
                      autoFocus
                      value={editingTagValue}
                      onChange={(e) => setEditingTagValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleEditTagSubmit(tag)}
                      className="w-20 bg-transparent text-white focus:outline-none"
                    />
                    <button onClick={() => handleEditTagSubmit(tag)} className="text-white hover:text-[#adadad]">
                      <Check className="h-3 w-3" />
                    </button>
                    <button onClick={() => setEditingTag(null)} className="text-[#707070] hover:text-white">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                );
              }

              return (
                <div key={tag} className="flex items-center shrink-0">
                  <button
                    onClick={() => onToggleTag(tag)}
                    className={`rounded-[12px] px-2.5 py-1 text-[11px] transition-all duration-150 ${
                      isSelected
                        ? 'border border-white bg-white text-black font-semibold'
                        : 'border border-[#262626] bg-[#141414] text-[#adadad] hover:border-[#3f3f46] hover:text-white'
                    }`}
                  >
                    #{tag}
                  </button>

                  {isManagingTags && (
                    <div className="ml-1 flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingTag(tag);
                          setEditingTagValue(tag);
                        }}
                        title="Rename Tag"
                        className="text-[#707070] hover:text-white p-0.5"
                      >
                        <Edit2 className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => onDeleteTag(tag)}
                        title="Delete Tag"
                        className="text-[#707070] hover:text-white p-0.5"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Tag Edit Controls */}
            {!isManagingTags ? (
              <button
                onClick={() => setIsManagingTags(true)}
                title="Manage Tags"
                className="shrink-0 flex items-center gap-1 rounded-[12px] border border-[#262626] bg-[#000000] px-2 py-0.5 text-[10px] text-[#707070] hover:text-[#adadad]"
              >
                <Edit2 className="h-2.5 w-2.5" />
                <span>Edit Tags</span>
              </button>
            ) : (
              <div className="shrink-0 flex items-center gap-1.5">
                <form onSubmit={handleAddTagSubmit} className="flex items-center gap-1">
                  <input
                    type="text"
                    placeholder="+ New Tag"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    className="w-24 rounded-[12px] border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] text-white placeholder-[#707070] focus:outline-none"
                  />
                  <button type="submit" className="text-[11px] text-white hover:underline">
                    Add
                  </button>
                </form>
                <button
                  onClick={() => setIsManagingTags(false)}
                  className="rounded-[12px] border border-[#262626] bg-[#000000] px-2 py-0.5 text-[11px] text-white hover:bg-[#141414]"
                >
                  Done
                </button>
              </div>
            )}

            {selectedTags.length > 0 && (
              <button
                onClick={onClearTags}
                className="shrink-0 text-[11px] text-white hover:underline px-1 font-medium"
              >
                Clear Tags ({selectedTags.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Controls Bar: Results Count, Favorites Toggle, Sort, View Modes */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-b border-[#141414] py-3.5 px-1 text-xs text-[#adadad]">
        
        {/* Left Status */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white">{activeCount}</span>
          <span>results found</span>
          {(searchQuery || selectedCategory !== 'All' || selectedTags.length > 0 || onlyFavorites) && (
            <span className="rounded-[9999px] border border-[#262626] bg-[#141414] px-2.5 py-0.5 text-[10px] text-[#adadad] font-mono">
              Filtered
            </span>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Favorites toggle pill */}
          <button
            onClick={onToggleFavorites}
            className={`flex items-center gap-1.5 rounded-[12px] border px-3 py-1.5 text-xs font-medium transition-all duration-150 ${
              onlyFavorites
                ? 'border-white bg-white text-black font-semibold'
                : 'border-[#262626] bg-[#141414] text-[#adadad] hover:border-[#3f3f46] hover:text-white'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-black text-black' : 'text-[#adadad]'}`} />
            <span>Saved</span>
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#707070]" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded-[12px] border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs text-white focus:border-[#444444] focus:outline-none"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="favorites">Sort: Favorites First</option>
              <option value="popular">Sort: Most Popular</option>
              <option value="alphabetical">Sort: Alphabetical (A-Z)</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center rounded-[12px] border border-[#262626] bg-[#141414] p-0.5">
            <button
              onClick={() => onViewModeChange('grid-comfortable')}
              title="Comfortable Grid"
              className={`rounded-[8px] p-1.5 transition-colors duration-150 ${
                viewMode === 'grid-comfortable' ? 'bg-[#262626] text-white' : 'text-[#707070] hover:text-[#adadad]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onViewModeChange('grid-compact')}
              title="Compact Grid"
              className={`rounded-[8px] p-1.5 transition-colors duration-150 ${
                viewMode === 'grid-compact' ? 'bg-[#262626] text-white' : 'text-[#707070] hover:text-[#adadad]'
              }`}
            >
              <Grid3x3 className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onViewModeChange('gallery')}
              title="Gallery Detail View"
              className={`rounded-[8px] p-1.5 transition-colors duration-150 ${
                viewMode === 'gallery' ? 'bg-[#262626] text-white' : 'text-[#707070] hover:text-[#adadad]'
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
