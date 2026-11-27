import React, { useEffect, useRef, useCallback } from 'react';
import { ChevronDown, Compass } from 'lucide-react';

const TOTAL_FRAMES = 161;
const FRAME_PATH = (index) => `/entrance-sequence/frame_${String(index).padStart(4, '0')}.webp`;

export default function Museum3DDoorEntrance({ onEnterComplete, onLastFrameReady }) {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);

  // Direct DOM references for zero React re-render performance
  const logoRef = useRef(null);
  const hudRef = useRef(null);
  const veilRef = useRef(null);

  // Scroll and animation states (all refs)
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const animFrameRef = useRef(null);
  const lastPaintedIndexRef = useRef(-1);

  // Cached frame images for instantaneous canvas drawing
  const framesCacheRef = useRef(new Map());

  const handleQuickEnter = () => {
    if (!containerRef.current) return;
    window.scrollTo({
      top: containerRef.current.offsetTop + containerRef.current.scrollHeight - window.innerHeight,
      behavior: 'smooth'
    });
  };

  // Paint a specific image to canvas with high-DPI and object-cover scaling
  const paintFrame = useCallback((img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-cover math with slight 1.05x crop to eliminate any subtle edge watermark
    const scale = Math.max(cw / iw, ch / ih) * 1.05;
    const nw = iw * scale;
    const nh = ih * scale;
    const nx = (cw - nw) / 2;
    const ny = (ch - nh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, nx, ny, nw, nh);
  }, []);

  // Preload frame helper
  const loadFrame = useCallback((index) => {
    const cache = framesCacheRef.current;
    if (cache.has(index)) return cache.get(index);

    const img = new Image();
    img.src = FRAME_PATH(index);
    cache.set(index, img);
    return img;
  }, []);

  // Initialize and progressive frame preloader
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas internal resolution to viewport
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      // Repaint current frame on resize
      const curIdx = lastPaintedIndexRef.current || 1;
      const img = framesCacheRef.current.get(curIdx);
      if (img && img.complete) paintFrame(img);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // 1. Immediately load frame 1 and paint it as soon as ready
    const firstImg = loadFrame(1);
    firstImg.onload = () => {
      paintFrame(firstImg);
      lastPaintedIndexRef.current = 1;
    };
    if (firstImg.complete) {
      paintFrame(firstImg);
      lastPaintedIndexRef.current = 1;
    }

    // 2. Progressive preloading of all frames in priority order
    // Priority: first 30 frames, then every 4th frame, then the rest
    let cancelPreload = false;
    const preloadAll = async () => {
      // Step A: Load first 30 frames for instantaneous initial scrolling
      for (let i = 2; i <= Math.min(30, TOTAL_FRAMES); i++) {
        if (cancelPreload) return;
        loadFrame(i);
      }

      // Step B: Load key milestone frames across the sequence
      for (let i = 31; i <= TOTAL_FRAMES; i += 3) {
        if (cancelPreload) return;
        loadFrame(i);
      }

      // Step C: Fill all remaining frames
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (cancelPreload) return;
        loadFrame(i);
      }

      // Preload last frame and notify HomePage for ambient background
      const lastImg = loadFrame(TOTAL_FRAMES);
      lastImg.onload = () => {
        if (onLastFrameReady) onLastFrameReady(FRAME_PATH(TOTAL_FRAMES));
      };
      if (lastImg.complete && onLastFrameReady) {
        onLastFrameReady(FRAME_PATH(TOTAL_FRAMES));
      }
    };

    preloadAll();

    return () => {
      cancelPreload = true;
      window.removeEventListener('resize', handleResize);
    };
  }, [loadFrame, paintFrame, onLastFrameReady]);

  // Main scroll loop — 100% direct DOM manipulation, zero React state updates
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const trackHeight = containerRef.current.scrollHeight - window.innerHeight;
      if (trackHeight <= 0) return;
      targetProgressRef.current = Math.min(Math.max(-rect.top / trackHeight, 0), 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const tick = () => {
      const target = targetProgressRef.current;
      let cur = currentProgressRef.current;
      // High-speed lerp (0.18) for immediate, crisp response
      cur += (target - cur) * 0.18;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      currentProgressRef.current = cur;

      const p = cur;

      // =====================================================================
      // 1. CANVAS FRAME DRAWING (Instantaneous, zero lag)
      // =====================================================================
      const frameIndex = Math.min(
        Math.max(1, Math.round(p * (TOTAL_FRAMES - 1)) + 1),
        TOTAL_FRAMES
      );

      if (frameIndex !== lastPaintedIndexRef.current) {
        const cache = framesCacheRef.current;
        let img = cache.get(frameIndex);

        if (!img) {
          img = loadFrame(frameIndex);
        }

        if (img && img.complete && img.naturalWidth > 0) {
          paintFrame(img);
          lastPaintedIndexRef.current = frameIndex;
        } else {
          // If the requested frame is still downloading, find the closest available loaded frame
          let nearest = null;
          let minDiff = Infinity;
          for (const [idx, cachedImg] of cache.entries()) {
            if (cachedImg.complete && cachedImg.naturalWidth > 0) {
              const diff = Math.abs(idx - frameIndex);
              if (diff < minDiff) {
                minDiff = diff;
                nearest = cachedImg;
              }
            }
          }
          if (nearest) paintFrame(nearest);

          // Once target frame finishes loading, paint it
          if (img) {
            img.onload = () => {
              if (Math.abs(currentProgressRef.current * (TOTAL_FRAMES - 1) + 1 - frameIndex) < 2) {
                paintFrame(img);
                lastPaintedIndexRef.current = frameIndex;
              }
            };
          }
        }
      }

      // =====================================================================
      // 2. "MUSEUM" TITLE: Sinks down behind the building architecture
      // =====================================================================
      if (logoRef.current) {
        const sinkY = p * 260;
        const logoScale = Math.max(0.75, 1 - p * 0.4);
        const logoOpacity = Math.max(0, 1 - p * 2.5);
        logoRef.current.style.transform = `translate3d(0, ${sinkY}px, 0) scale(${logoScale})`;
        logoRef.current.style.opacity = logoOpacity;
      }

      // =====================================================================
      // 3. HUD & CONTROLS
      // =====================================================================
      if (hudRef.current) {
        const pullUpY = -p * 110; // Pulls UP into the screen as you scroll!
        const hudOpacity = Math.max(0, 1 - p * 2.2);
        hudRef.current.style.opacity = hudOpacity;
        hudRef.current.style.transform = `translate3d(0, ${pullUpY}px, 0)`;
      }

      // =====================================================================
      // 4. SEAMLESS HANDOVER VEIL INTO HOMEPAGE
      // =====================================================================
      if (veilRef.current) {
        const veilO = Math.min(Math.max((p - 0.92) / 0.08, 0), 1);
        veilRef.current.style.opacity = veilO;
        veilRef.current.style.pointerEvents = veilO > 0.5 ? 'auto' : 'none';
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [loadFrame, paintFrame]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[180vh] sm:h-[250vh] md:h-[320vh] bg-[#0c141d] light:bg-theme-page"
      id="museum-entrance-track"
    >
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden select-none bg-black light:bg-theme-page">

        {/* =================================================================== */}
        {/* LAYER 1 (BACK): CANVAS IMAGE SEQUENCE                               */}
        {/* =================================================================== */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block will-change-transform z-[1] light:brightness-115 light:saturate-105"
        />

        {/* Cinematic Vignette & Top Vignette for Navbar contrast */}
        <div className="absolute inset-0 pointer-events-none z-[2] bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(0,0,0,0.6)_100%)] light:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.75)_0%,rgba(255,255,255,0.22)_42%,transparent_75%)]" />
        <div className="absolute top-0 inset-x-0 h-64 z-[3] pointer-events-none bg-gradient-to-b from-black/85 via-black/45 to-transparent" />

        {/* Ambient Golden Sparks Bokeh Particles */}
        <div className="absolute inset-0 pointer-events-none z-[3] overflow-hidden">
          <span className="absolute left-[15%] top-[35%] w-1.5 h-1.5 rounded-full bg-[#E8C570] opacity-60 animate-pulse blur-[0.5px]" />
          <span className="absolute left-[28%] top-[60%] w-2 h-2 rounded-full bg-[#DFBE78] opacity-50 animate-pulse blur-[0.5px]" />
          <span className="absolute right-[22%] top-[38%] w-1.5 h-1.5 rounded-full bg-[#FFF5D0] opacity-70 animate-pulse blur-[0.5px]" />
          <span className="absolute right-[35%] top-[65%] w-2 h-2 rounded-full bg-[#E8C570] opacity-55 animate-pulse blur-[0.5px]" />
          <span className="absolute left-[45%] top-[72%] w-1.5 h-1.5 rounded-full bg-[#E5BF67] opacity-60 animate-pulse blur-[0.5px]" />
        </div>

        {/* =================================================================== */}
        {/* LAYER 2: GRAND TITLE, SUBTITLE & "KHÁM PHÁ NGAY" ACTION BUTTON     */}
        {/* =================================================================== */}
        <div
          ref={logoRef}
          className="absolute top-24 sm:top-28 md:top-32 inset-x-0 z-[5] pointer-events-auto flex flex-col items-center justify-center will-change-transform"
          style={{ transform: 'translate3d(0,0,0)', opacity: 1 }}
        >
          <div className="flex flex-col items-center select-none px-2 sm:px-4 text-center w-full max-w-6xl mx-auto overflow-visible">

            {/* 1. Tiêu đề BẢO TÀNG VIỆT NAM */}
            <div className="drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)] overflow-visible">
              <h1
                className="font-black uppercase text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[66px] 
                      leading-[1.4] sm:leading-[1.45] pt-2 pb-3 sm:pt-3 sm:pb-4 px-2 sm:px-4
                      tracking-[0.06em] sm:tracking-[0.1em] md:tracking-[0.14em] pl-[0.06em] sm:pl-[0.1em] md:pl-[0.14em]
                      whitespace-nowrap inline-block overflow-visible
                      text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF2] via-[#E8C570] to-[#9E7322]"
              >
                BẢO TÀNG VIỆT NAM
              </h1>
            </div>

            {/* 2. Subtitle with classical filigree ornaments */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 mt-1 sm:mt-2 max-w-2xl w-full px-4 select-none">
              <div className="flex items-center flex-1 justify-end">
                <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#DFBE78]/80 to-[#DFBE78]" />
                <span className="text-[#DFBE78] text-sm sm:text-base leading-none mx-1 select-none">⊰</span>
              </div>
              <span className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.28em] pl-[0.2em] sm:pl-[0.28em] uppercase text-[#FFF3D1] font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] whitespace-nowrap">
                KHÔNG GIAN DI SẢN & LỊCH SỬ DÂN TỘC
              </span>
              <div className="flex items-center flex-1 justify-start">
                <span className="text-[#DFBE78] text-sm sm:text-base leading-none mx-1 select-none">⊱</span>
                <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#DFBE78]/80 to-[#DFBE78]" />
              </div>
            </div>

            {/* 3. Description Line */}
            <div className="mt-2.5 max-w-2xl text-center px-4">
              <p className="text-xs sm:text-sm md:text-base text-white/95 font-medium tracking-wide leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                Nền tảng số hóa kết nối các bảo tàng tiêu biểu và lưu giữ ngàn năm văn hiến
              </p>
            </div>

          </div>
        </div>

        {/* =================================================================== */}
        {/* LAYER 3: KHÁM PHÁ NGAY ACTION BUTTON & MOUSE SCROLL CUE AT BOTTOM   */}
        {/* =================================================================== */}
        <div
          ref={hudRef}
          className="absolute bottom-5 sm:bottom-7 inset-x-0 z-[10] flex flex-col items-center justify-center gap-2.5 sm:gap-3.5 select-none"
          style={{ opacity: 1 }}
        >
          {/* Nút KHÁM PHÁ NGAY — Dời xuống thấp, nằm ngay trên hướng dẫn cuộn */}
          <div className="pointer-events-auto">
            <button
              onClick={handleQuickEnter}
              className="group px-7 sm:px-9 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#6e1214] via-[#8f1e21] to-[#6e1214] hover:from-[#7d1517] hover:via-[#a02226] hover:to-[#7d1517] text-white font-black text-xs sm:text-sm tracking-[0.2em] uppercase border-2 border-[#E5BF67] shadow-[0_6px_25px_rgba(110,18,20,0.7)] active:scale-95 transition-all flex items-center gap-2 cursor-pointer select-none"
            >
              <span>KHÁM PHÁ NGAY</span>
              <span className="text-amber-300 font-bold text-base transition-transform group-hover:translate-x-1">&gt;</span>
            </button>
          </div>

          {/* Hướng dẫn cuộn chuột */}
          <div className="flex flex-col items-center justify-center gap-1 text-stone-300/80 pointer-events-none">
            <div className="w-4 h-6 rounded-full border border-white/40 flex items-start justify-center p-1 bg-black/30 backdrop-blur-xs">
              <div className="w-1 h-1.5 rounded-full bg-white animate-bounce" />
            </div>
            <div className="flex items-center gap-1.5 text-xs tracking-[0.15em] uppercase text-stone-300/90 font-medium">
              <span>Cuộn để khám phá</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* LAYER 4: SEAMLESS CHARCOAL BLEND INTO HOMEPAGE                      */}
        {/* =================================================================== */}
        <div
          ref={veilRef}
          className="absolute inset-0 z-[20] pointer-events-none bg-gradient-to-t from-[#434343] via-[#434343]/50 to-transparent light:from-theme-page light:via-theme-page/50"
          style={{ opacity: 0 }}
        />

      </div>
    </div>
  );
}
