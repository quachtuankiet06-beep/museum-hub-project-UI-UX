import React from 'react';
import { MapPin } from 'lucide-react';
import SafeImage from './SafeImage';

export default function ArtifactCard({ 
  artifact, 
  onClick, 
  onDetail, 
  aspectRatio = 'auto', 
  className = '',
  hoverBlue = false,
}) {
  const imageSrc = artifact.thumbnailImage || (artifact.images && artifact.images[0]);
  const handleCardClick = () => {
    if (onDetail) onDetail(artifact);
    else if (onClick) onClick(artifact);
  };

  const isAuto = aspectRatio === 'auto' || !aspectRatio;

  return (
    <div
      onClick={handleCardClick}
      className={`group relative rounded-xl bg-white border border-[#E2DED5] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 w-full ${
        hoverBlue
          ? 'hover:bg-[#034A7F] hover:border-[#034A7F] hover:shadow-xl hover:shadow-[#034A7F]/25'
          : 'hover:border-[#034A7F]/60 hover:shadow-lg'
      } ${className}`}
    >
      {/* Thumbnail wrap với SafeImage - Tự do co giãn theo tỷ lệ gốc của ảnh */}
      <div className={`relative overflow-hidden bg-stone-100 ${isAuto ? 'w-full' : (aspectRatio || 'h-60')}`}>
        <SafeImage
          src={imageSrc}
          alt={artifact.name}
          className="w-full transition-transform duration-700 ease-out group-hover:scale-105"
          aspectRatio={aspectRatio}
          category={artifact.category || 'artifact'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />

        {/* National Treasure Badge - Tối giản, không icon */}
        {artifact.isNationalTreasure && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-block px-2.5 py-1 rounded bg-[#034A7F]/90 text-white font-medium text-[10px] uppercase tracking-wider backdrop-blur-md shadow-xs border border-white/20">
              Bảo vật Quốc gia
            </span>
          </div>
        )}

        {/* Floating pill badge on image bottom */}
        {(artifact.period || artifact.periodYear || artifact.periodLabel) && (
          <div className="absolute bottom-3 left-3 z-10">
            <span className="inline-block px-2.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-white/95 text-[11px] font-medium tracking-wide">
              {artifact.period || artifact.periodYear || artifact.periodLabel}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className={`p-4 flex flex-col flex-1 transition-colors duration-300 ${hoverBlue ? 'group-hover:bg-[#034A7F]' : ''}`}>
        <div className={`text-[11px] font-semibold uppercase tracking-wider mb-1 line-clamp-1 transition-colors duration-300 ${
          hoverBlue ? 'text-[#034A7F] group-hover:text-blue-200' : 'text-[#034A7F]'
        }`}>
          {artifact.categoryLabel || artifact.topicBranch || 'Hiện vật'}
        </div>

        <h3 className={`font-serif font-bold text-base transition-colors duration-300 line-clamp-1 mb-1.5 leading-snug ${
          hoverBlue ? 'text-[#213547] group-hover:text-white' : 'text-[#213547] group-hover:text-[#034A7F]'
        }`}>
          {artifact.name}
        </h3>

        <p className={`text-xs line-clamp-2 leading-relaxed mb-3 transition-colors duration-300 ${
          hoverBlue ? 'text-slate-600 group-hover:text-white/90' : 'text-slate-600'
        }`}>
          {artifact.shortDescription || artifact.description}
        </p>

        <div className={`mt-auto pt-3 border-t flex items-center justify-between text-xs transition-colors duration-300 ${
          hoverBlue
            ? 'border-slate-100 group-hover:border-white/20 text-slate-500 group-hover:text-white/80'
            : 'border-slate-100 text-slate-500'
        }`}>
          <span className="flex items-center gap-1 truncate max-w-[70%]">
            <MapPin className={`w-3.5 h-3.5 shrink-0 transition-colors duration-300 ${
              hoverBlue ? 'text-[#034A7F] group-hover:text-blue-300' : 'text-[#034A7F]'
            }`} />
            <span className="truncate">{artifact.origin || 'Bảo tàng TP.HCM'}</span>
          </span>
          <span className={`font-semibold group-hover:translate-x-1 transition-all duration-300 flex items-center gap-0.5 ${
            hoverBlue ? 'text-[#034A7F] group-hover:text-white' : 'text-[#034A7F]'
          }`}>
            Chi tiết &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
