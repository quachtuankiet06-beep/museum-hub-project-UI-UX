import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPLORE_I18N } from '../../data/exploreData';

export default function DiscoverPanel({
  isOpen,
  onClose,
  title,
  tabs = [],
  activeTab,
  onTabChange,
  children,
  lang = 'VI',
  panelId = 'discover-panel',
}) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Esc key and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="discover-panel-title"
      className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-end pointer-events-auto"
    >
      {/* 1. TOP PEEK ZONE (clamp(140px, 22vh, 240px)) WITH SCRIM OVER STAGE */}
      <div
        onClick={onClose}
        className="h-[clamp(140px,22vh,240px)] w-full relative bg-[#0C1014]/80 backdrop-blur-xs cursor-pointer flex flex-col justify-end p-4 sm:p-6 lg:p-8 select-none"
        title="Bấm vào đây để đóng bảng khám phá"
      >
        {/* Scrim click hint on top */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[#D8D5CD] text-[10px] uppercase font-mono tracking-widest pointer-events-none">
          <span>BẤM NGOÀI ĐỂ ĐÓNG</span>
        </div>

        <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
          
          {/* Panel Title & Dynamic Tabs */}
          <div className="space-y-3">
            <h2
              id="discover-panel-title"
              className="font-serif font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight drop-shadow-md"
            >
              {title}
            </h2>

            {/* Pill-shaped Tab Bar */}
            {tabs.length > 0 && (
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 overflow-x-auto max-w-full scrollbar-none snap-x">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onTabChange(tab.id)}
                      className={`px-4 sm:px-5 py-1.5 rounded-full text-xs font-sans font-medium tracking-wide transition-all duration-300 whitespace-nowrap shrink-0 snap-start ${
                        isActive
                          ? 'bg-[#1C2024] text-white font-semibold shadow-md border border-[#D8D5CD]'
                          : 'text-white/85 hover:text-white hover:bg-white/15'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pill-shaped Close Button in Top Right */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="self-end sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/35 text-white border border-white/30 backdrop-blur-md text-xs font-sans tracking-wide transition-all shadow-sm shrink-0"
            title={t.closeBtn}
            aria-label={t.closeBtn}
          >
            <span>{t.closeBtn}</span>
            <X className="w-3.5 h-3.5" />
          </button>

        </div>
      </div>

      {/* 2. 12PX ACCENT HERITAGE STRIPE SEPARATOR */}
      <div className="h-2.5 w-full bg-gradient-to-r from-[#1C2024] via-[#D8D5CD] to-[#1C2024] shadow-sm z-20 shrink-0" />

      {/* 3. CONTENT ZONE: Cream Background (#FAF8F5) with Internal Scrolling */}
      <motion.div
        ref={panelRef}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="h-[calc(100vh-68px-clamp(140px,22vh,240px)-10px)] w-full bg-[#FAF8F5] text-[#242424] overflow-y-auto overscroll-contain relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
