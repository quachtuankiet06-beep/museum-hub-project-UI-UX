import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Sparkles,
  Volume2,
  Play,
  Pause,
  Heart,
  Clock,
  RotateCcw,
  RotateCw,
  Compass,
  Landmark,
  Maximize2,
  Info,
  Box,
  Glasses,
  Eye
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from './SafeImage';

export default function ArtifactModal({ artifact, onClose, onNavigateTimeline }) {
  if (!artifact) return null;

  const { favorites, toggleFavorite, audioState, playAudio, toggleAudio } = useMuseum();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [audioCurrentTime, setAudioCurrentTime] = useState(74); // 01:14
  const audioTotalDuration = 210; // 03:30
  const [viewMode, setViewMode] = useState('gallery'); // 'gallery' | '3d_vr'
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  const isFav = favorites.includes(artifact.id);
  const isPlayingThisAudio = audioState.artifact?.id === artifact.id && audioState.isPlaying;

  // Tạo danh sách ảnh thumbnails đảm bảo luôn có ít nhất 3-4 ảnh/góc nhìn phong phú
  const galleryImages = useMemo(() => {
    const rawImages = (artifact.images && artifact.images.length > 0)
      ? artifact.images
      : [artifact.thumbnailImage || artifact.coverImage].filter(Boolean);

    if (rawImages.length >= 3) {
      return rawImages;
    }

    const base = rawImages[0] || '';
    const curatedList = [...rawImages];
    if (curatedList.length < 3 && base) curatedList.push(base);
    if (curatedList.length < 4 && base) curatedList.push(base);
    return curatedList;
  }, [artifact]);

  const currentImage = galleryImages[activeImageIndex] || artifact.thumbnailImage;

  // Giả lập xoay 360 độ mượt mà khi bật chế độ 3D/VR Teaser
  useEffect(() => {
    let animFrame;
    if (viewMode === '3d_vr' && isAutoRotating) {
      const step = () => {
        setRotationAngle(prev => (prev + 0.8) % 360);
        animFrame = requestAnimationFrame(step);
      };
      animFrame = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animFrame);
  }, [viewMode, isAutoRotating]);

  // Giả lập thời gian chạy mượt mà khi bấm phát audio
  useEffect(() => {
    let interval;
    if (isPlayingThisAudio) {
      interval = setInterval(() => {
        setAudioCurrentTime((prev) => (prev >= audioTotalDuration ? 0 : prev + 1));
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlayingThisAudio, playbackSpeed]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    setAudioCurrentTime(Math.floor(ratio * audioTotalDuration));
  };

  const handlePlayToggle = () => {
    if (audioState.artifact?.id === artifact.id) {
      toggleAudio();
    } else {
      playAudio(artifact);
    }
  };

  const cycleSpeed = () => {
    const speeds = [1, 1.25, 1.5];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIdx]);
  };

  // Đóng modal khi nhấn phím Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-fade-in">
      {/* Nền Backdrop hiệu ứng kính đen mờ cao cấp */}
      <div
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Cửa sổ triển lãm nhập vai (Digital Gallery Dialog) */}
      <div className="relative w-full max-w-5xl lg:max-w-6xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] border border-stone-300/80 rounded-3xl shadow-2xl z-10 text-stone-800 flex flex-col font-sans transition-all duration-300">

        {/* Nút Đóng Modal Tối Giản */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/80 border border-stone-200 hover:border-stone-400 hover:bg-stone-900 hover:text-white text-stone-600 flex items-center justify-center transition-all duration-300 shadow-sm"
          title="Đóng cửa sổ"
          aria-label="Đóng cửa sổ"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Layout 2 Cột Rộng Rãi (Generous Two-Column Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10">

          {/* CỘT TRÁI: KHÔNG GIAN HÌNH ẢNH TRƯNG BÀY & 3D/VR (Visual Showcase - 6 cột trên LG) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            
            {/* View Mode Toggle (Ảnh chụp Giám tuyển / 3D-VR Teaser) */}
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-stone-200/70 border border-stone-300/60">
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`px-3.5 py-1 rounded-full text-xs font-sans font-medium transition-all ${
                    viewMode === 'gallery'
                      ? 'bg-stone-900 text-stone-100 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Ảnh Giám Tuyển
                </button>
                <button
                  onClick={() => setViewMode('3d_vr')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-sans font-medium transition-all ${
                    viewMode === '3d_vr'
                      ? 'bg-amber-500 text-stone-950 shadow-xs font-semibold'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Glasses className="w-3.5 h-3.5" />
                  <span>Không Gian 3D / VR</span>
                </button>
              </div>

              {viewMode === '3d_vr' && (
                <button
                  onClick={() => setIsAutoRotating(!isAutoRotating)}
                  className="text-[11px] text-stone-500 hover:text-stone-900 flex items-center gap-1 font-mono"
                >
                  <RotateCw className={`w-3 h-3 ${isAutoRotating ? 'animate-spin' : ''}`} />
                  <span>{isAutoRotating ? 'Dừng xoay' : 'Tự xoay 360°'}</span>
                </button>
              )}
            </div>

            {/* Khung ảnh chính hoặc Không gian 3D/VR Teaser */}
            {viewMode === 'gallery' ? (
              <div className="relative w-full aspect-[4/5] sm:h-[460px] rounded-2xl overflow-hidden bg-[#F2EFE9] border border-stone-200/90 flex items-center justify-center p-3 sm:p-4 group shadow-sm">
                <SafeImage
                  src={currentImage}
                  alt={artifact.name}
                  className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  aspectRatio="h-full w-full"
                  category={artifact.category || 'artifact'}
                />

                {/* Huy hiệu Bảo vật Quốc gia */}
                {artifact.isNationalTreasure && (
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-stone-950/80 border border-amber-300/50 text-amber-200 text-[10px] font-medium tracking-[0.2em] uppercase shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Bảo vật Quốc gia</span>
                    </span>
                  </div>
                )}

                {/* Nhãn góc nhìn ảnh hiện tại */}
                <div className="absolute bottom-3 left-4 z-10">
                  <span className="px-2.5 py-1 rounded-full backdrop-blur-md bg-stone-900/60 text-stone-200 text-[10px] font-sans font-light tracking-wider">
                    Góc nhìn #{activeImageIndex + 1}
                  </span>
                </div>
              </div>
            ) : (
              /* Chế độ 3D/VR Room Teaser */
              <div className="relative w-full aspect-[4/5] sm:h-[460px] rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 flex flex-col items-center justify-center p-6 shadow-2xl relative select-none">
                {/* Spotlight ánh sáng vàng kim bảo tàng */}
                <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-amber-500/15 via-amber-500/5 to-transparent pointer-events-none" />
                
                {/* Bệ trưng bày tròn 3D */}
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center transition-transform"
                    style={{
                      transform: `perspective(800px) rotateY(${rotationAngle}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <img
                      src={currentImage}
                      alt={artifact.name}
                      className="max-w-full max-h-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)] filter brightness-105"
                      onError={(e) => {
                        e.target.src = artifact.thumbnailImage || '';
                      }}
                    />
                  </div>

                  {/* Bục pedestal ánh kim mờ */}
                  <div className="w-56 h-8 rounded-[100%] bg-gradient-to-r from-stone-800 via-amber-500/30 to-stone-800 border-t border-amber-400/40 shadow-[0_15px_30px_rgba(212,175,55,0.15)] -mt-4" />
                </div>

                {/* VR Teaser Overlay Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] font-mono tracking-widest uppercase backdrop-blur-md">
                    <Box className="w-3.5 h-3.5" />
                    <span>3D DIGITAL TWIN • 360°</span>
                  </span>
                </div>

                <div className="absolute bottom-4 inset-x-6 text-center text-[11px] text-stone-400 font-sans">
                  Góc xoay: <span className="font-mono text-amber-300">{Math.round(rotationAngle)}°</span> • Đang quét dữ liệu đo đạc đa chiều Photogrammetry
                </div>
              </div>
            )}

            {/* DẢI ẢNH THUMBNAIL NGANG (Horizontal Thumbnail Strip) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium">
                  Tư liệu chi tiết ({galleryImages.length} góc nhìn)
                </span>
                <span className="text-[10px] text-stone-400 font-sans italic">
                  Chọn ảnh để đổi phối cảnh
                </span>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-1 pt-0.5">
                {galleryImages.map((img, idx) => {
                  const isActive = activeImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveImageIndex(idx);
                        if (viewMode === '3d_vr') setViewMode('gallery');
                      }}
                      className={`relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 bg-[#EAE6DE] border ${
                        isActive
                          ? 'ring-2 ring-stone-900 ring-offset-2 ring-offset-[#FAF8F5] opacity-100 scale-102 border-transparent shadow-md'
                          : 'opacity-50 hover:opacity-90 border-stone-200/80 hover:border-stone-400'
                      }`}
                      title={`Xem góc nhìn ${idx + 1}`}
                    >
                      <img
                        src={img}
                        alt={`Góc nhìn ${idx + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = artifact.thumbnailImage || '';
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* THIẾT BỊ TAI NGHE THUYẾT MINH AUDIO GUIDE PLAYER (Pebblelife / Headset Interface) */}
            <div className="rounded-2xl bg-stone-900 text-stone-100 p-5 border border-stone-800 shadow-xl space-y-4">
              
              {/* Audio Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-stone-100 tracking-wide">
                      Thuyết Minh Giám Tuyển
                    </h5>
                    <p className="text-[10px] text-stone-400 tracking-wider uppercase">
                      Audio Guide • Giọng đọc tiêu chuẩn di sản
                    </p>
                  </div>
                </div>

                {/* Nút tốc độ phát */}
                <button
                  onClick={cycleSpeed}
                  className="px-2.5 py-1 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 text-[11px] font-mono transition-colors"
                  title="Thay đổi tốc độ phát"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Thanh tiến trình Waveform & Seek bar tương tác */}
              <div className="space-y-1.5">
                <div
                  onClick={handleSeek}
                  className="relative h-2 w-full bg-stone-800 rounded-full cursor-pointer overflow-hidden group"
                  title="Tua âm thanh"
                >
                  <div
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-amber-400 to-amber-300 rounded-full transition-all duration-150"
                    style={{
                      width: `${(audioCurrentTime / audioTotalDuration) * 100}%`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
                  <span>{formatTime(audioCurrentTime)}</span>
                  <span>{formatTime(audioTotalDuration)}</span>
                </div>
              </div>

              {/* Controller buttons */}
              <div className="flex items-center justify-between pt-1">
                {/* Sóng âm nhịp điệu Audio Waveform */}
                <div className="flex items-end gap-1 h-4">
                  {[4, 9, 14, 8, 16, 11, 6, 13, 7].map((height, i) => (
                    <span
                      key={i}
                      className={`w-1 bg-amber-400/80 rounded-full transition-all duration-300 ${
                        isPlayingThisAudio
                          ? 'animate-pulse'
                          : 'opacity-30'
                      }`}
                      style={{
                        height: isPlayingThisAudio ? `${(height / 16) * 100}%` : '20%',
                        animationDelay: `${i * 120}ms`,
                      }}
                    />
                  ))}
                </div>

                {/* Nút Play/Pause Nổi Bật & Sang Trọng */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setAudioCurrentTime(prev => Math.max(0, prev - 10))}
                    className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-all"
                    title="Lùi 10 giây"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={handlePlayToggle}
                    className="w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-stone-950 flex items-center justify-center shadow-lg transition-transform duration-200"
                    title={isPlayingThisAudio ? 'Tạm dừng' : 'Bắt đầu nghe'}
                    aria-label={isPlayingThisAudio ? 'Tạm dừng' : 'Bắt đầu nghe'}
                  >
                    {isPlayingThisAudio ? (
                      <Pause className="w-5 h-5 fill-stone-950" />
                    ) : (
                      <Play className="w-5 h-5 fill-stone-950 ml-0.5" />
                    )}
                  </button>

                  <button
                    onClick={() => setAudioCurrentTime(prev => Math.min(audioTotalDuration, prev + 10))}
                    className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-all"
                    title="Tua 10 giây"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                  {isPlayingThisAudio ? 'ĐANG PHÁT' : 'SẴN SÀNG'}
                </div>
              </div>

            </div>

          </div>

          {/* CỘT PHẢI: HỒ SƠ GIÁM TUYỂN & THÔNG TIN LỊCH SỬ (Curatorial Narrative - 6 cột trên LG) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">

            <div>
              {/* Phân loại & Niên đại header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs uppercase tracking-[0.25em] text-amber-800 font-medium">
                  {artifact.categoryLabel || artifact.topicBranchLabel || 'Di sản văn hóa'}
                </span>
                <span className="text-stone-300">•</span>
                <span className="text-xs text-stone-500 font-sans tracking-wider">
                  {artifact.periodYear || artifact.period || 'Thời kỳ lịch sử'}
                </span>
              </div>

              {/* Tên hiện vật Serif danh giá */}
              <h2 className="font-serif font-normal text-3xl sm:text-4xl text-stone-900 leading-tight tracking-tight">
                {artifact.name}
              </h2>

              {/* Tên tiếng Anh in nghiêng */}
              {artifact.nameEn && (
                <div className="font-serif italic text-base text-stone-500 mt-1 font-light">
                  {artifact.nameEn}
                </div>
              )}

              {/* Nơi lưu giữ / Bảo tàng */}
              <div className="flex items-center gap-2 mt-3 text-xs text-stone-600 font-sans">
                <Landmark className="w-4 h-4 text-stone-400" />
                <span>Nơi lưu giữ: <strong>{artifact.origin || 'Bảo tàng TP.HCM'}</strong></span>
              </div>

              {/* HỒ SƠ THÔNG SỐ GIÁM TUYỂN (Curator's Dossier Table) */}
              <div className="my-6 border-t border-b border-stone-200/90 py-5">
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-sans">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone-400 block mb-0.5">
                      Niên đại tạo tác
                    </span>
                    <strong className="text-stone-800 font-medium text-xs sm:text-sm">
                      {artifact.periodYear || artifact.period || 'Chưa xác định'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone-400 block mb-0.5">
                      Chất liệu & Kỹ thuật
                    </span>
                    <strong className="text-stone-800 font-medium text-xs sm:text-sm">
                      {artifact.material || 'Đang cập nhật'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone-400 block mb-0.5">
                      Quy cách / Kích thước
                    </span>
                    <strong className="text-stone-800 font-medium text-xs sm:text-sm">
                      {artifact.dimensions || 'Tiêu chuẩn bảo tàng'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-stone-400 block mb-0.5">
                      Xuất xứ phát hiện
                    </span>
                    <strong className="text-stone-800 font-medium text-xs sm:text-sm">
                      {artifact.origin || 'Việt Nam'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* NỘI DUNG LỊCH SỬ & GIÁ TRỊ VĂN HÓA (Generous Line-Height) */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-stone-900 flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-amber-700" />
                  <span>Ý Nghĩa Lịch Sử & Giá Trị Văn Hóa</span>
                </h4>

                <div className="text-stone-600 font-light text-sm sm:text-base leading-relaxed sm:leading-loose max-h-52 overflow-y-auto pr-3 space-y-3">
                  <p>
                    {artifact.description ||
                      'Hiện vật quý giá được bảo tồn nghiêm ngặt trong hệ thống bảo tàng Việt Nam, phản ánh sinh động các giai đoạn lịch sử và tinh hoa văn hóa truyền thống.'}
                  </p>
                  {artifact.shortDescription && artifact.shortDescription !== artifact.description && (
                    <p className="text-stone-500 italic text-xs sm:text-sm pt-1 border-t border-stone-100">
                      &ldquo;{artifact.shortDescription}&rdquo;
                    </p>
                  )}
                </div>
              </div>

            </div>

            {/* HÀNH ĐỘNG ĐÁY MODAL (Bottom Actions) */}
            <div className="pt-6 border-t border-stone-200/90 flex flex-col sm:flex-row items-center gap-3">
              {/* Nút Xem Trên Trục Thời Gian */}
              <button
                onClick={() => {
                  onClose();
                  if (onNavigateTimeline) onNavigateTimeline();
                }}
                className="w-full sm:flex-1 py-3 px-5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-100 text-xs font-sans font-medium tracking-wide flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Clock className="w-4 h-4 text-amber-300" />
                <span>Xem Trên Trục Thời Gian</span>
              </button>

              {/* Nút Lưu Bảo Vật */}
              <button
                onClick={() => toggleFavorite(artifact.id)}
                className={`w-full sm:w-auto py-3 px-6 rounded-full border text-xs font-sans font-medium tracking-wide flex items-center justify-center gap-2 transition-all ${
                  isFav
                    ? 'bg-rose-50 border-rose-300 text-rose-700'
                    : 'bg-white hover:bg-stone-100 border-stone-300 text-stone-700'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-stone-500'}`} />
                <span>{isFav ? 'Đã Lưu Vào Bộ Sưu Tập' : 'Lưu Vào Bộ Sưu Tập'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
