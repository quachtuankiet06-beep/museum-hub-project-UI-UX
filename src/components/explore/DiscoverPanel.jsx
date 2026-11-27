import React, { useEffect, useRef, useState } from 'react';
import { X, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPLORE_I18N } from '../../data/exploreData';
import { useTheme } from '../../context/ThemeContext';

/**
 * DiscoverPanel:
 * Bố cục 1 hàng ngang (Single Row Flex Layout):
 * [Khám phá theo (Side Label)] │ [< Cụm Card Filter trượt ngang >] │ [Nút Đóng ✕]
 * Kèm 2 nút cuộn trái / phải tiện lợi, ẩn thanh cuộn mặc định xấu.
 */
export default function DiscoverPanel({
  isOpen,
  onClose,
  title = 'Khám phá theo',
  tabs, // Cụm Card minh họa Tầng 1
  children,
  lang = 'VI',
}) {
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;
  const { isLight } = useTheme();

  // Check scroll positions
  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (!el) return;

    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [tabs, isOpen]);

  // Wheel & Touch listeners attached with passive: false to properly intercept scroll
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onWheelNative = (e) => {
      // If horizontal or vertical scroll occurred over the filter bar
      if (Math.abs(e.deltaY) > 0 || Math.abs(e.deltaX) > 0) {
        e.preventDefault();
        const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        el.scrollLeft += delta;
      }
    };

    el.addEventListener('wheel', onWheelNative, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheelNative);
    };
  }, [isOpen, tabs]);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -280 : 280;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Drag-to-scroll & Wheel-to-horizontal-scroll handlers
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);
  const hasMoved = useRef(false);

  const handleMouseDown = (e) => {
    // Only drag with left mouse click and not on interactive form elements like input
    if (e.button !== 0 || e.target.tagName === 'INPUT') return;
    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    scrollLeftPos.current = scrollContainerRef.current?.scrollLeft || 0;
  };

  const handleMouseLeaveOrUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !scrollContainerRef.current) return;
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      hasMoved.current = true;
    }
    scrollContainerRef.current.scrollLeft = scrollLeftPos.current - walk;
  };

  // Convert vertical mouse wheel (lăn chuột) into horizontal scroll seamlessly
  const handleWheel = (e) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (delta !== 0) {
      el.scrollLeft += delta;
    }
  };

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
      data-lenis-prevent
      className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-end pointer-events-auto"
    >
      {/* 1. TOP PEEK ZONE - BỐ CỤC 1 HÀNG NGANG SIÊU GỌN */}
      <div
        onClick={onClose}
        className={`h-[150px] w-full relative backdrop-blur-md cursor-pointer flex items-center px-4 sm:px-6 select-none transition-colors ${
          isLight
            ? 'bg-theme-surface/95 border-b border-theme-border'
            : 'bg-[#0C1014]/92'
        }`}
        title="Bấm ra ngoài để đóng bảng khám phá"
      >
        <div
          className="max-w-7xl w-full mx-auto flex items-center justify-between gap-3 sm:gap-4 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* TRÁI: SIDE LABEL "Khám phá theo" */}
          <div className={`shrink-0 flex items-center gap-2 pr-3 border-r ${isLight ? 'border-theme-border-strong' : 'border-white/20'}`}>
            <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
              isLight ? 'bg-theme-card border-theme-border text-theme-accent' : 'bg-white/10 border-white/20 text-white/90'
            }`}>
              <Compass className={`w-4 h-4 ${isLight ? 'text-theme-accent' : 'text-amber-300'}`} />
            </div>
            <div className="hidden sm:block">
              <span className={`text-[10px] font-mono uppercase tracking-widest block font-semibold ${
                isLight ? 'text-theme-muted' : 'text-white/60'
              }`}>
                BỘ LỌC
              </span>
              <h2
                id="discover-panel-title"
                className={`font-serif font-bold text-sm sm:text-base tracking-tight whitespace-nowrap leading-tight ${
                  isLight ? 'text-theme-ink-strong' : 'text-white'
                }`}
              >
                {title}
              </h2>
            </div>
          </div>

          {/* GIỮA: CỤM CARD FILTER TRƯỢT NGANG KÈM 2 NÚT QUA TRÁI / QUA PHẢI */}
          <div className="flex-1 min-w-0 relative flex items-center py-1 group/scroll">
            {/* Nút Cuộn Trái */}
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className={`absolute left-0 z-20 w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg ${
                isLight
                  ? 'bg-theme-card/90 hover:bg-theme-accent text-theme-ink-strong hover:text-white border-theme-border-strong'
                  : 'bg-[#1C2024]/85 hover:bg-[#1C2024] text-white border-white/30'
              } ${canScrollLeft
                  ? 'opacity-90 hover:opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-75 pointer-events-none'
                }`}
              aria-label="Cuộn sang trái"
              title="Cuộn sang trái"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Container danh sách cuộn mượt */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeaveOrUp}
              onMouseUp={handleMouseLeaveOrUp}
              onMouseMove={handleMouseMove}
              className="w-full overflow-x-auto scrollbar-none px-1 cursor-grab active:cursor-grabbing touch-pan-x"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                overscrollBehaviorX: 'contain',
              }}
            >
              {tabs}
            </div>

            {/* Nút Cuộn Phải */}
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className={`absolute right-0 z-20 w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-lg ${
                isLight
                  ? 'bg-theme-card/90 hover:bg-theme-accent text-theme-ink-strong hover:text-white border-theme-border-strong'
                  : 'bg-[#1C2024]/85 hover:bg-[#1C2024] text-white border-white/30'
              } ${canScrollRight
                  ? 'opacity-90 hover:opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-75 pointer-events-none'
                }`}
              aria-label="Cuộn sang phải"
              title="Cuộn sang phải"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* PHẢI: NÚT ĐÓNG */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-sans tracking-wide transition-all shadow-sm ${
              isLight
                ? 'bg-theme-card hover:bg-theme-accent hover:text-white text-theme-ink-strong border-theme-border-strong'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
            }`}
            title={t.closeBtn || 'Đóng'}
            aria-label={t.closeBtn || 'Đóng'}
          >
            <span className="hidden sm:inline">{lang === 'VI' ? 'Đóng' : 'Close'}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. ĐƯỜNG KẺ STRIPE MỎNG */}
      <div className="h-1.5 w-full bg-gradient-to-r from-theme-accent via-theme-border-strong to-theme-accent shadow-xs z-20 shrink-0" />

      {/* 3. CONTENT ZONE */}
      <motion.div
        ref={panelRef}
        data-lenis-prevent
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-[calc(100vh-68px-96px-6px)] w-full bg-theme-page text-theme-ink overflow-y-auto overscroll-contain relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
