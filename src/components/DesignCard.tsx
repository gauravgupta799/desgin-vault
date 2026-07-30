import React from 'react';
import { Heart, ExternalLink, Eye } from 'lucide-react';
import { DesignItem, ViewMode } from '../types';

interface DesignCardProps {
  item: DesignItem;
  onSelect: (item: DesignItem) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onTagClick?: (tag: string, e: React.MouseEvent) => void;
  viewMode?: ViewMode;
}

export const DesignCard: React.FC<DesignCardProps> = ({
  item,
  onSelect,
  onToggleFavorite,
  onTagClick,
  viewMode = 'grid-comfortable',
}) => {
  // Extract clean domain for display
  const domain = React.useMemo(() => {
    try {
      const urlObj = new URL(item.url);
      return urlObj.hostname.replace('www.', '');
    } catch {
      return item.url;
    }
  }, [item.url]);

  if (viewMode === 'gallery') {
    return (
      <div
        onClick={() => onSelect(item)}
        className="group relative flex flex-col md:flex-row overflow-hidden rounded-[24px] border border-[#262626] bg-[#141414] transition-all duration-300 hover:border-[#3f3f46] hover:bg-[#1a1a1a] cursor-pointer"
      >
        {/* Gallery Image Preview - 16:10 aspect ratio */}
        <div className="relative md:w-1/2 aspect-[16/10] overflow-hidden bg-[#000000]">
          <img
            src={item.previewImage}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
          
          <button
            onClick={(e) => onToggleFavorite(item.id, e)}
            className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-[9999px] border border-[#262626] bg-[#000000]/80 text-[#adadad] backdrop-blur-md transition-all duration-150 hover:border-[#444444] hover:text-white"
          >
            <Heart className={`h-4 w-4 ${item.isFavorite ? 'fill-white text-white' : ''}`} />
          </button>
        </div>

        {/* Gallery Info */}
        <div className="p-6 md:w-1/2 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-[9999px] border border-[#262626] bg-[#000000] px-3 py-1 text-xs font-medium text-[#adadad]">
                {item.category}
              </span>
              <span className="font-mono text-xs text-[#707070]">{domain}</span>
            </div>

            <h3 className="text-xl font-bold text-white group-hover:text-[#adadad] transition-colors duration-150">
              {item.name}
            </h3>

            <p className="text-xs text-[#adadad] leading-relaxed line-clamp-2">
              {item.description}
            </p>

            {item.designNotes && (
              <div className="rounded-[12px] border border-[#262626] bg-[#000000] p-3 text-xs text-[#adadad]">
                <span className="font-semibold text-white">Takeaway: </span>
                {item.designNotes}
              </div>
            )}
          </div>

          <div className="pt-4 space-y-3 border-t border-[#262626]">
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTagClick?.(tag, e);
                  }}
                  className="rounded-[12px] border border-[#262626] bg-[#000000] px-2.5 py-0.5 text-[11px] font-medium text-[#adadad] transition-colors duration-150 hover:border-[#3f3f46] hover:text-white"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Color swatches preview */}
            {item.colorPalette && item.colorPalette.length > 0 && (
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-[10px] uppercase font-mono text-[#707070]">Palette:</span>
                <div className="flex items-center -space-x-1">
                  {item.colorPalette.slice(0, 5).map((color, idx) => (
                    <span
                      key={idx}
                      style={{ backgroundColor: color }}
                      className="h-3.5 w-3.5 rounded-full border border-[#262626]"
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative flex flex-col overflow-hidden rounded-[24px] border border-[#262626] bg-[#141414] transition-all duration-300 hover:border-[#3f3f46] hover:bg-[#1a1a1a] cursor-pointer"
    >
      {/* 16:10 Website Preview Thumbnail Container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#000000]">
        <img
          src={item.previewImage}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* Category Pill top left */}
        <div className="absolute top-3 left-3">
          <span className="rounded-[9999px] border border-[#262626] bg-[#000000]/90 px-3 py-1 text-[11px] font-medium text-[#adadad] backdrop-blur-md">
            {item.category}
          </span>
        </div>

        {/* Favorite Icon top right */}
        <button
          onClick={(e) => onToggleFavorite(item.id, e)}
          title={item.isFavorite ? 'Remove from saved' : 'Save reference'}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-[9999px] border border-[#262626] bg-[#000000]/80 text-[#adadad] backdrop-blur-md transition-all duration-150 hover:border-[#444444] hover:text-white"
        >
          <Heart className={`h-4 w-4 active:scale-125 transition-transform ${
            item.isFavorite ? 'fill-white text-white' : ''
          }`} />
        </button>

        {/* Hover Action Bar */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#000000]/50 backdrop-blur-[2px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            className="flex items-center gap-1.5 rounded-[12px] border border-[#333333] bg-[#141414] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#262626]"
          >
            <Eye className="h-3.5 w-3.5 text-[#adadad]" />
            <span>View Reference</span>
          </button>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 rounded-[12px] border border-[#333333] bg-[#141414] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#262626]"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#adadad]" />
            <span>Visit</span>
          </a>
        </div>
      </div>

      {/* Card Details Footer */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
        <div>
          {/* Header & Domain */}
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-base text-white group-hover:text-[#adadad] transition-colors duration-150 line-clamp-1">
              {item.name}
            </h3>
            <span className="font-mono text-[11px] text-[#707070] shrink-0">
              {domain}
            </span>
          </div>

          {/* Description */}
          <p className="mt-1.5 text-xs text-[#adadad] leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              onClick={(e) => {
                e.stopPropagation();
                onTagClick?.(tag, e);
              }}
              className="rounded-[12px] border border-[#262626] bg-[#000000] px-2.5 py-0.5 text-[11px] font-medium text-[#adadad] transition-colors duration-150 hover:border-[#3f3f46] hover:text-white"
            >
              #{tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className="text-[10px] text-[#707070] self-center">
              +{item.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
