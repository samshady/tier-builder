import React, { useState } from 'react';
import { X, Trash2, Check, Copy, ArrowRight, Palette, Tag as TagIcon, FileText } from 'lucide-react';
import type { TierItem, Tier } from '../types';
import { DEFAULT_TIER_COLORS } from '../types';
import { getReadableTextColor } from '../utils/color';

interface ItemDetailModalProps {
  isOpen: boolean;
  item: TierItem | null;
  tiers: Tier[];
  currentTierId: string; // Tier ID or 'unranked-pool'
  onClose: () => void;
  onSave: (updatedItem: TierItem) => void;
  onDeleteItem: (itemId: string) => void;
  onMoveToTier: (itemId: string, targetTierId: string) => void;
}

interface ItemDetailModalContentProps extends Omit<ItemDetailModalProps, 'isOpen' | 'item'> {
  item: TierItem;
}

const ItemDetailModalContent: React.FC<ItemDetailModalContentProps> = ({
  item,
  tiers,
  currentTierId,
  onClose,
  onSave,
  onDeleteItem,
  onMoveToTier,
}) => {
  const [title, setTitle] = useState(item.title || '');
  const [tag, setTag] = useState(item.tag || '');
  const [color, setColor] = useState(item.color || '#cba6f7');
  const [copied, setCopied] = useState(false);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(title);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleSave = () => {
    onSave({
      ...item,
      title: title.trim() || item.title,
      tag: tag.trim() || undefined,
      color: item.type === 'text' ? color : undefined,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-[#1e1e2e] border border-[#313244] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 md:p-5 border-b border-[#313244] flex items-center justify-between bg-[#181825]/60">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-[#181825] text-[#cdd6f4] border border-[#313244]"
              style={{
                borderLeftWidth: item.type === 'text' ? '4px' : undefined,
                borderLeftColor: item.type === 'text' ? color : undefined,
              }}
            >
              {item.type === 'image' ? 'IMG' : 'TXT'}
            </div>
            <div>
              <h2 id="item-detail-modal-title" className="font-display font-bold text-base md:text-lg text-[#cdd6f4]">
                Item Details
              </h2>
              <p className="text-xs text-[#a6adc8]">
                View complete text, edit details, or change tier placement
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-1.5 rounded-lg text-[#a6adc8] hover:text-[#cdd6f4] hover:bg-[#313244] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 md:p-5 overflow-y-auto space-y-4">
          {/* Image preview if image item */}
          {item.type === 'image' && item.imageUrl && (
            <div className="flex items-center justify-center p-3 bg-[#11111b] rounded-xl border border-[#313244]">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="max-h-48 object-contain rounded-lg"
              />
            </div>
          )}

          {/* Full Text Title Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="item-title-field" className="text-xs font-semibold text-[#cdd6f4] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#cba6f7]" aria-hidden="true" />
                Full Title / Content
              </label>
              <button
                type="button"
                onClick={handleCopyText}
                className="min-h-[44px] text-xs text-[#a6adc8] hover:text-[#cba6f7] flex items-center gap-1.5 transition-colors px-3 py-1 rounded bg-[#181825] border border-[#313244]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#a6e3a1]" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
            <textarea
              id="item-title-field"
              rows={4}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter full item text..."
              className="w-full bg-[#181825] border border-[#313244] focus:border-[#cba6f7] rounded-xl p-3 text-sm text-[#cdd6f4] placeholder-[#9399b2] outline-none transition-colors leading-relaxed"
            />
            <div className="mt-1 text-xs text-[#9399b2] text-right">
              {title.length} characters
            </div>
          </div>

          {/* Tag Field */}
          <div>
            <label htmlFor="item-tag-field" className="block text-xs font-semibold text-[#cdd6f4] mb-1.5 flex items-center gap-1.5">
              <TagIcon className="w-3.5 h-3.5 text-[#89b4fa]" aria-hidden="true" />
              Category Tag (Optional)
            </label>
            <input
              id="item-tag-field"
              type="text"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="e.g. Band, Movie, Concept"
              className="w-full bg-[#181825] border border-[#313244] focus:border-[#cba6f7] rounded-xl px-3 py-2 text-sm text-[#cdd6f4] placeholder-[#9399b2] outline-none transition-colors"
            />
          </div>

          {/* Accent Color for Text Cards */}
          {item.type === 'text' && (
            <div>
              <label className="block text-xs font-semibold text-[#cdd6f4] mb-2 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#fab387]" aria-hidden="true" />
                Accent Color
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {DEFAULT_TIER_COLORS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setColor(col)}
                    aria-label={`Set accent color to ${col}`}
                    style={{ backgroundColor: col }}
                    className={`w-11 h-11 rounded-lg transition-transform ${
                      color === col ? 'ring-2 ring-white scale-110 shadow-md' : 'hover:scale-105 opacity-80'
                    }`}
                  />
                ))}
                <input
                  type="color"
                  value={color}
                  aria-label="Custom accent color"
                  onChange={(e) => setColor(e.target.value)}
                  className="w-11 h-11 cursor-pointer bg-transparent rounded border border-[#313244]"
                  title="Custom hex color"
                />
              </div>
            </div>
          )}

          {/* Move to Tier Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#cdd6f4] mb-2 flex items-center gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 text-[#a6e3a1]" aria-hidden="true" />
              Move to Tier
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onMoveToTier(item.id, 'unranked-pool')}
                className={`tactile-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                  currentTierId === 'unranked-pool'
                    ? 'bg-[#313244] text-[#cdd6f4] border-[#cba6f7]'
                    : 'bg-[#181825] text-[#a6adc8] border-[#313244] hover:text-[#cdd6f4]'
                }`}
              >
                Unranked Pool
              </button>
              {tiers.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onMoveToTier(item.id, tier.id)}
                  style={{
                    backgroundColor: currentTierId === tier.id ? tier.color : '#181825',
                    color: currentTierId === tier.id ? getReadableTextColor(tier.color) : '#cdd6f4',
                    borderColor: tier.color,
                  }}
                  className={`tactile-btn px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                    currentTierId === tier.id ? 'shadow-md scale-105' : 'hover:bg-[#313244]'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 md:p-5 border-t border-[#313244] flex items-center justify-between bg-[#181825]/60">
          <button
            type="button"
            onClick={() => {
              onDeleteItem(item.id);
              onClose();
            }}
            className="tactile-btn px-3.5 py-2 text-xs font-semibold text-[#f38ba8] hover:bg-[#f38ba8]/10 border border-[#f38ba8]/30 rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Delete Item</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="tactile-btn px-4 py-2 text-xs font-semibold text-[#a6adc8] hover:text-[#cdd6f4] hover:bg-[#313244] rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="tactile-btn px-5 py-2 text-xs font-bold bg-[#cba6f7] hover:bg-[#b4befe] text-[#11111b] rounded-xl transition-colors shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  isOpen,
  item,
  ...rest
}) => {
  if (!isOpen || !item) return null;

  return <ItemDetailModalContent key={item.id} item={item} {...rest} />;
};
