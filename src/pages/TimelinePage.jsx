import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from '../components/SafeImage';
import backgroundHeaderTimeline from '../assets/background_header_timeline_module.jpg';
import {
  MASTER_ERAS,
  enrichTimelineArtifacts,
} from '../utils/timelineUtils';

export default function TimelinePage({ navigate }) {
  const { artifacts, museums, exhibitions } = useMuseum();

  const [activeEraId, setActiveEraId] = useState(null);
  const [displayIndex, setDisplayIndex] = useState(-1); // -1 = tóm tắt kỷ nguyên
  const [showDetail, setShowDetail] = useState(false);
  const [transitionType, setTransitionType] = useState(null);

  const [typedName, setTypedName] = useState('');
  const [typedSpecs, setTypedSpecs] = useState({ period: '', material: '', size: '', place: '' });
  const [typedDesc, setTypedDesc] = useState('');
  const timersRef = useRef([]);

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

  const eraArtifacts = useMemo(() => {
    if (!activeEraId) return [];
    return allTimelineArtifacts
      .filter((a) => a.eraId === activeEraId)
      .sort((a, b) => a.approxYear - b.approxYear);
  }, [allTimelineArtifacts, activeEraId]);

  const currentArtifact = displayIndex >= 0 ? eraArtifacts[displayIndex] : null;

  const clearAllTimers = () => {
    timersRef.current.forEach(clearInterval);
    timersRef.current = [];
  };

  const typeText = (fullText, setter, speed = 28) => {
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
      timersRef.current.push(timer);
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
    if (artifact.origin && artifact.origin !== 'Bảo tàng') return artifact.origin;
    return '—';
  };

  useEffect(() => {
    clearAllTimers();
    setTypedName('');
    setTypedSpecs({ period: '', material: '', size: '', place: '' });
    setTypedDesc('');
    setShowDetail(false);

    if (displayIndex < 0 || !currentArtifact) return;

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

    const delay = setTimeout(run, 200);
    timersRef.current.push(delay);
    return () => clearAllTimers();
  }, [displayIndex, currentArtifact]);

  useEffect(() => {
    setDisplayIndex(-1);
    setShowDetail(false);
    setTransitionType(null);
  }, [activeEraId]);

  const handleSelectEra = (eraId) => {
    setActiveEraId(eraId);
    setDisplayIndex(-1);
  };

  const handleBackToHome = () => {
    setActiveEraId(null);
    setDisplayIndex(-1);
    setShowDetail(false);
  };

  const goNext = () => {
    if (displayIndex >= eraArtifacts.length - 1) return;
    setTransitionType('fade-right');
    setShowDetail(false);
    setTimeout(() => setDisplayIndex((prev) => prev + 1), 30);
  };

  const goPrev = () => {
    if (displayIndex <= -1) return;
    setTransitionType('fade-left');
    setShowDetail(false);
    setTimeout(() => setDisplayIndex((prev) => prev - 1), 30);
  };

  const totalSlides = eraArtifacts.length + 1;
  const currentSlide = displayIndex + 1;

  return (
    <div className="bg-[#F7F4EF] text-[#213547] min-h-screen relative overflow-hidden">

      {/* ================================================================ */}
      {/* TRANG ĐẦU – HERO + 5 Ô KỶ NGUYÊN GIỮA MÀN HÌNH                   */}
      {/* ================================================================ */}
      {!activeEraId && (
        <section className="relative w-full h-screen overflow-hidden">
          <img
            src={backgroundHeaderTimeline}
            alt="Dòng chảy di sản"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/55" />

          <div className="relative z-10 h-full flex flex-col">
            {/* 5 ô kỷ nguyên – giữa, đều nhau */}
            <div className="pt-24 px-4 sm:px-8">
              <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {MASTER_ERAS.map((era) => {
                  const count = eraCounts[era.id] || 0;
                  return (
                    <button
                      key={era.id}
                      onClick={() => handleSelectEra(era.id)}
                      className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 text-left shadow-lg border border-white/60 hover:bg-white hover:scale-[1.03] hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-400 group-hover:text-[#034A7F] transition-colors">
                          0{era.order}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 group-hover:bg-amber-400 group-hover:text-[#034A7F] transition-colors">
                          {count} hiện vật
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#1a2a4a] leading-snug line-clamp-2">
                        {era.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-1.5">{era.timeRange}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tiêu đề chính giữa */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 pb-16">
              <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight tracking-tight max-w-5xl drop-shadow-lg">
                DÒNG CHẢY DI SẢN<br />NGÀN NĂM
              </h1>
              <p className="mt-5 text-white/90 text-sm sm:text-base lg:text-lg max-w-3xl leading-relaxed drop-shadow">
                Hành trình du hành qua 5 kỷ nguyên hào hùng của dân tộc Việt Nam, kết nối trọn vẹn kho tàng bảo vật và chứng tích lịch sử từ các bảo tàng hàng đầu.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* SAU KHI CHỌN KỶ NGUYÊN                                           */}
      {/* ================================================================ */}
      {activeEraId && activeEra && (
        <div className="h-screen flex relative overflow-hidden">

          {/* ===== THANH DỌC BÊN TRÁI ===== */}
          <div className="w-[72px] sm:w-[88px] shrink-0 bg-[#0B1F3A]/95 backdrop-blur-md flex flex-col items-center py-4 gap-2 z-30 border-r border-white/10">
            {/* Ô về trang chủ Timeline */}
            <button
              onClick={handleBackToHome}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/15 hover:bg-white/25 text-white flex flex-col items-center justify-center transition-all text-[10px] font-semibold gap-0.5"
              title="Về trang Timeline"
            >
              <span className="text-lg leading-none">⌂</span>
              <span>Home</span>
            </button>

            <div className="w-8 h-px bg-white/20 my-1" />

            {/* Các kỷ nguyên */}
            {MASTER_ERAS.map((era) => {
              const isActive = era.id === activeEraId;
              return (
                <button
                  key={era.id}
                  onClick={() => handleSelectEra(era.id)}
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex flex-col items-center justify-center transition-all text-[10px] font-bold
                    ${
                      isActive
                        ? 'bg-white text-[#034A7F] shadow-lg scale-105'
                        : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                    }
                  `}
                  title={era.name}
                >
                  <span className="text-sm leading-none">0{era.order}</span>
                  <span className="text-[9px] font-medium opacity-80 mt-0.5 truncate max-w-[52px]">
                    {era.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ===== NỘI DUNG CHÍNH ===== */}
          <div className="flex-1 relative flex flex-col overflow-hidden">

            {/* --- TÓM TẮT KỶ NGUYÊN --- */}
            {displayIndex === -1 && (
              <div className="flex-1 relative flex items-center justify-center px-6 sm:px-12">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] via-[#1A527A] to-[#2471A3]" />
                <div className="relative z-10 max-w-2xl w-full text-center text-white animate-soft-in">
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-white/40">
                      KỶ NGUYÊN 0{activeEra.order} / 05
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-bold bg-white/20">
                      {activeEra.timeRange}
                    </span>
                  </div>
                  <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-3">
                    {activeEra.name}
                  </h1>
                  {activeEra.nameEn && (
                    <p className="text-base sm:text-lg italic font-serif mb-6 text-white/75">
                      {activeEra.nameEn}
                    </p>
                  )}
                  {activeEra.quote && (
                    <div className="p-5 rounded-2xl mb-6 border-l-4 bg-white/10 border-white/50 text-left">
                      <p className="text-sm sm:text-base italic font-serif leading-relaxed">
                        “{activeEra.quote}”
                      </p>
                    </div>
                  )}
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    {activeEra.summary}
                  </p>
                  <p className="mt-10 text-xs text-white/50">
                    Vuốt hoặc dùng nút → để xem hiện vật
                  </p>
                </div>

                {/* Nút next sang hiện vật đầu */}
                {eraArtifacts.length > 0 && (
                  <button
                    onClick={() => {
                      setTransitionType('fade-right');
                      setTimeout(() => setDisplayIndex(0), 30);
                    }}
                    className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-[#034A7F] shadow-lg flex items-center justify-center text-2xl font-light z-20"
                  >
                    ›
                  </button>
                )}
              </div>
            )}

            {/* --- HIỆN VẬT: ẢNH NỀN + TÊN GÓC + Ô ĐỌC THÊM --- */}
            {displayIndex >= 0 && currentArtifact && (
              <div
                key={currentArtifact.id}
                className={`flex-1 relative overflow-hidden
                  ${transitionType === 'fade-right' ? 'animate-fade-right' : ''}
                  ${transitionType === 'fade-left' ? 'animate-fade-left' : ''}
                `}
              >
                {/* Ảnh làm nền full */}
                <SafeImage
                  src={currentArtifact.thumbnailImage || (currentArtifact.images && currentArtifact.images[0])}
                  alt={currentArtifact.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

                {/* Badge Bảo vật Quốc gia */}
                {currentArtifact.isNationalTreasure && (
                  <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-bold shadow z-10">
                    Bảo vật Quốc gia
                  </div>
                )}

                {/* Tên hiện vật góc dưới trái */}
                <div className="absolute bottom-8 left-6 sm:left-10 z-10 max-w-md">
                  <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight drop-shadow-lg">
                    {currentArtifact.name}
                  </h2>
                  {currentArtifact.nameEn && (
                    <p className="text-sm italic text-white/70 font-serif mt-1">
                      {currentArtifact.nameEn}
                    </p>
                  )}
                </div>

                {/* Ô Đọc thêm – kiểu UNESCO (góc dưới phải hoặc giữa dưới) */}
                {!showDetail ? (
                  <div className="absolute bottom-8 right-6 sm:right-10 z-10">
                    <button
                      onClick={() => setShowDetail(true)}
                      className="bg-[#F7F4EF]/95 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl border border-white/50 flex items-center gap-3 hover:bg-white transition-all group"
                    >
                      <div className="text-left">
                        <p className="text-xs text-[#5C4A3D]/70 font-medium">Thông tin chi tiết</p>
                        <p className="text-sm font-bold text-[#3D2B1F]">Đọc thêm</p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#3D2B1F] text-white flex items-center justify-center text-sm group-hover:scale-105 transition-transform">
                        →
                      </span>
                    </button>
                  </div>
                ) : (
                  /* Panel chi tiết bung ra */
                  <div className="absolute inset-y-8 right-4 sm:right-8 w-[min(420px,90vw)] z-20 animate-rise">
                    <div className="h-full bg-[#F7F4EF]/97 backdrop-blur-md rounded-3xl shadow-2xl border border-white/60 p-6 flex flex-col overflow-hidden">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-serif font-bold text-xl text-[#1a2a4a] leading-tight">
                            {typedName || currentArtifact.name}
                          </h3>
                          {currentArtifact.nameEn && (
                            <p className="text-sm italic text-slate-500 font-serif mt-0.5">
                              {currentArtifact.nameEn}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => setShowDetail(false)}
                          className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-600 text-sm shrink-0"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-white text-sm mb-4">
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Niên đại</p>
                          <p className="font-medium text-[#1a2a4a]">{typedSpecs.period || '—'}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Chất liệu</p>
                          <p className="font-medium text-[#1a2a4a] line-clamp-2">{typedSpecs.material || '—'}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Kích thước</p>
                          <p className="font-medium text-[#1a2a4a]">{typedSpecs.size || '—'}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Bảo tàng</p>
                          <p className="font-medium text-[#1a2a4a] line-clamp-2">{typedSpecs.place || '—'}</p>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#034A7F] mb-1.5">
                          Ý nghĩa lịch sử & Giá trị văn hóa
                        </h4>
                        <p className="text-sm leading-relaxed text-slate-700">
                          {typedDesc || currentArtifact.description || currentArtifact.shortDescription || '—'}
                          {typedDesc.length > 0 && (
                            <span className="inline-block w-[2px] h-4 bg-[#034A7F] ml-0.5 animate-pulse" />
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Nút điều hướng */}
                <button
                  onClick={goPrev}
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#034A7F] shadow-lg flex items-center justify-center text-xl z-20"
                >
                  ‹
                </button>
                {displayIndex < eraArtifacts.length - 1 && (
                  <button
                    onClick={goNext}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#034A7F] shadow-lg flex items-center justify-center text-xl z-20"
                  >
                    ›
                  </button>
                )}
              </div>
            )}

            {/* Dots phía dưới */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setShowDetail(false);
                    setTransitionType(i > currentSlide ? 'fade-right' : 'fade-left');
                    setTimeout(() => setDisplayIndex(i - 1), 30);
                  }}
                  className={`rounded-full transition-all duration-300
                    ${currentSlide === i ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-right {
          0% { opacity: 0; transform: translateX(48px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-right {
          animation: fade-right 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes fade-left {
          0% { opacity: 0; transform: translateX(-48px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-left {
          animation: fade-left 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes rise {
          0% { opacity: 0; transform: translateY(24px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-rise {
          animation: rise 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes soft-in {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-soft-in {
          animation: soft-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
    </div>
  );
}