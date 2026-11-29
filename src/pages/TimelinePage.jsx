import React, { useState, useMemo, useRef, useEffect, useLayoutEffect } from 'react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import SafeImage from '../components/SafeImage';
import backgroundHeaderTimeline from '../assets/background_header_timeline_module.jpg';
import {
  MASTER_ERAS,
  enrichTimelineArtifacts,
} from '../utils/timelineUtils';

function ArrowButton({ dir, onClick, label, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`shrink-0 flex items-center justify-center rounded-full border-2 border-theme-border-strong bg-theme-card text-theme-ink-strong shadow-md
        transition-all duration-200 hover:bg-theme-accent hover:border-theme-accent hover:text-theme-on-accent active:scale-95
        outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/50 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-1/2 h-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {dir === 'prev' ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

function TaskbarItem({ active, onClick, title, subtitle, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={subtitle ? `${title}, ${subtitle}` : title}
      aria-current={active ? 'true' : undefined}
      className={`group relative z-10 flex h-[var(--item)] w-[var(--item)] items-center justify-center rounded-2xl text-sm font-bold
        transition-colors duration-300 outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/50
        ${active ? 'bg-transparent text-theme-on-accent' : 'bg-theme-surface text-theme-ink-strong hover:bg-theme-accent-soft'}`}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute left-full top-1/2 ml-4 -translate-y-1/2 whitespace-nowrap rounded-xl bg-theme-card border border-theme-border px-3 py-2 text-left text-xs font-semibold text-theme-ink-strong opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {title}
        {subtitle && <span className="mt-0.5 block text-[11px] font-normal text-theme-muted">{subtitle}</span>}
      </span>
    </button>
  );
}

export default function TimelinePage({ navigate }) {
  const { artifacts, museums, exhibitions } = useMuseum();
  const { isLight: isLightMode } = useTheme();

  const [activeEraId, setActiveEraId] = useState(null);
  const [displayIndex, setDisplayIndex] = useState(-1);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [tone, setTone] = useState('dark');

  // Overlay typing (tên + meta trên ảnh)
  const [overlayName, setOverlayName] = useState('');
  const [overlayMeta, setOverlayMeta] = useState('');
  const [showReadMore, setShowReadMore] = useState(false);

  // Panel chi tiết typing
  const [typedName, setTypedName] = useState('');
  const [typedSpecs, setTypedSpecs] = useState({ period: '', material: '', size: '', place: '' });
  const [typedDesc, setTypedDesc] = useState('');

  const timersRef = useRef([]);
  const overlayTimersRef = useRef([]);
  const wheelLockRef = useRef(0);
  const touchRef = useRef(null);
  const frameRef = useRef(null);
  const chipBarRef = useRef(null);
  const chipRefs = useRef({});
  const [chipSlider, setChipSlider] = useState({ left: 0, width: 0, ready: false });

  const allTimelineArtifacts = useMemo(() => {
    return enrichTimelineArtifacts(artifacts, museums, exhibitions);
  }, [artifacts, museums, exhibitions]);

  const eraCounts = useMemo(() => {
    const counts = {};
    MASTER_ERAS.forEach((era) => {
      counts[era.id] = allTimelineArtifacts.filter((a) => a.eraId === era.id).length;
    });
    return counts;
  }, [allTimelineArtifacts]);

  const activeEra = useMemo(() => {
    return MASTER_ERAS.find((e) => e.id === activeEraId) || null;
  }, [activeEraId]);

  const activeEraIndex = useMemo(() => {
    return Math.max(0, MASTER_ERAS.findIndex((e) => e.id === activeEraId));
  }, [activeEraId]);

  const eraArtifacts = useMemo(() => {
    if (!activeEraId) return [];
    return allTimelineArtifacts
      .filter((a) => a.eraId === activeEraId)
      .sort((a, b) => a.approxYear - b.approxYear);
  }, [allTimelineArtifacts, activeEraId]);

  const currentArtifact = displayIndex >= 0 ? eraArtifacts[displayIndex] : null;
  const currentImageSrc = currentArtifact
    ? currentArtifact.thumbnailImage || (currentArtifact.images && currentArtifact.images[0])
    : null;

  const clearAllTimers = () => {
    timersRef.current.forEach(clearInterval);
    timersRef.current = [];
  };

  const clearOverlayTimers = () => {
    overlayTimersRef.current.forEach(clearInterval);
    overlayTimersRef.current = [];
  };

  const typeText = (fullText, setter, speed = 28, timerBucket = timersRef) => {
    return new Promise((resolve) => {
      let i = 0;
      setter('');
      const timer = setInterval(() => {
        i += 1;
        setter(fullText.slice(0, i));
        if (i >= fullText.length) {
          clearInterval(timer);
          resolve();
        }
      }, speed);
      timerBucket.current.push(timer);
    });
  };

  const getMuseumName = (artifact) => {
    if (!artifact) return '—';
    if (artifact.museumName && artifact.museumName !== 'Bảo tàng') return artifact.museumName;
    if (artifact.museumShortName && artifact.museumShortName !== 'Bảo tàng') return artifact.museumShortName;
    if (artifact.museumId && museums?.length) {
      const found = museums.find((m) => m.id === artifact.museumId || m.slug === artifact.museumId);
      if (found) return found.name || found.shortName || '—';
    }
    if (artifact.museum?.name) return artifact.museum.name;
    if (artifact.museum?.shortName) return artifact.museum.shortName;
    if (artifact.origin && artifact.origin !== 'Bảo tàng') return artifact.origin;
    return '—';
  };

  // Về homepage khi bấm "Trục thời gian" trên navigator
  useEffect(() => {
    const goHome = () => {
      setActiveEraId(null);
      setDisplayIndex(-1);
      setIsDetailOpen(false);
      setShowReadMore(false);
      setOverlayName('');
      setOverlayMeta('');
    };
    window.addEventListener('timeline-go-home', goHome);
    return () => window.removeEventListener('timeline-go-home', goHome);
  }, []);

  const updateChipSlider = () => {
    const bar = chipBarRef.current;
    const el = chipRefs.current[displayIndex];
    if (!bar || !el) {
      setChipSlider((s) => ({ ...s, ready: false }));
      return;
    }
    setChipSlider({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updateChipSlider();
  }, [displayIndex, activeEraId, eraArtifacts.length]);

  useEffect(() => {
    const bar = chipBarRef.current;
    if (!bar) return;
    const onScroll = () => updateChipSlider();
    bar.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateChipSlider);
    return () => {
      bar.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateChipSlider);
    };
  }, [displayIndex, activeEraId]);

  useEffect(() => {
    setTone('dark');
    if (!currentImageSrc) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const fw = frameRef.current?.clientWidth || 4;
        const fh = frameRef.current?.clientHeight || 3;
        const W = 80;
        const H = Math.max(24, Math.round((W * fh) / fw));
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        const sy = Math.floor(H * 0.5);
        const data = ctx.getImageData(0, sy, Math.floor(W * 0.6), H - sy).data;
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        }
        const avg = sum / (data.length / 4);
        if (!cancelled) setTone(avg > 0.6 ? 'light' : 'dark');
      } catch (err) {
        /* keep dark */
      }
    };
    img.src = currentImageSrc;
    return () => {
      cancelled = true;
    };
  }, [currentImageSrc]);

  // Typing trên ảnh: tên → meta → nút Đọc thêm (fade L→R)
  useEffect(() => {
    clearOverlayTimers();
    setOverlayName('');
    setOverlayMeta('');
    setShowReadMore(false);

    if (displayIndex < 0 || !currentArtifact) return;

    const name = currentArtifact.name || '';
    const metaParts = [
      `Hiện vật ${displayIndex + 1}/${eraArtifacts.length}`,
      currentArtifact.period || currentArtifact.approxYear || null,
    ].filter(Boolean);
    const meta = metaParts.join(' • ');

    const run = async () => {
      await typeText(name, setOverlayName, 36, overlayTimersRef);
      await typeText(meta, setOverlayMeta, 28, overlayTimersRef);
      setShowReadMore(true);
    };

    const delay = setTimeout(run, 80);
    overlayTimersRef.current.push(delay);
    return () => clearOverlayTimers();
  }, [displayIndex, currentArtifact]);

  // Typing trong panel chi tiết
  useEffect(() => {
    clearAllTimers();
    setTypedName('');
    setTypedSpecs({ period: '', material: '', size: '', place: '' });
    setTypedDesc('');

    if (!isDetailOpen || displayIndex < 0 || !currentArtifact) return;

    const run = async () => {
      await typeText(currentArtifact.name || '', setTypedName, 32);
      await Promise.all([
        typeText(currentArtifact.period || currentArtifact.approxYear || '—', (v) =>
          setTypedSpecs((s) => ({ ...s, period: v })), 24),
        typeText(currentArtifact.material || currentArtifact.materials || '—', (v) =>
          setTypedSpecs((s) => ({ ...s, material: v })), 24),
        typeText(currentArtifact.dimensions || currentArtifact.size || '—', (v) =>
          setTypedSpecs((s) => ({ ...s, size: v })), 24),
        typeText(getMuseumName(currentArtifact), (v) =>
          setTypedSpecs((s) => ({ ...s, place: v })), 24),
      ]);
      const desc =
        currentArtifact.description ||
        currentArtifact.shortDescription ||
        currentArtifact.historicalSignificance ||
        'Đang cập nhật thông tin.';
      await typeText(desc, setTypedDesc, 18);
    };

    const delay = setTimeout(run, 280);
    timersRef.current.push(delay);
    return () => clearAllTimers();
  }, [displayIndex, currentArtifact, isDetailOpen]);

  useEffect(() => {
    setDisplayIndex(-1);
    setIsDetailOpen(false);
    setShowReadMore(false);
  }, [activeEraId]);

  useEffect(() => {
    const bar = chipBarRef.current;
    const el = chipRefs.current[displayIndex];
    if (!bar || !el) return;

    bar.scrollTo({
      left: el.offsetLeft - bar.clientWidth / 2 + el.offsetWidth / 2,
      behavior: 'smooth',
    });

    const t1 = setTimeout(updateChipSlider, 50);
    const t2 = setTimeout(updateChipSlider, 320);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [displayIndex, activeEraId]);

  const handleSelectEra = (eraId) => setActiveEraId(eraId);

  const handleBackToHome = () => {
    setActiveEraId(null);
    setDisplayIndex(-1);
    setIsDetailOpen(false);
  };

  const goTo = (index) => {
    const clamped = Math.max(-1, Math.min(index, eraArtifacts.length - 1));
    if (clamped === displayIndex) return;
    setDisplayIndex(clamped);
    setIsDetailOpen(false);
  };

  const goNext = () => {
    if (displayIndex >= eraArtifacts.length - 1) return;
    setDisplayIndex(displayIndex + 1);
    setIsDetailOpen(false);
  };

  const goPrev = () => {
    if (displayIndex <= -1) return;
    setDisplayIndex(displayIndex - 1);
    setIsDetailOpen(false);
  };

  useEffect(() => {
    if (!activeEraId) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'Escape') setIsDetailOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEraId, displayIndex, eraArtifacts.length]);

  const handleWheel = (e) => {
    if (isDetailOpen || Math.abs(e.deltaY) < 20) return;
    if (e.target.closest && e.target.closest('[data-no-wheel]')) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 800) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) goNext();
    else goPrev();
  };

  const handleTouchStart = (e) => {
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchRef.current || isDetailOpen) return;
    const dx = e.changedTouches[0].clientX - touchRef.current.x;
    const dy = e.changedTouches[0].clientY - touchRef.current.y;
    touchRef.current = null;
    const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(delta) < 50) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const showPrev = displayIndex > -1;
  const showNext = displayIndex < eraArtifacts.length - 1;

  const isLight = tone === 'light';
  const textMain = isLight
    ? 'text-[#222] [text-shadow:0_1px_10px_rgba(255,255,255,0.55)]'
    : 'text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]';
  const textSub = isLight ? 'text-[#222]/80' : 'text-white/85';
  const scrim = isLight ? 'from-white/80 via-white/30 to-transparent' : 'from-black/75 via-black/30 to-transparent';
  const readBtn = isLight
    ? 'bg-[#222] text-white hover:bg-black'
    : 'bg-white text-[#222] hover:bg-[#F0EEE8]';

  return (
    <div className="bg-theme-page text-theme-ink min-h-screen relative overflow-hidden transition-colors duration-300">

      {/* ===================== TRANG ĐẦU ===================== */}
      {!activeEraId && (
        <section className="relative flex min-h-screen w-full flex-col overflow-hidden">
          <img
            src={backgroundHeaderTimeline}
            alt="Dòng chảy di sản"
            className={`absolute inset-0 h-full w-full object-cover ${isLightMode ? 'brightness-105' : ''}`}
          />
          <div className={`absolute inset-0 bg-gradient-to-b transition-colors duration-300 ${
            isLightMode
              ? 'from-black/25 via-black/10 to-black/35'
              : 'from-black/50 via-black/25 to-black/55'
          }`} />

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-8 pt-28 text-center sm:px-10">
            <h1 className="font-extrabold uppercase text-white text-3xl sm:text-5xl lg:text-7xl leading-[1.35] sm:leading-[1.32] lg:leading-[1.28] tracking-wider drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] text-balance">
              Dòng chảy<br />di sản ngàn năm
            </h1>
            <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] text-pretty">
              Hành trình du hành qua 5 kỷ nguyên hào hùng của dân tộc Việt Nam, kết nối trọn vẹn kho tàng bảo vật và chứng tích lịch sử từ các bảo tàng hàng đầu.
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-center px-3 pb-6 sm:px-6">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
              Chọn kỷ nguyên khám phá
            </p>
            <nav
              aria-label="Chọn kỷ nguyên khám phá"
              className={`flex w-full max-w-6xl gap-1.5 overflow-x-auto no-scrollbar rounded-3xl border p-2 shadow-2xl backdrop-blur-xl transition-colors ${
                isLightMode
                  ? 'border-theme-border bg-white/85'
                  : 'border-white/25 bg-slate-900/45'
              }`}
            >
              {MASTER_ERAS.map((era) => {
                const count = eraCounts[era.id] || 0;
                return (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => handleSelectEra(era.id)}
                    className={`group relative flex h-[76px] min-w-[170px] flex-1 items-center gap-3 rounded-2xl px-3 pb-2.5 text-left
                      transition-colors duration-200 outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/50 ${
                        isLightMode ? 'hover:bg-theme-accent-soft/80' : 'hover:bg-white/20'
                      }`}
                  >
                    <span className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold shadow ${
                      isLightMode
                        ? 'bg-theme-accent-soft text-theme-accent-ink border border-theme-accent/30'
                        : 'bg-white text-[#222]'
                    }`}>
                      0{era.order}
                      <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-theme-accent px-1 text-[10px] font-bold text-theme-on-accent">
                        {count}
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-sm font-semibold leading-snug line-clamp-2 ${
                        isLightMode ? 'text-theme-ink-strong' : 'text-white'
                      }`}>{era.name}</span>
                      <span className={`block truncate text-[11px] ${
                        isLightMode ? 'text-theme-muted' : 'text-white/75'
                      }`}>{era.timeRange}</span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </section>
      )}

      {/* ===================== TRANG KỶ NGUYÊN ===================== */}
      {activeEraId && activeEra && (
        <div
          className="relative h-screen overflow-hidden bg-theme-page px-3 pb-3 pt-24 sm:px-6 sm:pb-5 transition-colors duration-300"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative flex h-full gap-3 sm:gap-4">

            {/* Taskbar dọc – NGOÀI khung */}
            <aside className="shrink-0 flex items-center self-center z-40">
              <nav
                aria-label="Chọn kỷ nguyên"
                className="flex flex-col items-center gap-2 rounded-[28px] border border-theme-border bg-theme-page p-2 shadow-lg backdrop-blur [--item:2.75rem] sm:[--item:3rem]"
              >
                <TaskbarItem onClick={handleBackToHome} title="Trang chủ Trục thời gian" subtitle="Chọn lại kỷ nguyên">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11l9-8 9 8" />
                    <path d="M5 10v10h5v-6h4v6h5V10" />
                  </svg>
                </TaskbarItem>

                <div className="h-px w-8 bg-theme-border" />

                <div className="relative flex flex-col items-center gap-2" style={{ '--idx': activeEraIndex }}>
                  <span className="absolute bottom-4 top-4 left-1/2 w-px -translate-x-1/2 bg-theme-border-strong" />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 z-0 h-[var(--item)] w-[var(--item)] rounded-2xl bg-theme-accent shadow-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: 'translateY(calc(var(--idx) * (var(--item) + 0.5rem)))' }}
                  />
                  {MASTER_ERAS.map((era) => (
                    <TaskbarItem
                      key={era.id}
                      active={era.id === activeEraId}
                      onClick={() => handleSelectEra(era.id)}
                      title={`0${era.order}. ${era.name}`}
                      subtitle={`${era.timeRange} • ${eraCounts[era.id] || 0} hiện vật`}
                    >
                      0{era.order}
                    </TaskbarItem>
                  ))}
                </div>
              </nav>
            </aside>

            {/* Khung bo góc */}
            <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[2rem] border border-theme-border bg-theme-surface sm:rounded-[2.5rem] transition-colors duration-300">

              <div className="flex min-h-0 flex-1 items-stretch gap-2 px-3 pb-2 pt-4 sm:px-6 lg:gap-5">

                <div className="hidden md:flex w-14 lg:w-16 shrink-0 items-center justify-center">
                  {showPrev && (
                    <ArrowButton dir="prev" onClick={goPrev} label="Slide trước" className="h-12 w-12 lg:h-14 lg:w-14" />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center">

                  {/* Sơ lược kỷ nguyên */}
                  {displayIndex === -1 && (
                    <div
                      key={activeEra.id}
                      className="w-full max-w-2xl px-2 text-center text-theme-ink-strong animate-soft-in"
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                        <span className="rounded-full border-2 border-theme-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-theme-accent-ink">
                          Kỷ nguyên 0{activeEra.order} / 05
                        </span>
                        <span className="rounded-full border border-theme-border-strong px-3 py-1 text-[11px] font-bold text-theme-muted">
                          {activeEra.timeRange}
                        </span>
                      </div>

                      <h1 className="mb-2.5 text-2xl font-bold uppercase leading-[1.38] tracking-wide sm:text-4xl sm:leading-[1.35] lg:text-[2.65rem] lg:leading-[1.32] text-balance">
                        {activeEra.name}
                      </h1>

                      {activeEra.nameEn && (
                        <p className="mb-4 font-serif text-sm italic text-theme-muted sm:text-base">
                          {activeEra.nameEn}
                        </p>
                      )}

                      {activeEra.quote && (
                        <div className="mx-auto mb-4 max-w-xl rounded-2xl border-l-4 border-theme-accent bg-theme-page px-4 py-3 text-left sm:px-5 sm:py-4">
                          <p className="font-serif text-sm italic leading-relaxed sm:text-[15px] text-theme-ink">
                            “{activeEra.quote}”
                          </p>
                        </div>
                      )}

                      <p className="mx-auto max-w-xl text-sm leading-relaxed text-theme-muted line-clamp-5 sm:text-[15px]">
                        {activeEra.summary}
                      </p>

                      {eraArtifacts.length > 0 && (
                        <button
                          type="button"
                          onClick={goNext}
                          className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-theme-accent px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-theme-accent-ink transition-colors hover:bg-theme-accent hover:text-theme-on-accent"
                        >
                          Khám phá các hiện vật
                          <span aria-hidden="true">›</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Hiện vật */}
                  {displayIndex >= 0 && currentArtifact && (
                    <div
                      key={currentArtifact.id}
                      ref={frameRef}
                      className={`relative h-full max-h-[min(620px,calc(100vh-220px))] w-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl ${
                        isLightMode
                          ? 'bg-theme-card border border-theme-border flex flex-col'
                          : 'bg-[#222]'
                      }`}
                    >
                      {isLightMode ? (
                        <>
                          <div className="relative flex-1 min-h-0 overflow-hidden bg-theme-surface-soft">
                            {currentImageSrc && (
                              <img
                                src={currentImageSrc}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-35 saturate-125 pointer-events-none"
                              />
                            )}
                            <SafeImage
                              src={currentImageSrc}
                              alt={currentArtifact.name}
                              objectFit="contain"
                              className="relative w-full h-full p-4 sm:p-6"
                              imgClassName="shadow-[0_14px_35px_rgba(28,32,36,0.16)] ring-1 ring-black/10"
                            />
                            {currentArtifact.isNationalTreasure && (
                              <span className="absolute top-4 left-4 inline-block rounded-full bg-theme-accent px-3 py-1 text-[11px] font-bold text-theme-on-accent shadow">
                                Bảo vật Quốc gia
                              </span>
                            )}
                          </div>
                          <div className="shrink-0 bg-theme-card border-t border-theme-border px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <h2 className="font-serif font-bold text-base sm:text-lg lg:text-xl leading-tight line-clamp-2 text-theme-ink-strong min-h-[1.5em]">
                                {overlayName}
                                {overlayName.length > 0 &&
                                  overlayName.length < (currentArtifact.name || '').length && (
                                    <span className="inline-block w-[2px] h-[0.9em] bg-current ml-0.5 align-middle animate-pulse" />
                                  )}
                              </h2>
                              <p className="mt-1 text-xs sm:text-sm text-theme-muted min-h-[1.25em]">
                                {overlayMeta}
                              </p>
                            </div>
                            {showReadMore && (
                              <button
                                type="button"
                                onClick={() => setIsDetailOpen(true)}
                                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent px-5 py-2.5 text-sm font-bold shadow-md outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/40 animate-fade-ltr"
                              >
                                Đọc thêm
                                <span aria-hidden="true">›</span>
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-[#171513] overflow-hidden">
                            {currentImageSrc && (
                              <img
                                src={currentImageSrc}
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-35 saturate-125 pointer-events-none"
                              />
                            )}
                            <SafeImage
                              src={currentImageSrc}
                              alt={currentArtifact.name}
                              objectFit="contain"
                              className="relative w-full h-full p-4 sm:p-8 pb-28 sm:pb-32"
                              imgClassName="shadow-[0_18px_45px_rgba(0,0,0,0.45)] ring-1 ring-white/15"
                            />
                          </div>

                          <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t transition-colors duration-300 ${scrim}`} />

                          <div className="absolute bottom-0 left-0 max-w-[34rem] p-5 sm:p-7">
                            {currentArtifact.isNationalTreasure && (
                              <span className="mb-2 inline-block rounded-full bg-amber-500 px-3 py-1 text-[11px] font-bold text-white shadow">
                                Bảo vật Quốc gia
                              </span>
                            )}
                            <h2 className={`font-serif font-bold text-base sm:text-lg lg:text-xl leading-tight line-clamp-3 transition-colors duration-300 min-h-[1.5em] ${textMain}`}>
                              {overlayName}
                              {overlayName.length > 0 &&
                                overlayName.length < (currentArtifact.name || '').length && (
                                  <span className="inline-block w-[2px] h-[0.9em] bg-current ml-0.5 align-middle animate-pulse" />
                                )}
                            </h2>
                            <p className={`mt-2 text-sm transition-colors duration-300 min-h-[1.25em] ${textSub}`}>
                              {overlayMeta}
                            </p>
                            {showReadMore && (
                              <button
                                type="button"
                                onClick={() => setIsDetailOpen(true)}
                                className={`mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-sky-400 animate-fade-ltr ${readBtn}`}
                              >
                                Đọc thêm
                                <span aria-hidden="true">›</span>
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="hidden md:flex w-14 lg:w-16 shrink-0 items-center justify-center">
                  {showNext && (
                    <ArrowButton dir="next" onClick={goNext} label="Slide sau" className="h-12 w-12 lg:h-14 lg:w-14" />
                  )}
                </div>
              </div>

              {/* Thanh chip */}
              <div className="shrink-0 border-t border-theme-border px-3 py-3 sm:px-5" data-no-wheel>
                <div className="flex items-center gap-2">
                  <div className="md:hidden h-9 w-9 shrink-0">
                    {showPrev && <ArrowButton dir="prev" onClick={goPrev} label="Slide trước" className="h-9 w-9" />}
                  </div>

                  <div
                    ref={chipBarRef}
                    role="tablist"
                    aria-label="Chọn trang trong kỷ nguyên"
                    className="relative flex flex-1 gap-2 overflow-x-auto no-scrollbar py-1"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1 bottom-1 z-0 rounded-full bg-theme-accent shadow-md
                        transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
                        ${chipSlider.ready ? 'opacity-100' : 'opacity-0'}
                      `}
                      style={{
                        left: chipSlider.left,
                        width: chipSlider.width,
                      }}
                    />

                    <button
                      type="button"
                      role="tab"
                      aria-selected={displayIndex === -1}
                      ref={(el) => (chipRefs.current[-1] = el)}
                      onClick={() => goTo(-1)}
                      className={`relative z-10 shrink-0 max-w-[220px] truncate rounded-full px-5 py-2.5 text-sm font-semibold
                        transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/40
                        ${displayIndex === -1 ? 'text-theme-on-accent' : 'text-theme-ink hover:bg-theme-accent/10'}
                      `}
                    >
                      Sơ lược kỷ nguyên
                    </button>

                    {eraArtifacts.map((artifact, idx) => (
                      <button
                        key={artifact.id}
                        type="button"
                        role="tab"
                        aria-selected={displayIndex === idx}
                        ref={(el) => (chipRefs.current[idx] = el)}
                        onClick={() => goTo(idx)}
                        title={artifact.name}
                        className={`relative z-10 shrink-0 max-w-[200px] truncate rounded-full px-5 py-2.5 text-sm font-semibold
                          transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-theme-accent/40
                          ${displayIndex === idx ? 'text-theme-on-accent' : 'text-theme-ink hover:bg-theme-accent/10'}
                        `}
                      >
                        {idx + 1}. {artifact.name}
                      </button>
                    ))}
                  </div>

                  <div className="md:hidden h-9 w-9 shrink-0">
                    {showNext && <ArrowButton dir="next" onClick={goNext} label="Slide sau" className="h-9 w-9" />}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel chi tiết */}
          {isDetailOpen && currentArtifact && (
            <div className="absolute inset-0 z-50">
              <button
                type="button"
                aria-label="Đóng thông tin chi tiết"
                onClick={() => setIsDetailOpen(false)}
                className="absolute inset-0 h-full w-full cursor-default bg-black/35"
              />
              <section
                role="dialog"
                aria-label={`Thông tin chi tiết: ${currentArtifact.name}`}
                data-no-wheel
                className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-theme-page px-6 pb-6 pt-20 shadow-2xl animate-panel-in sm:w-[28rem]"
              >
                <button
                  type="button"
                  onClick={() => setIsDetailOpen(false)}
                  aria-label="Đóng"
                  className="absolute right-4 top-20 flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-theme-surface text-lg text-theme-ink-strong transition-colors hover:bg-theme-accent hover:text-theme-on-accent"
                >
                  ×
                </button>

                <h2 className="min-h-[2rem] pr-10 font-serif text-2xl font-bold leading-tight text-theme-ink-strong sm:text-3xl">
                  {typedName}
                  {typedName.length < (currentArtifact.name || '').length && (
                    <span className="inline-block w-[2px] h-6 bg-theme-accent ml-0.5 animate-pulse" />
                  )}
                </h2>
                {currentArtifact.nameEn && typedName.length >= (currentArtifact.name || '').length && (
                  <p className="mt-1 font-serif text-sm italic text-theme-muted">{currentArtifact.nameEn}</p>
                )}

                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-2xl border border-theme-border bg-theme-surface p-3.5 text-sm">
                  <div>
                    <p className="mb-0.5 text-xs text-theme-muted">Niên đại</p>
                    <p className="font-medium text-theme-ink-strong">{typedSpecs.period || ' '}</p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-theme-muted">Chất liệu</p>
                    <p className="font-medium text-theme-ink-strong line-clamp-2">{typedSpecs.material || ' '}</p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-theme-muted">Kích thước</p>
                    <p className="font-medium text-theme-ink-strong">{typedSpecs.size || ' '}</p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-theme-muted">Nơi phát hiện / Bảo tàng</p>
                    <p className="font-medium text-theme-ink-strong line-clamp-2">{typedSpecs.place || ' '}</p>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-theme-accent-ink">
                    Ý nghĩa lịch sử & Giá trị văn hóa
                  </h3>
                  <p className="min-h-[80px] text-sm leading-relaxed text-theme-ink">
                    {typedDesc}
                    {typedDesc.length > 0 && (
                      <span className="inline-block w-[2px] h-4 bg-theme-accent ml-0.5 animate-pulse" />
                    )}
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes fade-ltr {
          0% { opacity: 0; transform: translateX(-16px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-ltr {
          animation: fade-ltr 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes panel-in {
          0% { opacity: 0; transform: translateX(36px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-panel-in { animation: panel-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @keyframes soft-in {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-soft-in { animation: soft-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        @media (prefers-reduced-motion: reduce) {
          .animate-fade-ltr, .animate-panel-in, .animate-soft-in {
            animation: none; opacity: 1; transform: none;
          }
        }
      `}</style>
    </div>
  );
}