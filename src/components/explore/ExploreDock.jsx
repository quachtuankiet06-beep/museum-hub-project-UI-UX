import React from 'react';
import { Landmark, Compass, Search, Heart } from 'lucide-react';
import { EXPLORE_I18N } from '../../data/exploreData';

export default function ExploreDock({
  onOpenPanel,
  activePanel,
  favoritesCount = 0,
  lang = 'VI',
}) {
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  return (
    <nav
      aria-label="Khám phá nhanh"
      className="fixed bottom-5 inset-x-0 z-40 flex justify-center items-center pointer-events-none px-4 select-none"
    >
      <div className="pointer-events-auto flex items-center justify-between sm:justify-center gap-1.5 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-2xl border border-[#E2DED5] shadow-[0_8px_30px_rgba(3,74,127,0.18)] max-w-xl w-full sm:w-auto">
        
        {/* 1. Primary Button 1: [Khám phá bảo tàng] */}
        <button
          onClick={() => onOpenPanel('museums')}
          aria-expanded={activePanel === 'museums'}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 shadow-sm ${
            activePanel === 'museums'
              ? 'bg-[#034A7F] text-white shadow-md ring-2 ring-[#034A7F]/20 scale-102'
              : 'bg-[#FAF8F5] hover:bg-[#EBF3F8] text-[#353535] border border-[#E2DED5] hover:border-[#034A7F]/40 hover:scale-102 active:scale-98'
          }`}
        >
          <Landmark className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${activePanel === 'museums' ? 'text-[#AED2E8]' : 'text-[#034A7F]'}`} />
          <span className="truncate">{t.exploreMuseumsBtn}</span>
          <span className={`hidden md:inline-block px-1.5 py-0.5 rounded-full text-[10px] font-mono font-normal ${
            activePanel === 'museums' ? 'bg-white/20 text-white' : 'bg-[#ECE7DE] text-[#6F6B64]'
          }`}>
            4 {lang === 'VI' ? 'bảo tàng' : 'museums'}
          </span>
        </button>

        {/* 2. Primary Button 2: [Bộ sưu tập] */}
        <button
          onClick={() => onOpenPanel('collections')}
          aria-expanded={activePanel === 'collections'}
          className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 shadow-sm ${
            activePanel === 'collections'
              ? 'bg-[#034A7F] text-white shadow-md ring-2 ring-[#034A7F]/20 scale-102'
              : 'bg-[#FAF8F5] hover:bg-[#EBF3F8] text-[#353535] border border-[#E2DED5] hover:border-[#034A7F]/40 hover:scale-102 active:scale-98'
          }`}
        >
          <Compass className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${activePanel === 'collections' ? 'text-[#AED2E8]' : 'text-[#034A7F]'}`} />
          <span className="truncate">{t.collectionsBtn}</span>
          <span className={`hidden md:inline-block px-1.5 py-0.5 rounded-full text-[10px] font-mono font-normal ${
            activePanel === 'collections' ? 'bg-white/20 text-white' : 'bg-[#ECE7DE] text-[#6F6B64]'
          }`}>
            200.000+
          </span>
        </button>

        {/* 3. Vertical Divider Line */}
        <div className="w-px h-6 bg-[#E2DED5] mx-0.5 sm:mx-1 shrink-0" aria-hidden="true" />

        {/* 4. Secondary Circular Button 1: [Tìm nhanh] (Opens Collections at Keyword lens) */}
        <button
          onClick={() => onOpenPanel('collections', { lens: 'keyword' })}
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E2DED5] bg-[#FAF8F5] hover:bg-[#EBF3F8] active:scale-95 text-[#034A7F] flex items-center justify-center transition-all duration-200 shrink-0 group shadow-xs"
          title={t.quickSearch}
          aria-label={t.quickSearch}
        >
          <Search className="w-4 h-4 text-[#034A7F] group-hover:scale-110 transition-transform" />
          {/* Tooltip on Desktop */}
          <span className="hidden sm:group-hover:block absolute -top-9 px-2.5 py-1 rounded-md bg-[#034A7F] text-white text-[10px] font-sans tracking-wide whitespace-nowrap shadow-md pointer-events-none border border-[#AED2E8]/20">
            {t.quickSearch}
          </span>
        </button>

        {/* 5. Secondary Circular Button 2: [Đã lưu (n)] (Opens Collections with Saved filter) */}
        <button
          onClick={() => onOpenPanel('collections', { saved: true })}
          className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E2DED5] bg-[#FAF8F5] hover:bg-[#EBF3F8] active:scale-95 text-[#034A7F] flex items-center justify-center transition-all duration-200 shrink-0 group shadow-xs"
          title={`${t.savedArtifacts} (${favoritesCount})`}
          aria-label={`${t.savedArtifacts} (${favoritesCount})`}
        >
          <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-[#034A7F]'} group-hover:scale-110 transition-transform`} />
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
              {favoritesCount}
            </span>
          )}
          {/* Tooltip on Desktop */}
          <span className="hidden sm:group-hover:block absolute -top-9 px-2.5 py-1 rounded-md bg-[#034A7F] text-white text-[10px] font-sans tracking-wide whitespace-nowrap shadow-md pointer-events-none border border-[#AED2E8]/20">
            {t.savedArtifacts} ({favoritesCount})
          </span>
        </button>

      </div>
    </nav>
  );
}
