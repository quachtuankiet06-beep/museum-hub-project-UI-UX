import React, { useState, useMemo, useEffect } from 'react';
import { useMuseum } from '../../context/MuseumContext';
import ArtifactCard from '../ArtifactCard';
import {
  EXPLORE_MUSEUMS,
  MATERIAL_GROUPS,
  PERIOD_GROUPS,
  getMaterialGroupOfArtifact,
  getPeriodGroupOfArtifact,
} from '../../data/exploreData';

export default function CollectionsContent({
  activeLens = 'museum',
  initialQuery = '',
  initialSaved = false,
  initialMuseumFilter = '',
  initialPeriodFilter = null,
  initialMaterialFilter = null,
  onClearAll,
  lang = 'VI',
}) {
  const { artifacts, favorites, setSelectedArtifact } = useMuseum();

  const [onlyTreasure, setOnlyTreasure] = useState(false);
  const [onlySaved, setOnlySaved] = useState(initialSaved);

  useEffect(() => {
    setOnlySaved(initialSaved);
  }, [initialSaved]);

  // Combined Filter logic
  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((art) => {
      // 1. National Treasure toggle
      if (onlyTreasure && !art.isNationalTreasure) return false;

      // 2. Favorites toggle
      if (onlySaved && !favorites.includes(art.id)) return false;

      // 3. Museum filter
      if (initialMuseumFilter && art.museumId !== initialMuseumFilter) return false;

      // 4. Period filter
      if (initialPeriodFilter) {
        const artPeriodGroup = getPeriodGroupOfArtifact(art);
        if (artPeriodGroup !== initialPeriodFilter) return false;
      }

      // 5. Material filter
      if (initialMaterialFilter) {
        const artMatGroup = getMaterialGroupOfArtifact(art);
        if (artMatGroup !== initialMaterialFilter) return false;
      }

      // 6. Keyword query
      if (initialQuery && initialQuery.trim()) {
        const q = initialQuery.trim().toLowerCase();
        const match =
          (art.name && art.name.toLowerCase().includes(q)) ||
          (art.nameEn && art.nameEn.toLowerCase().includes(q)) ||
          (art.material && art.material.toLowerCase().includes(q)) ||
          (art.period && art.period.toLowerCase().includes(q)) ||
          (art.origin && art.origin.toLowerCase().includes(q)) ||
          (art.description && art.description.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }, [
    artifacts,
    onlyTreasure,
    onlySaved,
    initialMuseumFilter,
    initialPeriodFilter,
    initialMaterialFilter,
    initialQuery,
    favorites,
  ]);

  const hasActiveFilter =
    Boolean(initialMuseumFilter) ||
    Boolean(initialPeriodFilter) ||
    Boolean(initialMaterialFilter) ||
    Boolean(initialQuery) ||
    onlyTreasure ||
    onlySaved;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-4">

      {/* ========================================================================= */}
      {/* TẦNG 2: ĐÃ BỎ SỐ HIỆN VẬT, BỎ NÚT SẮP XẾP                                  */}
      {/* 2 NÚT [BẢO VẬT QUỐC GIA] & [ĐÃ LƯU] ĐẨY GỌN LÊN GÓC TRÊN CÙNG BÊN PHẢI       */}
      {/* ========================================================================= */}
      <div className="flex items-center justify-between gap-3 pt-1 pb-1">

        {/* Trái: Chỉ hiện chip khi đang có filter kèm nút Xóa */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          {initialMuseumFilter && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-theme-accent-soft text-theme-ink-strong text-[11px] font-medium border border-[#D8D5CD]">
              <span>Bảo tàng: {EXPLORE_MUSEUMS.find((m) => m.id === initialMuseumFilter)?.name || initialMuseumFilter}</span>
            </span>
          )}

          {initialMaterialFilter && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-theme-accent-soft text-theme-ink-strong text-[11px] font-medium border border-[#D8D5CD]">
              <span>chất liệu: {MATERIAL_GROUPS.find((m) => m.id === initialMaterialFilter)?.label}</span>
            </span>
          )}

          {initialQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-800 text-[11px] font-medium border border-stone-300">
              <span>"{initialQuery}"</span>
            </span>
          )}

          {hasActiveFilter && onClearAll && (
            <button
              onClick={onClearAll}
              className="text-[#C93B2B] hover:underline text-[11px] pl-1 font-bold"
            >
              Xóa lọc
            </button>
          )}
        </div>

        {/* Phải: Nút Bảo vật Quốc gia */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          <button
            onClick={() => setOnlyTreasure(!onlyTreasure)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide border transition-all ${onlyTreasure
              ? 'bg-theme-accent border-theme-accent text-white shadow-xs'
              : 'bg-theme-card border-theme-border text-theme-ink hover:bg-theme-surface'
              }`}
          >
            <span>Bảo vật Quốc gia</span>
          </button>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. BỘ SƯU TẬP HIỆN VẬT (RỘNG RÃI, KHÔNG BỊ CHIẾM DIỆN TÍCH)                */}
      {/* ========================================================================= */}
      {filteredArtifacts.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-3xl bg-theme-card border border-stone-200/80 max-w-md mx-auto space-y-4 my-8">
          <div className="text-4xl">{onlySaved ? '❤️' : '🏺'}</div>
          <h3 className="font-serif font-normal text-xl text-stone-900">
            {hasActiveFilter ? 'Không tìm thấy hiện vật phù hợp' : 'Chưa có hiện vật nào'}
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed">
            Hãy thử đổi tiêu chí hoặc xóa bộ lọc để khám phá toàn cảnh di sản.
          </p>
          {onClearAll && (
            <button
              onClick={onClearAll}
              className="px-6 py-2.5 rounded-full bg-stone-900 text-stone-100 text-xs font-sans font-medium tracking-wide hover:bg-stone-800 transition-colors shadow-sm"
            >
              Xem tất cả hiện vật
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredArtifacts.map((artifact, idx) => (
            <div key={artifact.id} className="w-full">
              <ArtifactCard
                artifact={artifact}
                index={idx}
                onClick={(art) => setSelectedArtifact(art)}
              />
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
