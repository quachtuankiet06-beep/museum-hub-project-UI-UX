import React, { useState, useMemo, useRef } from 'react';
import {
  Search,
  Sparkles,
  Heart,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  X,
  Volume2,
  Play,
  Pause,
  ArrowRight,
  Clock,
  Landmark,
  Compass,
  ArrowDown
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import SafeImage from '../components/SafeImage';

export default function ExplorePage({ filterMode = 'all', navigate }) {
  const { artifacts, museums, historicalPeriods, favorites, setSelectedArtifact, playAudio, toggleAudio, audioState } = useMuseum();

  // Reference for smooth scroll to content from Hero CTA
  const contentSectionRef = useRef(null);
  const filterSectionRef = useRef(null);

  // SECTION 3: TIMELINE INTERACTION STATE
  const timelineEras = [
    {
      id: 'era-8-9',
      label: 'Thế kỷ VIII – IX',
      periodTitle: 'Bình Minh Champa & Vương Triều Cổ',
      summary: 'Giai đoạn cực thịnh của văn hóa nghệ thuật điêu khắc sa thạch Champa và nền văn minh Óc Eo sông nước.',
      featuredArtifact: {
        id: 'art-hist-001',
        name: 'Tượng Phật Đồng Dương',
        period: 'Thế kỷ VIII – IX',
        museumName: 'Bảo tàng Lịch sử TP.HCM',
        material: 'Đá sa thạch nguyên khối',
        origin: 'Thánh địa Đồng Dương, Quảng Nam',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9y-npPKf_tM_7BEr2zTnjkRpqYEF2Vnl9AC15r6NvhQ&s=10',
        quote: 'Nét chạm khắc từ bi mang đậm triết lý Phật giáo Nguyên thủy, biểu trưng cho thời kỳ rực rỡ của điêu khắc Champa.'
      }
    },
    {
      id: 'era-17',
      label: 'Thế kỷ XVII (1656)',
      periodTitle: 'Tuyệt Đỉnh Điêu Khắc Gỗ Thời Lê Trung Hưng',
      summary: 'Kỷ nguyên đỉnh cao của nghệ thuật tạo tác tượng pháp cổ truyền và văn hóa đền chùa Đại Việt.',
      featuredArtifact: {
        id: 'art-vnfam-001',
        name: 'Tượng Phật bà Quan Âm nghìn mắt nghìn tay',
        period: 'Năm 1656',
        museumName: 'Bảo tàng Mỹ thuật Việt Nam',
        material: 'Gỗ phủ sơn son thếp vàng',
        origin: 'Chùa Bút Tháp, Bắc Ninh',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxcYv_BlXF2JEYhtTKy3GTdpX_qRo72S8r9TWZEM8YLQ&s=10?auto=format&fit=crop&w=800&q=80',
        quote: 'Hàng nghìn cánh tay xòe ra tựa vầng hào quang vô tận, mỗi lòng bàn tay là một con mắt cứu độ nhân gian.'
      }
    },
    {
      id: 'era-1945',
      label: '1944 – 1945',
      periodTitle: 'Mỹ Thuật Đông Dương & Khát Vọng Độc Lập',
      summary: 'Sự giao thoa diệu kỳ giữa kỹ thuật hội họa phương Tây và tâm hồn phương Đông, đồng hành cùng vận mệnh dân tộc.',
      featuredArtifact: {
        id: 'art-vnfam-002',
        name: "Tranh 'Hai thiếu nữ và em bé'",
        period: '1944',
        museumName: 'Bảo tàng Mỹ thuật Việt Nam',
        material: 'Sơn dầu trên toan',
        origin: 'Danh họa Tô Ngọc Vân',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjYx0TjoAY2cUkL8j0t-F2HlMEX_AXDk5ogC6e13gJ3A&s=10?auto=format&fit=crop&w=800&q=80',
        quote: 'Vẻ đẹp đài các, dịu dàng của thiếu nữ Hà Thành trước ngưỡng cửa biến thiên vĩ đại của thời cuộc.'
      }
    },
    {
      id: 'era-1975',
      label: '1975',
      periodTitle: 'Mùa Xuân Đại Thắng & Di Sản Hòa Bình',
      summary: 'Những chứng tích bằng thép và tư liệu lịch sử ghi dấu thời khắc thống nhất non sông, mở ra kỷ nguyên hòa bình.',
      featuredArtifact: {
        id: 'art-wrm-001',
        name: 'Chiến xa M48 Patton & Khí tài Lịch sử',
        period: '1965 – 1975',
        museumName: 'Bảo tàng Chứng tích Chiến tranh',
        material: 'Thép hợp kim bọc giáp đúc',
        origin: 'Chiến trường miền Nam Việt Nam',
        image: 'https://baotangchungtichchientranh.vn/uploads/02a_Xe_tang_M48_b546f5e2ab.jpg',
        quote: 'Từ khói lửa chiến trường trở thành biểu tượng thức tỉnh lương tri nhân loại và trân trọng giá trị hòa bình.'
      }
    }
  ];

  const [activeEraId, setActiveEraId] = useState('era-17');
  const activeEra = timelineEras.find(e => e.id === activeEraId) || timelineEras[1];

  // SECTION 2: THEMATIC CAROUSEL DATA (Cross-Museum Collections)
  const crossCollections = [
    {
      id: 'col-kien-cuong',
      topicTag: 'LIÊN MINH DI SẢN #01',
      title: 'Kiên Cường',
      museumPartnership: 'Bảo tàng Phụ nữ Nam Bộ × Bảo tàng Chứng tích Chiến tranh',
      subtitle: 'Tượng đài bất khuất của những người mẹ, người chị trong bão táp chiến tranh.',
      coverImage: 'https://baotangchungtichchientranh.vn/uploads/02a_Xe_tang_M48_b546f5e2ab.jpg',
      itemCount: 48,
      accentColor: 'from-amber-950/90 via-stone-900/80 to-stone-950/95',
      filterTarget: 'chien-tranh'
    },
    {
      id: 'col-my-thuat',
      topicTag: 'LIÊN MINH DI SẢN #02',
      title: 'Dòng Chảy Mỹ Thuật',
      museumPartnership: 'Bảo tàng Lịch sử TP.HCM × Bảo tàng Mỹ thuật Việt Nam',
      subtitle: 'Hành trình ngàn năm từ chạm khắc Champa, gốm men Lý Trần đến danh họa Đông Dương.',
      coverImage: 'https://vnfam.vn/static/media/banner-web1-en.4e6e4ae9.jpg?auto=format&fit=crop&w=1200&q=80',
      itemCount: 64,
      accentColor: 'from-stone-900/90 via-amber-950/70 to-stone-950/95',
      filterTarget: 'my-thuat'
    },
    {
      id: 'col-sai-gon',
      topicTag: 'LIÊN MINH DI SẢN #03',
      title: 'Hồn Phố Gia Định',
      museumPartnership: 'Bảo tàng TP. Hồ Chí Minh × Di sản Đô thị Miền Nam',
      subtitle: 'Tái hiện không gian văn hóa thương cảng Sài Gòn và nếp sống hào sảng phương Nam.',
      coverImage: 'https://hcmc-museum.edu.vn/wp-content/uploads/2021/08/banner-trang-chu.jpg',
      itemCount: 52,
      accentColor: 'from-stone-950/90 via-blue-950/70 to-stone-900/95',
      filterTarget: 'lich-su'
    }
  ];

  // SECTION 4: CURATOR'S CHOICE ARTIFACTS WITH EDITORIAL QUOTES
  const curatorPicks = [
    {
      id: 'art-vnfam-001',
      title: 'Tượng Phật bà Quan Âm nghìn mắt nghìn tay',
      curatorName: 'GS. Trần Lâm Biền',
      curatorTitle: 'Nhà nghiên cứu Di sản & Mỹ thuật Cổ',
      quote: 'Đây không chỉ là pho tượng tôn giáo, mà là đỉnh cao tuyệt mỹ của nghệ thuật điêu khắc gỗ thế giới thế kỷ 17. Mỗi cánh tay vươn ra như một nhịp đập của lòng trắc ẩn.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxcYv_BlXF2JEYhtTKy3GTdpX_qRo72S8r9TWZEM8YLQ&s=10?auto=format&fit=crop&w=800&q=80',
      badge: 'Bảo vật Quốc gia',
      year: '1656',
      museum: 'Bảo tàng Mỹ thuật Việt Nam',
      span: 'lg:col-span-8'
    },
    {
      id: 'art-vnfam-002',
      title: "Tranh 'Hai thiếu nữ và em bé'",
      curatorName: 'TS. Nguyễn Đỗ Cung',
      curatorTitle: 'Nguyên Giám đốc Bảo tàng Mỹ thuật',
      quote: 'Bức tranh gói trọn khoảnh khắc thanh bình cuối cùng của một thời đại, nơi ánh sáng sơn dầu phương Tây hòa tan vào nét mực duyên dáng của người phụ nữ Việt.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjYx0TjoAY2cUkL8j0t-F2HlMEX_AXDk5ogC6e13gJ3A&s=10?auto=format&fit=crop&w=800&q=80',
      badge: 'Bảo vật Quốc gia',
      year: '1944',
      museum: 'Bảo tàng Mỹ thuật Việt Nam',
      span: 'lg:col-span-4'
    },
    {
      id: 'art-hist-002',
      title: 'Tượng nữ thần Devi Champa',
      curatorName: 'Viện Khảo cổ học',
      curatorTitle: 'Hội đồng Di sản Văn hóa Quốc gia',
      quote: 'Đường nét mềm mại trên đá sa thạch biểu lộ quyền năng thần thánh và vẻ đẹp siêu phàm của nữ thần trong tâm thức cư dân cổ phương Nam.',
      image: 'https://www.baotanglichsutphcm.com.vn/Data/Sites/1/News/129/bvqg-9okk.jpg',
      badge: 'Bảo vật Quốc gia',
      year: 'Thế kỷ IX – X',
      museum: 'Bảo tàng Lịch sử TP.HCM',
      span: 'lg:col-span-6'
    },
    {
      id: 'art-wrm-003',
      title: 'Trực thăng UH-1H & Khí tài Hòa bình',
      curatorName: 'Hội Sử học Quân sự',
      curatorTitle: 'Giám tuyển Chứng tích Lịch sử',
      quote: 'Chiếc trực thăng từng gầm rú trên bầu trời lửa đạn nay đứng yên trong im lặng, nhắc nhở thế hệ hôm nay về cái giá thiêng liêng của độc lập tự do.',
      image: 'https://res.cloudinary.com/dqoitnjnk/image/upload/v1763914949/96a_May_bay_A37_B_82fa8dadd9.jpg',
      badge: 'Chứng tích Lịch sử',
      year: '1968 – 1975',
      museum: 'Bảo tàng Chứng tích Chiến tranh',
      span: 'lg:col-span-6'
    }
  ];

  // SECTION 5: THEMATIC FILTER STATE
  const [thematicTopic, setThematicTopic] = useState('all');
  const [search, setSearch] = useState('');
  const [onlyTreasure, setOnlyTreasure] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(filterMode === 'favorites' && favorites.length > 0);
  const [selectedMuseum, setSelectedMuseum] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [showSecondaryFilters, setShowSecondaryFilters] = useState(false);

  const topics = [
    { id: 'all', label: 'Tất cả' },
    { id: 'chien-tranh', label: 'Chiến tranh' },
    { id: 'my-thuat', label: 'Mỹ thuật' },
    { id: 'lich-su', label: 'Lịch sử' },
  ];

  // Logic lọc hiện vật cho mục 5
  const filteredArtifacts = useMemo(() => {
    return artifacts.filter(art => {
      if (onlyFavorites && !favorites.includes(art.id)) return false;
      if (onlyTreasure && !art.isNationalTreasure) return false;

      if (thematicTopic === 'chien-tranh') {
        const isWar =
          art.museumId === 'chung-tich-chien-tranh' ||
          art.category === 'weapon' ||
          art.category === 'vehicle' ||
          art.topicBranch === 'campaign';
        if (!isWar) return false;
      } else if (thematicTopic === 'my-thuat') {
        const isArt =
          art.museumId === 'my-thuat-viet-nam' ||
          art.category === 'painting' ||
          art.category === 'sculpture' ||
          art.topicBranch === 'art_theme';
        if (!isArt) return false;
      } else if (thematicTopic === 'lich-su') {
        const isHistory =
          art.museumId === 'lich-su-thanh-pho-ho-chi-minh' ||
          art.museumId === 'thanh-pho-ho-chi-minh' ||
          art.category === 'ceramic' ||
          art.category === 'fossil' ||
          art.category === 'document' ||
          art.category === 'specimen' ||
          art.topicBranch === 'national_treasure';
        if (!isHistory) return false;
      }

      if (selectedMuseum !== 'all' && art.museumId !== selectedMuseum) return false;
      if (selectedPeriod !== 'all' && art.period !== selectedPeriod) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const match =
          (art.name && art.name.toLowerCase().includes(q)) ||
          (art.nameEn && art.nameEn.toLowerCase().includes(q)) ||
          (art.origin && art.origin.toLowerCase().includes(q)) ||
          (art.material && art.material.toLowerCase().includes(q)) ||
          (art.period && art.period.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }, [artifacts, thematicTopic, search, onlyTreasure, onlyFavorites, selectedMuseum, selectedPeriod, favorites]);

  const scrollToFilters = (topicId) => {
    if (topicId) setThematicTopic(topicId);
    filterSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenArtifactById = (artId) => {
    const found = artifacts.find(a => a.id === artId);
    if (found) {
      setSelectedArtifact(found);
    } else {
      // Tìm artifact trong curated lists
      const cur = curatorPicks.find(c => c.id === artId);
      if (cur) {
        setSelectedArtifact({
          id: cur.id,
          name: cur.title,
          images: [cur.image],
          thumbnailImage: cur.image,
          periodYear: cur.year,
          isNationalTreasure: true,
          description: cur.quote,
          origin: cur.museum,
          material: 'Di sản quốc gia'
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-amber-100">

      {/* ========================================================================= */}
      {/* 1. MONUMENTAL HERO SECTION (FEATURED DIGITAL EXHIBITION - FULL SCREEN)     */}
      {/* ========================================================================= */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-950 text-stone-100 px-6 sm:px-12 select-none">
        {/* Macro visual background image with dramatic dark gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://vnfam.vn/static/media/banner-web1-en.4e6e4ae9.jpg?auto=format&fit=crop&w=2400&q=85"
            alt="Macro shot of lacquer art & museum heritage"
            className="w-full h-full object-cover object-center filter brightness-60 contrast-110 scale-105 animate-pulse duration-[12000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-stone-950/50 to-stone-950/90" />
        </div>

        {/* Content: Monumental Scale & Visual Tension */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 pt-20">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-400/30 bg-stone-900/60 backdrop-blur-md text-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span className="text-xs uppercase tracking-[0.3em] font-sans font-medium">
              TRIỂN LÃM ĐẶC BIỆT THÁNG 10
            </span>
          </div>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] text-stone-50 drop-shadow-2xl">
            Tiếng Vọng Từ Ký Ức
          </h1>

          <p className="font-sans font-light text-base sm:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Hành trình đối thoại giữa hàng trăm nghìn cổ vật quý hiếm và chiều sâu tâm thức người Việt. Nơi quá khứ sống lại trong không gian kỹ thuật số đương đại.
          </p>

          {/* CTA: Elegant Minimalist Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => contentSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-sans font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-xl hover:shadow-amber-400/20 hover:scale-105 active:scale-95 flex items-center gap-2 group"
            >
              <span>Khám phá câu chuyện</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </button>
            
            <button
              onClick={() => scrollToFilters()}
              className="px-8 py-4 rounded-full border border-stone-600 hover:border-stone-300 bg-stone-900/40 hover:bg-stone-900/80 backdrop-blur-md text-stone-200 text-sm tracking-wider uppercase transition-all duration-300"
            >
              Xem kho 200.000 hiện vật
            </button>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 inset-x-0 flex justify-center z-10 pointer-events-none">
          <div className="flex flex-col items-center gap-2 text-stone-500 text-[11px] font-mono tracking-widest uppercase">
            <span>CUỘN ĐỂ THƯỞNG NGOẠN</span>
            <span className="w-px h-8 bg-gradient-to-b from-stone-400 to-transparent animate-bounce" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CROSS-MUSEUM COLLECTIONS (THEMATIC CAROUSEL - EDITORIAL MAGAZINE STYLE) */}
      {/* ========================================================================= */}
      <section ref={contentSectionRef} className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200/90 pb-6">
          <div>
            <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-amber-800 block mb-2">
              LIÊN KẾT ĐA BẢO TÀNG
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-stone-900 tracking-tight">
              Bộ Sưu Tập Liên Kết
            </h2>
          </div>
          <p className="font-sans font-light text-stone-500 text-xs sm:text-sm max-w-md">
            Những chuyên đề độc bản được giám tuyển liên viện giữa các bảo tàng hàng đầu Việt Nam, tạo nên bức tranh lịch sử đa chiều.
          </p>
        </div>

        {/* Horizontal Carousel (Magazine Covers) */}
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none pt-2">
          {crossCollections.map((col) => (
            <div
              key={col.id}
              onClick={() => scrollToFilters(col.filterTarget)}
              className="w-[320px] sm:w-[420px] md:w-[480px] shrink-0 snap-start aspect-[16/10] sm:aspect-[16/10] rounded-3xl overflow-hidden relative group cursor-pointer border border-stone-300/80 shadow-md transition-all duration-700 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Background cover image */}
              <img
                src={col.coverImage}
                alt={col.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Dramatic magazine gradient tint */}
              <div className={`absolute inset-0 bg-gradient-to-t ${col.accentColor} opacity-90 transition-opacity duration-500 group-hover:opacity-95`} />

              {/* Editorial Typography & Badge */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between text-stone-100 z-10">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-mono tracking-widest text-amber-200 uppercase">
                    {col.topicTag}
                  </span>
                  <span className="text-xs font-mono text-stone-300">
                    {col.itemCount} tác phẩm
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-sans font-light tracking-wide text-amber-300/90 line-clamp-1">
                    {col.museumPartnership}
                  </div>
                  <h3 className="font-serif font-normal text-3xl sm:text-4xl text-stone-50 leading-tight group-hover:text-amber-200 transition-colors">
                    {col.title}
                  </h3>
                  <p className="font-sans font-light text-xs sm:text-sm text-stone-300 line-clamp-2 leading-relaxed">
                    {col.subtitle}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-medium text-amber-300 group-hover:translate-x-1 transition-transform">
                    <span>Xem chuyên đề triển lãm</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE HERITAGE TIMELINE (CLICKABLE ERA NODES WITH ADJACENT TEASER)*/}
      {/* ========================================================================= */}
      <section className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
        {/* Subtle background ambient glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-14 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-sans font-medium uppercase tracking-[0.3em] text-amber-400">
              TRỤC THỜI GIAN DI SẢN
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-stone-100 tracking-tight">
              Dấu Mốc Lịch Sử & Thời Kỳ
            </h2>
            <p className="font-sans font-light text-sm text-stone-400 leading-relaxed">
              Chọn từng giai đoạn lịch sử để chiêm ngưỡng bảo vật tiêu biểu và câu chuyện gắn liền với niên đại đó.
            </p>
          </div>

          {/* Interactive Timeline Navigation Bar */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 overflow-x-auto pb-2">
            {timelineEras.map(era => {
              const isActive = activeEraId === era.id;
              return (
                <button
                  key={era.id}
                  onClick={() => setActiveEraId(era.id)}
                  className={`px-5 sm:px-7 py-3 rounded-full text-xs font-sans tracking-wider uppercase transition-all duration-300 whitespace-nowrap border flex items-center gap-2 ${
                    isActive
                      ? 'bg-amber-400 text-stone-950 border-amber-300 font-semibold shadow-lg shadow-amber-400/20 scale-105'
                      : 'bg-stone-800/80 text-stone-400 border-stone-700/80 hover:border-stone-500 hover:text-stone-200'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-stone-950 animate-pulse' : 'bg-stone-600'}`} />
                  <span>{era.label}</span>
                </button>
              );
            })}
          </div>

          {/* Adjacent Teaser Display for Active Era (Two-Column Editorial Card) */}
          <div className="max-w-5xl mx-auto rounded-3xl bg-stone-800/70 border border-stone-700/80 p-6 sm:p-10 shadow-2xl backdrop-blur-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            
            {/* Left: Teaser Image of Era */}
            <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-stone-900 border border-stone-700/70 group shadow-md">
              <SafeImage
                src={activeEra.featuredArtifact.image}
                alt={activeEra.featuredArtifact.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                aspectRatio="h-full w-full"
              />
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-stone-950/80 border border-amber-400/40 text-amber-300 text-[10px] font-mono tracking-widest uppercase">
                  {activeEra.label}
                </span>
              </div>
            </div>

            {/* Right: Curatorial Narrative of Era */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-amber-400/90 font-medium font-sans">
                  {activeEra.periodTitle}
                </span>
                <h3 className="font-serif font-normal text-2xl sm:text-4xl text-stone-100 mt-1 leading-snug">
                  {activeEra.featuredArtifact.name}
                </h3>
              </div>

              <p className="font-sans font-light text-stone-300 text-sm leading-relaxed">
                {activeEra.summary}
              </p>

              {/* Pull quote from curatorial note */}
              <blockquote className="border-l-2 border-amber-400 pl-4 py-1 italic font-serif text-sm sm:text-base text-stone-300">
                &ldquo;{activeEra.featuredArtifact.quote}&rdquo;
              </blockquote>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-sans text-stone-400">
                <span>Nơi lưu giữ: <strong className="text-stone-200">{activeEra.featuredArtifact.museumName}</strong></span>
                <span>•</span>
                <span>Chất liệu: <strong className="text-stone-200">{activeEra.featuredArtifact.material}</strong></span>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => handleOpenArtifactById(activeEra.featuredArtifact.id)}
                  className="px-6 py-3 rounded-full bg-stone-100 hover:bg-amber-300 text-stone-950 font-sans font-medium text-xs tracking-wider uppercase transition-all shadow-md hover:scale-102 flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Chiêm ngưỡng chi tiết & nghe thuyết minh</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CURATOR'S CHOICE (EDITOR'S PICK - ASYMMETRICAL BENTO BOX LAYOUT)        */}
      {/* ========================================================================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-amber-800 block mb-2">
              LỰA CHỌN CỦA GIÁM TUYỂN
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-stone-900 tracking-tight">
              Tuyệt Tác Giám Tuyển
            </h2>
          </div>
          <p className="font-sans font-light text-stone-500 text-xs sm:text-sm max-w-md">
            Những kiệt tác văn hóa đỉnh cao được các chuyên gia đầu ngành giám định và trích dẫn cảm nghĩ độc quyền.
          </p>
        </div>

        {/* Asymmetrical Bento Box / Overlapping Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {curatorPicks.map((pick, idx) => (
            <div
              key={pick.id}
              onClick={() => handleOpenArtifactById(pick.id)}
              className={`${pick.span} rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer relative overflow-hidden`}
            >
              {/* Subtle gold accent corner line */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-[100px] pointer-events-none" />

              <div className="space-y-4">
                
                {/* Header tag & Badges */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md bg-stone-900 text-amber-200 text-[10px] font-sans font-medium tracking-[0.18em] uppercase">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>{pick.badge}</span>
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    {pick.year}
                  </span>
                </div>

                {/* Artifact Name */}
                <h3 className="font-serif font-normal text-2xl sm:text-3xl text-stone-900 group-hover:text-amber-900 transition-colors leading-tight">
                  {pick.title}
                </h3>

                {/* Visual Image */}
                <div className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 my-4">
                  <SafeImage
                    src={pick.image}
                    alt={pick.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    aspectRatio="h-full w-full"
                  />
                </div>

                {/* Italicized Pull-Quote from Historian/Curator */}
                <blockquote className="border-l-2 border-amber-600/60 pl-4 py-1 italic font-serif text-sm sm:text-base text-stone-700 leading-relaxed">
                  &ldquo;{pick.quote}&rdquo;
                </blockquote>

                <div className="text-[11px] font-sans text-stone-500">
                  <strong className="text-stone-800">{pick.curatorName}</strong> — {pick.curatorTitle}
                </div>

              </div>

              {/* Bottom Row: Inline Audio Guide Button */}
              <div className="pt-6 mt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-stone-500 font-sans">
                  {pick.museum}
                </span>

                {/* Inline Audio Guide Play Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const artObj = artifacts.find(a => a.id === pick.id) || { name: pick.title, id: pick.id };
                    playAudio(artObj);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-100 text-xs font-sans transition-transform hover:scale-105 shadow-sm"
                  title="Nghe Audio Guide trực tiếp"
                >
                  <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>Nghe Audio Guide</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 5. THEMATIC FILTER BAR & ARTIFACT GRID (STICKY MINIMALIST THEMATIC BAR)    */}
      {/* ========================================================================= */}
      <section ref={filterSectionRef} className="py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        
        {/* Sticky Sleek Filter Bar */}
        <div className="sticky top-20 z-30 backdrop-blur-md bg-[#FAF8F5]/90 py-4 border-b border-stone-200/90 shadow-2xs transition-all">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Thematic Topic Pills (Black Pill Active State) */}
            <div className="flex items-center gap-2 p-1 rounded-full bg-stone-200/60 border border-stone-300/50 overflow-x-auto max-w-full">
              {topics.map(t => {
                const isActive = thematicTopic === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setThematicTopic(t.id)}
                    className={`px-5 sm:px-6 py-2 rounded-full text-xs font-sans font-medium tracking-wider uppercase transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? 'bg-stone-900 text-stone-50 shadow-md scale-102 font-semibold'
                        : 'text-stone-600 hover:text-stone-950 hover:bg-stone-300/40'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Minimalist Search & Toggles */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end flex-wrap">
              
              {/* National Treasure Badge Toggle */}
              <button
                onClick={() => setOnlyTreasure(!onlyTreasure)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium tracking-wide transition-all ${
                  onlyTreasure
                    ? 'bg-amber-100/90 border-amber-400 text-amber-950 ring-1 ring-amber-300'
                    : 'bg-white/60 border-stone-300/80 text-stone-600 hover:bg-white'
                }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${onlyTreasure ? 'text-amber-700' : 'text-stone-400'}`} />
                <span>Bảo vật Quốc gia</span>
              </button>

              {/* Favorites Toggle */}
              <button
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium tracking-wide transition-all ${
                  onlyFavorites
                    ? 'bg-rose-50 border-rose-300 text-rose-700 ring-1 ring-rose-200'
                    : 'bg-white/60 border-stone-300/80 text-stone-600 hover:bg-white'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : 'text-stone-400'}`} />
                <span>Đã lưu ({favorites.length})</span>
              </button>

              {/* Minimalist Search Input */}
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-stone-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm hiện vật..."
                  className="w-36 sm:w-48 bg-transparent border-b border-stone-300 focus:border-stone-900 py-1 text-xs font-sans tracking-wide text-stone-900 placeholder:text-stone-400 outline-none transition-colors"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="p-0.5 text-stone-400 hover:text-stone-700">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* Counter status */}
        <div className="flex items-center justify-between text-xs text-stone-500">
          <div className="font-sans font-medium uppercase tracking-[0.2em] text-[11px]">
            Bộ sưu tập còn lại • <strong className="text-stone-900">{filteredArtifacts.length}</strong> hiện vật
          </div>
          <div className="font-serif italic text-stone-400 hidden sm:block">
            Bấm vào bất kỳ hiện vật nào để mở phòng trưng bày nhập vai & mô phỏng 3D
          </div>
        </div>

        {/* The Grid for Remaining Artifacts (Generous Spacing, Portrait Ratio 3/4) */}
        {filteredArtifacts.length === 0 ? (
          <div className="text-center py-20 px-6 rounded-3xl bg-white border border-stone-200/80 max-w-md mx-auto space-y-4">
            <div className="text-3xl">{onlyFavorites ? '❤️' : '🏺'}</div>
            <h3 className="font-serif font-normal text-xl text-stone-900">
              {onlyFavorites ? 'Chưa có hiện vật nào được lưu' : 'Không tìm thấy hiện vật phù hợp'}
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              Thử chọn chủ đề khác hoặc xóa tiêu chí tìm kiếm để chiêm ngưỡng các bảo vật khác.
            </p>
            <button
              onClick={() => {
                setThematicTopic('all');
                setSearch('');
                setOnlyTreasure(false);
                setOnlyFavorites(false);
              }}
              className="px-5 py-2 rounded-full bg-stone-900 text-stone-100 text-xs font-sans"
            >
              Xem tất cả hiện vật
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {filteredArtifacts.map(artifact => (
              <ArtifactCard
                key={artifact.id}
                artifact={artifact}
                onClick={(art) => setSelectedArtifact(art)}
              />
            ))}
          </div>
        )}

      </section>

    </div>
  );
}
