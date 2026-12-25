import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Globe, 
  ArrowRight, 
  ArrowLeft, 
  Calendar, 
  CheckCircle2, 
  Volume2, 
  Compass, 
  Share2, 
  ExternalLink, 
  Layers, 
  Ticket, 
  X,
  Lightbulb,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import SafeImage from '../components/SafeImage';

// Component hiển thị frame trưng bày dạng Asymmetric Overlapping Parallax như Qatar Museums Stories
function ExhibitionStoryCard({ exhibition, index, layoutType = 'landscape', museumName, onOpenArtifacts }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  // Tốc độ di chuyển Parallax khác nhau theo vị trí để tạo chiều sâu 3D lướt qua nhau khi cuộn trang
  const yOffset = useMemo(() => {
    if (layoutType === 'portrait') {
      return [30, -30]; // Portrait trôi êm đềm ở tầng giữa
    } else if (index % 2 === 0) {
      return [80, -80]; // Landscape bên trái trôi biên độ lớn
    } else {
      return [50, -50]; // Landscape bên phải trôi biên độ vừa
    }
  }, [layoutType, index]);

  const y = useTransform(scrollYProgress, [0, 1], yOffset);

  const { isLight } = useTheme();
  const isPortrait = layoutType === 'portrait';

  return (
    <motion.div
      ref={cardRef}
      style={{ y }}
      className={`relative group ${isPortrait ? 'z-20' : 'z-10'}`}
    >
      {/* 1. Lớp Ảnh hình chữ nhật */}
      <div 
        onClick={() => onOpenArtifacts(exhibition)}
        className={`relative overflow-hidden rounded-2xl border bg-neutral-100 cursor-pointer ${
          isLight ? 'border-theme-border-strong' : 'border-black/80'
        } ${
          isPortrait ? 'aspect-[3/4] w-full max-w-[390px] mx-auto shadow-md' : 'aspect-[16/10] w-full shadow-sm'
        }`}
      >
        <SafeImage
          src={exhibition.coverImage}
          alt={exhibition.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          aspectRatio="h-full w-full"
          category="exhibition"
        />
      </div>

      {/* 2. Hộp thông tin đè lên (Overlap) góc dưới của ảnh */}
      <div 
        className={`relative -mt-12 sm:-mt-16 ml-3 sm:ml-6 mr-3 sm:mr-6 bg-theme-card border rounded-2xl overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 z-30 ${
          isLight
            ? 'border-theme-border-strong shadow-[6px_6px_0px_0px_rgba(180,83,9,0.22)]'
            : 'border-black/80 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.85)]'
        }`}
      >
        {/* Phần nội dung text */}
        <div className="p-4 sm:p-5">
          <h3 
            onClick={() => onOpenArtifacts(exhibition)}
            className="font-extrabold uppercase text-sm sm:text-base lg:text-lg text-theme-ink-strong tracking-tight leading-snug hover:text-theme-accent transition-colors cursor-pointer"
          >
            {exhibition.name}
          </h3>

          <p className="text-xs text-theme-muted mt-1.5 font-sans line-clamp-1">
            {exhibition.locationRoom ? `${exhibition.locationRoom} • ` : ''}
            {exhibition.timeScope ? `Niên đại: ${exhibition.timeScope}` : (exhibition.nameEn || 'Chuyên đề đặc sắc')}
          </p>
        </div>

        {/* Thanh chân hộp thông tin */}
        <div className={`border-t flex items-center justify-between text-xs font-bold divide-x bg-theme-page ${
          isLight ? 'border-theme-border-strong divide-theme-border-strong' : 'border-black/80 divide-black/80'
        }`}>
          <div className="px-3 sm:px-4 py-2.5 flex items-center gap-2 truncate text-theme-ink">
            <span className="w-2 h-2 rounded-full bg-theme-accent" />
            <span className="truncate uppercase text-xs tracking-wider font-semibold">
              {exhibition.topicBranchLabel || museumName}
            </span>
          </div>

          <button
            onClick={() => onOpenArtifacts(exhibition)}
            className="px-3.5 sm:px-4 py-2.5 flex items-center gap-1.5 text-theme-ink-strong hover:bg-theme-accent hover:text-theme-on-accent transition-colors cursor-pointer uppercase text-xs tracking-wider font-bold whitespace-nowrap"
          >
            <span className="text-sm leading-none">☰</span>
            <span>XEM HIỆN VẬT</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function MuseumDetailPage({ slug, navigate }) {
  const { 
    museums, 
    getMuseumBySlug,
    getExhibitionsByMuseum,
    getArtifactsByMuseum,
    getArtifactsByExhibition,
    getToursByMuseum,
    getEventsByMuseum,
    setSelectedArtifact, 
    selectedArtifact,
    playAudio,
    showToast
  } = useMuseum();
  const { isLight } = useTheme();

  // Tìm bảo tàng hiện tại
  const museum = useMemo(() => {
    return getMuseumBySlug(slug) || museums[0];
  }, [slug, museums, getMuseumBySlug]);

  // Lấy dữ liệu của bảo tàng này
  const museumExhibitions = useMemo(() => getExhibitionsByMuseum(museum.id), [museum.id, getExhibitionsByMuseum]);
  const museumArtifacts = useMemo(() => getArtifactsByMuseum(museum.id), [museum.id, getArtifactsByMuseum]);
  const museumTours = useMemo(() => getToursByMuseum(museum.id), [museum.id, getToursByMuseum]);
  const museumEvents = useMemo(() => getEventsByMuseum(museum.id), [museum.id, getEventsByMuseum]);

  // ---------------------------------------------------------------------------
  // SECTION 1: KHÔNG GIAN TRƯNG BÀY (Stories Scrolling Frames)
  // ---------------------------------------------------------------------------
  const [selectedExhibitionForModal, setSelectedExhibitionForModal] = useState(null);
  const [showAllExhibitionsModal, setShowAllExhibitionsModal] = useState(false);

  // Phân nhóm trưng bày thường xuyên & không thường xuyên
  const permanentExhibitions = useMemo(() => {
    return museumExhibitions.filter(e => e.type === 'permanent' || e.typeLabel?.toLowerCase().includes('thường'));
  }, [museumExhibitions]);

  const temporaryExhibitions = useMemo(() => {
    return museumExhibitions.filter(e => e.type !== 'permanent' && !e.typeLabel?.toLowerCase().includes('thường'));
  }, [museumExhibitions]);

  // Khóa cuộn trang chính khi mở modal trưng bày
  useEffect(() => {
    if (showAllExhibitionsModal || selectedExhibitionForModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showAllExhibitionsModal, selectedExhibitionForModal]);

  // ---------------------------------------------------------------------------
  // SECTION 2: LỘ TRÌNH THAM QUAN (Timeline Slider + Progress Bar)
  // ---------------------------------------------------------------------------
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const activeTour = useMemo(() => {
    return museumTours[activeTourIndex] || museumTours[0];
  }, [museumTours, activeTourIndex]);

  const tourSliderRef = useRef(null);
  const [tourCanScrollLeft, setTourCanScrollLeft] = useState(false);
  const [tourCanScrollRight, setTourCanScrollRight] = useState(true);

  // Mouse drag states cho tour slider
  const isDraggingTour = useRef(false);
  const startXTour = useRef(0);
  const scrollLeftPosTour = useRef(0);

  const checkTourScroll = () => {
    const el = tourSliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setTourCanScrollLeft(scrollLeft > 10);
    setTourCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    const el = tourSliderRef.current;
    if (!el) return;
    checkTourScroll();
    el.addEventListener('scroll', checkTourScroll);
    window.addEventListener('resize', checkTourScroll);
    return () => {
      el.removeEventListener('scroll', checkTourScroll);
      window.removeEventListener('resize', checkTourScroll);
    };
  }, [activeTour]);

  const scrollTour = (direction) => {
    const el = tourSliderRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -380 : 380;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(checkTourScroll, 350);
  };

  const handleTourMouseDown = (e) => {
    isDraggingTour.current = true;
    startXTour.current = e.pageX - (tourSliderRef.current?.offsetLeft || 0);
    scrollLeftPosTour.current = tourSliderRef.current?.scrollLeft || 0;
  };

  const handleTourMouseLeaveOrUp = () => {
    isDraggingTour.current = false;
  };

  const handleTourMouseMove = (e) => {
    if (!isDraggingTour.current || !tourSliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - tourSliderRef.current.offsetLeft;
    const walk = (x - startXTour.current) * 1.5;
    tourSliderRef.current.scrollLeft = scrollLeftPosTour.current - walk;
  };

  // ---------------------------------------------------------------------------
  // SECTION 3: SỰ KIỆN (OUR HIGHLIGHTS style Slider)
  // ---------------------------------------------------------------------------
  const eventSliderRef = useRef(null);
  const [eventCanScrollLeft, setEventCanScrollLeft] = useState(false);
  const [eventCanScrollRight, setEventCanScrollRight] = useState(true);

  const isDraggingEvent = useRef(false);
  const startXEvent = useRef(0);
  const scrollLeftPosEvent = useRef(0);

  const checkEventScroll = () => {
    const el = eventSliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setEventCanScrollLeft(scrollLeft > 10);
    setEventCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    const el = eventSliderRef.current;
    if (!el) return;
    checkEventScroll();
    el.addEventListener('scroll', checkEventScroll);
    window.addEventListener('resize', checkEventScroll);
    return () => {
      el.removeEventListener('scroll', checkEventScroll);
      window.removeEventListener('resize', checkEventScroll);
    };
  }, [museumEvents]);

  const scrollEvent = (direction) => {
    const el = eventSliderRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -340 : 340;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(checkEventScroll, 350);
  };

  const handleEventMouseDown = (e) => {
    isDraggingEvent.current = true;
    startXEvent.current = e.pageX - (eventSliderRef.current?.offsetLeft || 0);
    scrollLeftPosEvent.current = eventSliderRef.current?.scrollLeft || 0;
  };

  const handleEventMouseLeaveOrUp = () => {
    isDraggingEvent.current = false;
  };

  const handleEventMouseMove = (e) => {
    if (!isDraggingEvent.current || !eventSliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - eventSliderRef.current.offsetLeft;
    const walk = (x - startXEvent.current) * 1.5;
    eventSliderRef.current.scrollLeft = scrollLeftPosEvent.current - walk;
  };

  // Sao chép link chia sẻ
  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Đã sao chép liên kết bảo tàng vào bộ nhớ tạm! 📋');
  };

  return (
    <div className="min-h-screen bg-theme-page pb-28 text-theme-ink transition-colors duration-300">
      
      {/* ===================================================================== */}
      {/* HEADER: BỐ CỤC THEO QUATAR MUSEUMS (Ảnh bên phải tràn viền, Tên & Giới thiệu bên trái) */}
      {/* ===================================================================== */}
      <header className="relative bg-theme-card border-b border-theme-border overflow-hidden">
        <div className="w-full flex flex-col-reverse lg:flex-row items-stretch min-h-[540px] lg:min-h-[620px]">
          
          {/* Cột Bên Trái (w-full lg:w-1/2): Tên bảo tàng & Phần giới thiệu chi tiết */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center py-10 lg:py-16 px-6 sm:px-10 lg:pl-16 lg:pr-12 xl:pl-24 xl:pr-16 space-y-6">
            
            {/* Breadcrumb nhỏ */}
            <div className="flex items-center gap-2 text-xs text-theme-muted">
              <button 
                onClick={() => navigate('museums')} 
                className="hover:text-theme-ink-strong font-medium transition-colors cursor-pointer"
              >
                Hệ thống bảo tàng
              </button>
              <span>/</span>
              <span className="text-theme-ink-strong font-bold line-clamp-1">{museum.name}</span>
            </div>

            <div className="space-y-2">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border w-fit ${
                isLight
                  ? 'bg-[#EFECE6] text-[#1C2024] border-[#1C2024]/20'
                  : 'bg-[#2C2824] text-[#F5F0E6] border-[#E2B657]/35'
              }`}>
                <Compass className="w-3.5 h-3.5 text-theme-accent-ink" />
                <span>{museum.categoryLabel || 'Bảo tàng quốc gia'} • {museum.city}</span>
              </div>

              <h1 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-theme-ink-strong leading-[1.15] tracking-tight">
                {museum.name}
              </h1>
              
              {museum.nameEn && (
                <p className="text-sm font-bold uppercase tracking-wider text-theme-accent-ink">
                  {museum.nameEn}
                </p>
              )}
            </div>

            {/* Phần giới thiệu chi tiết về bảo tàng */}
            <div className="text-sm sm:text-base text-theme-ink leading-relaxed space-y-3 text-justify">
              <p>
                {museum.description || museum.shortDescription}
              </p>
            </div>

            {/* Thông tin nhanh thiết yếu (Essential Visitor Info) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs text-theme-ink border-t border-theme-border">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C93B2B] flex-shrink-0 mt-0.5" />
                <span className="line-clamp-2 font-medium">{museum.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-theme-accent-ink flex-shrink-0" />
                <span className="font-medium">{museum.openingHours?.weekday || '08:00 – 17:00 (Mở cửa hàng ngày)'}</span>
              </div>

              {museum.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-theme-accent-ink flex-shrink-0" />
                  <span className="font-medium">{museum.phone}</span>
                </div>
              )}

              {museum.website && (
                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-theme-accent-ink flex-shrink-0" />
                  <a 
                    href={museum.website} 
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-theme-accent-ink hover:underline flex items-center gap-1 line-clamp-1 font-medium"
                  >
                    <span>Website chính thức</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            {/* Action Buttons: Đã bỏ cơ chế lưu yêu thích */}
            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <button
                onClick={() => navigate(`booking?museum=${museum.slug || museum.id}`)}
                className="px-7 py-3 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent font-black text-xs sm:text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Ticket className="w-4 h-4" />
                <span>Đặt vé tham quan</span>
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-full bg-white border border-[#D3CFC2] text-[#4A4A4A] hover:bg-slate-50 transition-all cursor-pointer"
                title="Chia sẻ liên kết"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Cột Bên Phải (w-full lg:w-1/2): Ảnh bảo tàng chiếm trọn 50% tràn viền không bo góc, không frame nhỏ */}
          <div className="w-full lg:w-1/2 h-[240px] sm:h-[340px] lg:h-auto lg:min-h-full relative overflow-hidden bg-theme-surface flex-shrink-0">
            <SafeImage
              src={museum.coverImage}
              alt={museum.name}
              className="w-full h-full object-cover"
              aspectRatio="h-full w-full"
              category="museum"
              priority={true}
            />
          </div>

        </div>
      </header>

      {/* ===================================================================== */}
      {/* SECTION 1: KHÔNG GIAN TRƯNG BÀY                                       */}
      {/* (Frame phi đối xứng & Hoạt động kéo cuộn Parallax như Qatar Museums Stories) */}
      {/* ===================================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 overflow-hidden">
        
        {/* Section 1 Header */}
        <div className="pb-6 border-b border-theme-border-strong">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-theme-accent-ink block mb-1">
              EXHIBITIONS & STORIES
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-theme-ink-strong uppercase tracking-wide text-balance leading-tight">
              Không Gian Trưng Bày
            </h2>
          </div>
        </div>

        {/* Nhóm Frame 1 (3 card đầu tiên theo đúng bố cục Qatar Museums Stories) */}
        {museumExhibitions.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start pt-6">
            {/* Frame 1: Landscape bên trái */}
            {museumExhibitions[0] && (
              <div className="lg:col-span-6 xl:col-span-5">
                <ExhibitionStoryCard
                  exhibition={museumExhibitions[0]}
                  index={0}
                  layoutType="landscape"
                  museumName={museum.name}
                  onOpenArtifacts={(exh) => setSelectedExhibitionForModal(exh)}
                />
              </div>
            )}

            {/* Frame 2: Portrait ở giữa, vươn cao và đè nhẹ tầng */}
            {museumExhibitions[1] && (
              <div className="lg:col-span-6 xl:col-span-4 lg:-mt-8 xl:-mt-12">
                <ExhibitionStoryCard
                  exhibition={museumExhibitions[1]}
                  index={1}
                  layoutType="portrait"
                  museumName={museum.name}
                  onOpenArtifacts={(exh) => setSelectedExhibitionForModal(exh)}
                />
              </div>
            )}

            {/* Frame 3: Landscape bên phải */}
            {museumExhibitions[2] && (
              <div className="lg:col-span-12 xl:col-span-3 lg:col-start-1 xl:col-start-auto">
                <ExhibitionStoryCard
                  exhibition={museumExhibitions[2]}
                  index={2}
                  layoutType="landscape"
                  museumName={museum.name}
                  onOpenArtifacts={(exh) => setSelectedExhibitionForModal(exh)}
                />
              </div>
            )}
          </div>
        )}

        {/* Các frame tiếp theo nếu bảo tàng có nhiều hơn 3 exhibitions */}
        {museumExhibitions.length > 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start pt-8">
            {museumExhibitions.slice(3).map((exh, idx) => (
              <div
                key={exh.id}
                className={idx % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5 lg:-mt-6"}
              >
                <ExhibitionStoryCard
                  exhibition={exh}
                  index={idx + 3}
                  layoutType={idx % 2 === 0 ? "landscape" : "portrait"}
                  museumName={museum.name}
                  onOpenArtifacts={(e) => setSelectedExhibitionForModal(e)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Nút Xem Tất Cả Không Gian Trưng Bày góc dưới bên trái như mẫu Stories */}
        <div className="pt-6">
          <button
            onClick={() => setShowAllExhibitionsModal(true)}
            className="px-8 py-3.5 border-2 border-theme-ink-strong rounded-full uppercase text-xs font-mono font-bold tracking-widest text-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-theme-on-accent transition-all cursor-pointer shadow-xs inline-flex items-center gap-2.5"
          >
            <span>XEM TẤT CẢ KHÔNG GIAN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: LỘ TRÌNH THAM QUAN (Timeline Slider Full Width - Frans Hals Style) */}
      {/* ===================================================================== */}
      <section className="w-full py-20 overflow-hidden space-y-8 transition-colors duration-300 bg-theme-section-dark text-theme-ink border-y border-theme-border">
        
        {/* Header của Lộ trình tham quan */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-theme-border-strong">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] block mb-1 text-theme-accent-ink">
                CURATED TIMELINE TOURS
              </span>
              <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide text-theme-ink-strong text-balance leading-tight">
                Lộ Trình Tham Quan
              </h2>
              <p className="text-xs sm:text-sm mt-2 max-w-xl font-sans text-theme-muted">
                {activeTour?.title || 'Hành trình khám phá theo dòng chảy thời gian và các trạm dừng chân nổi bật.'}
              </p>
            </div>

            {museumTours.length > 1 && (
              <div className="flex items-center gap-2 flex-wrap">
                {museumTours.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setActiveTourIndex(idx);
                      if (tourSliderRef.current) tourSliderRef.current.scrollLeft = 0;
                    }}
                    className={`px-5 py-2 rounded-full text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      activeTourIndex === idx
                        ? 'bg-theme-accent text-theme-on-accent shadow-md'
                        : 'bg-theme-card hover:bg-theme-accent-soft text-theme-ink border border-theme-border-strong'
                    }`}
                  >
                    {t.durationLabel || `Lộ trình ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Slide trượt */}
        <div className="relative w-full">
          <div
            ref={tourSliderRef}
            onMouseDown={handleTourMouseDown}
            onMouseLeave={handleTourMouseLeaveOrUp}
            onMouseUp={handleTourMouseLeaveOrUp}
            onMouseMove={handleTourMouseMove}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pt-2 pb-6 select-none cursor-grab active:cursor-grabbing no-scrollbar px-4 sm:px-8 lg:px-16 xl:px-24"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {(activeTour?.stops || []).map((stop, sIdx) => {
              const stopArtifact = museumArtifacts.find(a => a.id === stop.artifactId);
              const stopAudioTarget = stopArtifact || {
                id: `tour-stop-${activeTour?.id || 'tour'}-${sIdx}`,
                name: stop.name,
                thumbnailImage: activeTour?.coverImage,
                shortDescription: stop.story,
                description: stop.story,
              };

              return (
                <div
                  key={sIdx}
                  className="w-[300px] sm:w-[360px] md:w-[400px] flex-shrink-0 snap-start rounded-[28px] border overflow-hidden transition-all duration-300 flex flex-col justify-between group bg-theme-card border-theme-border hover:border-theme-accent shadow-lg hover:shadow-xl"
                >
                  {/* Top Media Frame */}
                  <div className="relative aspect-[16/11] bg-neutral-900 overflow-hidden">
                    <SafeImage
                      src={stopArtifact?.thumbnailImage || stopArtifact?.images?.[0] || activeTour.coverImage}
                      alt={stop.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      aspectRatio="h-full w-full"
                      category="tour"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />

                    <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-black tracking-widest uppercase font-mono shadow-md bg-theme-accent text-theme-on-accent">
                      TRẠM {String(stop.stopNumber || sIdx + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Body Information */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h4 className="font-extrabold text-xl leading-snug transition-colors text-theme-ink-strong group-hover:text-theme-accent-ink">
                        {stop.name}
                      </h4>

                      <p className="text-xs sm:text-sm leading-relaxed font-sans text-theme-muted">
                        {stop.story}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-theme-border flex items-center justify-between text-xs gap-3">
                      {stopArtifact ? (
                        <button
                          onClick={() => setSelectedArtifact(stopArtifact)}
                          className="font-bold flex items-center gap-1.5 transition-colors cursor-pointer text-theme-ink-strong hover:text-theme-accent-ink"
                        >
                          <span>Xem hiện vật trạm</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span className="text-theme-muted text-xs uppercase font-medium">Trạm không gian</span>
                      )}

                      <button
                        onClick={() => playAudio(stopAudioTarget)}
                        className="shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1.5 transition-all cursor-pointer font-mono text-xs shadow-sm bg-theme-accent text-theme-on-accent hover:bg-theme-accent-hover"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Nghe thuyết minh</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end pt-2">
            <div className="flex items-center gap-4">
              <button
                onClick={() => scrollTour('left')}
                disabled={!tourCanScrollLeft}
                aria-label="Lướt sang trái"
                className={`p-2.5 rounded-full border border-theme-border-strong text-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-theme-on-accent transition-all duration-200 cursor-pointer flex items-center justify-center ${
                  tourCanScrollLeft ? 'opacity-100 hover:-translate-x-1' : 'opacity-25 cursor-not-allowed'
                }`}
                title="Trạm trước"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2]" />
              </button>

              <button
                onClick={() => scrollTour('right')}
                disabled={!tourCanScrollRight}
                aria-label="Lướt sang phải"
                className={`p-2.5 rounded-full border border-theme-border-strong text-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-theme-on-accent transition-all duration-200 cursor-pointer flex items-center justify-center ${
                  tourCanScrollRight ? 'opacity-100 hover:translate-x-1' : 'opacity-25 cursor-not-allowed'
                }`}
                title="Trạm tiếp theo"
              >
                <ArrowRight className="w-5 h-5 stroke-[2]" />
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: SỰ KIỆN (Thanh trượt slide phong cách OUR HIGHLIGHTS)        */}
      {/* ===================================================================== */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Khối Container Nền Ấm Phong Cách Nghệ Thuật */}
        <div className="rounded-[32px] bg-theme-surface/65 border border-theme-border p-6 sm:p-10 lg:p-12 shadow-xs space-y-8">
          
          {/* Header Bố Cục Chuẩn Frans Hals: Tiêu Đề Lớn In Hoa & Nút Pill Bo Tròn Viền Đậm */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-3 border-b border-theme-border-strong">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-theme-accent-ink block mb-1">
                HOẠT ĐỘNG BẢO TÀNG
              </span>
              <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-theme-ink-strong uppercase tracking-wide leading-tight">
                MUSEUM EVENTS
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('events')}
                className="px-6 py-2.5 rounded-full border-2 border-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-theme-on-accent text-theme-ink-strong font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs cursor-pointer"
              >
                TẤT CẢ SỰ KIỆN & TRIỂN LÃM
              </button>
            </div>
          </div>

          {/* Dãy Poster Card Sự Kiện Tràn Viền Full-bleed bo góc 28px */}
          {museumEvents.length === 0 ? (
            <div className="text-center py-12 p-6 rounded-2xl bg-theme-card border border-theme-border max-w-md mx-auto space-y-2">
              <Calendar className="w-10 h-10 text-theme-accent-ink mx-auto opacity-80" />
              <h4 className="font-serif font-bold text-base text-theme-ink-strong">Chưa có sự kiện mới</h4>
              <p className="text-xs text-theme-muted">Bảo tàng đang lên kế hoạch cho các chương trình chuyên đề tiếp theo.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div
                ref={eventSliderRef}
                onMouseDown={handleEventMouseDown}
                onMouseLeave={handleEventMouseLeaveOrUp}
                onMouseUp={handleEventMouseLeaveOrUp}
                onMouseMove={handleEventMouseMove}
                className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 select-none cursor-grab active:cursor-grabbing no-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {museumEvents.map((ev) => {
                  const dateStr = ev.startDate ? new Date(ev.startDate).toLocaleDateString('vi-VN') : 'Sắp diễn ra';

                  return (
                    <div
                      key={ev.id}
                      className="group relative w-[280px] sm:w-[320px] md:w-[340px] h-[450px] sm:h-[480px] flex-shrink-0 snap-start rounded-[28px] overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 ease-out border border-theme-border bg-black"
                    >
                      <div className="absolute inset-0 w-full h-full">
                        <SafeImage
                          src={ev.coverImage}
                          alt={ev.title}
                          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-[800ms] ease-out ${
                            isLight ? 'brightness-105' : ''
                          }`}
                          aspectRatio="h-full w-full"
                          category="event"
                        />
                        <div className={`absolute inset-0 transition-all duration-500 ${
                          isLight
                            ? 'bg-gradient-to-t from-black/75 via-black/15 via-40% to-transparent'
                            : 'bg-gradient-to-t from-black/95 via-black/40 via-45% to-black/25 group-hover:from-black/90'
                        }`} />
                      </div>

                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                          {ev.status === 'upcoming' ? 'SẮP DIỄN RA' : 'ĐANG MỞ CỬA'}
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white z-10 space-y-1.5 flex flex-col justify-end">
                        <h3 className="font-sans font-black text-lg sm:text-xl text-white uppercase tracking-tight leading-snug line-clamp-2 drop-shadow-sm group-hover:text-amber-200 transition-colors">
                          {ev.title}
                        </h3>
                        <div className="text-xs sm:text-sm font-semibold text-white/85 tracking-wide flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-amber-300" />
                          <span>({dateStr})</span>
                        </div>
                        <div className="text-xs text-white/90 font-medium line-clamp-1 pt-0.5 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-300" />
                          <span>{ev.location || museum.name}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Minimalist Arrow Buttons (← →) ở góc dưới bên phải */}
              <div className="flex items-center justify-end pt-2 px-1">
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => scrollEvent('left')}
                    disabled={!eventCanScrollLeft}
                    aria-label="Lướt sang trái"
                    className={`transition-all duration-200 cursor-pointer flex items-center gap-1 text-[#242424] hover:text-black ${
                      eventCanScrollLeft ? 'opacity-100 hover:-translate-x-1' : 'opacity-25 cursor-not-allowed'
                    }`}
                    title="Lướt sang trái"
                  >
                    <ArrowLeft className="w-6 h-6 stroke-[2]" />
                  </button>

                  <button
                    onClick={() => scrollEvent('right')}
                    disabled={!eventCanScrollRight}
                    aria-label="Lướt sang phải"
                    className={`transition-all duration-200 cursor-pointer flex items-center gap-1 text-[#242424] hover:text-black ${
                      eventCanScrollRight ? 'opacity-100 hover:translate-x-1' : 'opacity-25 cursor-not-allowed'
                    }`}
                    title="Lướt sang phải"
                  >
                    <ArrowRight className="w-6 h-6 stroke-[2]" />
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </section>

      {/* ===================================================================== */}
      {/* MODAL DANH SÁCH HIỆN VẬT CỦA GIAN TRƯNG BÀY KHI NHẤP VÀO FRAME         */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {selectedExhibitionForModal && (
          <div 
            data-lenis-prevent="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overscroll-contain"
            onClick={() => setSelectedExhibitionForModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              className="relative bg-white border border-black/80 shadow-2xl rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-6 border-b border-black flex items-start justify-between bg-[#FAF8F5] rounded-t-3xl">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#1C2024] font-bold mb-1">
                    <span>{selectedExhibitionForModal.locationRoom || 'Phòng trưng bày'}</span>
                    <span>•</span>
                    <span>{selectedExhibitionForModal.timeScope || 'Di sản lịch sử'}</span>
                  </div>
                  <h3 className="font-extrabold uppercase text-xl sm:text-2xl text-black">
                    {selectedExhibitionForModal.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl">
                    {selectedExhibitionForModal.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedExhibitionForModal(null)}
                  className="p-2 border border-black rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body: Danh Sách Hiện Vật */}
              <div 
                data-lenis-prevent="true"
                className="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                    Hiện vật số hóa ({getArtifactsByExhibition(selectedExhibitionForModal.id).length})
                  </span>
                </div>

                {getArtifactsByExhibition(selectedExhibitionForModal.id).length === 0 ? (
                  <p className="text-center py-10 text-neutral-500 text-sm italic">
                    Hiện vật tại không gian này đang được đồng bộ hóa dữ liệu số hóa.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {getArtifactsByExhibition(selectedExhibitionForModal.id).map(art => (
                      <div
                        key={art.id}
                        onClick={() => setSelectedArtifact(art)}
                        className="group border border-black/80 bg-white rounded-2xl overflow-hidden hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] p-3 transition-all cursor-pointer"
                      >
                        <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-100 mb-2 border border-black/10">
                          <SafeImage
                            src={art.thumbnailImage || art.images?.[0]}
                            alt={art.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            aspectRatio="h-full w-full"
                            category="artifact"
                          />
                          {art.isNationalTreasure && (
                            <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full">
                              ★ Bảo vật QG
                            </span>
                          )}
                        </div>
                        <h5 className="font-bold text-xs text-black group-hover:text-[#1C2024] transition-colors line-clamp-1">
                          {art.name}
                        </h5>
                        <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                          {art.period || art.categoryLabel}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-black bg-[#FAF8F5] flex justify-end rounded-b-3xl">
                <button
                  onClick={() => setSelectedExhibitionForModal(null)}
                  className="px-6 py-2 border border-black rounded-full text-xs font-mono uppercase font-bold text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* MODAL TẤT CẢ KHÔNG GIAN TRƯNG BÀY (Phân 2 mục: Thường xuyên & Không thường xuyên) */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {showAllExhibitionsModal && (
          <div 
            data-lenis-prevent="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overscroll-contain"
            onClick={() => setShowAllExhibitionsModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              className="relative bg-white border border-black/80 shadow-2xl rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-6 border-b border-black flex items-start justify-between bg-[#FAF8F5] rounded-t-3xl">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#1C2024] block mb-1">
                    {museum.name}
                  </span>
                  <h3 className="font-extrabold uppercase text-2xl sm:text-3xl text-black text-balance">
                    Tất Cả Không Gian Trưng Bày
                  </h3>
                </div>
                <button
                  onClick={() => setShowAllExhibitionsModal(false)}
                  className="p-2 border border-black rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body: Phân thành 2 mục Thường xuyên & Không thường xuyên */}
              <div 
                data-lenis-prevent="true"
                className="p-6 sm:p-8 overflow-y-auto overscroll-contain space-y-10"
              >
                
                {/* Mục 1: Trưng Bày Thường Xuyên */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b-2 border-black">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-3 h-3 bg-[#1C2024] shrink-0 rounded-xs" />
                      <h4 className="font-extrabold uppercase text-base sm:text-xl text-black tracking-tight">
                        1. Trưng Bày Thường Xuyên ({permanentExhibitions.length})
                      </h4>
                    </div>
                    <span className="shrink-0 whitespace-nowrap px-3.5 py-1 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-full">
                      Thường trực
                    </span>
                  </div>

                  {permanentExhibitions.length === 0 ? (
                    <p className="text-xs text-neutral-500 italic py-4">Hiện không có dữ liệu trưng bày thường xuyên.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      {permanentExhibitions.map((exh, idx) => (
                        <div
                          key={exh.id}
                          className="border border-black/80 bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between overflow-hidden"
                        >
                          <div>
                            <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-black bg-neutral-100">
                              <SafeImage
                                src={exh.coverImage}
                                alt={exh.name}
                                className="w-full h-full object-cover"
                                aspectRatio="h-full w-full"
                                category="exhibition"
                              />
                              <div className="absolute top-3 left-3 px-2.5 py-1 bg-black text-white text-xs font-bold tracking-wider uppercase rounded-full">
                                Không gian {String(idx + 1).padStart(2, '0')}
                              </div>
                            </div>

                            <div className="p-4 sm:p-5 space-y-2">
                              <h5 className="font-extrabold uppercase text-base text-black leading-snug">
                                {exh.name}
                              </h5>
                              <p className="text-xs text-neutral-500 font-sans">
                                {exh.locationRoom && <span className="font-semibold text-black">{exh.locationRoom} • </span>}
                                {exh.timeScope && <span>Niên đại: {exh.timeScope}</span>}
                              </p>
                              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed pt-1">
                                {exh.description}
                              </p>
                            </div>
                          </div>

                          <div className="p-4 border-t border-black/80 bg-[#FAF8F5] flex items-center justify-between">
                            <span className="text-xs font-medium text-neutral-600 uppercase">
                              {getArtifactsByExhibition(exh.id).length} hiện vật
                            </span>
                            <button
                              onClick={() => {
                                setShowAllExhibitionsModal(false);
                                setSelectedExhibitionForModal(exh);
                              }}
                              className="px-4 py-2 border border-black rounded-full font-bold text-xs uppercase text-black hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                              <span>☰</span>
                              <span>Xem hiện vật</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mục 2: Trưng Bày Không Thường Xuyên */}
                <div className="space-y-4 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b-2 border-black">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-3 h-3 bg-amber-500 shrink-0 rounded-xs" />
                      <h4 className="font-extrabold uppercase text-base sm:text-xl text-black tracking-tight">
                        2. Trưng Bày Không Thường Xuyên ({temporaryExhibitions.length})
                      </h4>
                    </div>
                    <span className="shrink-0 whitespace-nowrap px-3.5 py-1 bg-amber-500 text-black text-xs font-black uppercase tracking-wider rounded-full">
                      Chuyên đề & Tạm thời
                    </span>
                  </div>

                  {temporaryExhibitions.length === 0 ? (
                    <div className="p-6 border border-dashed border-neutral-300 bg-[#FAF8F5] text-center space-y-1 rounded-2xl">
                      <p className="font-serif font-bold text-sm text-neutral-800">
                        Hiện tại chưa có triển lãm không thường xuyên nào đang diễn ra
                      </p>
                      <p className="text-xs text-neutral-500">
                        Bảo tàng đang tập trung giới thiệu các không gian trưng bày thường trực. Các triển lãm chuyên đề và lưu động mới sẽ sớm được mở cửa trong thời gian tới.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      {temporaryExhibitions.map((exh, idx) => (
                        <div
                          key={exh.id}
                          className="border border-black/80 bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between overflow-hidden"
                        >
                          <div>
                            <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-black bg-neutral-100">
                              <SafeImage
                                src={exh.coverImage}
                                alt={exh.name}
                                className="w-full h-full object-cover"
                                aspectRatio="h-full w-full"
                                category="exhibition"
                              />
                              <div className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-black text-xs font-bold tracking-wider uppercase rounded-full">
                                Chuyên đề {String(idx + 1).padStart(2, '0')}
                              </div>
                            </div>

                            <div className="p-4 sm:p-5 space-y-2">
                              <h5 className="font-extrabold uppercase text-base text-black leading-snug">
                                {exh.name}
                              </h5>
                              <p className="text-xs text-neutral-500 font-sans">
                                {exh.locationRoom && <span className="font-semibold text-black">{exh.locationRoom} • </span>}
                                {exh.timeScope && <span>Thời gian: {exh.timeScope}</span>}
                              </p>
                              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed pt-1">
                                {exh.description}
                              </p>
                            </div>
                          </div>

                          <div className="p-4 border-t border-black/80 bg-[#FAF8F5] flex items-center justify-between">
                            <span className="text-xs font-medium text-neutral-600 uppercase">
                              {getArtifactsByExhibition(exh.id).length} hiện vật
                            </span>
                            <button
                              onClick={() => {
                                setShowAllExhibitionsModal(false);
                                setSelectedExhibitionForModal(exh);
                              }}
                              className="px-4 py-2 border border-black rounded-full font-mono font-bold text-xs uppercase text-black hover:bg-black hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                            >
                              <span>☰</span>
                              <span>Xem hiện vật</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-black bg-[#FAF8F5] flex justify-end rounded-b-3xl">
                <button
                  onClick={() => setShowAllExhibitionsModal(false)}
                  className="px-6 py-2.5 border border-black rounded-full text-xs font-mono uppercase font-bold text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  Đóng danh sách
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* MODAL CHI TIẾT HIỆN VẬT KHI NHẤP CHỌN (Artifact Detail Modal)         */}
      {/* ===================================================================== */}
      {selectedArtifact && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedArtifact(null)}
        >
          <div 
            className="relative bg-white rounded-[28px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArtifact(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#4A4A4A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100">
              <SafeImage
                src={selectedArtifact.thumbnailImage || selectedArtifact.images?.[0]}
                alt={selectedArtifact.name}
                className="w-full h-full object-cover"
                aspectRatio="h-full w-full"
                category="artifact"
              />
              {selectedArtifact.isNationalTreasure && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-black uppercase tracking-wider shadow-md">
                  ★ Bảo vật Quốc gia
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="font-extrabold text-2xl text-[#1C2024]">
                {selectedArtifact.name}
              </h3>

              {selectedArtifact.nameEn && (
                <p className="text-xs uppercase font-bold text-[#6F6B64] tracking-wider">
                  {selectedArtifact.nameEn}
                </p>
              )}

              <div className="flex flex-wrap gap-2 text-xs">
                {selectedArtifact.period && (
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#D3CFC2] text-[#4A4A4A]">
                    Niên đại: <strong>{selectedArtifact.period}</strong>
                  </span>
                )}
                {selectedArtifact.material && (
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#D3CFC2] text-[#4A4A4A]">
                    Chất liệu: <strong>{selectedArtifact.material}</strong>
                  </span>
                )}
                {selectedArtifact.origin && (
                  <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#D3CFC2] text-[#4A4A4A]">
                    Xuất xứ: <strong>{selectedArtifact.origin}</strong>
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed pt-2">
                {selectedArtifact.description || selectedArtifact.shortDescription}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2DED5] flex items-center justify-between">
              {selectedArtifact.audioGuideUrl ? (
                <button
                  onClick={() => playAudio(selectedArtifact)}
                  className="px-5 py-2.5 rounded-full bg-[#1C2024] hover:bg-[#0C1014] text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Phát thuyết minh giọng nói</span>
                </button>
              ) : (
                <span className="text-xs text-[#8C8880] italic">Chưa có bản ghi âm thuyết minh</span>
              )}

              <button
                onClick={() => setSelectedArtifact(null)}
                className="px-5 py-2 rounded-full border border-[#D3CFC2] text-xs font-bold text-[#4A4A4A] hover:bg-slate-50 cursor-pointer"
              >
                Đóng
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
