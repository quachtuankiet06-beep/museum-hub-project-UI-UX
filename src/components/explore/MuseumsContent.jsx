import React, { useState } from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { EXPLORE_MUSEUMS, EXPLORE_I18N } from '../../data/exploreData';

export default function MuseumsContent({
  activeRegion = 'all',
  onRegionChange,
  onSelectMuseumArtifacts,
  navigate,
  lang = 'VI',
}) {
  const [hoveredMuseumId, setHoveredMuseumId] = useState(null);

  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Filter museums by region
  const filteredMuseums = EXPLORE_MUSEUMS.filter((m) => {
    if (activeRegion === 'all') return true;
    return m.region === activeRegion;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">

      {/* Region summary */}
      <div className="flex items-center justify-between text-xs text-[#6F6B64] font-sans pb-1 border-b border-[#E2DED5]">
        <span>
          Khu vực: <strong>{activeRegion === 'all' ? 'Toàn quốc' : activeRegion === 'north' ? 'Miền Bắc' : activeRegion === 'central' ? 'Miền Trung' : 'Miền Nam'}</strong>
        </span>
        <span className="font-mono">{filteredMuseums.length} bảo tàng</span>
      </div>

      {/* Museum list: 1 column, 2 columns on wide screens */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {filteredMuseums.map((museum) => {
          const isHovered = hoveredMuseumId === museum.id;

          return (
            <div
              key={museum.id}
              onMouseEnter={() => setHoveredMuseumId(museum.id)}
              onMouseLeave={() => setHoveredMuseumId(null)}
              className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xs ${isHovered
                ? 'border-[#034A7F] ring-2 ring-[#034A7F]/25 shadow-md bg-[#EBF3F8]/30'
                : 'border-[#E2DED5] hover:border-[#034A7F]/40'
                }`}
            >
              {/* Photo & Info */}
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF8F5] shrink-0 border border-[#E2DED5]">
                  <img
                    src={museum.coverImage}
                    alt={museum.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#034A7F] font-bold">
                      {museum.regionLabel}
                    </span>
                    {museum.ongoingEvents > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium border border-emerald-200">
                        <span className="w-1 h-1 rounded-full bg-emerald-500" />
                        <span>{museum.ongoingEvents} sự kiện</span>
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#242424] truncate leading-snug">
                    {lang === 'VI' ? museum.name : museum.nameEn}
                  </h4>

                  <div className="flex items-center gap-2 text-xs text-[#6F6B64] font-sans flex-wrap">
                    <MapPin className="w-3.5 h-3.5 text-[#034A7F] shrink-0" />
                    <span className="truncate">{museum.city}</span>
                    <span>•</span>
                    <span className="font-mono text-[11px]">{museum.totalArtifacts.toLocaleString()} hiện vật</span>
                    <span>•</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#EBF3F8] text-[#034A7F] text-[10px] font-mono font-medium border border-[#AED2E8]">
                      {lang === 'VI' ? 'Bán kính 2km' : 'Radius 2km'}
                    </span>
                  </div>

                  {museum.highlight && (
                    <p className="text-[11px] font-sans text-[#6F6B64] line-clamp-1 italic pt-0.5">
                      "{lang === 'VI' ? museum.highlight : museum.highlightEn}"
                    </p>
                  )}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2DED5] shrink-0">
                {museum.hasArtifactsInDb ? (
                  <button
                    onClick={() => onSelectMuseumArtifacts(museum.id)}
                    className="px-4 py-2 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-xs flex items-center gap-1.5"
                  >
                    <span>{t.viewMuseumArtifacts || 'Xem hiện vật'}</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF8F5] text-[#6F6B64] text-[11px] font-medium border border-[#E2DED5]">
                    <Sparkles className="w-3 h-3 text-[#6F6B64]" />
                    <span>{t.digitalizingBadge}</span>
                  </span>
                )}

                <button
                  onClick={() => navigate(`museum-detail?slug=${museum.slug}`)}
                  className="px-4 py-1.5 rounded-full border border-[#034A7F]/60 hover:border-[#034A7F] hover:bg-[#034A7F]/5 text-[#034A7F] font-sans text-xs font-medium tracking-wide transition-all"
                >
                  {t.viewMuseumDetail}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}