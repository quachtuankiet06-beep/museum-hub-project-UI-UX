import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { flushSync } from "react-dom";
import { useMuseum } from "../context/MuseumContext";
import SafeImage from "../components/SafeImage";
import backgroundHeaderTimeline from "../assets/background_header_timeline_module.jpg";
import { MASTER_ERAS, enrichTimelineArtifacts } from "../utils/timelineUtils";

/*
  THEME (theo khối "OUR HIGHLIGHTS" của trang chủ)
  - Nền trang:      #FAF9F6
  - Khối bo tròn:   #F0EEE8, viền #E2DED5
  - Chữ / nút đen:  #222222
*/

/* ------------------------------------------------------------------ */
/*  Component nhỏ dùng riêng cho trang                                 */
/* ------------------------------------------------------------------ */

// Nút ← → lớn kiểu UNESCO
function ArrowButton({ dir, onClick, label, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`shrink-0 flex items-center justify-center rounded-full border-2 border-[#222] bg-[#FAF9F6] text-[#222] shadow-md
        transition-[background-color,color,transform] duration-200 hover:bg-[#222] hover:text-white active:scale-95
        outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${className}`}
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
        {dir === "prev" ? (
          <path d="M15 5l-7 7 7 7" />
        ) : (
          <path d="M9 5l7 7-7 7" />
        )}
      </svg>
    </button>
  );
}

