import React from 'react';
import { Navbar } from './components/Navbar';
import { SearchBar } from './components/SearchBar';
import { DesignCard } from './components/DesignCard';
import { DesignDetailModal } from './components/DesignDetailModal';
import { AddDesignModal } from './components/AddDesignModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { INITIAL_DESIGNS, CATEGORIES, POPULAR_TAGS } from './data/initialDesigns';
import { Category, DesignItem, SortOption, ViewMode } from './types';
import { Compass, FolderOpen, RefreshCw } from 'lucide-react';

const ITEMS_STORAGE_KEY = 'design_vault_items_v1';
const CATEGORIES_STORAGE_KEY = 'design_vault_categories_v1';
const TAGS_STORAGE_KEY = 'design_vault_tags_v1';

export default function App() {
  // Local state initialized with localStorage persistence
  const [items, setItems] = React.useState<DesignItem[]>(() => {
    try {
      const saved = localStorage.getItem(ITEMS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse saved items from localStorage', e);
    }
    return INITIAL_DESIGNS;
  });

  const [categories, setCategories] = React.useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse categories', e);
    }
    return [...CATEGORIES];
  });

  const [tags, setTags] = React.useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(TAGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse tags', e);
    }
    return [...POPULAR_TAGS];
  });

  // Filter & Search states
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<Category>('All');
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortOption>('newest');
  const [viewMode, setViewMode] = React.useState<ViewMode>('grid-comfortable');

  // Modals state
  const [selectedDetailItem, setSelectedDetailItem] = React.useState<DesignItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = React.useState(false);

  // Save items to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save items', e);
    }
  }, [items]);

  // Save categories to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    } catch (e) {
      console.error('Failed to save categories', e);
    }
  }, [categories]);

  // Save tags to localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem(TAGS_STORAGE_KEY, JSON.stringify(tags));
    } catch (e) {
      console.error('Failed to save tags', e);
    }
  }, [tags]);

  // Global Keyboard Hotkeys
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing inside input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        if (e.key === 'Escape') {
          (document.activeElement as HTMLElement).blur();
        }
        return;
      }

      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setIsAddModalOpen(true);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setOnlyFavorites((prev) => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleRandomPick();
      } else if (e.key === 'Escape') {
        setSelectedDetailItem(null);
        setIsAddModalOpen(false);
        setIsShortcutsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [items]);

  // --- CATEGORY CRUD HANDLERS ---
  const handleAddCategory = (newCat: string) => {
    if (!categories.includes(newCat)) {
      setCategories((prev) => [...prev, newCat]);
    }
  };

  const handleEditCategory = (oldCat: string, newCat: string) => {
    setCategories((prev) => prev.map((c) => (c === oldCat ? newCat : c)));
    setItems((prev) =>
      prev.map((item) => (item.category === oldCat ? { ...item, category: newCat } : item))
    );
    if (selectedCategory === oldCat) {
      setSelectedCategory(newCat);
    }
    if (selectedDetailItem && selectedDetailItem.category === oldCat) {
      setSelectedDetailItem((prev) => (prev ? { ...prev, category: newCat } : null));
    }
  };

  const handleDeleteCategory = (catToDelete: string) => {
    const updatedCategories = categories.filter((c) => c !== catToDelete);
    setCategories(updatedCategories);
    const fallbackCategory = updatedCategories.find((c) => c !== 'All') || 'SaaS';
    setItems((prev) =>
      prev.map((item) =>
        item.category === catToDelete ? { ...item, category: fallbackCategory } : item
      )
    );
    if (selectedCategory === catToDelete) {
      setSelectedCategory('All');
    }
  };

  // --- TAG CRUD HANDLERS ---
  const handleAddTag = (newTag: string) => {
    if (!tags.includes(newTag)) {
      setTags((prev) => [...prev, newTag]);
    }
  };

  const handleEditTag = (oldTag: string, newTag: string) => {
    setTags((prev) => prev.map((t) => (t === oldTag ? newTag : t)));
    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        tags: item.tags.map((t) => (t === oldTag ? newTag : t)),
      }))
    );
    setSelectedTags((prev) => prev.map((t) => (t === oldTag ? newTag : t)));
    if (selectedDetailItem) {
      setSelectedDetailItem((prev) =>
        prev
          ? {
              ...prev,
              tags: prev.tags.map((t) => (t === oldTag ? newTag : t)),
            }
          : null
      );
    }
  };

  const handleDeleteTag = (tagToDelete: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToDelete));
    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        tags: item.tags.filter((t) => t !== tagToDelete),
      }))
    );
    setSelectedTags((prev) => prev.filter((t) => t !== tagToDelete));
  };

  // --- ITEM CRUD HANDLERS ---
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );

    if (selectedDetailItem && selectedDetailItem.id === id) {
      setSelectedDetailItem((prev) =>
        prev ? { ...prev, isFavorite: !prev.isFavorite } : null
      );
    }
  };

  const handleUpdateItem = (updatedItem: DesignItem) => {
    setItems((prev) => prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)));
    setSelectedDetailItem(updatedItem);
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    if (selectedDetailItem?.id === id) {
      setSelectedDetailItem(null);
    }
  };

  const handleAddDesign = (newDesign: DesignItem) => {
    setItems((prev) => [newDesign, ...prev]);
  };

  const handleRandomPick = () => {
    if (items.length === 0) return;
    const randomIndex = Math.floor(Math.random() * items.length);
    setSelectedDetailItem(items[randomIndex]);
  };

  const handleTagClick = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags((prev) => [...prev, tag]);
    }
  };

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Filter & Sort Logic
  const filteredItems = React.useMemo(() => {
    let result = [...items];

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)) ||
          item.designNotes?.toLowerCase().includes(q)
      );
    }

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter((item) => item.category === selectedCategory);
    }

    // Tag Filter
    if (selectedTags.length > 0) {
      result = result.filter((item) =>
        selectedTags.every((st) => item.tags.includes(st))
      );
    }

    // Favorites Filter
    if (onlyFavorites) {
      result = result.filter((item) => item.isFavorite);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'favorites') {
        return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0);
      }
      if (sortBy === 'popular') {
        return (b.likesCount || 0) - (a.likesCount || 0);
      }
      if (sortBy === 'alphabetical') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    return result;
  }, [items, searchQuery, selectedCategory, selectedTags, onlyFavorites, sortBy]);

  const favoritesCount = items.filter((i) => i.isFavorite).length;

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col font-sans selection:bg-[#262626] selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        totalCount={items.length}
        favoritesCount={favoritesCount}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenShortcutsModal={() => setIsShortcutsModalOpen(true)}
        onRandomPick={handleRandomPick}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onlyFavorites={onlyFavorites}
        onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
      />

      {/* Main Container */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        
        {/* Search & Filter Header Section */}
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddCategory={handleAddCategory}
          onEditCategory={handleEditCategory}
          onDeleteCategory={handleDeleteCategory}
          tags={tags}
          selectedTags={selectedTags}
          onToggleTag={handleToggleTag}
          onClearTags={() => setSelectedTags([])}
          onAddTag={handleAddTag}
          onEditTag={handleEditTag}
          onDeleteTag={handleDeleteTag}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          activeCount={filteredItems.length}
        />

        {/* Card Grid */}
        {filteredItems.length > 0 ? (
          <div
            className={`grid gap-6 ${
              viewMode === 'grid-compact'
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : viewMode === 'gallery'
                ? 'grid-cols-1 gap-8'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredItems.map((item) => (
              <DesignCard
                key={item.id}
                item={item}
                onSelect={(selected) => setSelectedDetailItem(selected)}
                onToggleFavorite={handleToggleFavorite}
                onTagClick={handleTagClick}
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-[24px] border border-[#262626] bg-[#141414] py-20 px-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#000000] border border-[#262626] text-[#adadad] mb-4">
              <FolderOpen className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-white">No Design References Found</h3>
            <p className="mt-1 max-w-md text-xs text-[#adadad]">
              We couldn't find any websites matching "{searchQuery}". Try clearing filters or add a new reference to your vault.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setSelectedTags([]);
                  setOnlyFavorites(false);
                }}
                className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#000000] px-4 py-2 text-xs font-semibold text-[#adadad] hover:bg-[#1a1a1a] hover:text-white transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reset All Filters
              </button>

              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-1.5 rounded-[12px] border border-[#333333] bg-[#000000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#262626] transition-colors"
              >
                + Add Website Reference
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#141414] bg-[#000000] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-[#707070] sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-white" />
            <span className="font-semibold text-white">Design Vault</span>
            <span>— Discover Sites Reference Library</span>
          </div>
          <p className="text-[#707070] font-mono text-[11px]">
            Mobbin Discover Sites Reference System
          </p>
        </div>
      </footer>

      {/* Detail Modal */}
      <DesignDetailModal
        item={selectedDetailItem}
        onClose={() => setSelectedDetailItem(null)}
        onToggleFavorite={handleToggleFavorite}
        allItems={items}
        onSelectRelated={(related) => setSelectedDetailItem(related)}
        onTagClick={handleTagClick}
        onUpdateItem={handleUpdateItem}
        onDeleteItem={handleDeleteItem}
        categories={categories}
      />

      {/* Add Website Modal */}
      <AddDesignModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddDesign={handleAddDesign}
        categories={categories}
      />

      {/* Keyboard Shortcuts Modal */}
      <ShortcutsModal
        isOpen={isShortcutsModalOpen}
        onClose={() => setIsShortcutsModalOpen(false)}
      />

    </div>
  );
}
