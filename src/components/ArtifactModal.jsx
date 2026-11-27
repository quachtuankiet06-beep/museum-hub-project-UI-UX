import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Volume2,
  Play,
  Pause,
  Clock,
  RotateCcw,
  RotateCw,
  Landmark,
  Info
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import SafeImage from './SafeImage';

export default function ArtifactModal({ artifact, onClose, onNavigateTimeline }) {
  if (!artifact) return null;

  const { audioState, playAudio, toggleAudio } = useMuseum();
  const { isLight } = useTheme();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [audioCurrentTime, setAudioCurrentTime] = useState(74); // 01:14
  const audioTotalDuration = 210; // 03:30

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
      {/* Nền Backdrop */}
      <div
        className={`fixed inset-0 backdrop-blur-md transition-opacity duration-300 ${
          isLight ? 'bg-amber-950/35' : 'bg-stone-950/75'
        }`}
        onClick={onClose}
      />

      {/* Cửa sổ triển lãm nhập vai (Digital Gallery Dialog) */}
      <div 
        data-lenis-prevent="true"
        className="relative w-full max-w-5xl lg:max-w-6xl max-h-[92vh] overflow-y-auto overscroll-contain bg-theme-page border border-theme-border rounded-3xl shadow-2xl z-10 text-theme-ink flex flex-col font-sans transition-all duration-300"
      >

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

          {/* CỘT TRÁI: KHÔNG GIAN HÌNH ẢNH TRƯNG BÀY (Visual Showcase - 6 cột trên LG) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">

            {/* Khung ảnh chính sắc nét (High-res main image) */}
            <div className="relative w-full aspect-[4/5] sm:h-[460px] rounded-2xl overflow-hidden bg-theme-surface-soft border border-theme-border flex items-center justify-center p-3 sm:p-4 group shadow-sm">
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
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-stone-950/80 border border-amber-300/50 text-amber-200 text-xs font-semibold tracking-wider uppercase shadow-lg">
                    <span>Bảo vật Quốc gia</span>
                  </span>
                </div>
              )}

              {/* Nhãn góc nhìn ảnh hiện tại */}
              <div className="absolute bottom-3 left-4 z-10">
                <span className="px-2.5 py-1 rounded-full backdrop-blur-md bg-stone-900/60 text-stone-200 text-xs font-sans font-medium tracking-wider">
                  Góc nhìn #{activeImageIndex + 1}
                </span>
              </div>
            </div>

            {/* DẢI ẢNH THUMBNAIL NGANG (Horizontal Thumbnail Strip) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                  Tư liệu chi tiết ({galleryImages.length} góc nhìn)
                </span>
                <span className="text-xs text-stone-400 font-sans italic">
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
                      }}
                      className={`relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 bg-theme-surface-soft border ${isActive
                          ? 'ring-2 ring-theme-accent ring-offset-2 ring-offset-transparent opacity-100 scale-102 border-transparent shadow-md'
                          : 'opacity-55 hover:opacity-95 border-theme-border hover:border-theme-border-strong'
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

            {/* THIẾT BỊ TAI NGHE THUYẾT MINH AUDIO GUIDE PLAYER */}
            <div className={`rounded-2xl p-5 border shadow-xl space-y-4 transition-colors ${
              isLight
                ? 'bg-theme-surface text-theme-ink border-theme-border-strong'
                : 'bg-stone-900 text-stone-100 border-stone-800'
            }`}>

              {/* Audio Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    isLight ? 'bg-amber-600/15 text-amber-700' : 'bg-amber-400/20 text-amber-300'
                  }`}>
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className={`text-xs font-semibold tracking-wide ${isLight ? 'text-theme-ink-strong' : 'text-stone-100'}`}>
                      Thuyết Minh Giám Tuyển
                    </h5>
                    <p className={`text-xs tracking-wider uppercase font-medium ${isLight ? 'text-theme-muted' : 'text-stone-400'}`}>
                      Audio Guide • Giọng đọc tiêu chuẩn di sản
                    </p>
                  </div>
                </div>

                {/* Nút tốc độ phát */}
                <button
                  onClick={cycleSpeed}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                    isLight
                      ? 'bg-theme-card hover:bg-theme-accent-soft text-theme-ink-strong border border-theme-border'
                      : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
                  }`}
                  title="Thay đổi tốc độ phát"
                >
                  {playbackSpeed}x
                </button>
              </div>

              {/* Thanh tiến trình Waveform & Seek bar tương tác */}
              <div className="space-y-1.5">
                <div
                  onClick={handleSeek}
                  className={`relative h-2 w-full rounded-full cursor-pointer overflow-hidden group ${
                    isLight ? 'bg-theme-border' : 'bg-stone-800'
                  }`}
                  title="Tua âm thanh"
                >
                  <div
                    className={`absolute top-0 bottom-0 left-0 rounded-full transition-all duration-150 ${
                      isLight ? 'bg-gradient-to-r from-amber-600 to-amber-500' : 'bg-gradient-to-r from-amber-400 to-amber-300'
                    }`}
                    style={{
                      width: `${(audioCurrentTime / audioTotalDuration) * 100}%`,
                    }}
                  />
                </div>

                <div className={`flex items-center justify-between text-xs font-medium ${isLight ? 'text-theme-muted' : 'text-stone-400'}`}>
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
                      className={`w-1 rounded-full transition-all duration-300 ${
                        isLight ? 'bg-amber-600/80' : 'bg-amber-400/80'
                      } ${isPlayingThisAudio ? 'animate-pulse' : 'opacity-30'}`}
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
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isLight
                        ? 'bg-theme-card hover:bg-theme-accent-soft text-theme-ink-strong border border-theme-border'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
                    }`}
                    title="Lùi 10 giây"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={handlePlayToggle}
                    className={`w-12 h-12 rounded-full active:scale-95 flex items-center justify-center shadow-lg transition-transform duration-200 ${
                      isLight
                        ? 'bg-theme-accent hover:bg-theme-accent-hover text-white'
                        : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    }`}
                    title={isPlayingThisAudio ? 'Tạm dừng' : 'Bắt đầu nghe'}
                    aria-label={isPlayingThisAudio ? 'Tạm dừng' : 'Bắt đầu nghe'}
                  >
                    {isPlayingThisAudio ? (
                      <Pause className={`w-5 h-5 ${isLight ? 'fill-white' : 'fill-stone-950'}`} />
                    ) : (
                      <Play className={`w-5 h-5 ml-0.5 ${isLight ? 'fill-white' : 'fill-stone-950'}`} />
                    )}
                  </button>

                  <button
                    onClick={() => setAudioCurrentTime(prev => Math.min(audioTotalDuration, prev + 10))}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isLight
                        ? 'bg-theme-card hover:bg-theme-accent-soft text-theme-ink-strong border border-theme-border'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
                    }`}
                    title="Tua 10 giây"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className={`text-xs uppercase tracking-wider font-semibold ${isLight ? 'text-theme-muted' : 'text-stone-400'}`}>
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
                <span className="text-xs uppercase tracking-[0.25em] text-theme-accent-ink font-bold">
                  {artifact.categoryLabel || artifact.topicBranchLabel || 'Di sản văn hóa'}
                </span>
                <span className="text-theme-border-strong">•</span>
                <span className="text-xs text-theme-muted font-sans font-semibold tracking-wider">
                  {artifact.periodYear || artifact.period || 'Thời kỳ lịch sử'}
                </span>
              </div>

              {/* Tên hiện vật */}
              <h2 className="font-extrabold text-3xl sm:text-4xl text-theme-ink-strong leading-tight tracking-tight">
                {artifact.name}
              </h2>

              {/* Tên tiếng Anh in nghiêng */}
              {artifact.nameEn && (
                <div className="italic text-base text-theme-muted mt-1 font-medium">
                  {artifact.nameEn}
                </div>
              )}

              {/* Nơi lưu giữ / Bảo tàng */}
              <div className="flex items-center gap-2 mt-3 text-xs text-theme-ink font-sans">
                <Landmark className="w-4 h-4 text-theme-accent-ink" />
                <span>Nơi lưu giữ: <strong className="text-theme-ink-strong font-bold">{artifact.origin || 'Bảo tàng TP.HCM'}</strong></span>
              </div>

              {/* HỒ SƠ THÔNG SỐ GIÁM TUYỂN (Curator's Dossier Table) */}
              <div className="my-6 border-t border-b border-theme-border py-5">
                <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-sans">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-theme-muted font-bold block mb-0.5">
                      Niên đại tạo tác
                    </span>
                    <strong className="text-theme-ink-strong font-semibold text-xs sm:text-sm">
                      {artifact.periodYear || artifact.period || 'Chưa xác định'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-theme-muted font-bold block mb-0.5">
                      Chất liệu & Kỹ thuật
                    </span>
                    <strong className="text-theme-ink-strong font-semibold text-xs sm:text-sm">
                      {artifact.material || 'Đang cập nhật'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-theme-muted font-bold block mb-0.5">
                      Quy cách / Kích thước
                    </span>
                    <strong className="text-theme-ink-strong font-semibold text-xs sm:text-sm">
                      {artifact.dimensions || 'Tiêu chuẩn bảo tàng'}
                    </strong>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-theme-muted font-bold block mb-0.5">
                      Xuất xứ phát hiện
                    </span>
                    <strong className="text-theme-ink-strong font-semibold text-xs sm:text-sm">
                      {artifact.origin || 'Việt Nam'}
                    </strong>
                  </div>
                </div>
              </div>

              {/* NỘI DUNG LỊCH SỬ & GIÁ TRỊ VĂN HÓA (Generous Line-Height) */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-theme-ink-strong flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-theme-accent-ink" />
                  <span>Ý Nghĩa Lịch Sử & Giá Trị Văn Hóa</span>
                </h4>

                <div className="text-theme-ink font-normal text-sm sm:text-base leading-relaxed sm:leading-loose max-h-52 overflow-y-auto pr-3 space-y-3">
                  <p>
                    {artifact.description ||
                      'Hiện vật quý giá được bảo tồn nghiêm ngặt trong hệ thống bảo tàng Việt Nam, phản ánh sinh động các giai đoạn lịch sử và tinh hoa văn hóa truyền thống.'}
                  </p>
                  {artifact.shortDescription && artifact.shortDescription !== artifact.description && (
                    <p className="text-theme-muted italic text-xs sm:text-sm pt-2 border-t border-theme-border">
                      &ldquo;{artifact.shortDescription}&rdquo;
                    </p>
                  )}
                </div>
              </div>

            </div>

            {/* HÀNH ĐỘNG ĐÁY MODAL (Bottom Actions) */}
            <div className="pt-6 border-t border-theme-border flex flex-col sm:flex-row items-center gap-3">
              {/* Nút Xem Trên Trục Thời Gian */}
              <button
                onClick={() => {
                  onClose();
                  if (onNavigateTimeline) onNavigateTimeline();
                }}
                className="w-full py-3 px-6 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent text-xs font-sans font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <Clock className="w-4 h-4" />
                <span>Xem Trên Trục Thời Gian</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
