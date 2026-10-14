import React from 'react';
import { Heart, Sparkles, Volume2, Landmark } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from './SafeImage';

export default function ArtifactCard({ artifact, onClick }) {
  const { favorites, toggleFavorite, playAudio } = useMuseum();
  const isFav = favorites.includes(artifact.id);

  const imageSrc = artifact.thumbnailImage || (artifact.images && artifact.images[0]);

  // Lấy tên bảo tàng rút gọn hoặc xuất xứ trang trọng
  const locationText = artifact.origin || artifact.museumName || 'Bảo tàng Việt Nam';

  return (
    <article
      onClick={() => onClick(artifact)}
      className="group relative flex flex-col cursor-pointer transition-all duration-500"
    >
      {/* Khung ảnh hiện vật tỉ lệ cao (portrait ratio) phong cách bảo tàng nghệ thuật */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F2EFE9] border border-stone-200/80 transition-all duration-500 group-hover:border-stone-400/80 group-hover:shadow-2xl group-hover:shadow-stone-900/10">
        <SafeImage
          src={imageSrc}
          alt={artifact.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aspectRatio="h-full w-full"
          category={artifact.category || 'artifact'}
        />

        {/* Lớp gradient mờ nhẹ tạo chiều sâu cho ảnh */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-30 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none" />

        {/* Huy hiệu Bảo vật Quốc gia - Đẳng cấp, Glassmorphism viền vàng kim tinh tế */}
        {artifact.isNationalTreasure && (
          <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md bg-stone-950/75 border border-amber-300/40 text-amber-200/95 font-sans font-medium text-[10px] tracking-[0.18em] uppercase shadow-md">
              <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
              <span>Bảo vật Quốc gia</span>
            </span>
          </div>
        )}

        {/* Niên đại / Thời kỳ lịch sử lơ lửng góc đáy ảnh */}
        {(artifact.period || artifact.periodYear || artifact.periodLabel) && (
          <div className="absolute bottom-3.5 left-3.5 z-10 pointer-events-none">
            <span className="inline-block px-2.5 py-1 rounded-full backdrop-blur-md bg-stone-900/60 border border-white/10 text-stone-200 text-[11px] font-sans font-light tracking-wide shadow-xs">
              {artifact.periodYear || artifact.period || artifact.periodLabel}
            </span>
          </div>
        )}

        {/* Nút thao tác nhanh lơ lửng góc trên phải */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              playAudio(artifact);
            }}
            className="w-8 h-8 rounded-full backdrop-blur-md bg-stone-900/50 hover:bg-stone-900 text-stone-100 border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
            title="Nghe Audio Guide"
            aria-label="Nghe Audio Guide"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(artifact.id);
            }}
            className={`w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm ${
              isFav
                ? 'bg-rose-500 text-white border-rose-500 shadow-rose-500/20'
                : 'bg-stone-900/50 border-white/20 text-stone-100 hover:bg-stone-900 hover:text-rose-300'
            }`}
            title={isFav ? 'Bỏ lưu' : 'Lưu bảo vật'}
            aria-label={isFav ? 'Bỏ lưu' : 'Lưu bảo vật'}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white text-white' : ''}`} />
          </button>
        </div>
      </div>

      {/* Thông tin hiện vật - Tôn vinh Typography cổ điển và hiện đại */}
      <div className="pt-4 pb-2 px-0.5 flex flex-col flex-1">
        {/* Phân loại / Danh mục */}
        <div className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-stone-400 mb-1 line-clamp-1">
          {artifact.categoryLabel || artifact.material || 'Di sản văn hóa'}
        </div>

        {/* Tên hiện vật Serif sang trọng */}
        <h3 className="font-serif font-normal text-lg sm:text-xl text-stone-900 group-hover:text-amber-900 transition-colors duration-300 line-clamp-2 leading-snug">
          {artifact.name}
        </h3>

        {/* Tên tiếng Anh in nghiêng nếu có */}
        {artifact.nameEn && (
          <p className="font-serif italic text-xs text-stone-400 line-clamp-1 mt-0.5 font-light">
            {artifact.nameEn}
          </p>
        )}

        {/* Nơi lưu giữ & Xuất xứ thanh lịch */}
        <div className="mt-3 pt-2.5 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-500">
          <span className="flex items-center gap-1.5 truncate max-w-[85%] font-sans font-light">
            <Landmark className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            <span className="truncate">{locationText}</span>
          </span>
          <span className="text-[11px] font-serif italic text-stone-400 group-hover:text-stone-700 transition-colors shrink-0">
            Chiêm ngưỡng
          </span>
        </div>
      </div>
    </article>
  );
}
