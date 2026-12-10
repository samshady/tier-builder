import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { X, GripVertical, Maximize2, Minimize2, Edit3 } from 'lucide-react';
import type { TierItem } from '../types';

interface ItemCardProps {
  item: TierItem;
  onDelete?: (id: string) => void;
  onInspect?: (item: TierItem) => void;
  isOverlay?: boolean;
  expandAllText?: boolean;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  onDelete,
  onInspect,
  isOverlay = false,
  expandAllText = false,
}) => {
  const [isLocalExpanded, setIsLocalExpanded] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const isTextExpanded = expandAllText || isLocalExpanded;

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  if (isOverlay) {
    style.cursor = 'grabbing';
    style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.45)';
    style.transform = 'scale(1.05)';
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      title={item.title}
      className={`relative group flex flex-col select-none rounded-lg overflow-visible border border-[#313244] bg-[#181825] transition-shadow duration-150 touch-manipulation ${
        isOverlay ? 'z-50 ring-2 ring-[#cba6f7]' : 'hover:border-[#585b70] animate-pop-in'
      } ${
        item.type === 'image'
          ? 'w-full sm:w-20 md:w-24 sm:h-20 md:h-24'
          : isTextExpanded
          ? 'w-full sm:w-auto min-w-[140px] sm:max-w-[280px] h-auto min-h-[5.5rem] md:min-h-[6rem]'
          : 'w-full sm:w-auto min-w-[116px] md:min-w-[130px] sm:max-w-[220px] min-h-[5.5rem] md:min-h-[6rem] h-auto'
      }`}
    >
      {/* Drag Surface */}
      <div
        {...attributes}
        {...listeners}
        onDoubleClick={() => onInspect?.(item)}
        className={`w-full flex-1 cursor-grab active:cursor-grabbing flex items-stretch justify-center rounded-t-lg sm:rounded-lg overflow-hidden ${
          item.type === 'image' ? 'h-24 sm:h-full' : 'min-h-[64px]'
        }`}
      >
        {item.type === 'image' && item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover pointer-events-none rounded-t-lg sm:rounded-lg"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full flex-1 p-2.5 flex flex-col justify-between text-left rounded-t-lg sm:rounded-lg"
            style={{
              borderLeft: `4px solid ${item.color || '#cba6f7'}`,
              backgroundColor: '#1e1e2e',
            }}
          >
            <div className="flex items-start justify-between gap-1">
              <span
                className={`font-semibold text-xs md:text-sm text-[#cdd6f4] break-words ${
                  isTextExpanded ? 'leading-snug' : 'line-clamp-2 md:line-clamp-3 leading-tight'
                }`}
              >
                {item.title}
              </span>
              <GripVertical className="w-3.5 h-3.5 text-[#9399b2] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 hidden sm:block" aria-hidden="true" />
            </div>

            <div className="flex items-center justify-between gap-1 mt-1.5">
              {item.tag ? (
                <span className="text-xs font-mono text-[#a6adc8] bg-[#313244] px-1.5 py-0.5 rounded self-start leading-tight break-words max-w-full">
                  {item.tag}
                </span>
              ) : <span />}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Action Strip (>= 44x44px touch targets, kept outside role="button" drag surface) */}
      {!isOverlay && (onInspect || onDelete) && (
        <div className="flex sm:hidden items-stretch border-t border-[#313244] bg-[#181825] rounded-b-lg overflow-hidden">
          {onInspect && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onInspect(item);
              }}
              aria-label={`Inspect and edit ${item.title}`}
              title="Inspect and edit details"
              className="min-w-[44px] min-h-[44px] flex-1 px-2 flex items-center justify-center gap-1.5 text-xs font-medium text-[#cdd6f4] hover:text-[#cba6f7] hover:bg-[#313244] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5 text-[#cba6f7] flex-shrink-0" aria-hidden="true" />
              <span>Edit</span>
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item.id);
              }}
              aria-label={`Remove ${item.title}`}
              title="Remove item"
              className={`min-w-[44px] min-h-[44px] px-3 flex items-center justify-center text-[#f38ba8] hover:bg-[#f38ba8]/20 transition-colors ${
                onInspect ? 'border-l border-[#313244]' : 'flex-1'
              }`}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Desktop Hover Action Icons for text cards (hidden on mobile < sm, outside role="button" drag surface) */}
      {item.type !== 'image' && !isOverlay && (
        <div
          className={`hidden sm:flex absolute z-20 items-center gap-1 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity ${
            isTextExpanded ? 'bottom-2 right-2' : 'bottom-1.5 right-1.5'
          }`}
        >
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setIsLocalExpanded(!isLocalExpanded);
            }}
            aria-label={isLocalExpanded ? `Collapse ${item.title}` : `Expand ${item.title}`}
            title={isLocalExpanded ? 'Collapse card' : 'Expand card text'}
            className="w-6 h-6 rounded bg-[#11111b]/85 text-[#a6adc8] hover:text-[#cba6f7] hover:bg-[#313244] flex items-center justify-center transition-colors"
          >
            {isLocalExpanded ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {onInspect && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onInspect(item);
              }}
              aria-label={`Inspect and edit ${item.title}`}
              title="Inspect and edit details"
              className="w-6 h-6 rounded bg-[#11111b]/85 text-[#a6adc8] hover:text-[#cba6f7] hover:bg-[#313244] flex items-center justify-center transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* Desktop Hover Delete button (hidden on mobile < sm where bottom strip provides 44px button) */}
      {onDelete && !isOverlay && (
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(item.id);
          }}
          aria-label={`Remove ${item.title}`}
          title="Remove item"
          className="hidden sm:flex absolute top-1 right-1 z-20 w-6 h-6 rounded-full bg-[#11111b]/85 text-[#f38ba8] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-[#f38ba8] hover:text-[#11111b] items-center justify-center transition-all duration-150"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}

      {/* Image caption badge on hover */}
      {item.type === 'image' && item.title && (
        <div className="hidden sm:block absolute bottom-0 inset-x-0 z-20 bg-[#11111b]/90 px-1 py-0.5 text-center text-xs text-[#cdd6f4] leading-tight break-words opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-b-lg">
          {item.title}
        </div>
      )}

      {/* Hover Floating Tooltip Preview (desktop only) */}
      {!isOverlay && !isTextExpanded && item.title && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[260px] p-2.5 bg-[#11111b]/95 backdrop-blur-sm text-[#cdd6f4] rounded-xl shadow-2xl border border-[#45475a] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 text-left hidden sm:group-hover:block">
          <p className="font-semibold text-xs leading-snug break-words">
            {item.title}
          </p>
          {item.tag && (
            <span className="mt-1 text-xs font-mono text-[#a6adc8] bg-[#313244] px-1.5 py-0.5 rounded inline-block">
              {item.tag}
            </span>
          )}
          <div className="mt-1.5 pt-1 border-t border-[#313244] text-xs text-[#a6adc8] flex items-center justify-between">
            <span>Click expand icon or double click to view</span>
          </div>
        </div>
      )}
    </div>
  );
};
