import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Map as MapIcon, 
  SlidersHorizontal, 
  ArrowRight, 
  ArrowLeft,
  Sparkles, 
  Compass, 
  CheckCircle2, 
  X,
  Layers
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import SafeImage from '../components/SafeImage';
import Museum3DMap from '../components/Museum3DMap';

export default function MuseumsPage({ navigate, initialFilter = {} }) {
  const { museums } = useMuseum();
  const { isLight } = useTheme();

  // ---------------------------------------------------------------------------
  // SECTION 1 STATES (Qatar Museums Accordion Showcase)
  // ---------------------------------------------------------------------------
  const featuredMuseums = useMemo(() => {
    if (!museums || museums.length === 0) return [];
    const prioritySlugs = [
      'chung-tich-chien-tranh',
      'my-thuat-viet-nam',
      'lich-su-thanh-pho-ho-chi-minh',
      'thanh-pho-ho-chi-minh',
    ];
    const prioritized = [];
    prioritySlugs.forEach(slug => {
      const found = museums.find(m => m.slug === slug || m.id === slug);
      if (found) prioritized.push(found);
    });

    museums.forEach(m => {
      if (!prioritized.some(p => p.id === m.id) && prioritized.length < 5) {
        prioritized.push(m);
      }
    });

    return prioritized;
  }, [museums]);

  const [activeAccordionId, setActiveAccordionId] = useState(() => {
    return featuredMuseums[0]?.id || 'chung-tich-chien-tranh';
  });

  useEffect(() => {
    if (featuredMuseums.length > 0 && !featuredMuseums.some(m => m.id === activeAccordionId)) {
      setActiveAccordionId(featuredMuseums[0].id);
    }
  }, [featuredMuseums, activeAccordionId]);

  // ---------------------------------------------------------------------------
  // SECTION 2 STATES (Frans Hals Museum Style Slider)
  // ---------------------------------------------------------------------------
  const [category, setCategory] = useState(initialFilter.category || 'all');
  const [city, setCity] = useState(initialFilter.city || 'all');
  const [search, setSearch] = useState('');
  const [showMap, setShowMap] = useState(false);

  // Slider navigation states
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filtered museums list for section 2
  const filteredMuseums = useMemo(() => {
    return museums.filter(m => {
      const matchCat = category === 'all' || m.category === category;
      const matchCity = city === 'all' || m.city?.toLowerCase().includes(city.toLowerCase());
      const query = search.trim().toLowerCase();
      const matchSearch = !query || 
        m.name?.toLowerCase().includes(query) ||
        m.city?.toLowerCase().includes(query) ||
        m.shortDescription?.toLowerCase().includes(query) ||
        m.categoryLabel?.toLowerCase().includes(query);
      return matchCat && matchCity && matchSearch;
    });
  }, [museums, category, city, search]);

  // Check scroll position for slider arrows
  const checkSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    checkSliderScroll();
    el.addEventListener('scroll', checkSliderScroll);
    window.addEventListener('resize', checkSliderScroll);
    return () => {
      el.removeEventListener('scroll', checkSliderScroll);
      window.removeEventListener('resize', checkSliderScroll);
    };
  }, [filteredMuseums]);

  // Scroll left / right buttons (Frans Hals style step scroll)
  const scrollSlider = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const cardWidth = 330; // approx 1 card width + gap
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Drag to scroll logic for desktop mouse interaction
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);
  const hasMoved = useRef(false);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - (sliderRef.current?.offsetLeft || 0);
    scrollLeftPos.current = sliderRef.current?.scrollLeft || 0;
  };

  const handleMouseLeaveOrUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    if (Math.abs(walk) > 5) {
      hasMoved.current = true;
    }
    sliderRef.current.scrollLeft = scrollLeftPos.current - walk;
  };

  // Categories list
  const categories = [
    { id: 'all', label: `Tất cả (${museums.length})` },
    { id: 'war', label: 'Chứng tích & Chiến tranh' },
    { id: 'history', label: 'Lịch sử & Khảo cổ' },
    { id: 'art', label: 'Mỹ thuật & Điêu khắc' },
    { id: 'science', label: 'Khoa học & Tự nhiên' },
  ];

  // Helper abbreviation for museum collapsed panel
  const getMuseumCode = (slug) => {
    if (slug?.includes('chien-tranh')) return 'WRM';
    if (slug?.includes('my-thuat')) return 'VNFAM';
    if (slug?.includes('lich-su')) return 'HCMHIST';
    if (slug?.includes('thanh-pho')) return 'HCMC';
    return 'MUSEUM';
  };

  // Helper get year or era for Frans Hals typography
  const getMuseumYearRange = (museum) => {
    const s = (museum.slug || museum.id || '').toLowerCase();
    if (s.includes('chien-tranh')) return '(1975 – NAY)';
    if (s.includes('my-thuat')) return '(1966 – NAY)';
    if (s.includes('lich-su')) return '(1929 – NAY)';
    if (s.includes('thanh-pho')) return '(1890 – NAY)';
    if (museum.stats?.establishedYear) return `(${museum.stats.establishedYear} – NAY)`;
    return '(VIỆT NAM)';
  };

  return (
    <div className="min-h-screen bg-theme-page pb-24 text-theme-ink transition-colors duration-300">
      
      {/* ===================================================================== */}
      {/* PAGE HEADER INTRO                                                     */}
      {/* ===================================================================== */}
      <section className="pt-28 sm:pt-32 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-theme-accent-soft border border-theme-accent/25 text-theme-accent text-xs font-semibold tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5" />
            Hệ Thống Bảo Tàng Việt Nam
          </div>
          <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-theme-ink-strong tracking-tight text-balance">
            Di Sản Dân Tộc & Không Gian Trưng Bày
          </h1>
          <p className="text-sm sm:text-base text-theme-muted leading-relaxed max-w-2xl mx-auto text-pretty">
            Hội tụ các bảo tàng cấp quốc gia và thành phố. Khám phá kho tàng bảo vật, lịch sử hào hùng, mỹ thuật đỉnh cao cùng dịch vụ tham quan tiện lợi.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 1: CÁC BẢO TÀNG NỔI BẬT (Tham khảo Qatar Museums Accordion)  */}
      {/* ===================================================================== */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section 1 Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-theme-accent mb-1">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Tiêu Điểm Di Sản • Featured Destinations
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">
              Bảo Tàng Tiêu Biểu Nổi Bật
            </h2>
          </div>
        </div>

        {/* Accordion Container (Desktop horizontal expand / Mobile vertical stack) */}
        <div className="hidden lg:flex gap-3 h-[520px] w-full rounded-2xl overflow-hidden p-2 bg-theme-surface/60 border border-theme-border shadow-xs">
          {featuredMuseums.map((museum) => {
            const isActive = activeAccordionId === museum.id;

            return (
              <div
                key={museum.id}
                onMouseEnter={() => setActiveAccordionId(museum.id)}
                onClick={() => setActiveAccordionId(museum.id)}
                className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ease-out select-none ${
                  isActive 
                    ? 'flex-[3.8] shadow-xl ring-2 ring-[#1C2024]/30' 
                    : 'flex-[0.9] hover:flex-[1.1] opacity-90 hover:opacity-100'
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full">
                  <SafeImage
                    src={museum.coverImage}
                    alt={museum.name}
                    className="w-full h-full object-cover"
                    aspectRatio="h-full w-full"
                    category="museum"
                    priority={isActive}
                  />
                  {/* Gradients: Giảm tối đa độ mờ để ảnh sắc nét ở cả 2 chế độ */}
                  <div className={`absolute inset-0 transition-opacity duration-500 ${
                    isLight
                      ? isActive
                        ? 'bg-gradient-to-t from-black/75 via-black/15 via-40% to-transparent'
                        : 'bg-gradient-to-t from-black/55 via-black/15 to-transparent hover:from-black/40'
                      : isActive 
                        ? 'bg-gradient-to-t from-black/90 via-black/40 to-black/20' 
                        : 'bg-gradient-to-t from-black/80 via-black/45 to-black/30 hover:from-black/65'
                  }`} />
                </div>

                {/* ACTIVE PANEL CONTENT (Expanded state) */}
                {isActive && (
                  <div className="relative h-full flex flex-col justify-end p-7 sm:p-8 text-white z-10 animate-fadeIn">
                    
                    <div className="space-y-4 max-w-2xl">
                      <div>
                        {museum.nameEn && (
                          <span className="text-xs font-bold uppercase tracking-widest text-amber-300/95 block mb-1 drop-shadow-sm">
                            {museum.nameEn}
                          </span>
                        )}
                        <h3 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight drop-shadow-md">
                          {museum.name}
                        </h3>
                      </div>

                      {/* Action Button */}
                      <div className="pt-2 flex items-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`museum-detail?slug=${museum.slug || museum.id}`);
                          }}
                          className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer ${
                            isLight
                              ? 'bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent'
                              : 'bg-white text-[#1C2024] hover:bg-[#EFECE6]'
                          }`}
                        >
                          <span>Xem chi tiết bảo tàng</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                )}

                {/* INACTIVE / COLLAPSED PANEL CONTENT */}
                {!isActive && (
                  <div className="relative h-full flex flex-col justify-between items-center py-6 px-3 text-white z-10">
                    <div className="w-full" />

                    <div className="flex-1 flex items-center justify-center py-6">
                      <span 
                        className="text-sm font-serif font-bold text-white tracking-wide whitespace-nowrap drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {museum.name}
                      </span>
                    </div>

                    <div className="text-center">
                      <div className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform ${
                        isLight ? 'bg-theme-accent text-theme-on-accent shadow-md' : 'bg-white/20 text-white/90'
                      }`}>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Accordion (Vertical Stack for smaller screens) */}
        <div className="lg:hidden space-y-3">
          {featuredMuseums.map((museum) => {
            const isActive = activeAccordionId === museum.id;
            return (
              <div 
                key={museum.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#E2DED5] shadow-xs"
              >
                <button
                  onClick={() => setActiveAccordionId(isActive ? null : museum.id)}
                  className="w-full p-4 flex items-center justify-between text-left bg-gradient-to-r from-[#FAF8F5] to-white hover:bg-[#EFECE6]/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-slate-200">
                      <SafeImage
                        src={museum.coverImage}
                        alt={museum.name}
                        className="w-full h-full object-cover"
                        aspectRatio="h-full w-full"
                        category="museum"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase text-[#1C2024] block">
                        📍 {museum.city}
                      </span>
                      <h4 className="font-serif font-bold text-base text-[#242424] line-clamp-1">
                        {museum.name}
                      </h4>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#D3CFC2] flex items-center justify-center text-[#1C2024]">
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                  </div>
                </button>

                {isActive && (
                  <div className="p-4 pt-0 border-t border-[#E2DED5] space-y-4">
                    <div className="relative rounded-xl overflow-hidden h-48 w-full mt-3">
                      <SafeImage
                        src={museum.coverImage}
                        alt={museum.name}
                        className="w-full h-full object-cover"
                        aspectRatio="h-full w-full"
                        category="museum"
                      />
                    </div>

                    {/* Đã bỏ highlights */}

                    <div className="pt-1">
                      <button
                        onClick={() => navigate(`museum-detail?slug=${museum.slug || museum.id}`)}
                        className="w-full py-2.5 rounded-full bg-[#1C2024] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        Chi tiết bảo tàng <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: CỬA TRƯỢT SLIDE DỌC (Tham khảo Frans Hals Museum)          */}
      {/* "OUR HIGHLIGHTS" - Poster Card Slider tràn viền, Typography góc dưới   */}
      {/* ===================================================================== */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Khối Container Nền Ấm Phong Cách Nghệ Thuật (Warm Heritage Canvas) */}
        <div className="rounded-[32px] bg-theme-surface/65 border border-theme-border p-6 sm:p-10 lg:p-12 shadow-xs space-y-8">
          
          {/* Header Bố Cục Chuẩn Frans Hals Museum: Tiêu Đề Lớn In Hoa & Nút Pill Bo Tròn Viền Đậm */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-2 border-b border-theme-border-strong/60">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-theme-accent block mb-1">
                BỘ SƯU TẬP DI SẢN
              </span>
              <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-theme-ink-strong uppercase tracking-wide leading-tight">
                OUR HIGHLIGHTS
              </h2>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setShowMap(!showMap)}
                className="px-6 py-2.5 rounded-full border-2 border-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-white text-theme-ink-strong font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs cursor-pointer flex items-center gap-2"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>{showMap ? 'Ẩn bản đồ' : 'Bản đồ di sản'}</span>
              </button>

              <button
                onClick={() => {
                  setCategory('all');
                  setCity('all');
                  setSearch('');
                }}
                className="px-6 py-2.5 rounded-full border-2 border-theme-ink-strong hover:bg-theme-accent hover:border-theme-accent hover:text-white text-theme-ink-strong font-black text-xs uppercase tracking-wider transition-all duration-200 shadow-xs cursor-pointer"
              >
                DISCOVER OUR COLLECTION
              </button>
            </div>
          </div>

          {/* Thanh Bộ Lọc & Tìm Kiếm Tinh Giản (Modern Minimalist Filter Bar) */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-theme-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm bảo tàng, danh mục..."
                className="w-full pl-11 pr-8 py-2.5 rounded-full bg-theme-card/90 border border-theme-border-strong text-xs sm:text-sm text-theme-ink placeholder-theme-muted/60 focus:outline-none focus:border-theme-accent focus:bg-theme-card transition-all shadow-xs"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-theme-muted hover:text-theme-ink-strong"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* City Dropdown & Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-theme-card/90 border border-theme-border-strong text-xs font-bold text-theme-ink rounded-full px-4 py-2 focus:outline-none focus:border-theme-accent cursor-pointer whitespace-nowrap shadow-xs"
              >
                <option value="all">Tất cả địa điểm</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Nha Trang">Nha Trang</option>
              </select>

              {categories.map((cat) => {
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-theme-accent text-white shadow-sm ring-2 ring-theme-accent/20'
                        : 'bg-theme-card/80 hover:bg-theme-card text-theme-ink border border-theme-border-strong'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

              {(category !== 'all' || city !== 'all' || search) && (
                <button
                  onClick={() => {
                    setCategory('all');
                    setCity('all');
                    setSearch('');
                  }}
                  className="text-xs text-[#C93B2B] hover:underline font-bold px-3 py-1.5 whitespace-nowrap cursor-pointer"
                >
                  Xóa lọc
                </button>
              )}
            </div>

          </div>

          {/* Interactive 3D Heritage Map Mode */}
          {showMap && (
            <div className="animate-fadeIn">
              <Museum3DMap museums={museums} navigate={navigate} />
            </div>
          )}

          {/* SLIDER CHÍNH DẠNG CỬA TRƯỢT FRANS HALS MUSEUM */}
          {filteredMuseums.length === 0 ? (
            <div className="text-center py-16 p-8 rounded-2xl bg-white/80 border border-[#D3CFC2] max-w-md mx-auto space-y-3 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-[#FAF8F5] text-[#1C2024] flex items-center justify-center text-2xl mx-auto border border-[#E2DED5]">
                🔍
              </div>
              <h3 className="font-sans font-bold text-lg text-[#242424]">Không tìm thấy bảo tàng phù hợp</h3>
              <p className="text-xs text-[#6F6B64]">
                Hãy thử chọn chủ đề khác hoặc xóa tiêu chí tìm kiếm.
              </p>
              <button
                onClick={() => {
                  setCategory('all');
                  setCity('all');
                  setSearch('');
                }}
                className="px-5 py-2 rounded-full bg-[#242424] text-white font-bold text-xs shadow-sm hover:bg-black transition-colors cursor-pointer"
              >
                Xem tất cả
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Horizontal Slider Track: Dãy các Poster Card dọc bo góc lớn */}
              <div
                ref={sliderRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeaveOrUp}
                onMouseUp={handleMouseLeaveOrUp}
                onMouseMove={handleMouseMove}
                className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 select-none cursor-grab active:cursor-grabbing no-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {filteredMuseums.map((museum) => {
                  const yearRange = getMuseumYearRange(museum);

                  return (
                    <div
                      key={museum.id}
                      onClick={() => {
                        if (!hasMoved.current) {
                          navigate(`museum-detail?slug=${museum.slug || museum.id}`);
                        }
                      }}
                      className="group relative w-[280px] sm:w-[320px] md:w-[340px] h-[450px] sm:h-[480px] flex-shrink-0 snap-start rounded-[28px] overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 ease-out border border-theme-border bg-black"
                    >
                      {/* Full-bleed Portrait Background Image */}
                      <div className="absolute inset-0 w-full h-full">
                        <SafeImage
                          src={museum.coverImage}
                          alt={museum.name}
                          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-[800ms] ease-out ${
                            isLight ? 'brightness-105' : ''
                          }`}
                          aspectRatio="h-full w-full"
                          category="museum"
                        />
                        <div className={`absolute inset-0 transition-all duration-500 ${
                          isLight
                            ? 'bg-gradient-to-t from-black/75 via-black/15 via-40% to-transparent'
                            : 'bg-gradient-to-t from-black/95 via-black/40 via-45% to-black/25 group-hover:from-black/90'
                        }`} />
                      </div>

                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider border border-white/20">
                          📍 {museum.city}
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white z-10 space-y-1.5 flex flex-col justify-end">
                        {/* Dòng 1: Tên bảo tàng IN HOA ĐẬM */}
                        <h3 className="font-extrabold text-lg sm:text-xl text-white uppercase tracking-tight leading-snug line-clamp-2 drop-shadow-sm group-hover:text-amber-200 transition-colors">
                          {museum.name}
                        </h3>
                        <div className="text-xs sm:text-sm font-semibold text-white/85 tracking-wide">
                          {yearRange}
                        </div>
                        <div className="text-xs text-white/90 font-medium line-clamp-1 pt-0.5">
                          {museum.categoryLabel || museum.shortDescription}
                        </div>
                        <div className="pt-3 flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 text-white/90 group-hover:text-white font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-all">
                            <span>Chi tiết bảo tàng</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Điều Khiển Slide Chuẩn Frans Hals: Cặp Mũi Tên Tối Giản Ở Góc Dưới Bên Phải */}
              <div className="flex items-center justify-end pt-2 px-1">
                {/* Minimalist Arrow Buttons (← →) */}
                <div className="flex items-center gap-5">
                  <button
                    onClick={() => scrollSlider('left')}
                    disabled={!canScrollLeft}
                    aria-label="Lướt sang trái"
                    className={`transition-all duration-200 cursor-pointer flex items-center gap-1 text-[#242424] hover:text-black ${
                      canScrollLeft ? 'opacity-100 hover:-translate-x-1' : 'opacity-25 cursor-not-allowed'
                    }`}
                    title="Lướt sang trái"
                  >
                    <ArrowLeft className="w-6 h-6 stroke-[2]" />
                  </button>

                  <button
                    onClick={() => scrollSlider('right')}
                    disabled={!canScrollRight}
                    aria-label="Lướt sang phải"
                    className={`transition-all duration-200 cursor-pointer flex items-center gap-1 text-[#242424] hover:text-black ${
                      canScrollRight ? 'opacity-100 hover:translate-x-1' : 'opacity-25 cursor-not-allowed'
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

    </div>
  );
}
