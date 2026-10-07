import React from 'react';
import { Heart, Sparkles, MapPin, Volume2 } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from './SafeImage';

export default function ArtifactCard({ artifact, onClick }) {
  const { favorites, toggleFavorite, playAudio } = useMuseum();
  const isFav = favorites.includes(artifact.id);

  const imageSrc = artifact.thumbnailImage || (artifact.images && artifact.images[0]);

  return (
    <div
      onClick={() => onClick(artifact)}
      className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-[#034A7F] overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#034A7F]/10"
    >
      {/* Thumbnail wrap với SafeImage fallback */}
      <div className="relative h-60 overflow-hidden bg-slate-100">
        <SafeImage
          src={imageSrc}
          alt={artifact.name}
          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
          aspectRatio="h-full w-full"
          category={artifact.category || 'artifact'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity pointer-events-none" />

        {/* National Treasure Badge */}
        {artifact.isNationalTreasure && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/95 text-white font-semibold text-[10px] uppercase tracking-wider backdrop-blur-md shadow-sm">
              <Sparkles className="w-3 h-3 text-white" />
              <span>Bảo vật Quốc gia</span>
            </span>
          </div>
        )}

        {/* Floating pill badge on image bottom */}
        {(artifact.period || artifact.periodYear || artifact.periodLabel) && (
          <div className="absolute bottom-3 left-3 z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-medium tracking-wide">
              {artifact.period || artifact.periodYear || artifact.periodLabel}
            </span>
          </div>
        )}

        {/* Action Buttons: Audio and Favorite */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playAudio(artifact);
            }}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#034A7F] text-[#034A7F] hover:text-white backdrop-blur-md border border-slate-200 flex items-center justify-center transition-all shadow-sm"
            title="Nghe Audio Guide"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(artifact.id);
            }}
            className={`w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all shadow-sm ${
              isFav
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:text-rose-500'
            }`}
            title={isFav ? 'Bỏ lưu' : 'Lưu bảo vật'}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="text-[11px] font-semibold text-[#034A7F] uppercase tracking-wider mb-1 line-clamp-1">
          {artifact.categoryLabel || artifact.topicBranch || 'Hiện vật'}
        </div>

        <h3 className="font-serif font-bold text-[#213547] text-base group-hover:text-[#034A7F] transition-colors line-clamp-1 mb-1.5">
          {artifact.name}
        </h3>

        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
          {artifact.shortDescription || artifact.description}
        </p>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1 truncate max-w-[70%]">
            <MapPin className="w-3.5 h-3.5 text-[#034A7F] shrink-0" />
            <span className="truncate">{artifact.origin || 'Bảo tàng TP.HCM'}</span>
          </span>
          <span className="text-[#034A7F] font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
            Chi tiết &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
