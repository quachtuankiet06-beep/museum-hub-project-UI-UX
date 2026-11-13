import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ArrowRight, MapPin, Calendar, Sparkles, BookOpen, Quote, Compass } from 'lucide-react';
import { useMuseum } from '../../context/MuseumContext';
import { EXPLORE_EVENTS, EXPLORE_I18N } from '../../data/exploreData';

export default function EventsStage({
  navigate,
  lang = 'VI',
  isPanelOpen = false,
  onOpenPanel,
}) {
  const { artifacts, setSelectedArtifact } = useMuseum();
  const [activeSlat, setActiveSlat] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [canHover, setCanHover] = useState(true);

  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;
  const progressTimerRef = useRef(null);
  const hoverDebounceTimerRef = useRef(null);
  const mobileScrollRef = useRef(null);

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

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      hoverQuery.removeEventListener('change', handleHoverChange);
    };
  }, []);

  // 7s Autoplay timer with progress bar
  useEffect(() => {
    if (isPanelOpen || isHovered) {
      setProgress(0);
      return;
    }

    const intervalTime = 70; // 100 steps over 7000ms = 70ms per 1%
    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveSlat((curr) => (curr + 1) % EXPLORE_EVENTS.length);
          return 0;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(progressTimerRef.current);
  }, [isPanelOpen, isHovered, activeSlat]);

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

  const shouldPauseAmbient = isPanelOpen || isReducedMotion;

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full h-full overflow-hidden bg-[#FAF8F5] select-none"
    >
      {/* Autoplay Progress Line (Top Bar) */}
      <div className="absolute top-0 inset-x-0 z-40 h-[2px] bg-black/10">
        <div
          className="h-full bg-[#1C2024] transition-all duration-75 ease-linear shadow-[0_0_8px_rgba(28,32,36,0.3)]"
          style={{ width: `${progress}%` }}
        />
      </div>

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
      {/* DESKTOP STAGE (≥1024px): 5 VERTICAL SLATS ACCORDION                        */}
      {/* ========================================================================= */}
      <div
        className="hidden lg:flex gap-3 w-full h-full p-3 bg-[#FAF8F5] relative select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleSlatMouseLeave();
          setMouseOffset({ x: 0, y: 0 });
        }}
      >
        {EXPLORE_EVENTS.map((event, index) => {
          const isActive = activeSlat === index;
          const isOngoing = event.status === 'ongoing';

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
                isActive
                  ? 'flex-[4.2] shadow-2xl ring-2 ring-[#1C2024]/30 border border-[#D3CFC2]'
                  : 'flex-[0.9] hover:flex-[1.05] border border-[#E2DED5] hover:border-[#D3CFC2] hover:brightness-105'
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
                  src={event.image}
                  alt={lang === 'VI' ? event.title : event.titleEn}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover object-center transition-transform duration-[8000ms] ease-out ${
                    isActive && !shouldPauseAmbient ? 'scale-105' : 'scale-100'
                  }`}
                />
              </div>

              {/* Natural Scrim Gradient Overlay (Tự nhiên như module bảo tàng, không ám xanh) */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? 'bg-gradient-to-t from-black/95 via-black/40 to-transparent'
                    : 'bg-black/55 hover:bg-black/35'
                }`}
              />

              {/* INACTIVE SLAT VIEW (Index Numeral + Vertically Rotated Title) */}
              {!isActive && (
                <div className="absolute inset-0 pt-20 pb-28 px-4 flex flex-col justify-between items-center text-white/80 z-20 pointer-events-none">
                  {/* Top: Decimal Index */}
                  <span className="font-mono text-xs tracking-widest text-[#D8D5CD] font-bold">
                    0{index + 1}
                  </span>

                  {/* Center: Vertically Rotated Title */}
                  <div className="[writing-mode:vertical-rl] rotate-180 font-serif text-base tracking-wider text-white/90 whitespace-nowrap overflow-hidden text-ellipsis max-h-[50vh] leading-relaxed">
                    {lang === 'VI' ? event.title : event.titleEn}
                  </div>

                  {/* Bottom: Tag / Code */}
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8D5CD] font-semibold text-center max-w-[80px] leading-tight">
                      {event.museumCode}
                    </span>
                  </div>
                </div>
              )}

              {/* ACTIVE SLAT VIEW (Full Monumental Editorial Content) */}
              {isActive && (
                <div className="absolute inset-0 pt-16 pb-28 lg:pb-32 px-8 lg:px-14 flex flex-col justify-end text-white z-20 max-w-3xl animate-fade-in">
                  
                  {/* Badge & Subtitle Row */}
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider backdrop-blur-md shadow-sm bg-[#1C2024]/80 text-[#D8D5CD] border border-[#D8D5CD]/40">
                      <Sparkles className="w-3.5 h-3.5 text-[#D8D5CD]" />
                      <span>{lang === 'VI' ? event.tag : event.tagEn}</span>
                    </span>

                    <span className="text-xs font-sans text-stone-200 tracking-wide font-medium">
                      {lang === 'VI' ? event.subtitle : event.subtitleEn}
                    </span>
                  </div>

                  {/* Large Serif Title */}
                  <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] drop-shadow-lg mb-3">
                    {lang === 'VI' ? event.title : event.titleEn}
                  </h1>

                  {/* Optional Quote / Highlight Box (Đặc biệt cho Tranh Em Thúy & Giám tuyển) */}
                  {event.quote && (
                    <div className="relative my-2 pl-4 border-l-2 border-[#D8D5CD] bg-white/5 backdrop-blur-xs py-2 pr-3 rounded-r-lg max-w-2xl">
                      <p className="font-serif italic text-xs sm:text-sm text-[#D8D5CD] leading-relaxed">
                        {event.quote}
                      </p>
                      {event.quoteAuthor && (
                        <span className="text-[10px] font-sans text-stone-300 block mt-1 tracking-wide uppercase font-medium">
                          — {event.quoteAuthor}
                        </span>
                      )}
                    </div>
                  )}

                  {/* 1-Line Curatorial Blurb */}
                  <p className="font-sans font-light text-sm sm:text-base text-stone-200 line-clamp-2 max-w-2xl leading-relaxed mb-6">
                    {lang === 'VI' ? event.blurb : event.blurbEn}
                  </p>

                  {/* Museum & Location Meta + EXACTLY ONE CTA BUTTON */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/20">
                    <div className="flex items-center gap-2 text-xs font-sans text-stone-200">
                      <MapPin className="w-4 h-4 text-[#D8D5CD] shrink-0" />
                      <span>
                        <strong className="text-white font-medium">{event.museumName}</strong> — {event.location}
                      </span>
                    </div>

                    {/* Action buttons: Primary (View Artifact Modal) + Secondary (More from this museum) */}
                    <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                      <button
                        onClick={(e) => handleSlatAction(event, e)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C2024] hover:bg-[#0C1014] border border-[#D8D5CD]/40 active:scale-95 text-white font-sans font-semibold text-xs tracking-wider uppercase transition-all shadow-xl hover:shadow-[#1C2024]/40"
                      >
                        <span>{lang === 'VI' ? (event.ctaText || 'Xem hiện vật') : (event.ctaTextEn || 'View Artifact')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#D8D5CD]" />
                      </button>

                      <button
                        onClick={(e) => handleMoreFromMuseum(event, e)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 active:scale-95 text-white font-sans font-medium text-xs tracking-wide transition-all backdrop-blur-sm"
                        title={lang === 'VI' ? 'Xem thêm hiện vật từ bảo tàng này' : 'View more artifacts from this museum'}
                      >
                        <Compass className="w-3.5 h-3.5 text-[#D8D5CD]" />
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

      {/* ========================================================================= */}
      {/* MOBILE STAGE (<1024px): HORIZONTAL SWIPE CAROUSEL (CSS SCROLL SNAP)       */}
      {/* ========================================================================= */}
      <div
        ref={mobileScrollRef}
        onScroll={(e) => {
          const scrollLeft = e.currentTarget.scrollLeft;
          const width = e.currentTarget.offsetWidth;
          const newIdx = Math.round(scrollLeft / width);
          if (newIdx !== activeSlat && newIdx >= 0 && newIdx < EXPLORE_EVENTS.length) {
            setActiveSlat(newIdx);
          }
        }}
        className="flex lg:hidden w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-none pb-[calc(96px+env(safe-area-inset-bottom))]"
      >
        {EXPLORE_EVENTS.map((event) => {
          return (
            <div
              key={event.id}
              className="w-[88vw] sm:w-[85vw] h-full shrink-0 snap-center relative overflow-hidden px-4 pt-24 pb-8 flex flex-col justify-end text-white border-r border-white/10"
            >
              {/* Event Image */}
              <div className="absolute inset-0 -z-10">
                <img
                  src={event.image}
                  alt={lang === 'VI' ? event.title : event.titleEn}
                  className="w-full h-full object-cover object-center brightness-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
              </div>

              {/* Content */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-sans font-semibold uppercase tracking-wider backdrop-blur-md bg-[#1C2024]/80 text-[#D8D5CD] border border-[#D8D5CD]/40">
                    <Sparkles className="w-3 h-3 text-[#D8D5CD]" />
                    <span>{lang === 'VI' ? event.tag : event.tagEn}</span>
                  </span>
                  <span className="text-[11px] font-sans text-stone-300">
                    {lang === 'VI' ? event.subtitle : event.subtitleEn}
                  </span>
                </div>

                <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight">
                  {lang === 'VI' ? event.title : event.titleEn}
                </h2>

                {event.quote && (
                  <p className="font-serif italic text-xs text-[#D8D5CD] border-l-2 border-[#D8D5CD] pl-2.5 py-0.5 line-clamp-2">
                    {event.quote}
                  </p>
                )}

                <p className="font-sans font-light text-xs text-stone-200 line-clamp-2">
                  {lang === 'VI' ? event.blurb : event.blurbEn}
                </p>

                <div className="text-[11px] font-sans text-stone-300 flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D8D5CD] shrink-0" />
                  <span className="truncate">{event.museumName}</span>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={(e) => handleSlatAction(event, e)}
                    className="w-full py-2.5 rounded-full bg-[#1C2024] hover:bg-[#0C1014] border border-[#D8D5CD]/40 text-white font-sans font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>{lang === 'VI' ? (event.ctaText || 'Xem hiện vật') : (event.ctaTextEn || 'View Artifact')}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D8D5CD]" />
                  </button>

                  <button
                    onClick={(e) => handleMoreFromMuseum(event, e)}
                    className="w-full py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-sans font-medium text-xs tracking-wide flex items-center justify-center gap-1.5 backdrop-blur-sm"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#AED2E8]" />
                    <span>{lang === 'VI' ? (event.secondaryCtaText || 'Xem thêm từ bảo tàng này') : (event.secondaryCtaTextEn || 'More from this museum')}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Dot Indicators */}
      <div className="lg:hidden absolute bottom-[calc(90px+env(safe-area-inset-bottom))] inset-x-0 flex justify-center items-center gap-1.5 z-20 pointer-events-none">
        {EXPLORE_EVENTS.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeSlat === i ? 'w-6 bg-[#D8D5CD]' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
