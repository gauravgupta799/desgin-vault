import React from 'react';
import { X, Heart, Check, Monitor, Layers, ArrowUpRight, Palette, Code, Tag, Share2, Edit3, Trash2, Save, RotateCcw } from 'lucide-react';
import { DesignItem } from '../types';

interface DesignDetailModalProps {
  item: DesignItem | null;
  onClose: () => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  allItems: DesignItem[];
  onSelectRelated: (item: DesignItem) => void;
  onTagClick?: (tag: string) => void;
  onUpdateItem: (updated: DesignItem) => void;
  onDeleteItem: (id: string) => void;
  categories: string[];
}

export const DesignDetailModal: React.FC<DesignDetailModalProps> = ({
  item,
  onClose,
  onToggleFavorite,
  allItems,
  onSelectRelated,
  onTagClick,
  onUpdateItem,
  onDeleteItem,
  categories,
}) => {
  const [copiedColor, setCopiedColor] = React.useState<string | null>(null);
  const [copiedLink, setCopiedLink] = React.useState<boolean>(false);
  const [previewMode, setPreviewMode] = React.useState<'browser' | 'full'>('browser');
  const [isEditing, setIsEditing] = React.useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);

  // Edit form state
  const [editName, setEditName] = React.useState('');
  const [editUrl, setEditUrl] = React.useState('');
  const [editCategory, setEditCategory] = React.useState('');
  const [editDescription, setEditDescription] = React.useState('');
  const [editPreviewImage, setEditPreviewImage] = React.useState('');
  const [editTags, setEditTags] = React.useState('');
  const [editColorPalette, setEditColorPalette] = React.useState('');
  const [editTechStack, setEditTechStack] = React.useState('');
  const [editDesignNotes, setEditDesignNotes] = React.useState('');

  // Sync form state when item changes or edit mode enters
  React.useEffect(() => {
    if (item) {
      setEditName(item.name);
      setEditUrl(item.url);
      setEditCategory(item.category);
      setEditDescription(item.description);
      setEditPreviewImage(item.previewImage);
      setEditTags(item.tags.join(', '));
      setEditColorPalette(item.colorPalette ? item.colorPalette.join(', ') : '');
      setEditTechStack(item.techStack ? item.techStack.join(', ') : '');
      setEditDesignNotes(item.designNotes || '');
      setIsEditing(false);
      setShowDeleteConfirm(false);
    }
  }, [item]);

  if (!item) return null;

  // Find related designs (sharing category or tags)
  const relatedDesigns = allItems
    .filter((d) => d.id !== item.id && (d.category === item.category || d.tags.some((t) => item.tags.includes(t))))
    .slice(0, 3);

  // Copy Color Hex to clipboard
  const handleCopyColor = (colorHex: string) => {
    navigator.clipboard.writeText(colorHex);
    setCopiedColor(colorHex);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  // Copy Link to clipboard
  const handleCopyLink = () => {
    navigator.clipboard.writeText(item.url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Handle Save Edits
  const handleSaveEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editUrl.trim()) return;

    const formattedTags = editTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const formattedPalette = editColorPalette
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const formattedTech = editTechStack
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    let validUrl = editUrl.trim();
    if (!validUrl.startsWith('http://') && !validUrl.startsWith('https://')) {
      validUrl = `https://${validUrl}`;
    }

    const updated: DesignItem = {
      ...item,
      name: editName.trim(),
      url: validUrl,
      category: editCategory.trim() || item.category,
      description: editDescription.trim(),
      previewImage: editPreviewImage.trim() || item.previewImage,
      tags: formattedTags.length > 0 ? formattedTags : item.tags,
      colorPalette: formattedPalette.length > 0 ? formattedPalette : item.colorPalette,
      techStack: formattedTech,
      designNotes: editDesignNotes.trim(),
    };

    onUpdateItem(updated);
    setIsEditing(false);
  };

  // Handle Delete Confirmation
  const handleDelete = () => {
    onDeleteItem(item.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#000000]/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop Click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-5xl rounded-[28px] border border-[#262626] bg-[#000000] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Navigation Bar */}
        <div className="flex items-center justify-between border-b border-[#262626] px-6 py-4 bg-[#141414] shrink-0 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <span className="rounded-[9999px] border border-[#262626] bg-[#000000] px-3 py-1 text-xs font-semibold text-[#adadad]">
              {item.category}
            </span>
            <div className="h-4 w-[1px] bg-[#262626]"></div>
            <h2 className="text-base font-bold text-white line-clamp-1">{item.name}</h2>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing ? (
              <>
                {/* Share / Copy Link */}
                <button
                  onClick={handleCopyLink}
                  title="Copy Website Link"
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#adadad] transition-colors duration-150 hover:border-[#3f3f46] hover:text-white"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-white" />
                      <span className="text-white">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Share</span>
                    </>
                  )}
                </button>

                {/* Favorite toggle */}
                <button
                  onClick={(e) => onToggleFavorite(item.id, e)}
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#adadad] transition-colors duration-150 hover:border-[#3f3f46] hover:text-white"
                >
                  <Heart className={`h-4 w-4 ${item.isFavorite ? 'fill-white text-white' : ''}`} />
                  <span className="hidden sm:inline">{item.isFavorite ? 'Saved' : 'Save'}</span>
                </button>

                {/* Visit Site */}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#333333] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#262626]"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                {/* Edit Button */}
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#adadad] hover:border-[#3f3f46] hover:text-white transition-colors"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  title="Delete Website"
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs font-medium text-[#707070] hover:border-[#3f3f46] hover:text-white transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#262626] bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#adadad] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Cancel</span>
                </button>
                <button
                  onClick={handleSaveEdits}
                  className="flex items-center gap-1.5 rounded-[12px] border border-[#333333] bg-[#141414] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#262626]"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={onClose}
              className="ml-2 rounded-[12px] p-2 text-[#adadad] transition-colors duration-150 hover:bg-[#262626] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="overflow-y-auto p-6 space-y-8">

          {/* Delete Confirmation Overlay Banner */}
          {showDeleteConfirm && (
            <div className="rounded-[24px] border border-[#3f3f46] bg-[#141414] p-4 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
              <div className="text-xs text-white">
                <span className="font-bold block text-sm">Delete "{item.name}" from Vault?</span>
                <span className="text-[#adadad]">This action cannot be undone.</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="rounded-[12px] border border-[#262626] bg-[#000000] px-3.5 py-1.5 text-xs font-medium text-[#adadad] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="rounded-[12px] border border-white bg-white px-4 py-1.5 text-xs font-bold text-black hover:bg-[#adadad]"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          )}

          {/* EDIT FORM VIEW */}
          {isEditing ? (
            <form onSubmit={handleSaveEdits} className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#262626] pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Edit Website Reference
                </h3>
                <span className="text-xs text-[#707070]">ID: {item.id}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                    Website Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <input
                    type="text"
                    list="category-suggestions"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                  />
                  <datalist id="category-suggestions">
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                  Website URL
                </label>
                <input
                  type="text"
                  required
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                  Preview Screenshot URL
                </label>
                <input
                  type="url"
                  value={editPreviewImage}
                  onChange={(e) => setEditPreviewImage(e.target.value)}
                  className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                  Design Takeaways & Notes
                </label>
                <textarea
                  rows={2}
                  value={editDesignNotes}
                  onChange={(e) => setEditDesignNotes(e.target.value)}
                  className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editTechStack}
                    onChange={(e) => setEditTechStack(e.target.value)}
                    className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
                  Color Palette (HEX list)
                </label>
                <input
                  type="text"
                  value={editColorPalette}
                  onChange={(e) => setEditColorPalette(e.target.value)}
                  className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-xs font-mono text-white focus:border-[#444444] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#262626]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-[12px] border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-semibold text-[#adadad] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-[12px] border border-[#333333] bg-[#141414] px-5 py-2 text-xs font-semibold text-white hover:bg-[#262626]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            /* READ-ONLY VIEW */
            <>
              {/* Preview Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#adadad]">
                  <span className="flex items-center gap-1.5 font-medium text-white">
                    <Monitor className="h-4 w-4 text-[#adadad]" />
                    Design Reference View
                  </span>

                  <div className="flex items-center rounded-[12px] border border-[#262626] bg-[#141414] p-0.5 text-xs">
                    <button
                      onClick={() => setPreviewMode('browser')}
                      className={`rounded-[8px] px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                        previewMode === 'browser' ? 'bg-[#262626] text-white' : 'text-[#707070]'
                      }`}
                    >
                      Browser Frame
                    </button>
                    <button
                      onClick={() => setPreviewMode('full')}
                      className={`rounded-[8px] px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                        previewMode === 'full' ? 'bg-[#262626] text-white' : 'text-[#707070]'
                      }`}
                    >
                      Clean View
                    </button>
                  </div>
                </div>

                {/* Image Preview Window */}
                <div className="overflow-hidden rounded-[24px] border border-[#262626] bg-[#141414] shadow-2xl">
                  {previewMode === 'browser' && (
                    <div className="flex items-center justify-between border-b border-[#262626] bg-[#000000] px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]"></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]"></span>
                      </div>

                      <div className="flex items-center gap-2 rounded-[8px] bg-[#141414] px-3 py-1 font-mono text-xs text-[#adadad] border border-[#262626] max-w-sm truncate">
                        <span className="text-white font-semibold">https://</span>
                        <span>{item.url.replace('https://', '').replace('http://', '')}</span>
                      </div>

                      <div className="w-12"></div>
                    </div>
                  )}

                  <div className="relative group max-h-[500px] overflow-hidden">
                    <img
                      src={item.previewImage}
                      alt={item.name}
                      className="w-full object-cover object-top transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </div>
                </div>
              </div>

              {/* Details & Takeaways */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left 2 cols: Main Description */}
                <div className="md:col-span-2 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#707070] flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#adadad]" />
                      Overview
                    </h3>
                    <p className="text-sm text-white leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.designNotes && (
                    <div className="rounded-[24px] border border-[#262626] bg-[#141414] p-5 space-y-2">
                      <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                        Design Takeaways & Patterns
                      </h4>
                      <p className="text-xs text-[#adadad] leading-relaxed">
                        {item.designNotes}
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#707070] flex items-center gap-2">
                      <Tag className="h-4 w-4 text-[#adadad]" />
                      Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            onTagClick?.(tag);
                            onClose();
                          }}
                          className="rounded-[12px] border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#adadad] transition-all duration-150 hover:border-[#3f3f46] hover:text-white"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 1 col: Color Palette & Tech Stack */}
                <div className="space-y-6">
                  
                  {/* Color Palette Swatches */}
                  {item.colorPalette && item.colorPalette.length > 0 && (
                    <div className="rounded-[24px] border border-[#262626] bg-[#141414] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#707070] flex items-center gap-1.5">
                          <Palette className="h-4 w-4 text-[#adadad]" />
                          Color Palette
                        </h4>
                        <span className="text-[10px] text-[#707070]">HEX</span>
                      </div>

                      <div className="grid grid-cols-5 gap-2">
                        {item.colorPalette.map((hex) => (
                          <button
                            key={hex}
                            onClick={() => handleCopyColor(hex)}
                            className="group relative flex flex-col items-center gap-1"
                            title={`Copy ${hex}`}
                          >
                            <div
                              style={{ backgroundColor: hex }}
                              className="h-10 w-full rounded-[12px] border border-[#262626] transition-transform duration-150 group-hover:scale-105"
                            />
                            <span className="font-mono text-[9px] text-[#adadad] group-hover:text-white uppercase truncate w-full text-center">
                              {hex}
                            </span>
                          </button>
                        ))}
                      </div>

                      {copiedColor && (
                        <div className="text-center font-mono text-xs text-white font-medium animate-fadeIn">
                          Copied {copiedColor}!
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tech Stack */}
                  {item.techStack && item.techStack.length > 0 && (
                    <div className="rounded-[24px] border border-[#262626] bg-[#141414] p-4 space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#707070] flex items-center gap-1.5">
                        <Code className="h-4 w-4 text-[#adadad]" />
                        Built With
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {item.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[8px] border border-[#262626] bg-[#000000] px-2.5 py-1 text-xs font-mono text-[#adadad]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>

              {/* Related Design Inspiration */}
              {relatedDesigns.length > 0 && (
                <div className="border-t border-[#262626] pt-6 space-y-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#707070]">
                    Related Designs
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedDesigns.map((rel) => (
                      <div
                        key={rel.id}
                        onClick={() => onSelectRelated(rel)}
                        className="group relative flex items-center gap-3 rounded-[12px] border border-[#262626] bg-[#141414] p-3 hover:border-[#3f3f46] cursor-pointer transition-all duration-150"
                      >
                        <img
                          src={rel.previewImage}
                          alt={rel.name}
                          className="h-12 w-16 rounded-[8px] object-cover bg-[#000000] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-xs text-white group-hover:text-[#adadad] truncate">
                            {rel.name}
                          </h4>
                          <span className="text-[10px] text-[#707070] font-mono block truncate">
                            {rel.category}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

        </div>

      </div>
    </div>
  );
};
