import React, { useState, useMemo, useRef, useEffect } from "react";
import { useMuseum } from "../context/MuseumContext";
import SafeImage from "../components/SafeImage";
import backgroundHeaderTimeline from "../assets/background_header_timeline_module.jpg";
import { MASTER_ERAS, enrichTimelineArtifacts } from "../utils/timelineUtils";

export default function TimelinePage({ navigate }) {
  const { artifacts, museums, exhibitions } = useMuseum();

  const [activeEraId, setActiveEraId] = useState(null);
  const [isEraPopupOpen, setIsEraPopupOpen] = useState(false);
  const [activeArtifactIndex, setActiveArtifactIndex] = useState(-1);
  const [displayIndex, setDisplayIndex] = useState(-1);
  const [transitionType, setTransitionType] = useState(null); // 'fade-right' | 'fade-left' | 'rise' | null

  const [typedName, setTypedName] = useState("");
  const [typedSpecs, setTypedSpecs] = useState({
    period: "",
    material: "",
    size: "",
    place: "",
  });
  const [typedDesc, setTypedDesc] = useState("");

  const popupRef = useRef(null);
  const timersRef = useRef([]);

  const allTimelineArtifacts = useMemo(() => {
    return enrichTimelineArtifacts(artifacts, museums, exhibitions);
  }, [artifacts, museums, exhibitions]);

  const eraCounts = useMemo(() => {
    const counts = {};
    MASTER_ERAS.forEach((era) => {
      counts[era.id] = allTimelineArtifacts.filter(
        (a) => a.eraId === era.id,
      ).length;
    });
    return counts;
  }, [allTimelineArtifacts]);

  const activeEra = useMemo(() => {
    return MASTER_ERAS.find((e) => e.id === activeEraId) || null;
  }, [activeEraId]);

  const eraArtifacts = useMemo(() => {
    if (!activeEraId) return [];
    return allTimelineArtifacts
      .filter((a) => a.eraId === activeEraId)
      .sort((a, b) => a.approxYear - b.approxYear);
  }, [allTimelineArtifacts, activeEraId]);

  const currentArtifact = displayIndex >= 0 ? eraArtifacts[displayIndex] : null;

  const eraBackgrounds = {
    1: "bg-[#0B1F3A]",
    2: "bg-[#123A5C]",
    3: "bg-[#1A527A]",
    4: "bg-[#2471A3]",
    5: "bg-[#5DADE2]",
  };

  const eraTextColors = {
    1: "text-white",
    2: "text-white",
    3: "text-white",
    4: "text-white",
    5: "text-[#0B1F3A]",
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(clearInterval);
    timersRef.current = [];
  };

  const typeText = (fullText, setter, speed = 28) => {
    return new Promise((resolve) => {
      let i = 0;
      setter("");
      const timer = setInterval(() => {
        i += 1;
        setter(fullText.slice(0, i));
        if (i >= fullText.length) {
          clearInterval(timer);
          resolve();
        }
      }, speed);
      timersRef.current.push(timer);
    });
  };

  useEffect(() => {
    clearAllTimers();
    setTypedName("");
    setTypedSpecs({ period: "", material: "", size: "", place: "" });
    setTypedDesc("");

    if (displayIndex < 0 || !currentArtifact) return;

    const run = async () => {
      await typeText(currentArtifact.name || "", setTypedName, 32);

      await Promise.all([
        typeText(
          currentArtifact.period || currentArtifact.approxYear || "—",
          (v) => setTypedSpecs((s) => ({ ...s, period: v })),
          24,
        ),
        typeText(
          currentArtifact.material || currentArtifact.materials || "—",
          (v) => setTypedSpecs((s) => ({ ...s, material: v })),
          24,
        ),
        typeText(
          currentArtifact.dimensions || currentArtifact.size || "—",
          (v) => setTypedSpecs((s) => ({ ...s, size: v })),
          24,
        ),
        typeText(
          currentArtifact.discoveryPlace ||
            currentArtifact.museumShortName ||
            "—",
          (v) => setTypedSpecs((s) => ({ ...s, place: v })),
          24,
        ),
      ]);

      const desc =
        currentArtifact.description ||
        currentArtifact.shortDescription ||
        currentArtifact.historicalSignificance ||
        "Đang cập nhật thông tin.";
      await typeText(desc, setTypedDesc, 18);
    };

    const delay = setTimeout(run, transitionType === "rise" ? 300 : 160);
    timersRef.current.push(delay);

    return () => clearAllTimers();
  }, [displayIndex, currentArtifact]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setIsEraPopupOpen(false);
      }
    };
    if (isEraPopupOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isEraPopupOpen]);

  useEffect(() => {
    setActiveArtifactIndex(-1);
    setDisplayIndex(-1);
    setTransitionType(null);
  }, [activeEraId]);

  const handleSelectEra = (eraId) => {
    setActiveEraId(eraId);
    setIsEraPopupOpen(false);
  };

  const handleBackToHome = () => {
    setActiveEraId(null);
    setIsEraPopupOpen(false);
    setActiveArtifactIndex(-1);
    setDisplayIndex(-1);
  };

  // Chọn từ thanh dưới
  const selectFromBar = (index) => {
    if (index === displayIndex) return;
    setTransitionType("rise");
    setActiveArtifactIndex(index);
    setDisplayIndex(index);
  };

  // Nút phải (tiếp theo) → fade + lướt từ bên phải
  const goNext = () => {
    if (displayIndex >= eraArtifacts.length - 1) return;
    setTransitionType("fade-right");
    const next = displayIndex + 1;
    setActiveArtifactIndex(next);
    setTimeout(() => setDisplayIndex(next), 30);
  };

  // Nút trái (trước đó) → fade + lướt từ bên trái
  const goPrev = () => {
    if (displayIndex <= -1) return;
    setTransitionType("fade-left");
    const next = displayIndex - 1;
    setActiveArtifactIndex(next);
    setTimeout(() => setDisplayIndex(next), 30);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#213547] min-h-screen relative overflow-hidden">
      {/* Ô CHỌN KỶ NGUYÊN */}
      <div className="fixed top-20 left-5 z-[90]" ref={popupRef}>
        <button
          onClick={() => setIsEraPopupOpen((v) => !v)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-lg border transition-all duration-300 text-sm font-bold
            ${
              isEraPopupOpen
                ? "bg-[#034A7F] text-white border-[#034A7F]"
                : activeEraId
                  ? "bg-white/90 backdrop-blur text-[#034A7F] border-white/70"
                  : "bg-white/95 backdrop-blur text-[#034A7F] border-white/60 hover:bg-white"
            }
          `}
        >
          <span className="max-w-[220px] truncate">
            {activeEra
              ? `0${activeEra.order}. ${activeEra.name}`
              : "Chọn kỷ nguyên"}
          </span>
          <span
            className={`text-xs transition-transform duration-300 ${isEraPopupOpen ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </button>

        <div
          className={`absolute top-full left-0 mt-2 w-[300px] bg-white rounded-2xl border border-[#E2DED5] shadow-2xl overflow-hidden origin-top transition-all duration-300 ease-out
            ${isEraPopupOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"}
          `}
        >
          <div className="p-3.5 border-b border-slate-100 bg-slate-50">
            <p className="text-xs font-bold text-[#034A7F] uppercase tracking-wider">
              Chọn kỷ nguyên khám phá
            </p>
          </div>
          <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
            {MASTER_ERAS.map((era) => {
              const isActive = era.id === activeEraId;
              const count = eraCounts[era.id] || 0;
              return (
                <button
                  key={era.id}
                  onClick={() => handleSelectEra(era.id)}
                  className={`w-full p-3.5 rounded-xl text-left transition-all duration-150
                    ${isActive ? "bg-blue-50 border border-[#034A7F]/40" : "hover:bg-slate-50 border border-transparent"}
                  `}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center
                      ${isActive ? "bg-[#034A7F] text-white" : "bg-slate-100 text-slate-600"}`}
                    >
                      0{era.order}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold
                      ${isActive ? "bg-amber-400 text-[#034A7F]" : "bg-slate-100 text-slate-500"}`}
                    >
                      {count} hiện vật
                    </span>
                  </div>
                  <h4
                    className={`text-sm font-bold ${isActive ? "text-[#034A7F]" : "text-[#242424]"}`}
                  >
                    {era.name}
                  </h4>
                  <p className="text-[11px] text-[#666666] mt-0.5">
                    {era.timeRange}
                  </p>
                </button>
              );
            })}
          </div>
          {activeEraId && (
            <div className="p-2 border-t border-slate-100">
              <button
                onClick={handleBackToHome}
                className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                ← Quay về trang chủ
              </button>
            </div>
          )}
        </div>
      </div>

      {/* HERO */}
      {!activeEraId && (
        <section className="relative w-full h-screen overflow-hidden">
          <img
            src={backgroundHeaderTimeline}
            alt="Dòng chảy di sản"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight tracking-tight max-w-5xl drop-shadow-lg">
              DÒNG CHẢY DI SẢN
              <br />
              NGÀN NĂM
            </h1>
            <p className="mt-5 text-white/90 text-sm sm:text-base lg:text-lg max-w-3xl leading-relaxed drop-shadow">
              Hành trình du hành qua 5 kỷ nguyên hào hùng của dân tộc Việt Nam,
              kết nối trọn vẹn kho tàng bảo vật và chứng tích lịch sử từ các bảo
              tàng hàng đầu.
            </p>
          </div>
        </section>
      )}

      {/* NỘI DUNG KỶ NGUYÊN */}
      {activeEraId && activeEra && (
        <div
          className={`h-screen flex flex-col ${eraBackgrounds[activeEra.order] || "bg-[#0B1F3A]"}`}
        >
          <div className="flex-1 relative flex items-center justify-center px-4 sm:px-8 overflow-hidden">
            {/* TÓM TẮT */}
            {displayIndex === -1 && (
              <div
                className={`max-w-2xl w-full text-center ${eraTextColors[activeEra.order]} animate-soft-in`}
              >
                <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
                  <span
                    className={`px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border
                    ${activeEra.order <= 4 ? "border-white/40 text-white" : "border-[#0B1F3A]/40 text-[#0B1F3A]"}`}
                  >
                    KỶ NGUYÊN 0{activeEra.order} / 05
                  </span>
                  <span
                    className={`px-3.5 py-1 rounded-full text-[11px] font-bold
                    ${activeEra.order <= 4 ? "bg-white/20 text-white" : "bg-[#0B1F3A]/10 text-[#0B1F3A]"}`}
                  >
                    {activeEra.timeRange}
                  </span>
                </div>
                <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight mb-2">
                  {activeEra.name}
                </h1>
                {activeEra.nameEn && (
                  <p
                    className={`text-base sm:text-lg italic font-serif mb-6
                    ${activeEra.order <= 4 ? "text-white/75" : "text-[#0B1F3A]/70"}`}
                  >
                    {activeEra.nameEn}
                  </p>
                )}
                {activeEra.quote && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl mb-6 border-l-4 text-left
                    ${activeEra.order <= 4 ? "bg-white/10 border-white/50 text-white" : "bg-[#0B1F3A]/5 border-[#0B1F3A]/30 text-[#0B1F3A]"}`}
                  >
                    <p className="text-sm sm:text-base italic font-serif leading-relaxed">
                      “{activeEra.quote}”
                    </p>
                  </div>
                )}
                <p
                  className={`text-sm leading-relaxed ${activeEra.order <= 4 ? "text-white/80" : "text-[#0B1F3A]/80"}`}
                >
                  {activeEra.summary}
                </p>
              </div>
            )}

            {/* HIỆN VẬT */}
            {displayIndex >= 0 && currentArtifact && (
              <div
                key={currentArtifact.id}
                className={`w-full max-w-5xl
                  ${transitionType === "rise" ? "animate-rise" : ""}
                  ${transitionType === "fade-right" ? "animate-fade-right" : ""}
                  ${transitionType === "fade-left" ? "animate-fade-left" : ""}
                `}
              >
                <div className="rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[calc(100vh-170px)]">
                  <div className="lg:w-[42%] relative bg-slate-100 flex-shrink-0 overflow-hidden">
                    <SafeImage
                      src={
                        currentArtifact.thumbnailImage ||
                        (currentArtifact.images && currentArtifact.images[0])
                      }
                      alt={currentArtifact.name}
                      className="w-full h-full object-cover"
                    />
                    {currentArtifact.isNationalTreasure && (
                      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-bold shadow">
                        Bảo vật Quốc gia
                      </div>
                    )}
                  </div>

                  <div className="lg:w-[58%] p-5 sm:p-7 flex flex-col justify-center overflow-hidden">
                    <div className="space-y-4">
                      <div>
                        <h2 className="font-serif font-bold text-xl sm:text-2xl text-[#1a2a4a] leading-tight min-h-[2.5rem]">
                          {typedName}
                          {typedName.length <
                            (currentArtifact.name || "").length && (
                            <span className="inline-block w-[2px] h-5 bg-[#034A7F] ml-0.5 animate-pulse" />
                          )}
                        </h2>
                        {currentArtifact.nameEn &&
                          typedName.length >=
                            (currentArtifact.name || "").length && (
                            <p className="text-sm italic text-slate-500 font-serif mt-1">
                              {currentArtifact.nameEn}
                            </p>
                          )}
                      </div>

                      <div className="grid grid-cols-2 gap-x-5 gap-y-3 p-4 rounded-2xl bg-slate-50 text-sm">
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">
                            Niên đại
                          </p>
                          <p className="font-medium text-[#1a2a4a]">
                            {typedSpecs.period || " "}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">
                            Chất liệu
                          </p>
                          <p className="font-medium text-[#1a2a4a] line-clamp-2">
                            {typedSpecs.material || " "}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">
                            Kích thước
                          </p>
                          <p className="font-medium text-[#1a2a4a]">
                            {typedSpecs.size || " "}
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">
                            Nơi phát hiện / Bảo tàng
                          </p>
                          <p className="font-medium text-[#1a2a4a] line-clamp-2">
                            {typedSpecs.place || " "}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#034A7F] mb-1.5">
                          Ý nghĩa lịch sử & Giá trị văn hóa
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-700 min-h-[90px]">
                          {typedDesc}
                          {typedDesc.length > 0 && (
                            <span className="inline-block w-[2px] h-4 bg-[#034A7F] ml-0.5 animate-pulse" />
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Nút Trái */}
            {displayIndex > -1 && (
              <button
                onClick={goPrev}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#034A7F] shadow-lg flex items-center justify-center text-xl font-bold transition-all duration-200 hover:scale-105 active:scale-95 z-20"
              >
                ‹
              </button>
            )}

            {/* Nút Phải */}
            {displayIndex < eraArtifacts.length - 1 && (
              <button
                onClick={goNext}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#034A7F] shadow-lg flex items-center justify-center text-xl font-bold transition-all duration-200 hover:scale-105 active:scale-95 z-20"
              >
                ›
              </button>
            )}
          </div>

          {/* Hàng chọn hiện vật */}
          <div className="shrink-0 bg-black/30 backdrop-blur-md px-4 py-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => selectFromBar(-1)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200
                  ${displayIndex === -1 ? "bg-white text-[#034A7F] shadow scale-105" : "bg-white/20 text-white hover:bg-white/35"}`}
              >
                Tóm tắt
              </button>

              {eraArtifacts.map((artifact, idx) => (
                <button
                  key={artifact.id}
                  onClick={() => selectFromBar(idx)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 max-w-[180px] truncate
                    ${displayIndex === idx ? "bg-white text-[#034A7F] shadow scale-105" : "bg-white/20 text-white hover:bg-white/35"}`}
                  title={artifact.name}
                >
                  {idx + 1}. {artifact.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* ===== FADE + LƯỚT THEO HƯỚNG ===== */

        /* Bấm nút phải (tiếp theo) → fade + lướt từ bên phải vào */
        @keyframes fade-right {
          0% {
            opacity: 0;
            transform: translateX(56px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fade-right {
          animation: fade-right 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Bấm nút trái (trước đó) → fade + lướt từ bên trái vào */
        @keyframes fade-left {
          0% {
            opacity: 0;
            transform: translateX(-56px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fade-left {
          animation: fade-left 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Chọn từ thanh dưới */
        @keyframes rise {
          0% {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-rise {
          animation: rise 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Trang tóm tắt */
        @keyframes soft-in {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-soft-in {
          animation: soft-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
    </div>
  );
}
