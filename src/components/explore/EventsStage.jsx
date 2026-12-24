import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowRight, MapPin, Calendar, BookOpen, Quote, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMuseum } from '../../context/MuseumContext';
import { useTheme } from '../../context/ThemeContext';
import { EXPLORE_EVENTS, EXPLORE_I18N } from '../../data/exploreData';
import { assetUrl } from '../../utils/assetPath';

export default function EventsStage({
  navigate,
  lang = 'VI',
  isPanelOpen = false,
  onOpenPanel,
}) {
  const { artifacts, setSelectedArtifact } = useMuseum();
  const { isLight } = useTheme();
  const [activeSlat, setActiveSlat] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [isDesktopStage, setIsDesktopStage] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1280px)').matches : true
  );
  const [isMobileStage, setIsMobileStage] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );

  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;
  const hoverDebounceTimerRef = useRef(null);
  const mobileScrollRef = useRef(null);
  const scrollRafRef = useRef(null);

  // Debounced hover handler for smoother deliberate slat expansion
  const handleSlatMouseEnter = (index) => {
    if (!canHover) return;
    if (hoverDebounceTimerRef.current) {
      clearTimeout(hoverDebounceTimerRef.current);
    }
    // Debounce 100ms so skimming quickly across slats does not trigger rapid jarring transitions
    hoverDebounceTimerRef.current = setTimeout(() => {
      setActiveSlat(index);
    }, 100);
  };

  const handleSlatMouseLeave = () => {
    if (hoverDebounceTimerRef.current) {
      clearTimeout(hoverDebounceTimerRef.current);
    }
  };

  // Check prefers-reduced-motion and hover capability
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);
    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    const hoverQuery = window.matchMedia('(hover: hover)');
    setCanHover(hoverQuery.matches);
    const handleHoverChange = (e) => setCanHover(e.matches);
    hoverQuery.addEventListener('change', handleHoverChange);

    const desktopQuery = window.matchMedia('(min-width: 1280px)');
    setIsDesktopStage(desktopQuery.matches);
    const handleDesktopChange = (e) => setIsDesktopStage(e.matches);
    desktopQuery.addEventListener('change', handleDesktopChange);

    const mobileQuery = window.matchMedia('(max-width: 767px)');
    setIsMobileStage(mobileQuery.matches);
    const handleMobileChange = (e) => setIsMobileStage(e.matches);
    mobileQuery.addEventListener('change', handleMobileChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      hoverQuery.removeEventListener('change', handleHoverChange);
      desktopQuery.removeEventListener('change', handleDesktopChange);
      mobileQuery.removeEventListener('change', handleMobileChange);
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  // 7s Autoplay timer (chỉ chạy trên Desktop để không gây re-render hay giật khi vuốt trên Mobile/Tablet)
  useEffect(() => {
    if (!isDesktopStage || isPanelOpen || isHovered) return;

    const timer = setTimeout(() => {
      setActiveSlat((curr) => (curr + 1) % EXPLORE_EVENTS.length);
    }, 7000);

    return () => clearTimeout(timer);
  }, [isDesktopStage, isPanelOpen, isHovered, activeSlat]);

  // Handle desktop mouse parallax (±8px)
  const handleMouseMove = (e) => {
    if (isReducedMotion || isPanelOpen || !canHover) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = ((clientX / innerWidth) - 0.5) * 16;
    const y = ((clientY / innerHeight) - 0.5) * 16;
    setMouseOffset({ x, y });
  };

  // Handle CTA action based on slat type
  const handleSlatAction = (slat, e) => {
    e?.stopPropagation();
    if (slat.actionType === 'open_artifact' || slat.actionPayload?.startsWith('art-')) {
      const art = artifacts?.find((a) => a.id === slat.actionPayload);
      if (art) {
        setSelectedArtifact(art);
      } else if (onOpenPanel) {
        onOpenPanel('collections', { lens: 'keyword', q: slat.title });
      }
    } else if (slat.actionType === 'open_theme') {
      if (onOpenPanel) {
        onOpenPanel('collections', { lens: 'theme' });
      } else {
        navigate('explore?panel=collections&lens=theme');
      }
    } else if (slat.actionType === 'open_curator') {
      if (onOpenPanel) {
        onOpenPanel('collections', { museum: slat.actionPayload });
      } else {
        navigate('explore?panel=collections');
      }
    } else if (slat.actionType === 'open_event') {
      navigate(`events?id=${slat.actionPayload}`);
    } else if (slat.actionType === 'open_trail') {
      navigate('timeline');
    } else {
      navigate('explore');
    }
  };

  // Secondary CTA: More from this museum (opens Collections filtered by this museum)
  const handleMoreFromMuseum = (slat, e) => {
    e?.stopPropagation();
    if (onOpenPanel) {
      onOpenPanel('collections', { museum: slat.museumId });
    } else {
      navigate(`explore?panel=collections&museum=${slat.museumId}`);
    }
  };

  // Slat interaction: clicking an inactive slat expands it; clicking an already active slat opens Artifact Modal
  const handleSlatInteraction = (index, event) => {
    if (activeSlat !== index) {
      setActiveSlat(index);
    } else {
      handleSlatAction(event);
    }
  };

  // Particles for ambient layer (≤25 items)
  const particles = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${(i * 17) % 100}%`,
      top: `${(i * 23) % 100}%`,
      size: `${(i % 3) + 2}px`,
      duration: `${14 + (i % 8)}s`,
      delay: `${(i * 0.7) % 5}s`,
    }));
  }, []);

  const shouldPauseAmbient = !isDesktopStage || isPanelOpen || isReducedMotion;

  const handleMobileScroll = (e) => {
    const el = e.currentTarget;
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const width = el.offsetWidth || 1;
      const newIdx = Math.round(el.scrollLeft / width);
      if (newIdx >= 0 && newIdx < EXPLORE_EVENTS.length) {
        setActiveSlat((prev) => (prev === newIdx ? prev : newIdx));
      }
    });
  };

  return (
    <div
      onMouseMove={isDesktopStage ? handleMouseMove : undefined}
      className="relative w-full h-full overflow-hidden bg-theme-page select-none transition-colors duration-300"
    >
      {/* Autoplay Progress Line (Top Bar — CSS GPU animation trên Desktop, 0 re-render) */}
      {isDesktopStage && !isPanelOpen && !isHovered && (
        <div className="absolute top-0 inset-x-0 z-40 h-[2px] bg-black/10 overflow-hidden">
          <div
            key={activeSlat}
            className="h-full w-full origin-left bg-theme-accent shadow-[0_0_8px_rgba(180,83,9,0.3)] animate-[exploreProgress_7s_linear_forwards]"
          />
        </div>
      )}

      {/* AMBIENT EFFECTS LAYER (Paused when panel is open or reduced-motion) */}
      {!shouldPauseAmbient && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {/* Sweeping gradient light ray (~12s loop) */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D8D5CD]/10 to-transparent -translate-x-full animate-[sweep_12s_ease-in-out_infinite]" />

          {/* Floating dust particles */}
          {particles.map((p) => (
            <span
              key={p.id}
              className="absolute rounded-full bg-[#D8D5CD]/40 blur-[0.5px] animate-pulse"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* DESKTOP STAGE (≥1280px): 5 VERTICAL SLATS ACCORDION                       */}
      {/* ========================================================================= */}
      {isDesktopStage && (
      <div
        className="flex gap-3 w-full h-full p-3 bg-theme-page relative select-none transition-colors duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleSlatMouseLeave();
          setMouseOffset({ x: 0, y: 0 });
        }}
      >
        {EXPLORE_EVENTS.map((event, index) => {
          const isActive = activeSlat === index;

          return (
            <div
              key={event.id}
              onClick={() => handleSlatInteraction(index, event)}
              onMouseEnter={() => handleSlatMouseEnter(index)}
              onMouseLeave={handleSlatMouseLeave}
              onFocus={() => setActiveSlat(index)}
              tabIndex={0}
              role="button"
              aria-label={lang === 'VI' ? event.title : event.titleEn}
              className={`relative h-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(.25,1,.3,1)] outline-none select-none ${
                isLight
                  ? isActive
                    ? 'flex-[4.2] shadow-xl ring-2 ring-theme-accent/60 border border-theme-accent'
                    : 'flex-[0.9] hover:flex-[1.05] border border-theme-border hover:border-theme-accent/60'
                  : isActive
                    ? 'flex-[4.2] shadow-2xl ring-2 ring-theme-accent/40 border border-theme-border-strong'
                    : 'flex-[0.9] hover:flex-[1.05] border border-theme-border hover:border-theme-border-strong hover:brightness-105'
              }`}
            >
              {/* Event Background Image with Ken Burns Zoom & Mouse Parallax */}
              <div
                className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%] overflow-hidden"
                style={{
                  transform: shouldPauseAmbient
                    ? 'none'
                    : `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                  transition: 'transform 0.4s ease-out',
                }}
              >
                <img
                  src={assetUrl(event.image)}
                  alt={lang === 'VI' ? event.title : event.titleEn}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover object-center transition-transform duration-[8000ms] ease-out ${
                    isLight ? 'brightness-105' : ''
                  } ${
                    isActive && !shouldPauseAmbient ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>

              {/* Scrim Overlay: Light Mode giữ ảnh trong trẻo rõ nét (chỉ phủ mờ nhẹ ở chân chữ); Dark Mode phủ sâu hơn */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isLight
                    ? isActive
                      ? 'bg-gradient-to-t from-black/75 via-black/15 via-45% to-transparent'
                      : 'bg-black/20 hover:bg-black/10'
                    : isActive
                      ? 'bg-gradient-to-t from-black/95 via-black/40 to-transparent'
                      : 'bg-black/55 hover:bg-black/35'
                }`}
              />

              {/* INACTIVE SLAT VIEW */}
              {!isActive && (
                <div className="absolute inset-0 pt-20 pb-28 px-4 flex flex-col justify-between items-center text-white z-20 pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                  <span className="font-mono text-xs tracking-widest text-[#E2B657] font-bold">
                    0{index + 1}
                  </span>

                  <div className="[writing-mode:vertical-rl] rotate-180 font-serif text-base tracking-wider text-white whitespace-nowrap overflow-hidden text-ellipsis max-h-[50vh] leading-relaxed">
                    {lang === 'VI' ? event.title : event.titleEn}
                  </div>

                  <div className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#E2B657] font-semibold text-center max-w-[80px] leading-tight">
                      {event.museumCode}
                    </span>
                  </div>
                </div>
              )}

              {/* ACTIVE SLAT VIEW */}
              {isActive && (
                <div className="absolute inset-0 pt-16 pb-28 lg:pb-32 px-8 lg:px-14 flex flex-col justify-end text-white z-20 max-w-3xl animate-fade-in">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className={`inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider backdrop-blur-md shadow-sm border ${
                      isLight
                        ? 'bg-theme-accent text-theme-on-accent border-amber-300/60'
                        : 'bg-[#1C2024]/80 text-[#E2B657] border-[#E2B657]/40'
                    }`}>
                      <span>{lang === 'VI' ? event.tag : event.tagEn}</span>
                    </span>

                    <span className="text-xs font-sans text-stone-100 tracking-wide font-medium drop-shadow">
                      {lang === 'VI' ? event.subtitle : event.subtitleEn}
                    </span>
                  </div>

                  <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] drop-shadow-lg mb-3">
                    {lang === 'VI' ? event.title : event.titleEn}
                  </h1>

                  <p className="font-sans font-light text-sm sm:text-base text-stone-100 line-clamp-2 max-w-2xl leading-relaxed mb-6 drop-shadow">
                    {lang === 'VI' ? event.blurb : event.blurbEn}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/25">
                    <div className="flex items-center gap-2 text-xs font-sans text-stone-100 drop-shadow">
                      <MapPin className="w-4 h-4 text-[#E2B657] shrink-0" />
                      <span>
                        <strong className="text-white font-medium">{event.museumName}</strong> — {event.location}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                      <button
                        onClick={(e) => handleSlatAction(event, e)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover active:scale-95 text-theme-on-accent font-sans font-bold text-xs tracking-wider uppercase transition-all shadow-xl"
                      >
                        <span>{lang === 'VI' ? (event.ctaText || 'Xem hiện vật') : (event.ctaTextEn || 'View Artifact')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => handleMoreFromMuseum(event, e)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-black/35 hover:bg-black/55 border border-white/35 active:scale-95 text-white font-sans font-medium text-xs tracking-wide transition-all backdrop-blur-sm"
                        title={lang === 'VI' ? 'Xem thêm hiện vật từ bảo tàng này' : 'View more artifacts from this museum'}
                      >
                        <Compass className="w-3.5 h-3.5 text-[#E2B657]" />
                        <span>{lang === 'VI' ? (event.secondaryCtaText || 'Xem thêm từ bảo tàng này') : (event.secondaryCtaTextEn || 'More from this museum')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      )}

      {/* ========================================================================= */}
      {/* MOBILE STAGE (<768px): SINGLE CARD + LEFT/RIGHT ARROW BUTTONS             */}
      {/* ========================================================================= */}
      {isMobileStage && (() => {
        const event = EXPLORE_EVENTS[activeSlat] || EXPLORE_EVENTS[0];
        const handlePrev = () => setActiveSlat((curr) => (curr - 1 + EXPLORE_EVENTS.length) % EXPLORE_EVENTS.length);
        const handleNext = () => setActiveSlat((curr) => (curr + 1) % EXPLORE_EVENTS.length);

        return (
          <div className="relative w-full h-full overflow-hidden pb-[calc(96px+env(safe-area-inset-bottom))]">
            <div
              key={event.id}
              className="w-full h-full relative overflow-hidden px-4 pt-20 pb-8 flex flex-col justify-end text-white"
            >
              {/* Event Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={assetUrl(event.image)}
                  alt={lang === 'VI' ? event.title : event.titleEn}
                  decoding="async"
                  className={`w-full h-full object-cover object-center ${isLight ? 'brightness-105' : 'brightness-75'}`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  isLight ? 'from-black/75 via-black/20 to-transparent' : 'from-black/95 via-black/45 to-transparent'
                }`} />
              </div>

              {/* Left / Right Arrow Controls (Chỉ dành cho Mobile) */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Hiện vật trước"
                className="absolute left-3 top-[34%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 active:scale-90 border border-white/35 text-white flex items-center justify-center shadow-lg transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Hiện vật tiếp theo"
                className="absolute right-3 top-[34%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 active:scale-90 border border-white/35 text-white flex items-center justify-center shadow-lg transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="relative z-10 space-y-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider border ${
                    isLight
                      ? 'bg-theme-accent text-theme-on-accent border-amber-300/60'
                      : 'bg-[#1C2024]/90 text-[#E2B657] border-[#E2B657]/40'
                  }`}>
                    <span>{lang === 'VI' ? event.tag : event.tagEn}</span>
                  </span>
                  <span className="text-[11px] font-sans text-stone-200">
                    {lang === 'VI' ? event.subtitle : event.subtitleEn}
                  </span>
                </div>

                <h2 className="font-serif font-bold text-2xl text-white leading-tight drop-shadow">
                  {lang === 'VI' ? event.title : event.titleEn}
                </h2>

                <p className="font-sans font-light text-xs text-stone-100 line-clamp-2 drop-shadow">
                  {lang === 'VI' ? event.blurb : event.blurbEn}
                </p>

                <div className="text-[11px] font-sans text-stone-200 flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E2B657] shrink-0" />
                  <span className="truncate">{event.museumName}</span>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={(e) => handleSlatAction(event, e)}
                    className="w-full py-2.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover active:scale-98 text-theme-on-accent font-sans font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{lang === 'VI' ? (event.ctaText || 'Xem hiện vật') : (event.ctaTextEn || 'View Artifact')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => handleMoreFromMuseum(event, e)}
                    className="w-full py-2 rounded-full bg-black/60 hover:bg-black/75 active:scale-98 border border-white/30 text-white font-sans font-medium text-xs tracking-wide flex items-center justify-center gap-1.5"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#E2B657]" />
                    <span>{lang === 'VI' ? (event.secondaryCtaText || 'Xem thêm từ bảo tàng này') : (event.secondaryCtaTextEn || 'More from this museum')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ========================================================================= */}
      {/* TABLET STAGE (768px - 1279px): HORIZONTAL SWIPE CAROUSEL                  */}
      {/* ========================================================================= */}
      {!isDesktopStage && !isMobileStage && (
      <div
        ref={mobileScrollRef}
        onScroll={handleMobileScroll}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory touch-pan-x scrollbar-none pb-[calc(96px+env(safe-area-inset-bottom))]"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {EXPLORE_EVENTS.map((event, idx) => {
          return (
            <div
              key={event.id}
              className="w-[88vw] sm:w-[85vw] h-full shrink-0 snap-center relative overflow-hidden px-4 pt-24 pb-8 flex flex-col justify-end text-white border-r border-white/10"
            >
              {/* Event Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={assetUrl(event.image)}
                  alt={lang === 'VI' ? event.title : event.titleEn}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`w-full h-full object-cover object-center ${isLight ? 'brightness-105' : 'brightness-75'}`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  isLight ? 'from-black/75 via-black/20 to-transparent' : 'from-black/95 via-black/45 to-transparent'
                }`} />
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider sm:backdrop-blur-md border ${
                    isLight
                      ? 'bg-theme-accent text-theme-on-accent border-amber-300/60'
                      : 'bg-[#1C2024]/90 text-[#E2B657] border-[#E2B657]/40'
                  }`}>
                    <span>{lang === 'VI' ? event.tag : event.tagEn}</span>
                  </span>
                  <span className="text-[11px] font-sans text-stone-200">
                    {lang === 'VI' ? event.subtitle : event.subtitleEn}
                  </span>
                </div>

                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight drop-shadow">
                  {lang === 'VI' ? event.title : event.titleEn}
                </h2>

                <p className="font-sans font-light text-xs text-stone-100 line-clamp-2 drop-shadow">
                  {lang === 'VI' ? event.blurb : event.blurbEn}
                </p>

                <div className="text-[11px] font-sans text-stone-200 flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E2B657] shrink-0" />
                  <span className="truncate">{event.museumName}</span>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={(e) => handleSlatAction(event, e)}
                    className="w-full py-2.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent font-sans font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{lang === 'VI' ? (event.ctaText || 'Xem hiện vật') : (event.ctaTextEn || 'View Artifact')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => handleMoreFromMuseum(event, e)}
                    className="w-full py-2 rounded-full bg-black/60 hover:bg-black/75 sm:bg-black/35 sm:backdrop-blur-sm border border-white/30 text-white font-sans font-medium text-xs tracking-wide flex items-center justify-center gap-1.5"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#E2B657]" />
                    <span>{lang === 'VI' ? (event.secondaryCtaText || 'Xem thêm từ bảo tàng này') : (event.secondaryCtaTextEn || 'More from this museum')}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}

      {/* Mobile & Tablet Dot Indicators */}
      {!isDesktopStage && (
      <div className={`absolute bottom-[calc(90px+env(safe-area-inset-bottom))] inset-x-0 flex justify-center items-center gap-1.5 z-20 ${isMobileStage ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        {EXPLORE_EVENTS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={isMobileStage ? () => setActiveSlat(i) : undefined}
            aria-label={`Chuyển đến hiện vật ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeSlat === i
                ? 'w-6 bg-theme-accent'
                : isLight ? 'w-1.5 bg-theme-border-strong' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
      )}
    </div>
  );
}
