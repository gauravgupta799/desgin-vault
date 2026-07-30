import React from 'react';
import { X, Plus, Image as ImageIcon, Link as LinkIcon, Tag, Palette, Globe, Layers } from 'lucide-react';
import { Category, DesignItem } from '../types';

interface AddDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDesign: (newDesign: DesignItem) => void;
  categories: string[];
}

const PRESET_IMAGES = [
  { label: 'Dark Code', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Minimalist Grid', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop' },
  { label: 'SaaS Analytics', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Dark Dashboard', url: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200&auto=format&fit=crop' },
];

export const AddDesignModal: React.FC<AddDesignModalProps> = ({
  isOpen,
  onClose,
  onAddDesign,
  categories,
}) => {
  const [name, setName] = React.useState('');
  const [url, setUrl] = React.useState('');
  const [category, setCategory] = React.useState<Category>(categories[1] || 'SaaS');
  const [description, setDescription] = React.useState('');
  const [previewImage, setPreviewImage] = React.useState(PRESET_IMAGES[0].url);
  const [tagsInput, setTagsInput] = React.useState('Dark Mode, Bento Grid, Minimalist');
  const [colorPaletteInput, setColorPaletteInput] = React.useState('#000000, #141414, #adadad, #ffffff');
  const [designNotes, setDesignNotes] = React.useState('');
  const [techStackInput, setTechStackInput] = React.useState('Next.js, Tailwind CSS');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim() || !description.trim()) return;

    const formattedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const formattedPalette = colorPaletteInput
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const formattedTech = techStackInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    let validUrl = url.trim();
    if (!validUrl.startsWith('http://') && !validUrl.startsWith('https://')) {
      validUrl = `https://${validUrl}`;
    }

    const newItem: DesignItem = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      url: validUrl,
      category,
      description: description.trim(),
      previewImage: previewImage.trim() || PRESET_IMAGES[0].url,
      tags: formattedTags.length > 0 ? formattedTags : ['Custom', 'Design'],
      isFavorite: true,
      colorPalette: formattedPalette.length > 0 ? formattedPalette : ['#000000', '#141414', '#ffffff'],
      techStack: formattedTech,
      designNotes: designNotes.trim() || 'Custom design reference added to vault.',
      createdAt: new Date().toISOString().split('T')[0],
      likesCount: 1,
    };

    onAddDesign(newItem);
    onClose();

    // Reset form
    setName('');
    setUrl('');
    setDescription('');
    setDesignNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/80 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl rounded-[28px] border border-[#262626] bg-[#000000] p-6 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-[12px] border border-[#262626] bg-[#141414] text-white">
              <Plus className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Add Website to Vault</h2>
              <p className="text-xs text-[#adadad]">Save a new design inspiration reference</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-[12px] p-1.5 text-[#adadad] hover:bg-[#262626] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto pt-4 space-y-4 pr-1">
          
          {/* Row 1: Website Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-[#adadad]" />
                Website Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Stripe, Linear, Arc"
                className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#adadad]" />
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white focus:border-[#444444] focus:outline-none"
              >
                {categories.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Website URL */}
          <div>
            <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <LinkIcon className="h-3.5 w-3.5 text-[#adadad]" />
              Website URL *
            </label>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
              Short Description *
            </label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what makes this website's design special..."
              className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
            />
          </div>

          {/* Preview Image URL */}
          <div>
            <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5 text-[#adadad]" />
              Preview Screenshot URL
            </label>
            <input
              type="url"
              value={previewImage}
              onChange={(e) => setPreviewImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
            />

            {/* Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] text-[#707070]">Preset Screenshots:</span>
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPreviewImage(preset.url)}
                  className={`rounded-[12px] border px-2.5 py-0.5 text-[11px] transition-colors ${
                    previewImage === preset.url
                      ? 'border-white bg-white text-black font-semibold'
                      : 'border-[#262626] bg-[#141414] text-[#adadad] hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tags & Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-[#adadad]" />
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Bento Grid, Dark Mode, Minimalist"
                className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5 text-[#adadad]" />
                Color Palette (HEX list)
              </label>
              <input
                type="text"
                value={colorPaletteInput}
                onChange={(e) => setColorPaletteInput(e.target.value)}
                placeholder="#000000, #141414, #ffffff"
                className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none font-mono text-xs"
              />
            </div>
          </div>

          {/* Design Notes */}
          <div>
            <label className="block text-xs font-semibold text-[#adadad] uppercase tracking-wider mb-1.5">
              Design Takeaways
            </label>
            <input
              type="text"
              value={designNotes}
              onChange={(e) => setDesignNotes(e.target.value)}
              placeholder="e.g. Excellent 1px hairline border grid contrast..."
              className="w-full rounded-[12px] border border-[#262626] bg-[#141414] px-3.5 py-2 text-sm text-white placeholder-[#707070] focus:border-[#444444] focus:outline-none"
            />
          </div>

          {/* Submit Actions */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#262626]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[12px] border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-semibold text-[#adadad] hover:bg-[#262626] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[12px] border border-[#333333] bg-[#141414] px-5 py-2 text-xs font-semibold text-white hover:bg-[#262626] transition-all duration-150"
            >
              Save to Vault
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
