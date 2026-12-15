import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Pause, ChevronDown, ChevronUp, ArrowRight, Calendar, 
  BookOpen, HeartHandshake, Headphones, Globe2, Landmark, Award, Ticket, Heart
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from '../components/SafeImage';
import Museum3DDoorEntrance from '../components/Museum3DDoorEntrance';
import backgroundHomepage from '../assets/background_homepage.jpg';
import { assetUrl } from '../utils/assetPath';

export default function HomePage({ navigate }) {
  const { museums, events, favorites, toggleFavorite } = useMuseum();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const videoRef = useRef(null);
  const videoSectionRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoPlaying, setIsPlaying] = useState(true);
  const [bgLastFrame, setBgLastFrame] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  // Chỉ tải video 37MB khi người dùng cuộn tới gần Section Cinema Theater
  useEffect(() => {
    const el = videoSectionRef.current;
    if (!el || shouldLoadVideo) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  // 4 Bảo tàng trọng tâm
  const coreMuseums = museums.slice(0, 4);

  // Sự kiện sắp diễn ra
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="relative text-[#213547]">

      {/* ========================================================================= */}
      {/* BLURRED AMBIENT BACKGROUND: Giữ lại frame cuối sảnh bảo tàng làm nền       */}
      {/* ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <img
          src={bgLastFrame || assetUrl('/entrance-sequence/frame_0161.webp')}
          alt="Không gian sảnh bảo tàng làm nền"
          className="w-full h-full object-cover filter blur-2xl scale-105 opacity-30 brightness-85 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3a3a3a]/80 via-[#434343]/90 to-[#434343]" />
      </div>

      {/* ========================================================================= */}
      {/* SECTION 0 (TỐI): 3D DYNAMIC ENTRANCE PORTAL (Chỉ hiển thị trên Desktop) */}
      {/* ========================================================================= */}
      {isDesktop && <Museum3DDoorEntrance onLastFrameReady={setBgLastFrame} />}

      {/* ========================================================================= */}
      {/* SECTION 1 (TỐI THAN CHÌ NHẠT #434343): KHÔNG GIAN TIỀN SẢNH DI SẢN      */}
      {/* ========================================================================= */}
      <section id="home-intro-section" className="w-full bg-[#434343] pt-24 sm:pt-28 lg:pt-20 pb-12 sm:pb-16 text-left relative z-10 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-[#2b2b2b] border border-white/20 p-5 sm:p-8 lg:p-12 shadow-2xl overflow-hidden text-left relative">
            
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
            
            <div className="relative z-10 max-w-4xl text-left space-y-4">
              
              {/* Left-aligned pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-neutral-200 text-xs uppercase tracking-[0.2em] font-semibold font-mono">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#38bdf8]" />
                <span>Không Gian Di Sản & Lịch Sử Quốc Gia</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#38bdf8]" />
              </div>

              {/* Dignified Heading */}
              <h2 className="font-extrabold text-2xl sm:text-4xl md:text-5xl text-white tracking-[0.03em] uppercase leading-tight text-left">
                BẢO TÀNG VÌ HÒA BÌNH & KÝ ỨC DÂN TỘC
              </h2>

              {/* Decorative line */}
              <div className="flex items-center gap-3 py-1">
                <span className="h-[2px] w-20 bg-gradient-to-r from-[#38bdf8] via-white to-transparent" />
                <span className="w-2 h-2 rotate-45 border border-[#38bdf8] bg-white" />
              </div>

              {/* Slogan text */}
              <p className="text-sm sm:text-base md:text-lg text-neutral-300 font-serif italic max-w-3xl leading-relaxed text-left">
                "Cánh cửa mở ra hàng ngàn năm văn hiến, nơi quá khứ hào hùng soi sáng hiện tại và truyền đi thông điệp hòa bình bất diệt."
              </p>

              {/* Quick CTA cho Mobile & Tablet khi bỏ Intro 3D */}
              <div className="flex flex-wrap items-center gap-3 pt-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => navigate('museums')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 font-bold text-xs sm:text-sm tracking-wide shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <span>Khám phá bảo tàng</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('booking')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs sm:text-sm tracking-wide active:scale-95 transition-all cursor-pointer"
                >
                  <Ticket className="w-4 h-4 text-[#E2B755]" />
                  <span>Đặt vé tham quan</span>
                </button>
              </div>

              {/* 3 Quick solemn feature cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-left">
                <div className="p-4 rounded-2xl bg-[#343434] border border-white/15 shadow-md space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider font-mono">
                    <Landmark className="w-4 h-4 text-[#38bdf8]" />
                    <span>Hệ Thống Đa Bảo Tàng</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    Số hóa và kết nối kho tàng của các bảo tàng lịch sử, chứng tích chiến tranh và văn hóa nghệ thuật tiêu biểu trên toàn quốc.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#343434] border border-white/15 shadow-md space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider font-mono">
                    <Award className="w-4 h-4 text-[#38bdf8]" />
                    <span>Bảo Vật Quốc Gia</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    Kho tàng cổ vật quý hiếm từ văn hóa Đông Sơn, Óc Eo, Chăm Pa đến triều Nguyễn được số hóa chuẩn xác.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#343434] border border-white/15 shadow-md space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider font-mono">
                    <Headphones className="w-4 h-4 text-[#38bdf8]" />
                    <span>Audio Guide Đa Ngữ</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    Thuyết minh thông minh hỗ trợ 8 ngôn ngữ với lộ trình tham quan chi tiết theo từng hiện vật.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 (SÁNG): HỆ THỐNG ĐA BẢO TÀNG SỐ HÓA                             */}
      {/* ========================================================================= */}
      <section id="core-museums-section" className="w-full bg-[#FAF8F5] py-12 sm:py-16 lg:py-20 text-[#213547] relative overflow-hidden border-b border-[#E2DED5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10 text-left">
          
          {/* Section Heading */}
          <div className="space-y-2 text-left max-w-4xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#1C2024] block mb-1">
              CURATED HERITAGE NETWORK
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#1C2024] uppercase tracking-wide text-balance leading-tight">
              Không Gian Bảo Tàng Tiêu Biểu
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans max-w-2xl text-pretty">
              Cổng kết nối các không gian bảo tàng tiêu biểu trên cả nước — nơi lưu giữ kho tàng hiện vật, nghệ thuật và chứng tích lịch sử dân tộc.
            </p>
          </div>

          {/* Grid Bảo tàng — Thẻ Sáng Hiện Đại */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {coreMuseums.map((m) => (
              <div
                key={m.id}
                onClick={() => navigate(`museum-detail?slug=${m.slug}`)}
                className="group cursor-pointer rounded-[28px] bg-white border border-[#E2DED5] hover:border-[#1C2024]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
              >
                {/* Image Top */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-100">
                  <SafeImage
                    src={m.coverImage}
                    alt={m.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    aspectRatio="h-full w-full"
                    category="museum"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />

                  {/* Category Pill Top Left */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white text-[#1C2024] text-xs font-black tracking-widest uppercase font-mono shadow-md">
                      {m.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5 text-left">
                  <div className="space-y-2">
                    <h3 className="font-extrabold text-xl sm:text-2xl text-[#1C2024] group-hover:text-sky-800 transition-colors leading-snug">
                      {m.name}
                    </h3>
                    <p className="text-xs text-stone-500 italic">
                      {m.nameEn}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2 pt-1 font-sans">
                      {m.shortDescription || m.description}
                    </p>
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-4 border-t border-[#EAE6DD] flex items-center justify-between text-xs text-stone-500 font-sans">
                    <span>
                      {m.city || 'TP. Hồ Chí Minh'} • {m.openingHours?.weekday || '07:30 - 17:30'}
                    </span>
                    <span className="font-bold text-[#1C2024] group-hover:text-sky-800 flex items-center gap-1.5 transition-colors">
                      <span>Khám phá không gian</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Dòng điều hướng xem tất cả bảo tàng */}
          <div className="pt-4 flex justify-start">
            <button
              onClick={() => navigate('museums')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1C2024] text-white hover:bg-black font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>Xem tất cả bảo tàng trong hệ thống</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 (TỐI): VỀ HỆ THỐNG BẢO TÀNG DI SẢN (Phong cách Charcoal)         */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#434343] py-12 sm:py-16 lg:py-20 text-white relative overflow-hidden border-b border-white/15 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#242424] rounded-3xl border border-white/15 p-6 sm:p-10 lg:p-12 shadow-2xl space-y-10 text-left">
            
            {/* Header Giới thiệu */}
            <div className="max-w-3xl space-y-3 text-left">
              <div className="inline-block px-3.5 py-1 rounded-md bg-white/10 text-neutral-200 text-xs font-bold uppercase tracking-widest font-mono">
                Về Hệ Thống Bảo Tàng Di Sản
              </div>
              <h2 className="font-extrabold text-2xl sm:text-4xl text-white leading-tight text-left text-balance">
                Bảo Tồn Ký Ức Lịch Sử & Lan Tỏa Thông Điệp Vì Hòa Bình
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed text-left">
                Kế thừa và lan tỏa tinh thần từ <strong className="text-white font-semibold">Bảo tàng Chứng tích Chiến tranh</strong> — đơn vị thành viên của Hiệp hội Bảo tàng Quốc tế (ICOM) và Mạng lưới Bảo tàng vì Hòa bình Quốc tế (INMP), hệ thống liên kết các không gian bảo tàng tiêu biểu trên toàn quốc mang sứ mệnh gìn giữ chứng tích, tôn vinh nghệ thuật và kết nối công chúng toàn cầu.
              </p>
            </div>

            {/* Grid Nội dung & Trụ cột sứ mệnh */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
              
              {/* Cột trái: Thông điệp và Chỉ số bảo chứng */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="p-6 rounded-2xl bg-[#2e2e2e] border-l-4 border-l-[#38bdf8] border border-white/15 space-y-2.5 text-left">
                  <div className="text-[#38bdf8] font-semibold text-xs uppercase tracking-wider font-mono">
                    Điểm đến văn hóa & lịch sử hàng đầu
                  </div>
                  <blockquote className="font-serif italic text-base sm:text-lg text-white leading-snug">
                    "Chứng tích lịch sử không chỉ để tưởng niệm quá khứ, mà là lời hiệu triệu mạnh mẽ cho lương tri nhân loại cùng gìn giữ nền hòa bình và tương lai."
                  </blockquote>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Hệ thống bảo tàng tự hào được du khách quốc tế bình chọn vị trí số 1 trong Top 10 bảo tàng đáng tham quan nhất châu Á theo giải thưởng thường niên của Tripadvisor.
                  </p>
                </div>

                {/* 4 Thống kê ấn tượng */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1 text-left">
                  <div className="p-4 rounded-2xl bg-[#2e2e2e] border border-white/15 text-left shadow-md">
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">1.4M+</div>
                    <div className="text-xs sm:text-sm text-neutral-400 font-medium mt-1 leading-tight">Lượt khách / năm</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#2e2e2e] border border-white/15 text-left shadow-md">
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">#1 Châu Á</div>
                    <div className="text-xs sm:text-sm text-neutral-400 font-medium mt-1 leading-tight">Tripadvisor Choice</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#2e2e2e] border border-white/15 text-left shadow-md">
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">20.000+</div>
                    <div className="text-xs sm:text-sm text-neutral-400 font-medium mt-1 leading-tight">Hiện vật & tư liệu</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#2e2e2e] border border-white/15 text-left shadow-md">
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">100%</div>
                    <div className="text-xs sm:text-sm text-neutral-400 font-medium mt-1 leading-tight">Audio Guide số</div>
                  </div>
                </div>
              </div>

              {/* Cột phải: 4 Trụ cột hoạt động */}
              <div className="lg:col-span-5 flex flex-col gap-3.5 text-left">
                
                <div className="p-4 rounded-2xl bg-[#2e2e2e] hover:bg-[#343434] border border-white/15 hover:border-white/30 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#38bdf8] flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-[#38bdf8] transition-colors">Sưu tầm & Bảo quản Di sản</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Nghiên cứu khoa học, lưu trữ và bảo quản nghiêm ngặt hàng vạn chứng tích chiến tranh và bảo vật quốc gia.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#2e2e2e] hover:bg-[#343434] border border-white/15 hover:border-white/30 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#38bdf8] flex-shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-[#38bdf8] transition-colors">Giáo dục Truyền thống & Hòa bình</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Tổ chức tọa đàm nhân chứng, chuyên đề học đường và lan tỏa tinh thần chống chiến tranh phi nghĩa.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#2e2e2e] hover:bg-[#343434] border border-white/15 hover:border-white/30 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#38bdf8] flex-shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-[#38bdf8] transition-colors">Thuyết minh Đa ngữ thông minh</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Dịch vụ Audio Guide cá nhân hóa bằng 8 ngôn ngữ, mang đến trải nghiệm tiếp cận sâu rộng cho khách quốc tế.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#2e2e2e] hover:bg-[#343434] border border-white/15 hover:border-white/30 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#38bdf8] flex-shrink-0">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-[#38bdf8] transition-colors">Chuyển đổi số & Dịch vụ Công chúng</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Số hóa 3D không gian trưng bày, đăng ký tham quan tiện lợi và kiểm soát vào cửa tự động bằng mã QR.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4 (SÁNG): SỰ KIỆN & TỌA ĐÀM LỊCH SỬ (Có Bookmark Trái Tim)         */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#FAF8F5] py-12 sm:py-16 lg:py-20 text-[#213547] relative overflow-hidden border-b border-[#E2DED5] text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left border-b border-[#E2DED5] pb-6">
            <div className="space-y-2 text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#1C2024] block mb-1">
                FEATURED PROGRAMS & TALKS
              </span>
              <h2 className="font-extrabold text-3xl sm:text-4xl text-[#1C2024] uppercase tracking-wide text-balance leading-tight">
                Sự Kiện Đang Được Quan Tâm
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 max-w-xl font-sans">
                Các buổi tọa đàm lịch sử, chuyên đề văn hóa và triển lãm nổi bật đang thu hút đông đảo du khách tham quan.
              </p>
            </div>

            <button
              onClick={() => navigate('events')}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-stone-100 text-[#1C2024] border border-[#E2DED5] text-xs font-bold font-mono uppercase tracking-wider transition-all self-start sm:self-auto shadow-xs active:scale-95 cursor-pointer"
            >
              Tất cả sự kiện &rarr;
            </button>
          </div>

          {/* Grid 3 Sự kiện — Thẻ Sáng Hiện Đại có Nút Bookmark Trái Tim */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {upcomingEvents.map((event) => {
              const parentMuseum = museums.find(m => m.id === event.museumId);
              const isFavorited = favorites.includes(event.id);

              return (
                <div
                  key={event.id}
                  onClick={() => navigate('events')}
                  className="rounded-[28px] bg-white border border-[#E2DED5] hover:border-stone-400 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 text-left relative"
                >
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <SafeImage
                      src={event.coverImage || '/images/external/95e3a721cd3f.jpg'}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      aspectRatio="h-full w-full"
                      category="event"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                    
                    {/* Badge Trạng thái góc trái */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-[#1C2024] text-white text-xs font-bold uppercase tracking-wider shadow-md">
                        {event.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang diễn ra'}
                      </span>
                    </div>

                    {/* Nút Trái Tim (Bookmark) góc phải */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(event.id);
                      }}
                      className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all shadow-md z-10 cursor-pointer ${
                        isFavorited
                          ? 'bg-rose-500 text-white hover:bg-rose-600'
                          : 'bg-white/80 text-stone-700 hover:text-rose-500 hover:bg-white'
                      }`}
                      title={isFavorited ? 'Bỏ lưu sự kiện' : 'Lưu sự kiện vào yêu thích'}
                    >
                      <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-4 text-left">
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-sky-800 uppercase tracking-wider block">
                        {parentMuseum?.name}
                      </span>
                      <h4 className="font-bold text-base sm:text-lg text-[#1C2024] group-hover:text-sky-800 transition-colors line-clamp-2 leading-snug">
                        {event.title}
                      </h4>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-sans">
                        {event.shortDescription || event.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#EAE6DD] flex items-center justify-between text-xs text-stone-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-sky-800" />
                        <span>{new Date(event.startDate).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <span className="font-mono font-bold text-[#1C2024]">
                        {event.ticketPrice === 0 ? 'Miễn phí' : `${event.ticketPrice.toLocaleString('vi-VN')} đ`}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dòng điều hướng xem tất cả sự kiện */}
          <div className="pt-4 flex justify-start">
            <button
              onClick={() => navigate('events')}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1C2024] text-white hover:bg-black font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer"
            >
              <span>Xem tất cả sự kiện & triển lãm</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5 (TỐI): THƯỚC PHIM TƯ LIỆU DI SẢN (Cinema Theater)               */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#434343] py-12 sm:py-16 lg:py-20 text-white relative overflow-hidden border-b border-white/15 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
          
          <div className="space-y-2 text-left max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#38bdf8] block mb-1">
              CINEMATIC ARCHIVES
            </span>
            <h2 className="font-extrabold text-2xl sm:text-4xl text-white uppercase tracking-wide text-balance leading-tight">
              Thước Phim Di Sản & Ký Ức Vì Hòa Bình
            </h2>
            <p className="text-xs sm:text-sm text-neutral-200">
              Những khoảnh khắc sống động của hiện vật, không gian trưng bày và thông điệp di sản truyền đời.
            </p>
          </div>

          {/* Cinema Theater Frame */}
          <div ref={videoSectionRef} className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-neutral-900 shadow-2xl">
            <div className="relative h-[320px] sm:h-96 md:h-[450px] w-full overflow-hidden">
              <video
                ref={videoRef}
                autoPlay={shouldLoadVideo}
                loop
                muted
                playsInline
                preload="none"
                poster={backgroundHomepage}
                className="w-full h-full object-cover scale-105 transition-transform duration-1000 ease-out brightness-90"
              >
                {shouldLoadVideo && <source src={assetUrl('/bgvideo.mp4')} type="video/mp4" />}
                <img
                  src={backgroundHomepage}
                  alt="Không gian bảo tàng di sản và hòa bình"
                  className="w-full h-full object-cover"
                />
              </video>

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 pointer-events-none" />

              {/* Content overlay */}
              <div className="absolute inset-0 p-4 sm:p-8 lg:p-10 flex flex-col justify-between z-10 text-left">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-mono font-semibold uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                    <span>Thước Phim Di Sản Tư Liệu</span>
                  </div>

                  <button
                    onClick={toggleVideoPlay}
                    className="px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 text-xs backdrop-blur-md transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    {isVideoPlaying ? <Pause className="w-3.5 h-3.5 text-white" /> : <Play className="w-3.5 h-3.5 text-white" />}
                    <span className="text-xs font-semibold tracking-wider uppercase">
                      {isVideoPlaying ? "Tạm dừng" : "Phát tiếp"}
                    </span>
                  </button>
                </div>

                <div className="space-y-2 max-w-2xl text-left">
                  <h3 className="font-extrabold text-xl sm:text-3xl text-white leading-tight drop-shadow-md text-left">
                    Ký Ức Lịch Sử & Hành Trình Khát Vọng Vì Hòa Bình
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed drop-shadow-sm text-left">
                    Thước phim ghi lại những khoảnh khắc sống động của hiện vật, không gian trưng bày và cảm xúc của hàng triệu du khách quốc tế khi chiêm ngưỡng di sản văn hóa Việt Nam.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6 (SÁNG): CÂU HỎI THƯỜNG GẶP FAQ & ĐẶT VÉ (Kết nối mượt với Footer) */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#FAF8F5] py-12 sm:py-16 lg:py-20 text-[#213547] relative overflow-hidden border-t border-[#E2DED5] text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
          
          {/* Section Heading */}
          <div className="space-y-2 text-left max-w-3xl">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#1C2024] block mb-1">
              VISITOR ASSISTANCE & TICKETS
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#1C2024] uppercase tracking-wide text-left text-balance leading-tight">
              Câu Hỏi Thường Gặp (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 text-left font-sans">
              Những giải đáp hữu ích về giờ mở cửa, giá vé, dịch vụ Audio Guide thuyết minh và quy định khi tham quan bảo tàng.
            </p>
          </div>

          {/* Layout 2 cột: Accordion bên trái, Box Trợ giúp bên phải */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            
            {/* Cột Accordion (8 cột) — Thẻ Sáng Thanh Lịch */}
            <div className="lg:col-span-8 space-y-3.5 text-left">
              {[
                {
                  q: 'Bảo tàng có dịch vụ thuyết minh tự động (Audio Guide) không?',
                  a: 'Có, toàn bộ hệ thống đều hỗ trợ thiết bị thuyết minh tự động (Audio Guide) thông minh đa ngôn ngữ (Tiếng Việt, Anh, Pháp, Nhật, Hàn, Trung, Tây Ban Nha...). Du khách có thể chủ động quét mã theo từng hiện vật hoặc lựa chọn tour lộ trình 45 phút - 90 phút với tai nghe riêng biệt.'
                },
                {
                  q: 'Giá vé tham quan và chính sách miễn, giảm vé cho học sinh, sinh viên như thế nào?',
                  a: 'Giá vé người lớn tiêu chuẩn dao động từ 30.000đ - 40.000đ/lượt. Miễn phí 100% cho trẻ em dưới 6 tuổi, người khuyết tật đặc biệt nặng và người có công với cách mạng. Giảm 50% giá vé cho học sinh, sinh viên khi xuất trình thẻ học sinh/sinh viên hợp lệ tại cổng kiểm soát.'
                },
                {
                  q: 'Bảo tàng mở cửa vào những khung giờ nào? Có mở cửa cuối tuần và ngày lễ không?',
                  a: 'Các bảo tàng mở cửa đón khách liên tục tất cả các ngày trong tuần (từ Thứ Hai đến Chủ Nhật), kể cả ngày Thứ Bảy, Chủ Nhật và các ngày Lễ, Tết. Thời gian đón khách: Sáng từ 07:30 - 11:30, Chiều từ 13:00 - 17:30 (quầy vé và cổng vào ngưng nhận khách sau 17:00).'
                },
                {
                  q: 'Mua vé trực tuyến (E-ticket) có cần phải đổi vé giấy tại quầy không?',
                  a: 'Không cần đổi vé giấy. Khi bạn hoàn tất thanh toán trực tuyến, hệ thống sẽ cấp mã QR vé điện tử ngay trên màn hình và gửi bản sao về email. Bạn chỉ cần mở mã QR trên điện thoại để quét trực tiếp tại làn kiểm soát tự động nhanh chóng.'
                },
                {
                  q: 'Quy định về chụp ảnh, quay phim và gửi hành lý cá nhân tại bảo tàng?',
                  a: 'Du khách được chụp ảnh lưu niệm cá nhân tự do (vui lòng tắt đèn Flash trong các phòng trưng bày hiện vật nhạy cảm ánh sáng). Bảo tàng có khu vực tủ gửi tư trang, ba lô và hành lý miễn phí tại cổng vào dưới sự giám sát của nhân viên an ninh.'
                },
                {
                  q: 'Bảo tàng có khu vực nghỉ ngơi, cà phê và quầy lưu niệm không?',
                  a: 'Trong khuôn viên bảo tàng đều có không gian sân vườn thoáng mát rợp bóng cây, quầy cà phê sách, nước giải khát và khu vực đồ lưu niệm văn hóa cung cấp bưu thiếp, sách lịch sử và các ấn phẩm di sản độc đáo.'
                }
              ].map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className={`rounded-2xl transition-all duration-200 border overflow-hidden ${
                      isOpen 
                        ? 'bg-white border-[#1C2024]/40 shadow-md ring-1 ring-[#1C2024]/10' 
                        : 'bg-white/80 border-[#E2DED5] hover:border-[#1C2024]/30'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      className="w-full py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-serif text-sm sm:text-base font-bold transition-colors ${
                        isOpen ? 'text-[#1C2024]' : 'text-stone-800'
                      }`}>
                        {faq.q}
                      </span>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen ? 'bg-[#1C2024] text-white' : 'bg-stone-100 text-stone-600'
                      }`}>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-[#EAE6DD] bg-stone-50/50 text-left font-sans">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cột phải: Box Hỗ trợ & Đặt vé (4 cột) */}
            <div className="lg:col-span-4 space-y-4 text-left">
              <div className="p-6 sm:p-7 rounded-[28px] bg-[#1C2024] border border-[#2b3138] text-white shadow-xl space-y-4 text-left">
                <div className="flex items-center gap-2 text-[#38bdf8] text-xs font-mono font-bold uppercase tracking-wider">
                  <Ticket className="w-4 h-4" />
                  <span>Vé Tham Quan Trực Tuyến</span>
                </div>
                <h4 className="font-extrabold text-xl text-white">
                  Bạn Chưa Có Vé Tham Quan?
                </h4>
                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Đăng ký vé điện tử để nhận mã QR vào cổng không cần xếp hàng, tích hợp đầy đủ thông tin hướng dẫn và lộ trình tham quan.
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => navigate('booking')}
                    className="w-full py-3 px-4 rounded-full bg-white hover:bg-neutral-100 text-[#1C2024] font-bold text-xs tracking-wider uppercase shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
                  >
                    <span>Mua vé trực tuyến ngay</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Box Liên hệ hỗ trợ trực tiếp */}
              <div className="p-5 rounded-[24px] bg-white border border-[#E2DED5] shadow-xs space-y-3 text-left">
                <h5 className="font-mono font-bold text-xs uppercase tracking-wider text-stone-900">
                  Cần Hỗ Trực Tiếp?
                </h5>
                <div className="space-y-2 text-xs text-stone-600 font-sans">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Hotline hỗ trợ khách:</span>
                    <strong className="text-stone-900 font-mono">(028) 3930 2112</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Hỗ trợ vé trực tuyến:</span>
                    <strong className="text-stone-900 font-mono">1900 6886</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500">Email tiếp nhận:</span>
                    <span className="text-sky-800 font-medium font-mono">contact@museumhub.vn</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('contact')}
                  className="w-full mt-2 py-2.5 rounded-full border border-stone-300 text-stone-800 hover:bg-[#1C2024] hover:text-white hover:border-[#1C2024] font-semibold text-xs transition-all cursor-pointer font-sans"
                >
                  Gửi câu hỏi cho chúng tôi
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
