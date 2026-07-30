export interface DesignItem {
  id: string;
  name: string;
  url: string;
  description: string;
  previewImage: string;
  tags: string[];
  category: Category;
  isFavorite: boolean;
  colorPalette: string[];
  techStack?: string[];
  designNotes?: string;
  createdAt: string;
  likesCount?: number;
  featured?: boolean;
}

export type Category = string;

export type ViewMode = 'grid-comfortable' | 'grid-compact' | 'gallery';

export type SortOption = 'newest' | 'favorites' | 'popular' | 'alphabetical';

export interface FilterState {
  searchQuery: string;
  selectedCategory: Category;
  selectedTags: string[];
  selectedColor?: string;
  onlyFavorites: boolean;
  sortBy: SortOption;
}