// Ô trong taskbar dọc. Nền "đang chọn" do thanh trượt phía sau đảm nhiệm,
// nên ô đang chọn chỉ cần trong suốt + chữ trắng.
const TaskbarItem = React.memo(function TaskbarItem({
  active,
  onClick,
  onPointerEnter,
  onFocus,
  title,
  subtitle,
  children,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onFocus={onFocus}
      aria-label={subtitle ? `${title}, ${subtitle}` : title}
      aria-current={active ? "true" : undefined}
      className={`group relative z-10 flex h-[var(--item)] w-[var(--item)] items-center justify-center rounded-2xl text-sm font-bold
        transition-colors duration-300 outline-none focus-visible:ring-4 focus-visible:ring-sky-400
        ${active ? "bg-transparent text-white" : "bg-[#F0EEE8] text-[#222] hover:bg-[#E6E2D8]"}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-full top-1/2 ml-4 -translate-y-1/2 whitespace-nowrap rounded-xl bg-[#222] px-3 py-2 text-left text-xs font-semibold text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {title}
        {subtitle && (
          <span className="mt-0.5 block text-[11px] font-normal text-white/70">
            {subtitle}
          </span>
        )}
      </span>
    </button>
  );
});

const CHIP_BASE_CLASS =
  "shrink-0 max-w-[260px] truncate rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 outline-none focus-visible:ring-4 focus-visible:ring-sky-400";
const CHIP_ON_CLASS = "bg-[#222] text-white";
const CHIP_OFF_CLASS =
  "border border-[#E2DED5] bg-[#FAF9F6] text-[#222] hover:border-[#222]";

// Ô kỷ nguyên ở taskbar đáy trang chính (memo để tránh re-render không cần thiết)
const HeroEraCard = React.memo(function HeroEraCard({
  era,
  count,
  isMorphTarget,
  onEnter,
  onPrefetch,
}) {
  const orderText = String(era.order).padStart(2, "0");
  return (
    <button
      type="button"
      onClick={(e) => onEnter(era, e)}
      onPointerEnter={() => onPrefetch(era.id)}
      onFocus={() => onPrefetch(era.id)}
      style={{
        viewTransitionName: isMorphTarget ? "era-morph" : undefined,
      }}
      aria-label={`Kỷ nguyên ${orderText}: ${era.name}, ${era.timeRange}, ${count} hiện vật`}
      className="group relative flex h-[76px] min-w-[170px] flex-1 items-center gap-3 rounded-2xl px-3 pb-2.5 text-left
        transition-colors duration-200 hover:bg-white/20
        outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-bold text-[#222] shadow">
        {orderText}
        <span
          title={`${count} hiện vật`}
          className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-[#222]"
        >
          {count}
        </span>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug text-white line-clamp-2">
          {era.name}
        </span>
        <span className="block truncate text-[11px] text-white/75">
          {era.timeRange}
        </span>
      </span>
      <span
        className="absolute bottom-1 left-1/2 h-1 w-3 -translate-x-1/2 rounded-full bg-white/50 transition-[width,background-color] duration-200 group-hover:w-8 group-hover:bg-sky-300"
        aria-hidden="true"
      />
    </button>
  );
});

// Nút chip chọn slide dưới đáy (memo + callback ổn định để đổi slide chỉ render lại 2 chip đổi trạng thái)
const ArtifactChip = React.memo(function ArtifactChip({
  id,
  index,
  label,
  title,
  selected,
  artifact,
  onSelect,
  onPrefetch,
  registerRef,
}) {
  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls="tl-tabpanel"
      tabIndex={selected ? 0 : -1}
      ref={(el) => registerRef(index, el)}
      onClick={() => onSelect(index)}
      onPointerEnter={artifact ? () => onPrefetch(artifact) : undefined}
      onFocus={artifact ? () => onPrefetch(artifact) : undefined}
      title={title}
      className={`${CHIP_BASE_CLASS} ${selected ? CHIP_ON_CLASS : CHIP_OFF_CLASS}`}
    >
      {label}
    </button>
  );
});

const EMPTY = Object.freeze([]);
// Hướng trượt khi đi tới: 1 = hiện vật mới trượt từ trái sang phải (đổi thành -1 để đảo ngược)
const SLIDE_NEXT_DIR = 1;
const SLIDE_OUT_MS = 340;
const ERA_OUT_MS = 300;

// Bộ tải trước ảnh (module-level, dùng chung giữa preload, đo độ sáng và hiển thị)
const imageJobs = new Map();
export function preloadImage(url) {
  if (!url || typeof Image === "undefined") return Promise.resolve(false);
  if (imageJobs.has(url)) return imageJobs.get(url);
  const job = new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const done = () => resolve(true);
      if (typeof img.decode === "function") img.decode().then(done, done);
      else done();
    };
    img.onerror = () => resolve(false);
    img.src = url;
  });
  imageJobs.set(url, job);
  return job;
}
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const whenReady = (url, maxMs = 800) =>
  url ? Promise.race([preloadImage(url), wait(maxMs)]) : Promise.resolve();
export const idle = (fn) =>
  typeof window !== "undefined" && window.requestIdleCallback
    ? window.requestIdleCallback(fn, { timeout: 1500 })
    : setTimeout(fn, 200);
const cancelIdle = (id) => {
  if (id == null) return;
  if (typeof window !== "undefined" && window.cancelIdleCallback) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
};

// Tên miền không cho đọc pixel (CORS) -> ghi nhớ để khỏi thử lại và khỏi spam lỗi đỏ trong Console
const corsBlocked = new Set();
export const originOf = (u) => {
  try {
    return new URL(
      u,
      typeof location !== "undefined" ? location.href : undefined,
    ).origin;
  } catch {
    return u;
  }
};
export const canMeasure = (u) => Boolean(u) && !corsBlocked.has(originOf(u));
export const markBlocked = (u) => {
  if (u) corsBlocked.add(originOf(u));
};

// Lấy danh sách nguồn ảnh theo đúng thứ tự ưu tiên (ảnh gốc images[0] trước, thumbnailImage sau)
export function getArtifactImageSources(artifact) {
  if (!artifact) return [];
  return [artifact.images && artifact.images[0], artifact.thumbnailImage]
    .map((v) => (v && typeof v === "object" ? v.url || v.src : v))
    .filter((v, i, a) => typeof v === "string" && v && a.indexOf(v) === i);
}

export function pickImageSrc(artifact) {
  return getArtifactImageSources(artifact)[0] || null;
}

// Cache kết quả đo độ sáng ảnh theo URL và chống đo trùng khi đang chạy song song
const IMAGE_TONE_CACHE = new Map();
const imageToneJobs = new Map();

function measureToneFromUrl(url, aspect = 4 / 3) {
  if (!url) return Promise.resolve("dark");
  if (IMAGE_TONE_CACHE.has(url)) {
    return Promise.resolve(IMAGE_TONE_CACHE.get(url));
  }
  if (!canMeasure(url)) {
    IMAGE_TONE_CACHE.set(url, "dark");
    return Promise.resolve("dark");
  }
  if (imageToneJobs.has(url)) return imageToneJobs.get(url);

  const job = new Promise((resolve) => {
    if (typeof Image === "undefined" || typeof document === "undefined") {
      resolve("dark");
      return;
    }
    const img = new Image();
    const cleanup = () => {
      img.onload = null;
      img.onerror = null;
      imageToneJobs.delete(url);
    };
    img.crossOrigin = "anonymous";
    img.onload = () => {
      cleanup();
      try {
        const W = 80;
        const safeAspect = aspect > 0 ? aspect : 4 / 3;
        const H = Math.max(24, Math.round(W / safeAspect));
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve("dark");
          return;
        }
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        if (!iw || !ih) {
          resolve("dark");
          return;
        }
        const cover = Math.max(W / iw, H / ih) * 1.1;
        ctx.drawImage(
          img,
          (W - iw * cover) / 2,
          (H - ih * cover) / 2,
          iw * cover,
          ih * cover,
        );
        const contain = Math.min(W / iw, H / ih);
        ctx.drawImage(
          img,
          (W - iw * contain) / 2,
          (H - ih * contain) / 2,
          iw * contain,
          ih * contain,
        );
        const sy = Math.floor(H * 0.5);
        const data = ctx.getImageData(0, sy, Math.floor(W * 0.6), H - sy).data;
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum +=
            (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) /
            255;
        }
        const avg = sum / (data.length / 4);
        const nextTone = avg > 0.6 ? "light" : "dark";
        IMAGE_TONE_CACHE.set(url, nextTone);
        resolve(nextTone);
      } catch (err) {
        markBlocked(url);
        IMAGE_TONE_CACHE.set(url, "dark");
        resolve("dark");
      }
    };
    img.onerror = () => {
      cleanup();
      markBlocked(url);
      resolve(null);
    };
    img.src = url;
  });

  imageToneJobs.set(url, job);
  return job;
}

async function measureArtifactTone(sources, aspect = 4 / 3) {
  for (let i = 0; i < sources.length; i += 1) {
    const url = sources[i];
    if (IMAGE_TONE_CACHE.has(url)) return IMAGE_TONE_CACHE.get(url);
    if (!canMeasure(url)) {
      IMAGE_TONE_CACHE.set(url, "dark");
      continue;
    }
    const result = await measureToneFromUrl(url, aspect);
    if (result) return result;
  }
  return "dark";
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduced(e.matches);
    setReduced(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  return reduced;
}

// Hiệu ứng chữ hiện lên từng từ thuần CSS (không timer JS, không filter: blur, không nhảy bố cục).
export function RevealText({
  text = "",
  delay = 0,
  budget = 1400,
  minStep = 16,
  maxStep = 70,
  skip = false,
  className = "",
}) {
  const { tokens, step } = useMemo(() => {
    const parts = String(text)
      .split(/(\s+)/)
      .filter((t) => t !== "");
    const count = parts.filter((t) => !/^\s+$/.test(t)).length;
    const s = Math.max(minStep, Math.min(maxStep, budget / Math.max(1, count)));
    return { tokens: parts, step: s };
  }, [text, budget, minStep, maxStep]);

  if (!text) return null;

  let i = -1;
  return (
    <span className={`${skip ? "tl-reveal-skip " : ""}${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((t, k) => {
          if (/^\s+$/.test(t)) return t;
          i += 1;
          return (
            <span
              key={k}
              className="tl-word"
              style={{ animationDelay: `${Math.round(delay + i * step)}ms` }}
            >
              {t}
            </span>
          );
        })}
      </span>
    </span>
  );
}

export const revealDuration = (
  text,
  { delay = 0, budget = 1400, minStep = 16, maxStep = 70 } = {},
) => {
  const count = String(text).split(/\s+/).filter(Boolean).length;
  if (!count) return Math.round(delay);
  const step = Math.max(minStep, Math.min(maxStep, budget / Math.max(1, count)));
  return Math.round(delay + count * step + 520);
};

// Ảnh hiển thị trọn vẹn (contain) hoặc phủ kín (cover) bằng thẻ <img> thật + style inline.
// Nếu ảnh lỗi thì thử nguồn kế tiếp; khi mọi nguồn đều lỗi chỉ lớp chính (showPlaceholder=true)
// hiển thị duy nhất một placeholder mà không để SafeImage tải lại nguồn vừa lỗi.
function FitImage({
  sources,
  alt = "",
  fit = "contain",
  showPlaceholder = true,
  priority = "auto",
}) {
  const sourcesKey = sources.join("|");
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [sourcesKey]);

  if (sources.length > 0 && step < sources.length) {
    return (
      <img
        src={sources[step]}
        alt={alt}
        draggable={false}
        decoding="async"
        fetchpriority={priority}
        onError={() => setStep((n) => n + 1)}
        className="h-full w-full"
        style={{ objectFit: fit, objectPosition: "center" }}
      />
    );
  }
  if (!showPlaceholder) return null;
  return (
    <SafeImage
      src={null}
      alt={alt}
      aspectRatio="h-full"
      className="h-full w-full"
    />
  );
}

export default function TimelinePage({ onEraViewChange } = {}) {
  const { artifacts, museums, exhibitions } = useMuseum();
  const reducedMotion = useReducedMotion();

  const [activeEraId, setActiveEraId] = useState(null);
  const [displayIndex, setDisplayIndex] = useState(-1); // -1 = trang mô tả kỷ nguyên
  const [targetIndex, setTargetIndex] = useState(-1); // vị trí đích để chip & nút phản hồi tức thì
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  // 'dark' = ảnh tối → chữ trắng; 'light' = ảnh sáng → chữ đen
  const [tone, setTone] = useState("dark");
  const [skipReveal, setSkipReveal] = useState(false);

  // --- Trạng thái cho hiệu ứng chuyển cảnh ---
  const [slideDir, setSlideDir] = useState(SLIDE_NEXT_DIR); // hướng chuyển hiện vật: SLIDE_NEXT_DIR = tới, -SLIDE_NEXT_DIR = lùi, 0 = chỉ mờ dần
  const [leaving, setLeaving] = useState(false); // đang trượt ra trước khi đổi hiện vật
  const [eraDir, setEraDir] = useState(1); // hướng chuyển kỷ nguyên: 1 = xuống, -1 = lên
  const [eraLeaving, setEraLeaving] = useState(false);
  const [pendingEraId, setPendingEraId] = useState(null); // kỷ nguyên sắp tới (để taskbar trượt ngay)
  const [morphing, setMorphing] = useState(false); // chỉ gắn tên morph cho khung trong lúc đang chuyển
  const panelRef = useRef(null);
  const eraViewRef = useRef(null);
  const [morphEraId, setMorphEraId] = useState(null); // kỷ nguyên mà khung sẽ "thu lại" thành khi về trang chính
  const targetRef = useRef(-1); // bản đồng bộ ngay lập tức của targetIndex cho handler bấm nhanh
  const leavingRef = useRef(false);
  const leaveStartRef = useRef(0);
  const slideNavTokenRef = useRef(0);
  const eraLeavingRef = useRef(false);
  const pendingEraIdRef = useRef(null);
  const eraTimerRef = useRef(null);
  const morphBusyRef = useRef(false);
  const morphTransitionRef = useRef(null);
  const mountedRef = useRef(true);
  const wheelLockRef = useRef(0);
  const touchRef = useRef(null);
  const frameRef = useRef(null);
  const chipBarRef = useRef(null);
  const chipRefs = useRef({});
  const dialogRef = useRef(null);
  const closeDialogBtnRef = useRef(null);
  const readMoreBtnRef = useRef(null);
  const wasDetailOpenRef = useRef(false);

  const allTimelineArtifacts = useMemo(() => {
    return enrichTimelineArtifacts(artifacts, museums, exhibitions);
  }, [artifacts, museums, exhibitions]);

  // Gom và sắp xếp toàn bộ hiện vật theo kỷ nguyên trong một lượt duyệt duy nhất
  const artifactsByEra = useMemo(() => {
    const grouped = {};
    MASTER_ERAS.forEach((era) => {
      grouped[era.id] = [];
    });
    allTimelineArtifacts.forEach((artifact) => {
      if (grouped[artifact.eraId]) {
        grouped[artifact.eraId].push(artifact);
      }
    });
    MASTER_ERAS.forEach((era) => {
      grouped[era.id].sort((a, b) => a.approxYear - b.approxYear);
    });
    return grouped;
  }, [allTimelineArtifacts]);

  const eraCounts = useMemo(() => {
    const counts = {};
    MASTER_ERAS.forEach((era) => {
      counts[era.id] = (artifactsByEra[era.id] || EMPTY).length;
    });
    return counts;
  }, [artifactsByEra]);

  const activeEra = useMemo(() => {
    return MASTER_ERAS.find((e) => e.id === activeEraId) || null;
  }, [activeEraId]);

  const activeEraIndex = useMemo(() => {
    return Math.max(
      0,
      MASTER_ERAS.findIndex((e) => e.id === (pendingEraId || activeEraId)),
    );
  }, [activeEraId, pendingEraId]);

  const eraArtifacts = activeEraId ? artifactsByEra[activeEraId] || EMPTY : EMPTY;

  const currentArtifact = displayIndex >= 0 ? eraArtifacts[displayIndex] : null;
  const detailDescription = currentArtifact
    ? currentArtifact.description ||
      currentArtifact.shortDescription ||
      currentArtifact.historicalSignificance ||
      "Đang cập nhật thông tin."
    : "";
  // Ưu tiên ảnh gốc; ảnh thumbnail thường đã bị cắt sẵn nên chỉ dùng làm dự phòng
  const imageSources = useMemo(
    () => getArtifactImageSources(currentArtifact),
    [currentArtifact],
  );
  const imageKey = imageSources.join("|");

  const getMuseumName = (artifact) => {
    if (!artifact) return "—";
    if (artifact.museumName && artifact.museumName !== "Bảo tàng")
      return artifact.museumName;
    if (artifact.museumShortName && artifact.museumShortName !== "Bảo tàng")
      return artifact.museumShortName;
    if (artifact.museumId && museums?.length) {
      const found = museums.find(
        (m) => m.id === artifact.museumId || m.slug === artifact.museumId,
      );
      if (found) return found.name || found.shortName || "—";
    }
    if (artifact.museum?.name) return artifact.museum.name;
    if (artifact.museum?.shortName) return artifact.museum.shortName;
    if (artifact.origin && artifact.origin !== "Bảo tàng")
      return artifact.origin;
    return "—";
  };

  // Đo độ sáng vùng góc dưới bên trái của ảnh để chọn màu chữ tương phản.
  // Dùng cache theo URL + ghi nhớ domain CORS bị chặn để không thử lại / không spam lỗi Console.
  useEffect(() => {
    if (!imageSources.length) {
      setTone("dark");
      return undefined;
    }
    const cachedUrl = imageSources.find((u) => IMAGE_TONE_CACHE.has(u));
    if (cachedUrl) {
      setTone(IMAGE_TONE_CACHE.get(cachedUrl));
      return undefined;
    }
    setTone("dark");
    let cancelled = false;
    const fw = frameRef.current?.clientWidth || 4;
    const fh = frameRef.current?.clientHeight || 3;
    measureArtifactTone(imageSources, fw / fh).then((nextTone) => {
      if (!cancelled) setTone(nextTone);
    });
    return () => {
      cancelled = true;
    };
  }, [imageKey, imageSources]);

  // Prefetch ảnh hàng xóm (+1, -1, +2) và đo trước tone trong lúc trình duyệt rảnh
  useEffect(() => {
    if (!activeEraId || displayIndex < 0 || !eraArtifacts.length) {
      return undefined;
    }
    let cancelled = false;
    const idleId = idle(() => {
      if (cancelled) return;
      const fw = frameRef.current?.clientWidth || 4;
      const fh = frameRef.current?.clientHeight || 3;
      const aspect = fw / fh;
      const neighborIndices = [
        displayIndex + 1,
        displayIndex - 1,
        displayIndex + 2,
      ];
      neighborIndices.forEach((idx) => {
        if (idx < 0 || idx >= eraArtifacts.length) return;
        const art = eraArtifacts[idx];
        const sources = getArtifactImageSources(art);
        const url = sources[0];
        if (!url) return;
        preloadImage(url).then((ok) => {
          if (ok && !cancelled && mountedRef.current) {
            measureArtifactTone(sources, aspect);
          }
        });
      });
    });
    return () => {
      cancelled = true;
      cancelIdle(idleId);
    };
  }, [activeEraId, displayIndex, eraArtifacts]);

  const prefetchArtifact = useCallback((artifact) => {
    if (!artifact) return;
    const sources = getArtifactImageSources(artifact);
    const url = sources[0];
    if (!url) return;
    preloadImage(url).then((ok) => {
      if (ok && mountedRef.current) {
        const fw = frameRef.current?.clientWidth || 4;
        const fh = frameRef.current?.clientHeight || 3;
        measureArtifactTone(sources, fw / fh);
      }
    });
  }, []);

  const prefetchEraArtifacts = useCallback(
    (eraId, limit = 2) => {
      const list = artifactsByEra[eraId] || EMPTY;
      for (let i = 0; i < Math.min(limit, list.length); i += 1) {
        prefetchArtifact(list[i]);
      }
    },
    [artifactsByEra, prefetchArtifact],
  );

  const prefetchEraPreview = useCallback(
    (eraId) => prefetchEraArtifacts(eraId, 2),
    [prefetchEraArtifacts],
  );

  const registerChipRef = useCallback((idx, el) => {
    if (el) chipRefs.current[idx] = el;
    else delete chipRefs.current[idx];
  }, []);

  // Giải mã sẵn ảnh nền Hero ngay khi mount để quay về trang chính không chớp trống
  useEffect(() => {
    preloadImage(backgroundHeaderTimeline);
  }, []);

  // Sau khi vào kỷ nguyên (đang đọc trang Sơ lược), preload trước 3 hiện vật đầu trong lúc rảnh
  useEffect(() => {
    if (!activeEraId || displayIndex !== -1) return undefined;
    const idleId = idle(() => {
      if (mountedRef.current) prefetchEraArtifacts(activeEraId, 3);
    });
    return () => cancelIdle(idleId);
  }, [activeEraId, displayIndex, prefetchEraArtifacts]);

  // Thông báo cho App khi vào/rời chế độ xem Kỷ nguyên (ẩn Footer & khóa Lenis)
  useEffect(() => {
    if (onEraViewChange) onEraViewChange(Boolean(activeEraId));
  }, [activeEraId, onEraViewChange]);

  // Đổi kỷ nguyên → về trang mô tả, đóng ô chi tiết, dọn ref thanh chip
  useEffect(() => {
    slideNavTokenRef.current += 1;
    setDisplayIndex(-1);
    setTargetIndex(-1);
    targetRef.current = -1;
    leavingRef.current = false;
    setLeaving(false);
    setIsDetailOpen(false);
    setSkipReveal(false);
    chipRefs.current = {};
  }, [activeEraId]);

  // Reset trạng thái bỏ qua hiệu ứng chữ khi đổi kỷ nguyên hoặc đổi hiện vật
  useEffect(() => {
    setSkipReveal(false);
  }, [displayIndex, activeEraId]);

  // Dọn mọi timer chuyển cảnh, hủy View Transition đang chạy và mở lại cuộn khi rời trang
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      slideNavTokenRef.current += 1;
      clearTimeout(eraTimerRef.current);
      if (
        morphTransitionRef.current &&
        typeof morphTransitionRef.current.skipTransition === "function"
      ) {
        morphTransitionRef.current.skipTransition();
      }
      morphTransitionRef.current = null;
      morphBusyRef.current = false;
      if (onEraViewChange) onEraViewChange(false);
    };
  }, [onEraViewChange]);

  // Cuộn thanh chip để chip đích đang chọn luôn nằm giữa
  useEffect(() => {
    const bar = chipBarRef.current;
    const el = chipRefs.current[targetIndex];
    if (!bar || !el) return;
    bar.scrollTo({
      left: el.offsetLeft - bar.clientWidth / 2 + el.offsetWidth / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [targetIndex, activeEraId, reducedMotion]);

  // ----- Trang chính ↔ kỷ nguyên: hiệu ứng MORPH (View Transitions API) -----
  // Ô kỷ nguyên vừa bấm "nở ra" thành khung kỷ nguyên; khi quay về, khung thu lại thành đúng ô đó.
  // Trình duyệt chưa hỗ trợ (hoặc người dùng bật "giảm chuyển động") thì đổi trang ngay.
  const morphPerfIdRef = useRef(0);
  const runMorph = useCallback(
    (update, sourceEl, { beforeUpdate, perfLabel } = {}) => {
      if (morphBusyRef.current) return;
      const perfTag =
        import.meta.env.DEV && perfLabel
          ? `tl-morph-${++morphPerfIdRef.current}`
          : null;
      if (import.meta.env.DEV && perfTag && typeof performance !== "undefined") {
        performance.mark(`${perfTag}:start`);
      }
      const logMorphMeasure = () => {
        if (import.meta.env.DEV && perfTag && typeof performance !== "undefined") {
          performance.mark(`${perfTag}:dom`);
          const m = performance.measure(
            perfTag,
            `${perfTag}:start`,
            `${perfTag}:dom`,
          );
          console.debug(
            `[timeline perf] ${perfLabel} (click -> DOM): ${m.duration.toFixed(1)}ms`,
          );
        }
      };

      const canMorph =
        !reducedMotion &&
        typeof document !== "undefined" &&
        typeof document.startViewTransition === "function";
      if (!canMorph) {
        const applyFallback = () => {
          if (!mountedRef.current) return;
          update();
          setMorphEraId(null);
          setMorphing(false);
          window.scrollTo(0, 0);
          logMorphMeasure();
        };
        if (beforeUpdate) {
          morphBusyRef.current = true;
          Promise.resolve(beforeUpdate()).finally(() => {
            morphBusyRef.current = false;
            applyFallback();
          });
        } else {
          applyFallback();
        }
        return;
      }
      morphBusyRef.current = true;
      if (sourceEl) sourceEl.style.viewTransitionName = "era-morph";
      const finish = () => {
        morphBusyRef.current = false;
        morphTransitionRef.current = null;
        if (sourceEl) sourceEl.style.viewTransitionName = "";
        if (!mountedRef.current) return;
        setMorphEraId(null);
        setMorphing(false);
      };
      try {
        const transition = document.startViewTransition(async () => {
          if (beforeUpdate) await beforeUpdate();
          if (!mountedRef.current) return;
          flushSync(update);
          window.scrollTo(0, 0);
          logMorphMeasure();
        });
        morphTransitionRef.current = transition;
        transition.finished.then(finish, finish);
      } catch (err) {
        update();
        finish();
        logMorphMeasure();
      }
    },
    [reducedMotion],
  );

  const enterEra = useCallback(
    (era, event) => {
      clearTimeout(eraTimerRef.current);
      slideNavTokenRef.current += 1;
      eraLeavingRef.current = false;
      pendingEraIdRef.current = null;
      leavingRef.current = false;
      runMorph(
        () => {
          setSlideDir(0);
          setEraDir(1);
          setEraLeaving(false);
          setPendingEraId(null);
          setLeaving(false);
          setMorphing(true);
          setActiveEraId(era.id);
        },
        event && event.currentTarget,
        { perfLabel: `enter:${era.id}` },
      );
    },
    [runMorph],
  );

  const handleBackToHome = useCallback(() => {
    clearTimeout(eraTimerRef.current);
    slideNavTokenRef.current += 1;
    eraLeavingRef.current = false;
    pendingEraIdRef.current = null;
    leavingRef.current = false;
    targetRef.current = -1;
    const leavingId = activeEraId;
    runMorph(
      () => {
        setMorphEraId(leavingId);
        setActiveEraId(null);
        setPendingEraId(null);
        setEraLeaving(false);
        setLeaving(false);
        setDisplayIndex(-1);
        setTargetIndex(-1);
        setIsDetailOpen(false);
        setMorphing(false);
      },
      panelRef.current,
      {
        beforeUpdate: () => whenReady(backgroundHeaderTimeline, 600),
        perfLabel: "leave:home",
      },
    );
  }, [activeEraId, runMorph]);

  // ----- Kỷ nguyên ↔ kỷ nguyên: nội dung trượt ra theo chiều dọc, nội dung mới trượt vào -----
  const switchEra = (targetId) => {
    if (morphBusyRef.current) return;
    const currentId = pendingEraIdRef.current || activeEraId;
    if (targetId === currentId) return;
    const from = MASTER_ERAS.findIndex((e) => e.id === currentId);
    const to = MASTER_ERAS.findIndex((e) => e.id === targetId);
    setEraDir(to > from ? 1 : -1);
    setIsDetailOpen(false);
    slideNavTokenRef.current += 1;
    leavingRef.current = false;
    setLeaving(false);
    if (reducedMotion) {
      clearTimeout(eraTimerRef.current);
      eraLeavingRef.current = false;
      pendingEraIdRef.current = null;
      setPendingEraId(null);
      setEraLeaving(false);
      setSlideDir(0);
      setActiveEraId(targetId);
      return;
    }
    pendingEraIdRef.current = targetId;
    eraLeavingRef.current = true;
    setPendingEraId(targetId); // thanh trượt ở taskbar chạy ngay
    setEraLeaving(true);
    clearTimeout(eraTimerRef.current);
    eraTimerRef.current = setTimeout(() => {
      eraLeavingRef.current = false;
      pendingEraIdRef.current = null;
      setSlideDir(0);
      setActiveEraId(targetId);
      setPendingEraId(null);
      setEraLeaving(false);
    }, ERA_OUT_MS);
  };

  // ----- Hiện vật ↔ hiện vật: đợi ảnh đích giải mã song song với trượt ra để hết khung trống -----
  const goTo = useCallback(
    (index) => {
      if (
        eraLeavingRef.current ||
        pendingEraIdRef.current ||
        morphBusyRef.current
      ) {
        return;
      }
      const clamped = Math.max(-1, Math.min(index, eraArtifacts.length - 1));
      if (clamped === targetRef.current) return;
      const prevTarget = targetRef.current;
      targetRef.current = clamped;
      setTargetIndex(clamped);

      const token = ++slideNavTokenRef.current;
      const targetArtifact = clamped >= 0 ? eraArtifacts[clamped] : null;
      const targetUrl = pickImageSrc(targetArtifact);
      const perfTag = import.meta.env.DEV ? `tl-slide-${token}` : null;
      if (import.meta.env.DEV && typeof performance !== "undefined") {
        performance.mark(`${perfTag}:start`);
      }

      if (reducedMotion) {
        leavingRef.current = false;
        setLeaving(false);
        setSlideDir(clamped > prevTarget ? SLIDE_NEXT_DIR : -SLIDE_NEXT_DIR);
        whenReady(targetUrl, 800).then(() => {
          if (!mountedRef.current || slideNavTokenRef.current !== token) return;
          setDisplayIndex(clamped);
          if (import.meta.env.DEV && typeof performance !== "undefined") {
            requestAnimationFrame(() => {
              performance.mark(`${perfTag}:end`);
              const m = performance.measure(
                perfTag,
                `${perfTag}:start`,
                `${perfTag}:end`,
              );
              console.debug(
                `[timeline perf] slide -> ${clamped}: ${m.duration.toFixed(1)}ms`,
              );
            });
          }
        });
        return;
      }

      // Nếu đang trượt ra thì giữ nguyên hướng --dir hiện tại để khung không giật ngược giữa chừng
      let outWaitMs = SLIDE_OUT_MS;
      if (!leavingRef.current) {
        setSlideDir(clamped > prevTarget ? SLIDE_NEXT_DIR : -SLIDE_NEXT_DIR);
        leavingRef.current = true;
        leaveStartRef.current = Date.now();
        setLeaving(true);
      } else {
        outWaitMs = Math.max(
          0,
          SLIDE_OUT_MS - (Date.now() - leaveStartRef.current),
        );
      }

      Promise.all([wait(outWaitMs), whenReady(targetUrl, 800)]).then(() => {
        if (!mountedRef.current || slideNavTokenRef.current !== token) return;
        leavingRef.current = false;
        setDisplayIndex(clamped);
        setLeaving(false);
        if (import.meta.env.DEV && typeof performance !== "undefined") {
          requestAnimationFrame(() => {
            performance.mark(`${perfTag}:end`);
            const m = performance.measure(
              perfTag,
              `${perfTag}:start`,
              `${perfTag}:end`,
            );
            console.debug(
              `[timeline perf] slide -> ${clamped}: ${m.duration.toFixed(1)}ms`,
            );
          });
        }
      });
    },
    [eraArtifacts, reducedMotion],
  );

  const goNext = useCallback(() => goTo(targetRef.current + 1), [goTo]);
  const goPrev = useCallback(() => goTo(targetRef.current - 1), [goTo]);

  // Nội dung trích dẫn và sơ lược kỷ nguyên (hiện lần lượt từng khối fade + trồi nhẹ)
  const quoteText =
    activeEra && activeEra.quote
      ? activeEra.quote.replace(/^["“”'\s]+|["“”'\s]+$/g, "")
      : "";
  const quoteDisplay = quoteText ? `“${quoteText}”` : "";
  const summaryText = (activeEra && activeEra.summary) || "";

  const skipRevealRef = useRef(skipReveal);
  skipRevealRef.current = skipReveal;

  const triggerSkipReveal = useCallback(() => {
    if (!skipRevealRef.current) setSkipReveal(true);
  }, []);

  // Phím ← → chuyển slide, Esc đóng ô chi tiết, phím bất kỳ bỏ qua hiệu ứng chữ hiện từng từ
  useEffect(() => {
    if (!activeEraId) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (isDetailOpen) {
          setIsDetailOpen(false);
          return;
        }
        if (!skipRevealRef.current) setSkipReveal(true);
        return;
      }
      if (isDetailOpen || eraLeavingRef.current || morphBusyRef.current) return;
      const el = e.target;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        goNext();
        return;
      }
      if (e.key === "ArrowLeft") {
        goPrev();
        return;
      }
      if (
        !skipRevealRef.current &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        e.key !== "Shift" &&
        e.key !== "Control" &&
        e.key !== "Alt" &&
        e.key !== "Meta" &&
        e.key !== "Tab"
      ) {
        const isButton = el && el.tagName === "BUTTON";
        if (!(isButton && (e.key === "Enter" || e.key === " "))) {
          if (e.key === " ") e.preventDefault();
          setSkipReveal(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeEraId, isDetailOpen, goNext, goPrev]);

  // Wheel native { passive: false } trên khung kỷ nguyên để ngăn cuộn trang và chuyển slide mượt
  useEffect(() => {
    const container = eraViewRef.current;
    if (!activeEraId || !container) return undefined;
    const onWheelNative = (e) => {
      if (isDetailOpen) return;
      if (e.target && e.target.closest && e.target.closest("[data-no-wheel]")) {
        return;
      }
      const summaryEl =
        e.target && e.target.closest && e.target.closest("[data-summary-scroll]");
      if (summaryEl && summaryEl.scrollHeight > summaryEl.clientHeight + 2) {
        const atTop = summaryEl.scrollTop <= 0;
        const atBottom =
          summaryEl.scrollTop + summaryEl.clientHeight >=
          summaryEl.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }
      e.preventDefault();
      if (Math.abs(e.deltaY) < 20) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 800) return;
      wheelLockRef.current = now;
      if (e.deltaY > 0) goNext();
      else goPrev();
    };
    container.addEventListener("wheel", onWheelNative, { passive: false });
    return () => container.removeEventListener("wheel", onWheelNative);
  }, [activeEraId, isDetailOpen, goNext, goPrev]);

  // Wheel native { passive: false } trên thanh chip để lăn chuột dọc cuộn ngang mượt
  useEffect(() => {
    const bar = chipBarRef.current;
    if (!activeEraId || !bar) return undefined;
    const onChipWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        if (bar.scrollWidth > bar.clientWidth) {
          e.preventDefault();
          bar.scrollLeft += e.deltaY;
        }
      }
    };
    bar.addEventListener("wheel", onChipWheel, { passive: false });
    return () => bar.removeEventListener("wheel", onChipWheel);
  }, [activeEraId]);

  const handleTouchStart = (e) => {
    if (isDetailOpen) return;
    const target = e.target;
    if (
      target &&
      target.closest &&
      target.closest("[data-no-wheel], [data-summary-scroll]")
    ) {
      touchRef.current = null;
      return;
    }
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchRef.current || isDetailOpen) return;
    const dx = e.changedTouches[0].clientX - touchRef.current.x;
    const dy = e.changedTouches[0].clientY - touchRef.current.y;
    touchRef.current = null;
    // Chỉ nhận vuốt NGANG để chuyển slide (không cướp vuốt dọc)
    if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 50) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  // Quản lý focus cho ô chi tiết: đưa focus vào dialog khi mở và trả focus về "Đọc thêm" khi đóng
  useEffect(() => {
    if (isDetailOpen) {
      wasDetailOpenRef.current = true;
      const raf = requestAnimationFrame(() => {
        if (closeDialogBtnRef.current) {
          closeDialogBtnRef.current.focus();
        } else if (dialogRef.current) {
          dialogRef.current.focus();
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    if (wasDetailOpenRef.current) {
      wasDetailOpenRef.current = false;
      const raf = requestAnimationFrame(() => {
        if (readMoreBtnRef.current && readMoreBtnRef.current.isConnected) {
          readMoreBtnRef.current.focus();
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [isDetailOpen]);

  const handleDialogKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      setIsDetailOpen(false);
      return;
    }
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) {
      e.preventDefault();
      dialogRef.current.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  };

  const handleTabListKeyDown = (e) => {
    const maxIndex = eraArtifacts.length - 1;
    let nextIdx = null;
    if (e.key === "Home") {
      nextIdx = -1;
    } else if (e.key === "End") {
      nextIdx = maxIndex;
    } else if (e.key === "ArrowRight") {
      nextIdx = Math.min(maxIndex, targetRef.current + 1);
    } else if (e.key === "ArrowLeft") {
      nextIdx = Math.max(-1, targetRef.current - 1);
    } else {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    goTo(nextIdx);
    const nextTab = chipRefs.current[nextIdx];
    if (nextTab) nextTab.focus();
  };

  // Nút lướt chỉ hiện khi còn trang để đi (đọc vị trí đích để phản hồi tức thì)
  const showPrev = targetIndex > -1;
  const showNext = targetIndex < eraArtifacts.length - 1;

  // Màu chữ ghi đè lên ảnh: luôn tương phản với vùng ảnh phía sau
  const isLight = tone === "light";
  const textMain = isLight
    ? "text-[#222] [text-shadow:0_1px_10px_rgba(255,255,255,0.55)]"
    : "text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]";
  const textSub = isLight ? "text-[#222]/80" : "text-white/85";
  const scrim = isLight
    ? "from-white/80 via-white/30 to-transparent"
    : "from-black/75 via-black/30 to-transparent";
  const readBtn = isLight
    ? "bg-[#222] text-white hover:bg-black"
    : "bg-white text-[#222] hover:bg-[#F0EEE8]";

  const artifactName = currentArtifact ? currentArtifact.name || "" : "";
  const artifactYear = currentArtifact
    ? currentArtifact.period || currentArtifact.approxYear
    : "";
  const artifactMeta = currentArtifact
    ? `Hiện vật ${displayIndex + 1}/${eraArtifacts.length}${artifactYear ? ` • ${artifactYear}` : ""}`
    : "";
  const totalErasFormatted = String(MASTER_ERAS.length).padStart(2, "0");
  const liveAnnouncement = !activeEra
    ? ""
    : displayIndex === -1
      ? `${activeEra.name} — Sơ lược kỷ nguyên`
      : currentArtifact
        ? `${currentArtifact.name}, hiện vật ${displayIndex + 1} trên ${eraArtifacts.length}${artifactYear ? `, ${artifactYear}` : ""}`
        : "";
  const artifactNameOpts = { delay: 220, budget: 260, minStep: 14, maxStep: 38 };
  const artifactMetaStart = Math.max(
    220,
    revealDuration(artifactName, artifactNameOpts) - 380,
  );
  const artifactMetaOpts = {
    delay: artifactMetaStart,
    budget: 180,
    minStep: 12,
    maxStep: 30,
  };
  const readMoreRevealStart = Math.max(
    artifactMetaStart,
    revealDuration(artifactMeta, artifactMetaOpts) - 360,
  );

  return (
    <div className="bg-[#FAF9F6] text-[#222] min-h-screen min-h-[100dvh] relative overflow-hidden">
      {/* ================================================================ */}
      {/* TRANG ĐẦU: HERO + TASKBAR NẰM YÊN Ở ĐÁY HERO                     */}
      {/* (không dùng fixed → cuộn xuống sẽ thấy footer bình thường)       */}
      {/* ================================================================ */}
      {!activeEraId && (
        <section className="relative flex min-h-screen min-h-[100dvh] w-full flex-col overflow-hidden">
          <img
            src={backgroundHeaderTimeline}
            alt="Dòng chảy di sản"
            decoding="async"
            fetchpriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/55" />

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-8 pt-28 text-center sm:px-10">
            <h1
              className="tl-reveal font-serif font-bold uppercase text-white text-4xl/[1.32] sm:text-6xl/[1.32] lg:text-7xl/[1.32] tracking-tight drop-shadow-lg"
              style={{ animationDelay: "0.2s", lineHeight: 1.32 }}
            >
              Dòng chảy di sản
              <br />
              ngàn năm
            </h1>
            <p
              className="tl-reveal mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-white/90 drop-shadow"
              style={{ animationDelay: "0.35s" }}
            >
              Hành trình du hành qua các kỷ nguyên hào hùng của dân tộc Việt
              Nam, kết nối trọn vẹn kho tàng bảo vật và chứng tích lịch sử từ
              các bảo tàng hàng đầu.
            </p>
          </div>

          {/* Taskbar kiểu Windows: nằm trong hero, căn giữa, các ô bằng nhau */}
          <div className="relative z-10 flex flex-col items-center px-3 pb-6 sm:px-6">
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-white drop-shadow">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Chọn kỷ nguyên khám phá
            </p>

            <nav
              aria-label="Chọn kỷ nguyên khám phá"
              className="flex w-full max-w-6xl gap-1.5 overflow-x-auto tl-no-scrollbar rounded-3xl border border-white/25 bg-slate-900/40 p-2 shadow-2xl backdrop-blur-xl"
            >
              {MASTER_ERAS.map((era) => (
                <HeroEraCard
                  key={era.id}
                  era={era}
                  count={eraCounts[era.id] || 0}
                  isMorphTarget={morphEraId === era.id}
                  onEnter={enterEra}
                  onPrefetch={prefetchEraPreview}
                />
              ))}
            </nav>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* TRANG KỶ NGUYÊN                                                  */}
      {/* ================================================================ */}
      {activeEraId && activeEra && (
        <div
          ref={eraViewRef}
          data-lenis-prevent
          className="relative h-screen h-[100dvh] overflow-hidden bg-[#FAF9F6] px-3 pb-3 pt-24 sm:px-6 sm:pb-5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Live region cố định luôn mount ngoài thẻ slide để screen reader đọc ổn định */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {liveAnnouncement}
          </div>

          {/* Khối bo tròn kiểu "Our Highlights" */}
          <div
            ref={panelRef}
            className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#E2DED5] bg-[#F0EEE8] sm:rounded-[2.5rem]"
            style={{ viewTransitionName: morphing ? "era-morph" : undefined }}
          >
            {/* ===== TASKBAR DỌC BÊN TRÁI: ô đầu = về trang chủ timeline, bên dưới = các kỷ nguyên ===== */}
            <aside className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-40">
              <nav
                aria-label="Chọn kỷ nguyên khám phá"
                className="tl-from-left flex flex-col items-center gap-2 rounded-[28px] border border-[#E2DED5] bg-[#FAF9F6]/95 p-2 shadow-lg [--item:2.75rem] sm:[--item:3rem]"
                style={{ animationDelay: "0.18s" }}
              >
                <TaskbarItem
                  onClick={handleBackToHome}
                  title="Trang chủ Trục thời gian"
                  subtitle="Chọn lại kỷ nguyên"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 11l9-8 9 8" />
                    <path d="M5 10v10h5v-6h4v6h5V10" />
                  </svg>
                </TaskbarItem>

                <div className="h-px w-8 bg-[#E2DED5]" aria-hidden="true" />

                <div
                  className="relative flex flex-col items-center gap-2"
                  style={{ "--idx": activeEraIndex }}
                >
                  <span
                    className="absolute bottom-4 top-4 left-1/2 w-px -translate-x-1/2 bg-[#222]/15"
                    aria-hidden="true"
                  />

                  {/* Thanh trượt: nền + vạch chỉ báo trượt mượt tới ô kỷ nguyên mới */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 z-0 h-[var(--item)] w-[var(--item)] rounded-2xl bg-[#222] shadow-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                    style={{
                      transform:
                        "translateY(calc(var(--idx) * (var(--item) + 0.5rem)))",
                    }}
                  >
                    <span className="absolute -left-1.5 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-[#222]" />
                  </span>

                  {MASTER_ERAS.map((era) => (
                    <TaskbarItem
                      key={era.id}
                      active={era.id === (pendingEraId || activeEraId)}
                      onClick={() => switchEra(era.id)}
                      onPointerEnter={() => prefetchEraPreview(era.id)}
                      onFocus={() => prefetchEraPreview(era.id)}
                      title={`0${era.order}. ${era.name}`}
                      subtitle={`${era.timeRange} • ${eraCounts[era.id] || 0} hiện vật`}
                    >
                      0{era.order}
                    </TaskbarItem>
                  ))}
                </div>
              </nav>
            </aside>

            {/* Vùng nội dung: trượt ra/vào theo chiều dọc khi đổi kỷ nguyên */}
            <div
              key={activeEra.id}
              className={`flex min-h-0 flex-1 flex-col ${eraLeaving ? "tl-era-out" : "tl-era-in"}`}
              style={{ "--edir": eraDir }}
            >
              {/* ===== SÂN KHẤU: [nút trước] [nội dung] [nút sau] ===== */}
              <div className="flex min-h-0 flex-1 items-stretch gap-2 pb-3 pl-20 pr-3 pt-5 sm:pl-24 sm:pr-6 lg:gap-5 lg:pl-28">
                {/* Ô lướt trước (desktop). Luôn giữ chỗ để khung không bị lệch khi nút ẩn */}
                <div className="hidden md:flex w-14 lg:w-20 shrink-0 items-center justify-center">
                  {showPrev && (
                    <ArrowButton
                      dir="prev"
                      onClick={goPrev}
                      label="Slide trước"
                      className="h-14 w-14 lg:h-16 lg:w-16"
                    />
                  )}
                </div>

                <div
                  role="tabpanel"
                  id="tl-tabpanel"
                  aria-labelledby={
                    targetIndex === -1
                      ? "tl-tab-summary"
                      : `tl-tab-${targetIndex}`
                  }
                  className="flex min-w-0 flex-1 items-center justify-center"
                >
                  {/* Trượt ra/vào theo hướng lướt khi đổi hiện vật (hoặc về trang tóm tắt) */}
                  <div
                    key={`${activeEra.id}-${displayIndex}`}
                    className={`flex h-full w-full items-center justify-center ${leaving ? "tl-slide-out" : "tl-slide-in"}`}
                    style={{ "--dir": slideDir }}
                  >
                    {/* ----- TRANG 1: MÔ TẢ SƠ BỘ KỶ NGUYÊN ----- */}
                    {displayIndex === -1 && (
                      <div
                        key={activeEra.id}
                        data-summary-scroll
                        data-lenis-prevent
                        onClick={triggerSkipReveal}
                        className={`${skipReveal ? "tl-reveal-skip " : ""}tl-no-scrollbar flex max-h-full w-full max-w-3xl flex-col items-center overflow-y-auto text-center text-[#222]`}
                      >
                        {/* Cỡ chữ và khoảng cách co theo chiều cao màn hình để toàn bộ nội dung vừa một trang */}
                        <div
                          className="tl-summary-in flex flex-wrap items-center justify-center gap-3"
                          style={{
                            marginBottom: "clamp(0.5rem, 1.8vh, 1.25rem)",
                            animationDelay: "220ms",
                          }}
                        >
                          <span className="rounded-full border-2 border-[#222] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]">
                            Kỷ nguyên{" "}
                            {String(activeEra.order).padStart(2, "0")} /{" "}
                            {totalErasFormatted}
                          </span>
                          <span className="rounded-full border border-[#222]/30 px-3.5 py-1 text-[11px] font-bold">
                            {activeEra.timeRange}
                          </span>
                        </div>

                        <h1
                          className="tl-summary-in font-bold uppercase tracking-normal [text-wrap:balance]"
                          style={{
                            fontSize: "clamp(1.6rem, 5.4vh, 3rem)",
                            lineHeight: 1.3,
                            marginBottom: "clamp(0.25rem, 1vh, 0.75rem)",
                            animationDelay: "310ms",
                          }}
                        >
                          {activeEra.name}
                        </h1>

                        {activeEra.nameEn && (
                          <p
                            className="tl-summary-in font-serif italic text-[#59564E]"
                            style={{
                              fontSize: "clamp(0.9rem, 2.2vh, 1.15rem)",
                              lineHeight: 1.35,
                              marginBottom: "clamp(0.5rem, 1.8vh, 1.25rem)",
                              animationDelay: "390ms",
                            }}
                          >
                            {activeEra.nameEn}
                          </p>
                        )}

                        {quoteDisplay && (
                          <div
                            className="tl-summary-in w-full rounded-r-2xl border-l-4 border-[#222] bg-[#FAF9F6] text-left"
                            style={{
                              padding: "clamp(0.5rem, 1.5vh, 1rem) 1.25rem",
                              marginBottom: "clamp(0.5rem, 1.8vh, 1.25rem)",
                              animationDelay: "470ms",
                            }}
                          >
                            <p
                              className="font-serif italic"
                              style={{
                                fontSize: "clamp(0.8rem, 1.9vh, 1rem)",
                                lineHeight: 1.6,
                              }}
                            >
                              {quoteDisplay}
                            </p>
                          </div>
                        )}

                        <p
                          className="tl-summary-in text-[#222]/80 [text-wrap:pretty]"
                          style={{
                            fontSize: "clamp(0.8rem, 1.9vh, 1rem)",
                            lineHeight: 1.6,
                            animationDelay: "560ms",
                          }}
                        >
                          {summaryText}
                        </p>

                        {eraArtifacts.length > 0 ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              goNext();
                            }}
                            style={{
                              marginTop: "clamp(0.75rem, 2.2vh, 1.5rem)",
                              padding: "clamp(0.5rem, 1.5vh, 0.75rem) 1.5rem",
                              animationDelay: "660ms",
                            }}
                            className="tl-summary-in inline-flex items-center gap-2 rounded-full border-2 border-[#222] text-sm font-bold uppercase tracking-wide text-[#222] transition-colors hover:bg-[#222] hover:text-white outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
                          >
                            Khám phá các hiện vật
                            <span aria-hidden="true">›</span>
                          </button>
                        ) : (
                          <p
                            role="status"
                            style={{
                              marginTop: "clamp(0.75rem, 2.2vh, 1.5rem)",
                              animationDelay: "660ms",
                            }}
                            className="tl-summary-in rounded-2xl border border-[#E2DED5] bg-[#FAF9F6] px-4 py-2.5 text-sm font-medium text-[#59564E]"
                          >
                            Kỷ nguyên này hiện chưa có hiện vật số hóa. Tư liệu
                            đang được cập nhật.
                          </p>
                        )}
                      </div>
                    )}

                    {/* ----- TRANG HIỆN VẬT: ảnh trong khung bo góc, chữ ghi đè góc dưới trái ----- */}
                    {displayIndex >= 0 && currentArtifact && (
                      <div
                        key={currentArtifact.id}
                        ref={frameRef}
                        className="relative isolate h-full max-h-[680px] w-full max-w-5xl overflow-hidden rounded-3xl bg-[#222] shadow-2xl"
                      >
                        <h1 className="sr-only">
                          {activeEra.name} — {currentArtifact.name}
                        </h1>
                        <div className="absolute inset-0">
                          {/* Lớp nền: cùng ảnh, phóng to + làm mờ để lấp phần trống hai bên.
                          Chỉ mờ dần (opacity), KHÔNG animate transform/filter để tránh lỗi vẽ dở ảnh. */}
                          <div
                            className="tl-bg-in absolute inset-0 scale-110 blur-2xl"
                            aria-hidden="true"
                          >
                            <FitImage
                              key={`bg-${imageKey}`}
                              sources={imageSources}
                              fit="cover"
                              showPlaceholder={false}
                              priority="low"
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/10" />
                          {/* Lớp chính: ảnh gốc hiển thị trọn vẹn, không bị cắt */}
                          <div className="animate-img-in absolute inset-0">
                            <FitImage
                              key={`fg-${imageKey}`}
                              sources={imageSources}
                              alt={currentArtifact.name}
                              fit="contain"
                              showPlaceholder
                              priority="high"
                            />
                          </div>
                        </div>

                        {/* Lớp phủ đổi màu theo độ sáng ảnh để chữ luôn đọc được */}
                        <div
                          className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t transition-colors duration-300 ${scrim}`}
                        />

                        <div
                          onClick={triggerSkipReveal}
                          className="absolute inset-x-0 bottom-0 p-5 sm:p-8 animate-card-in"
                        >
                          {currentArtifact.isNationalTreasure && (
                            <span
                              className="tl-reveal-crisp mb-2 inline-block rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-[#222] shadow"
                              style={{
                                animationDelay: skipReveal ? "0ms" : "180ms",
                              }}
                            >
                              Bảo vật Quốc gia
                            </span>
                          )}
                          <h2
                            title={currentArtifact.name}
                            className={`truncate whitespace-nowrap font-serif font-bold text-lg sm:text-2xl leading-[1.4] transition-colors duration-300 ${textMain}`}
                          >
                            <RevealText
                              text={artifactName}
                              delay={artifactNameOpts.delay}
                              budget={artifactNameOpts.budget}
                              minStep={artifactNameOpts.minStep}
                              maxStep={artifactNameOpts.maxStep}
                              skip={skipReveal}
                            />
                          </h2>
                          <p
                            className={`mt-2 text-sm transition-colors duration-300 ${textSub}`}
                          >
                            <RevealText
                              text={artifactMeta}
                              delay={artifactMetaOpts.delay}
                              budget={artifactMetaOpts.budget}
                              minStep={artifactMetaOpts.minStep}
                              maxStep={artifactMetaOpts.maxStep}
                              skip={skipReveal}
                            />
                          </p>
                          <button
                            ref={readMoreBtnRef}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsDetailOpen(true);
                            }}
                            style={{
                              animationDelay: skipReveal
                                ? "0ms"
                                : `${readMoreRevealStart}ms`,
                            }}
                            className={`tl-reveal-crisp mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition-colors outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${readBtn}`}
                          >
                            Đọc thêm
                            <span aria-hidden="true">›</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Ô lướt sau (desktop) */}
                <div className="hidden md:flex w-14 lg:w-20 shrink-0 items-center justify-center">
                  {showNext && (
                    <ArrowButton
                      dir="next"
                      onClick={goNext}
                      label="Slide sau"
                      className="h-14 w-14 lg:h-16 lg:w-16"
                    />
                  )}
                </div>
              </div>

              {/* ===== TRỤC DƯỚI: Sơ lược kỷ nguyên + danh sách hiện vật (thay cho dots) ===== */}
              <div
                className="shrink-0 border-t border-[#E2DED5] px-3 py-3 sm:px-5"
                data-no-wheel
              >
                <div className="flex items-center gap-2 pl-0 sm:pl-0">
                  <div className="md:hidden h-9 w-9 shrink-0">
                    {showPrev && (
                      <ArrowButton
                        dir="prev"
                        onClick={goPrev}
                        label="Slide trước"
                        className="h-9 w-9"
                      />
                    )}
                  </div>

                  <div
                    ref={chipBarRef}
                    role="tablist"
                    aria-label="Chọn trang trong kỷ nguyên"
                    onKeyDown={handleTabListKeyDown}
                    className="tl-scroll-x relative flex flex-1 gap-2 overflow-x-auto p-1 pb-3"
                  >
                    <ArtifactChip
                      id="tl-tab-summary"
                      index={-1}
                      label="Sơ lược kỷ nguyên"
                      selected={targetIndex === -1}
                      onSelect={goTo}
                      onPrefetch={prefetchArtifact}
                      registerRef={registerChipRef}
                    />

                    {eraArtifacts.map((artifact, idx) => (
                      <ArtifactChip
                        key={artifact.id}
                        id={`tl-tab-${idx}`}
                        index={idx}
                        label={`${idx + 1}. ${artifact.name}`}
                        title={artifact.name}
                        selected={targetIndex === idx}
                        artifact={artifact}
                        onSelect={goTo}
                        onPrefetch={prefetchArtifact}
                        registerRef={registerChipRef}
                      />
                    ))}
                  </div>

                  <div className="md:hidden h-9 w-9 shrink-0">
                    {showNext && (
                      <ArrowButton
                        dir="next"
                        onClick={goNext}
                        label="Slide sau"
                        className="h-9 w-9"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Ô CHI TIẾT HIỆN VẬT (mở bằng "Đọc thêm") ===== */}
          {isDetailOpen && currentArtifact && (
            <div
              className="absolute inset-0 z-[100] isolate"
              onKeyDown={handleDialogKeyDown}
            >
              {/* Lớp nền nằm dưới bảng chi tiết; nhấn ra ngoài để đóng */}
              <div
                aria-hidden="true"
                onClick={() => setIsDetailOpen(false)}
                className="absolute inset-0 z-0 h-full w-full cursor-default bg-black/35"
              />
              <section
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={`Thông tin chi tiết: ${currentArtifact.name}`}
                tabIndex={-1}
                data-no-wheel
                data-lenis-prevent
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-y-0 right-0 z-10 flex w-full flex-col overflow-y-auto bg-[#FAF9F6] px-6 pb-8 pt-6 shadow-2xl animate-panel-in outline-none sm:w-[28rem]"
              >
                <div className="sticky top-0 z-20 -mb-10 flex justify-end pointer-events-none">
                  <button
                    ref={closeDialogBtnRef}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsDetailOpen(false);
                    }}
                    aria-label="Đóng"
                    title="Đóng thông tin chi tiết"
                    className="pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2DED5] bg-[#F0EEE8] text-xl font-semibold text-[#222] shadow-md transition-colors hover:bg-[#222] hover:text-white outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
                  >
                    ×
                  </button>
                </div>

                <div className="detail-fast-in">
                  <h2 className="min-h-[2.5rem] pr-12 font-serif text-xl font-bold leading-snug text-[#222] sm:text-2xl">
                    {currentArtifact.name}
                  </h2>
                  {currentArtifact.nameEn && (
                    <p className="mt-1 font-serif text-sm italic text-[#59564E]">
                      {currentArtifact.nameEn}
                    </p>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-x-5 gap-y-3 rounded-2xl border border-[#E2DED5] bg-[#F0EEE8] p-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="mb-0.5 text-xs text-[#59564E]">Niên đại</p>
                    <p className="font-medium text-[#222]">
                      {currentArtifact.period ||
                        currentArtifact.approxYear ||
                        "—"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-[#59564E]">Chất liệu</p>
                    <p className="font-medium text-[#222] line-clamp-2">
                      {currentArtifact.material ||
                        currentArtifact.materials ||
                        "—"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-[#59564E]">Kích thước</p>
                    <p className="font-medium text-[#222]">
                      {currentArtifact.dimensions ||
                        currentArtifact.size ||
                        "—"}
                    </p>
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs text-[#59564E]">
                      Nơi phát hiện / Bảo tàng
                    </p>
                    <p className="font-medium text-[#222] line-clamp-2">
                      {getMuseumName(currentArtifact)}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#222]">
                    Ý nghĩa lịch sử & Giá trị văn hóa
                  </h3>
                  <p
                    className="detail-fast-in min-h-[90px] text-sm leading-relaxed text-[#222]/80"
                    style={{ animationDelay: "70ms" }}
                  >
                    {detailDescription}
                  </p>
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      <style>{`
        .tl-no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .tl-no-scrollbar::-webkit-scrollbar { display: none; }
        .tl-fit-contain > *, .tl-fit-cover > * { width: 100%; height: 100%; }
        .tl-fit-contain img { width: 100%; height: 100%; object-fit: contain !important; object-position: center !important; }
        .tl-fit-cover img { width: 100%; height: 100%; object-fit: cover !important; }

        /* ===== CINEMATIC: easing dài, mờ nét (blur) + trượt ===== */

        /* Hiện vật ↔ hiện vật. --dir: 1 = đi tới (lướt trái → phải), -1 = quay lại (lướt phải → trái), 0 = chỉ mờ */
        @keyframes tl-slide-in {
          from { opacity: 0; transform: translateX(calc(var(--dir, 1) * -140px)); }
          to { opacity: 1; transform: none; }
        }
        @keyframes tl-slide-out {
          from { opacity: 1; transform: none; }
          to { opacity: 0; transform: translateX(calc(var(--dir, 1) * 140px)); }
        }
        .tl-slide-in { animation: tl-slide-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .tl-slide-out { animation: tl-slide-out 0.34s cubic-bezier(0.7, 0, 0.84, 0) both; }

        /* Kỷ nguyên ↔ kỷ nguyên (--edir: 1 xuống, -1 lên) */
        @keyframes tl-era-in {
          from { opacity: 0; transform: translateY(calc(var(--edir, 1) * 56px)); }
          to { opacity: 1; transform: none; }
        }
        @keyframes tl-era-out {
          from { opacity: 1; transform: none; }
          to { opacity: 0; transform: translateY(calc(var(--edir, 1) * -56px)); }
        }
        .tl-era-in { animation: tl-era-in 0.75s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .tl-era-out { animation: tl-era-out 0.3s cubic-bezier(0.7, 0, 0.84, 0) both; }

        /* Trang Sơ lược kỷ nguyên: hiện lần lượt từng khối bằng fade + trồi nhẹ (không blur, không tách từ) */
        @keyframes tl-summary-in {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: none; }
        }
        .tl-summary-in { animation: tl-summary-in 0.55s cubic-bezier(0.16, 1, 0.3, 1) both; }

        /* Chữ hiện lên từng từ thuần CSS (không filter: blur, không timer JS) */
        .tl-word {
          display: inline-block;
          opacity: 0;
          transform: translateY(0.45em);
          animation: tl-word-in 0.52s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes tl-word-in {
          to { opacity: 1; transform: none; }
        }
        .tl-reveal-skip .tl-word,
        .tl-reveal-skip .tl-summary-in {
          animation-duration: 0.01s !important;
          animation-delay: 0s !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .tl-word { opacity: 1; transform: none; animation: none; }
        }

        /* Chữ/khối hiện lên: trồi nhẹ + rõ nét dần (Hero) */
        @keyframes tl-reveal {
          from { opacity: 0; transform: translateY(28px); filter: blur(8px); }
          to { opacity: 1; transform: none; filter: none; }
        }
        .tl-reveal { animation: tl-reveal 1.1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        /* Phần tử nằm trên khung ảnh: không animate filter: blur để tránh repaint lớn */
        @keyframes tl-reveal-crisp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: none; }
        }
        .tl-reveal-crisp { animation: tl-reveal-crisp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes tl-from-left {
          from { opacity: 0; transform: translateX(-32px); }
          to { opacity: 1; transform: none; }
        }
        .tl-from-left { animation: tl-from-left 0.68s cubic-bezier(0.16, 1, 0.3, 1) both; }

        /* Nền mờ phía sau ảnh hiện vật: chỉ mờ dần, không animate transform/filter */
        @keyframes tl-bg-in { from { opacity: 0; } to { opacity: 1; } }
        .tl-bg-in { animation: tl-bg-in 1s ease-out both; }

        /* Thanh cuộn ngang của hàng chọn hiện vật */
        .tl-scroll-x { scrollbar-width: thin; scrollbar-color: #222 #E2DED5; }
        .tl-scroll-x::-webkit-scrollbar { height: 8px; }
        .tl-scroll-x::-webkit-scrollbar-track { background: #E2DED5; border-radius: 999px; }
        .tl-scroll-x::-webkit-scrollbar-thumb { background: #222; border-radius: 999px; }

        /* ===== MORPH trang chính ↔ kỷ nguyên (View Transitions API, nhanh hơn ~25%) ===== */
        @keyframes tl-vt-out { to { opacity: 0; } }
        @keyframes tl-vt-in { from { opacity: 0; } }
        ::view-transition-group(root) {
          animation-duration: 0.65s;
          animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }
        ::view-transition-old(root) { animation: tl-vt-out 0.52s cubic-bezier(0.7, 0, 0.84, 0) both; }
        ::view-transition-new(root) { animation: tl-vt-in 0.65s 0.1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        ::view-transition-group(era-morph) {
          animation-duration: 0.72s;
          animation-timing-function: cubic-bezier(0.76, 0, 0.24, 1);
          overflow: clip;
          border-radius: 1.75rem;
        }
        ::view-transition-old(era-morph) { animation: tl-vt-out 0.32s ease-in both; mix-blend-mode: normal; }
        ::view-transition-new(era-morph) { animation: tl-vt-in 0.52s 0.2s ease-out both; mix-blend-mode: normal; }
        @media (prefers-reduced-motion: reduce) {
          ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
        }
        @keyframes img-in {
          0% { opacity: 0; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-img-in {
          animation: img-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes card-in {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-card-in {
          animation: card-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
        @keyframes detail-fast-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .detail-fast-in {
          animation: detail-fast-in 0.18s ease-out both;
        }

        @keyframes panel-in {
          0% { opacity: 0; transform: translateX(40px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-panel-in {
          animation: panel-in 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes soft-in {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-soft-in {
          animation: soft-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-img-in, .animate-card-in, .animate-panel-in, .animate-soft-in,
          .tl-slide-in, .tl-slide-out, .tl-era-in, .tl-era-out, .tl-summary-in, .tl-reveal, .tl-reveal-crisp, .tl-from-left, .tl-bg-in, .detail-fast-in {
            animation: none;
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>
    </div>
  );
}
