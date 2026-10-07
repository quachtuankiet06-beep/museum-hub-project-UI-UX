import React, { useState } from 'react';
import { X, Sparkles, Volume2, Play, Pause, Heart, Clock, Compass, Maximize2 } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from './SafeImage';

export default function ArtifactModal({ artifact, onClose, onNavigateTimeline }) {
  if (!artifact) return null;

  const { favorites, toggleFavorite, audioState, playAudio, toggleAudio } = useMuseum();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const isFav = favorites.includes(artifact.id);

  const isCurrentAudio = audioState.artifact?.id === artifact.id && audioState.isPlaying;

  const imageList = (artifact.images && artifact.images.length > 0) 
    ? artifact.images 
    : [artifact.thumbnailImage].filter(Boolean);
  const currentImage = imageList[activeImageIndex] || artifact.thumbnailImage;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Dialog Box */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white border border-[#E2DED5] rounded-3xl shadow-2xl z-10 text-[#242424] flex flex-col">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E2DED5] hover:bg-[#EAE5DC] text-[#353535] flex items-center justify-center transition-all shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">

          {/* Left Column: Visual Showcase */}
          <div className="flex flex-col gap-4">
            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#FAF8F5] border border-[#E2DED5] flex items-center justify-center">
              <SafeImage
                src={currentImage}
                alt={artifact.name}
                className="w-full h-full p-2"
                aspectRatio="h-full w-full"
                category={artifact.category || 'artifact'}
              />
              {artifact.isNationalTreasure && (
                <div className="absolute top-3 left-3 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-white font-semibold text-xs uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span>Bảo vật Quốc gia</span>
                  </span>
                </div>
              )}
            </div>

            {/* Gallery Thumbnails if multiple images */}
            {artifact.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {artifact.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                      activeImageIndex === idx ? 'border-[#034A7F] shadow-sm scale-105' : 'border-[#E2DED5] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Audio Guide Interactive Widget */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#034A7F]/20 flex items-center gap-4 shadow-sm">
              <button
                onClick={() => {
                  if (audioState.artifact?.id === artifact.id) {
                    toggleAudio();
                  } else {
                    playAudio(artifact);
                  }
                }}
                className="w-12 h-12 rounded-full bg-[#034A7F] text-white flex items-center justify-center flex-shrink-0 shadow-md hover:brightness-110 active:scale-95 transition-all"
              >
                {isCurrentAudio ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[#034A7F] flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#034A7F]" />
                  <span>Thuyết Minh Tự Động (Audio Guide)</span>
                </div>
                <div className="text-[11px] text-[#666666] mt-0.5">
                  Tư liệu di sản Việt Nam • 2 phút 45 giây
                </div>
                {/* Animated soundwaves */}
                <div className="flex items-end gap-1 h-3 mt-2">
                  <span className={`w-1 bg-[#034A7F] rounded-full ${isCurrentAudio ? 'animate-eq-1' : 'h-1'}`} />
                  <span className={`w-1 bg-[#034A7F] rounded-full ${isCurrentAudio ? 'animate-eq-2' : 'h-2'}`} />
                  <span className={`w-1 bg-[#034A7F] rounded-full ${isCurrentAudio ? 'animate-eq-3' : 'h-1'}`} />
                  <span className={`w-1 bg-[#034A7F] rounded-full ${isCurrentAudio ? 'animate-eq-4' : 'h-2.5'}`} />
                  <span className={`w-1 bg-[#034A7F] rounded-full ${isCurrentAudio ? 'animate-eq-5' : 'h-1'}`} />
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Narrative & Specifications */}
          <div className="flex flex-col">
            <div className="text-xs font-bold text-[#034A7F] uppercase tracking-wider">
              {artifact.periodLabel}
            </div>

            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F] mt-1">
              {artifact.name}
            </h2>

            <div className="text-sm italic text-[#666666] font-serif mb-4">
              {artifact.nameEn}
            </div>

            {/* Spec Matrix Table */}
            <div className="grid grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E2DED5] text-xs mb-5">
              <div>
                <span className="text-[#666666] block">Niên đại:</span>
                <strong className="text-[#242424] font-semibold">{artifact.periodYear}</strong>
              </div>
              <div>
                <span className="text-[#666666] block">Chất liệu:</span>
                <strong className="text-[#242424] font-semibold">{artifact.material}</strong>
              </div>
              <div>
                <span className="text-[#666666] block">Kích thước:</span>
                <strong className="text-[#242424] font-semibold">{artifact.dimensions}</strong>
              </div>
              <div>
                <span className="text-[#666666] block">Nơi phát hiện:</span>
                <strong className="text-[#242424] font-semibold">{artifact.origin}</strong>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#034A7F]">
                Ý Nghĩa Lịch Sử & Giá Trị Văn Hóa
              </h4>
              <p className="text-sm text-[#444444] leading-relaxed max-h-48 overflow-y-auto pr-1">
                {artifact.description}
              </p>
            </div>

            {/* Modal Bottom Actions */}
            <div className="mt-auto pt-4 border-t border-[#E2DED5] flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onNavigateTimeline();
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#FAF8F5] hover:bg-[#EAE5DC] border border-[#E2DED5] text-[#353535] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Clock className="w-4 h-4 text-[#034A7F]" />
                <span>Xem Trên Trục Thời Gian</span>
              </button>

              <button
                onClick={() => toggleFavorite(artifact.id)}
                className={`py-2.5 px-5 rounded-full border text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm ${
                  isFav
                    ? 'bg-rose-50 border-rose-400 text-rose-600'
                    : 'bg-white border-[#E2DED5] text-[#034A7F] hover:bg-[#FAF8F5]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isFav ? 'Đã Lưu' : 'Lưu Bảo Vật'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
