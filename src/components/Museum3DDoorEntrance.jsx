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
      className="relative w-full h-[320vh] bg-[#0c141d]"
      id="museum-entrance-track"
    >
      <div ref={stickyRef} className="sticky top-0 h-screen w-full overflow-hidden select-none bg-black">

        {/* =================================================================== */}
        {/* LAYER 1 (BACK): CANVAS IMAGE SEQUENCE                               */}
        {/* =================================================================== */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block will-change-transform z-[1]"
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 pointer-events-none z-[2] bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.55)_100%)]" />

        {/* =================================================================== */}
        {/* LAYER 2: "MUSEUM" TITLE & SUBTITLE                                  */}
        {/* Flat, Elegant Champagne Gold Serif Typography (No WordArt 3D)        */}
        {/* =================================================================== */}
        <div
          ref={logoRef}
          className="absolute top-12 sm:top-16 inset-x-0 z-[5] pointer-events-none flex flex-col items-center justify-center will-change-transform"
          style={{ transform: 'translate3d(0,0,0)', opacity: 1 }}
        >
          <div className="flex flex-col items-center select-none px-4 text-center">

            {/* Title & Subtitle Section - Tối ưu tương phản, đặt trọn trên nền trời */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center select-none">

              {/* 1. MUSEUM: Chữ vàng champagne đổ bóng sắc nét (bỏ blur loang lổ) */}
              <div className="drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
                <h1
                  className="font-serif font-semibold uppercase text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none 
                        tracking-[0.25em] pl-[0.25em]
                        text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF5] via-[#E2C37D] to-[#A8802C]"
                >
                  MUSEUM
                </h1>
              </div>

              {/* 2. Subtitle: Kéo sát lên, đặt đường viền vàng ánh kim và chữ kem sáng rõ */}
              <div className="flex items-center justify-center gap-3 sm:gap-4 mt-1 sm:mt-2 w-full max-w-lg">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBE78] to-transparent opacity-80" />
                <span className="text-[11px] sm:text-xs md:text-sm font-serif tracking-[0.25em] pl-[0.25em] uppercase text-[#FFF3D1] font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] whitespace-nowrap">
                  Nền tảng số hóa bảo tàng Việt Nam
                </span>
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBE78] to-transparent opacity-80" />
              </div>

              {/* 3. Đoạn mô tả: Rút gọn khoảng cách, dùng chữ trắng sáng chống chìm, max-w rộng để không rớt chữ */}
              <div className="mt-2 sm:mt-3 max-w-xl text-center">
                <p className="text-xs sm:text-sm text-white/95 font-normal tracking-wide leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                  Không gian số hóa di sản, kết nối các bảo tàng và lưu giữ ngàn năm lịch sử
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* =================================================================== */}
        {/* LAYER 3: HUD & MINIMALIST LINE-ART MOUSE SCROLL CUE                 */}
        {/* =================================================================== */}
        <div
          ref={hudRef}
          className="absolute bottom-8 sm:bottom-10 inset-x-0 z-[10] px-4 flex flex-col items-center justify-center gap-3 pointer-events-auto"
          style={{ opacity: 1 }}
        >
          <button
            onClick={handleQuickEnter}
            className="px-7 py-2.5 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-500 text-stone-950 font-semibold text-xs tracking-widest uppercase shadow-[0_4px_25px_rgba(245,158,11,0.35)] active:scale-95 transition-all flex items-center gap-2 border border-amber-300/80 cursor-pointer"
          >
            <span>Bước vào tham quan ngay</span>
            <span className="font-sans">&rarr;</span>
          </button>

          {/* Minimalist Line-Art Mouse & Subtle Scroll Cue */}
          <div className="flex flex-col items-center gap-1.5 text-stone-300 select-none mt-1">
            <div className="w-5 h-8 rounded-full border border-white/45 flex items-start justify-center p-1 bg-black/30 backdrop-blur-xs shadow-sm">
              <div className="w-1 h-2 rounded-full bg-[#DFBE78] animate-bounce" />
            </div>
            <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-mono tracking-[0.24em] uppercase text-stone-300/90 drop-shadow-sm">
              <span>Cuộn để khám phá</span>
              <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* LAYER 4: SEAMLESS TRANSITION VEIL INTO HOMEPAGE                      */}
        {/* =================================================================== */}
        <div
          ref={veilRef}
          className="absolute inset-0 z-[20] flex items-center justify-center bg-gradient-to-b from-[#FAF8F5]/85 via-[#FAF8F5]/95 to-[#FAF8F5]"
          style={{ opacity: 0, pointerEvents: 'none' }}
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full border border-[#1C2024]/30 bg-white shadow-xl flex items-center justify-center">
              <Compass className="w-8 h-8 text-[#1C2024] animate-spin" style={{ animationDuration: '12s' }} />
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1C2024] tracking-wide uppercase">
              Chào Mừng Đến Với Không Gian Di Sản
            </h2>
            <p className="text-xs sm:text-sm text-[#666666] tracking-widest uppercase">
              Bảo Tàng Lịch Sử & Ký Ức Vì Hòa Bình
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
