import React from 'react';
import { Landmark, Clock, Palette, Search, Heart } from 'lucide-react';
import { EXPLORE_I18N } from '../../data/exploreData';

/**
 * Tầng 0: ExploreDock
 * Đưa thẳng các tiêu chí phân loại chính ra thanh Dock ngoài màn hình.
 */
export default function ExploreDock({
  onOpenLens,
  activeLens,
  favoritesCount = 0,
  lang = 'VI',
}) {
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  const mainLenses = [
    { id: 'museum', label: lang === 'VI' ? 'Khám phá cổ vật bảo tàng' : 'By Museum', icon: Landmark },
    { id: 'period', label: lang === 'VI' ? 'Bộ lọc thời kỳ' : 'Period', icon: Clock },
    { id: 'material', label: lang === 'VI' ? 'Bộ lọc chất liệu' : 'Material', icon: Palette },
  ];

  return (
    <nav
      aria-label="Khám phá nhanh"
      className="fixed bottom-5 inset-x-0 z-40 flex justify-center items-center pointer-events-none px-4 select-none"
    >
      <div className="pointer-events-auto flex items-center justify-between overflow-x-auto p-1.5 sm:p-2 h-14 sm:h-16 rounded-full bg-white/95 backdrop-blur-2xl border border-[#E2DED5] shadow-[0_8px_30px_rgba(28,32,36,0.18)] max-w-2xl w-full sm:w-auto gap-1 sm:gap-2 no-scrollbar">

        {/* Nhóm nút chính: Bảo tàng, Thời kỳ, Chất liệu */}
        {mainLenses.map((lens) => {
          const Icon = lens.icon;
          const isActive = activeLens === lens.id;

          return (
            <button
              key={lens.id}
              onClick={() => onOpenLens(lens.id)}
              className={`flex-1 sm:flex-none flex items-center justify-center h-full gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full font-sans text-xs font-semibold tracking-wide transition-all duration-300 shadow-sm shrink-0 ${isActive
                ? 'bg-[#1C2024] text-white shadow-md ring-2 ring-[#1C2024]/20 scale-102'
                : 'bg-[#FAF8F5] hover:bg-[#EFECE6] text-[#353535] border border-[#E2DED5] hover:border-[#1C2024]/40 hover:scale-102 active:scale-98'
                }`}
            >
              <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? 'text-[#D8D5CD]' : 'text-[#1C2024]'}`} />
              <span className="truncate">{lens.label}</span>
            </button>
          );
        })}

        {/* Vạch chia nhẹ */}
        <div className="w-px h-6 bg-[#E2DED5] mx-0.5 shrink-0" aria-hidden="true" />

        {/* Nút Tìm kiếm */}
        <button
          onClick={() => onOpenLens('keyword')}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E2DED5] flex items-center justify-center transition-all duration-200 shrink-0 group shadow-xs ${activeLens === 'keyword'
            ? 'bg-[#1C2024] text-white'
            : 'bg-[#FAF8F5] hover:bg-[#EFECE6] text-[#1C2024] active:scale-95'
            }`}
          title={t.quickSearch || 'Tìm kiếm hiện vật'}
          aria-label="Tìm kiếm"
        >
          <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>

        {/* Nút Mục đã lưu */}
        <button
          onClick={() => onOpenLens('saved')}
          className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#E2DED5] flex items-center justify-center transition-all duration-200 shrink-0 group shadow-xs ${activeLens === 'saved'
            ? 'bg-[#1C2024] text-white'
            : 'bg-[#FAF8F5] hover:bg-[#EFECE6] text-[#1C2024] active:scale-95'
            }`}
          title={`${t.savedArtifacts || 'Đã lưu'} (${favoritesCount})`}
          aria-label="Hiện vật đã lưu"
        >
          <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-[#1C2024]'} group-hover:scale-110 transition-transform`} />
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
              {favoritesCount}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
}
