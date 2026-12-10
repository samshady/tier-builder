import React, { useState } from 'react';
import { Layers, Share2, Plus, RotateCcw, Edit2, Sparkles, Maximize2, Minimize2 } from 'lucide-react';
import type { Board } from '../types';

interface HeaderProps {
  board: Board;
  onUpdateTitle: (title: string) => void;
  onAddTier: () => void;
  onResetAllItems: () => void;
  onOpenBoardsModal: () => void;
  onOpenExportModal: () => void;
  onStartGauntlet: () => void;
  unrankedCount: number;
  expandAllText: boolean;
  onToggleExpandAllText: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  board,
  onUpdateTitle,
  onAddTier,
  onResetAllItems,
  onOpenBoardsModal,
  onOpenExportModal,
  onStartGauntlet,
  unrankedCount,
  expandAllText,
  onToggleExpandAllText,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(board.title);

  const handleTitleSubmit = () => {
    if (titleInput.trim()) {
      onUpdateTitle(titleInput.trim());
    } else {
      setTitleInput(board.title);
    }
    setIsEditingTitle(false);
  };

  return (
    <header className="border-b border-[#313244] bg-[#181825]/90 backdrop-blur-md sticky top-0 z-40 px-3 py-2 sm:px-4 sm:py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-3">
        {/* Brand & Board Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#cba6f7] to-[#89b4fa] flex items-center justify-center text-[#11111b] font-display font-black text-lg sm:text-xl shadow-md flex-shrink-0">
            TC
          </div>

          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-0 sm:gap-2 min-w-0">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="font-mono text-xs text-[#cba6f7] font-semibold uppercase tracking-wider">
                  TierCraft
                </span>
                <span className="text-xs font-mono text-[#cba6f7] bg-[#cba6f7]/10 px-1.5 py-0.5 rounded border border-[#cba6f7]/20 leading-none">
                  by Sam Shady
                </span>
                <span className="text-[#9399b2] text-xs hidden sm:inline" aria-hidden="true">/</span>
              </div>
              {isEditingTitle ? (
                <input
                  type="text"
                  value={titleInput}
                  aria-label="Board title"
                  onChange={(e) => setTitleInput(e.target.value)}
                  onBlur={handleTitleSubmit}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleTitleSubmit();
                    if (e.key === 'Escape') {
                      setTitleInput(board.title);
                      setIsEditingTitle(false);
                    }
                  }}
                  autoFocus
                  className="bg-[#1e1e2e] border border-[#cba6f7] rounded px-2 py-1 min-h-[44px] text-sm font-display font-bold text-[#cdd6f4] outline-none w-full max-w-full sm:max-w-xs min-w-0"
                />
              ) : (
                <h1 className="min-w-0 max-w-full flex">
                  <button
                    type="button"
                    onClick={() => {
                      setTitleInput(board.title);
                      setIsEditingTitle(true);
                    }}
                    title="Rename board"
                    className="min-h-[44px] py-0.5 flex items-center gap-1.5 font-display font-bold text-sm sm:text-base md:text-lg leading-snug text-[#cdd6f4] hover:text-[#cba6f7] transition-colors group min-w-0 max-w-full text-left"
                  >
                    <span className="min-w-0 break-words sm:truncate sm:max-w-xs">{board.title}</span>
                    <Edit2 className="w-3.5 h-3.5 text-[#9399b2] group-hover:text-[#cba6f7] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" aria-hidden="true" />
                  </button>
                </h1>
              )}
            </div>
            <p className="text-xs text-[#a6adc8] hidden sm:block">
              Rank and organize favorites with custom tiers, 1v1 gauntlet choices, and crisp high-resolution exports.
            </p>

          </div>
        </div>

        {/* Toolbar Action Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* 1v1 Gauntlet Mode */}
          {unrankedCount >= 2 && (
            <button
              type="button"
              onClick={onStartGauntlet}
              aria-label="Start 1v1 Gauntlet"
              title="Start 1v1 Gauntlet"
              className="tactile-btn text-xs font-semibold px-2.5 sm:px-3 py-2 bg-[#1e1e2e] hover:bg-[#313244] text-[#cba6f7] border border-[#cba6f7]/40 rounded-xl flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#cba6f7]" aria-hidden="true" />
              <span className="hidden sm:inline">1v1 Gauntlet</span>
            </button>
          )}

          {/* Add Tier */}
          <button
            type="button"
            onClick={onAddTier}
            className="tactile-btn text-xs font-semibold px-2.5 sm:px-3 py-2 bg-[#1e1e2e] hover:bg-[#313244] text-[#cdd6f4] border border-[#313244] rounded-xl flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-[#a6e3a1]" aria-hidden="true" />
            <span>Add Tier</span>
          </button>

          {/* Toggle Expand Full Text */}
          <button
            type="button"
            onClick={onToggleExpandAllText}
            aria-label={expandAllText ? 'Switch to compact cards' : 'Show full text on all cards'}
            aria-pressed={expandAllText}
            title={expandAllText ? 'Switch to compact cards' : 'Show full text on all cards'}
            className={`tactile-btn text-xs font-semibold px-2.5 sm:px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors border ${
              expandAllText
                ? 'bg-[#cba6f7]/20 text-[#cba6f7] border-[#cba6f7]'
                : 'bg-[#1e1e2e] hover:bg-[#313244] text-[#cdd6f4] border-[#313244]'
            }`}
          >
            {expandAllText ? (
              <>
                <Minimize2 className="w-4 h-4 text-[#cba6f7]" aria-hidden="true" />
                <span className="hidden sm:inline">Compact Cards</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 text-[#89b4fa]" aria-hidden="true" />
                <span className="hidden sm:inline">Expand Text</span>
              </>
            )}
          </button>

          {/* Reset All */}
          <button
            type="button"
            onClick={onResetAllItems}
            aria-label="Reset all items to unranked pool"
            title="Reset all items to unranked pool"
            className="tactile-btn p-2 bg-[#1e1e2e] hover:bg-[#313244] text-[#a6adc8] hover:text-[#fab387] border border-[#313244] rounded-xl"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Boards / Templates */}
          <button
            type="button"
            onClick={onOpenBoardsModal}
            className="tactile-btn text-xs font-semibold px-2.5 sm:px-3 py-2 bg-[#1e1e2e] hover:bg-[#313244] text-[#cdd6f4] border border-[#313244] rounded-xl flex items-center gap-1.5"
          >
            <Layers className="w-4 h-4 text-[#89b4fa]" aria-hidden="true" />
            <span>Boards</span>
          </button>

          {/* Export & Share */}
          <button
            type="button"
            onClick={onOpenExportModal}
            className="tactile-btn text-xs font-semibold px-3 sm:px-4 py-2 bg-[#cba6f7] hover:bg-[#b4befe] text-[#11111b] rounded-xl flex items-center gap-1.5 shadow-sm"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>Export & Share</span>
          </button>
        </div>
      </div>
    </header>
  );
};
