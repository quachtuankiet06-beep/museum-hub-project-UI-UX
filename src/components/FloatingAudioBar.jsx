import React, { useState, useEffect } from 'react';
import { Play, Pause, X, RotateCcw, RotateCw, Volume2, ChevronDown } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function FloatingAudioBar() {
  const { audioState, toggleAudio, closeAudio, setSelectedArtifact } = useMuseum();
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(45);
  const totalDuration = 165; // 02:45

  useEffect(() => {
    if (!audioState.artifact || !audioState.isPlaying) return;
    const timer = setInterval(() => {
      setCurrentTime((prev) => (prev + 1 >= totalDuration ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [audioState.artifact, audioState.isPlaying]);

  if (!audioState.artifact) return null;

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progressPct = Math.min(100, Math.max(0, (currentTime / totalDuration) * 100));

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-6 sm:right-6 z-40 select-none animate-fade-in">
      {!isExpanded ? (
        /* TRẠNG THÁI THU GỌN Ở GÓC PHẢI: Nhấn vào để mở bảng điều khiển tua/dừng/tắt */
        <div
          onClick={() => setIsExpanded(true)}
          className="group flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-theme-card/95 backdrop-blur-xl border border-theme-accent/50 shadow-[0_8px_28px_rgba(0,0,0,0.28)] cursor-pointer hover:border-theme-accent hover:scale-105 transition-all max-w-[240px]"
          title="Nhấn để mở trình điều khiển thuyết minh"
        >
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-theme-accent shrink-0 bg-theme-page">
            <img
              src={audioState.artifact.thumbnailImage || audioState.artifact.images?.[0]}
              alt={audioState.artifact.name}
              className={`w-full h-full object-cover ${audioState.isPlaying ? 'animate-spin' : ''}`}
              style={audioState.isPlaying ? { animationDuration: '12s' } : undefined}
            />
            <span className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <Volume2 className="w-3.5 h-3.5 text-white drop-shadow" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-theme-ink-strong truncate">
              {audioState.artifact.name}
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-theme-accent-ink font-semibold">
              <span>{audioState.isPlaying ? 'Đang thuyết minh' : 'Đang tạm dừng'}</span>
              <div className="flex items-end gap-0.5 h-2.5">
                <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-1' : 'h-1'}`} />
                <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-2' : 'h-2'}`} />
                <span className={`w-0.5 bg-theme-accent rounded-full ${audioState.isPlaying ? 'animate-eq-3' : 'h-1'}`} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TRẠNG THÁI MỞ RỘNG: Đầy đủ nút tua, dừng, mở chi tiết, tắt */
        <div className="w-72 sm:w-80 rounded-2xl bg-theme-card/95 backdrop-blur-xl border border-theme-accent/45 shadow-2xl p-4 space-y-3.5">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div
              onClick={() => setSelectedArtifact(audioState.artifact)}
              className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer group"
              title="Xem hồ sơ hiện vật"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-theme-accent/40 shrink-0 bg-theme-page">
                <img
                  src={audioState.artifact.thumbnailImage || audioState.artifact.images?.[0]}
                  alt={audioState.artifact.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h5 className="text-xs font-bold text-theme-ink-strong truncate group-hover:text-theme-accent-ink transition-colors">
                  {audioState.artifact.name}
                </h5>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-theme-accent-ink">
                  Thuyết minh Audio Guide
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="p-1.5 rounded-full text-theme-muted hover:text-theme-ink-strong hover:bg-theme-surface transition-colors cursor-pointer"
                title="Thu gọn xuống góc"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={closeAudio}
                className="p-1.5 rounded-full text-theme-muted hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                title="Tắt thuyết minh"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Thanh tiến trình có thể nhấn để tua */}
          <div className="space-y-1">
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                setCurrentTime(Math.round(ratio * totalDuration));
              }}
              className="h-2 w-full rounded-full bg-theme-surface border border-theme-border cursor-pointer overflow-hidden"
              title="Nhấn để tua"
            >
              <div
                className="h-full rounded-full bg-theme-accent transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-theme-muted">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalDuration)}</span>
            </div>
          </div>

          {/* Hàng nút điều khiển: Tua lùi 10s | Phát/Dừng | Tua tới 10s | Tắt */}
          <div className="flex items-center justify-center gap-3 pt-0.5">
            <button
              type="button"
              onClick={() => setCurrentTime((prev) => Math.max(0, prev - 10))}
              className="px-2.5 py-1.5 rounded-full bg-theme-surface hover:bg-theme-accent-soft border border-theme-border text-theme-ink-strong text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              title="Tua lùi 10 giây"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>10s</span>
            </button>

            <button
              type="button"
              onClick={toggleAudio}
              className="w-10 h-10 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent flex items-center justify-center shadow-md active:scale-95 transition-all cursor-pointer"
              title={audioState.isPlaying ? 'Tạm dừng' : 'Tiếp tục nghe'}
            >
              {audioState.isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCurrentTime((prev) => Math.min(totalDuration, prev + 10))}
              className="px-2.5 py-1.5 rounded-full bg-theme-surface hover:bg-theme-accent-soft border border-theme-border text-theme-ink-strong text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              title="Tua tới 10 giây"
            >
              <span>10s</span>
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
