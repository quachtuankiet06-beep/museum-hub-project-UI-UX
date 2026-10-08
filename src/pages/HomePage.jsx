import React from 'react';
import { Compass, Sparkles, ArrowRight, ShieldCheck, Ticket, Calendar, Clock, Star, Landmark, Volume2, ChevronRight, Layers, MapPin } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import SafeImage from '../components/SafeImage';
import backgroundHomepage from '../assets/background_homepage.jpg';

export default function HomePage({ navigate }) {
  const { museums, artifacts, events, exhibitions, getTicketsByMuseum, setSelectedArtifact, playAudio } = useMuseum();

  // 4 Bảo tàng trọng tâm
  const coreMuseums = museums.slice(0, 4);

  // Bảo vật quốc gia tiêu biểu
  const nationalTreasures = artifacts.filter(a => a.isNationalTreasure).slice(0, 6);

  // Chuyên đề trưng bày nổi bật từ exhibitions thật
  const featuredExhibitions = exhibitions.filter(e => e.featured).slice(0, 4);
  const displayExhibitions = featuredExhibitions.length > 0 ? featuredExhibitions : exhibitions.slice(0, 4);

  // Sự kiện sắp diễn ra
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="space-y-16 pb-24 bg-[#FAF9F6] text-[#213547]">

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (Phong cách chuẩn website Bảo tàng Chứng tích Chiến tranh) */}
      {/* ========================================================================= */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image: Không gian bảo tàng & chứng tích */}
        <img
          src={backgroundHomepage}
          alt="Không gian bảo tàng di sản và hòa bình"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.src = '/background_homepage.jpg';
          }}
        />

        {/* Dark overlay tinh tế để nổi bật tiêu đề */}
        <div className="absolute inset-0 bg-black/40" />

        {/* ĐẶC TRƯNG THỊ GIÁC: Soft White / Cream Gradient Fade-out ở đáy ảnh */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/60 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6 pt-12">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/40 text-[#034A7F] text-xs font-semibold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#034A7F]" />
            <span>Nền tảng số hóa 4 bảo tàng trọng tâm Việt Nam</span>
          </div>

          {/* Main Title: Phong cách Bảo tàng vì Hòa bình */}
          <h1 className="font-serif font-bold text-4xl sm:text-6xl md:text-7xl text-white tracking-wide leading-tight drop-shadow-md">
            BẢO TÀNG VÌ HÒA BÌNH
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-white/95 font-light max-w-3xl mx-auto leading-relaxed drop-shadow">
            Hành trình kết nối chiều sâu lịch sử qua 4 không gian bảo tàng di sản tiêu biểu: Chứng tích Chiến tranh, Mỹ thuật, Lịch sử TP. Hồ Chí Minh và Bảo tàng TP. Hồ Chí Minh.
          </p>

          {/* Call-to-actions (Pill Buttons tròn trịa chuẩn phong cách gốc) */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById('core-museums-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white font-medium text-xs tracking-wider uppercase shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Khám phá 4 bảo tàng</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('booking')}
              className="px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#034A7F] font-semibold text-xs tracking-wider uppercase shadow-md backdrop-blur-sm border border-[#E2DED5] transition-all flex items-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              <span>Đặt vé trực tuyến</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SHOWCASE 4 BẢO TÀNG TRỌNG TÂM (CORE MUSEUM HUBS)                      */}
      {/* ========================================================================= */}
      <section id="core-museums-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-4">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block">
            Trục Di Sản Tiêu Biểu
          </span>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#034A7F]">
            4 Không Gian Bảo Tàng Trọng Tâm
          </h2>
          <p className="text-sm text-[#555555]">
            Mỗi bảo tàng là một cánh cửa độc lập mở ra kho tàng chứng tích, nghệ thuật và lịch sử văn hóa hào hùng của dân tộc.
          </p>
        </div>

        {/* Grid 4 Bảo tàng */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {coreMuseums.map((m, idx) => {
            const mTickets = getTicketsByMuseum ? getTicketsByMuseum(m.id) : [];
            const prices = mTickets.map(t => t.price).filter(p => typeof p === 'number');
            const minPrice = prices.length > 0 ? Math.min(...prices) : 0;

            return (
              <div
                key={m.id}
                className="group rounded-3xl bg-white border border-[#E2DED5] hover:border-[#034A7F]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Top */}
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <SafeImage
                    src={m.coverImage}
                    alt={m.name}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    aspectRatio="h-full w-full"
                    category="museum"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Category Pill Top Left */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#034A7F] border border-white/50 text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      {m.categoryLabel}
                    </span>
                  </div>

                  {/* Rating Top Right */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{m.rating}</span>
                    <span className="text-[10px] text-white/80">({m.totalReviews})</span>
                  </div>

                  {/* Museum Name Overlay Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif font-bold text-xl sm:text-2xl leading-snug drop-shadow-sm group-hover:text-[#AED2E8] transition-colors">
                      {m.name}
                    </h3>
                    <p className="text-xs text-white/80 italic font-serif line-clamp-1">
                      {m.nameEn}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed line-clamp-3">
                    {m.shortDescription || m.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-1.5 pt-2 border-t border-[#F1EFEA]">
                    {m.highlights?.slice(0, 2).map((hl, hIdx) => (
                      <div key={hIdx} className="text-xs text-[#555555] flex items-start gap-2">
                        <span className="text-[#034A7F] font-bold">✓</span>
                        <span className="line-clamp-1">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Footer Meta & Actions */}
                  <div className="pt-4 border-t border-[#E2DED5] flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#6F6B64]">Giá vé tham quan</span>
                      <span className="text-xs sm:text-sm font-bold text-[#034A7F]">
                        {minPrice === 0 ? 'Miễn phí / Có ưu đãi' : `Từ ${minPrice.toLocaleString('vi-VN')} đ`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`museum-detail?slug=${m.slug}`)}
                        className="px-5 py-2 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white text-xs font-medium transition-all shadow-sm flex items-center gap-1.5"
                      >
                        <span>Vào bảo tàng</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => navigate(`booking?museum=${m.slug}`)}
                        className="px-4 py-2 rounded-full bg-white hover:bg-[#EBF3F8] text-[#034A7F] border border-[#034A7F] text-xs font-medium transition-all"
                      >
                        Đặt vé
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CÁC CHUYÊN ĐỀ TRƯNG BÀY TIÊU BIỂU (TỪ EXHIBITIONS THẬT)                */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-1">
              Không Gian Trưng Bày
            </span>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#034A7F]">
              Các Chuyên Đề Tiêu Biểu
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Khám phá các gian trưng bày thường trực và chuyên đề lịch sử được thiết kế công phu.
            </p>
          </div>

          <button
            onClick={() => navigate('museums')}
            className="px-6 py-2 rounded-full border border-[#034A7F] text-[#034A7F] hover:bg-[#034A7F] hover:text-white font-medium text-xs transition-all self-start sm:self-auto shadow-sm"
          >
            Xem tất cả không gian &rarr;
          </button>
        </div>

        {/* Grid Exhibitions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayExhibitions.map((exh) => {
            const parentMuseum = museums.find(m => m.id === exh.museumId);

            return (
              <div
                key={exh.id}
                onClick={() => {
                  const mSlug = parentMuseum?.slug || parentMuseum?.id || '';
                  navigate(`exhibition-detail?id=${exh.id}&museum=${mSlug}`);
                }}
                className="group cursor-pointer rounded-2xl bg-white border border-[#E2DED5] hover:border-[#034A7F] overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <SafeImage
                    src={exh.coverImage}
                    alt={exh.name}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                    aspectRatio="h-full w-full"
                    category="artifact"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#034A7F] text-[10px] font-bold uppercase tracking-wider">
                      {exh.typeLabel || 'Trưng bày'}
                    </span>
                  </div>

                  {exh.locationRoom && (
                    <div className="absolute bottom-2 left-3 right-3 text-[11px] text-white/90 line-clamp-1 z-10">
                      📍 {exh.locationRoom}
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-4 flex flex-col flex-1 justify-between space-y-3 bg-white group-hover:bg-[#034A7F] group-focus-within:bg-[#034A7F] transition-colors duration-300">
                  <div>
                    {/* Tag Thường Xuyên / Chuyên Đề */}
                    <div className="mb-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold border transition-all duration-300 border-[#034A7F]/30 text-[#034A7F] bg-blue-50/70 group-hover:border-white/70 group-hover:text-white group-hover:bg-transparent group-focus-within:border-white/70 group-focus-within:text-white group-focus-within:bg-transparent">
                        {exh.typeLabel || (exh.type === 'permanent' ? 'Thường xuyên' : 'Chuyên đề')}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-sm text-[#213547] group-hover:text-white group-focus-within:text-white transition-colors duration-300 line-clamp-2 leading-snug mb-1">
                      {exh.name}
                    </h4>

                    <div className="flex items-center gap-1 text-[11px] text-[#034A7F] group-hover:text-white/95 group-focus-within:text-white/95 transition-colors duration-300 font-medium mb-1.5">
                      <MapPin className="w-3 h-3 shrink-0 text-[#034A7F] group-hover:text-white group-focus-within:text-white" />
                      <span className="line-clamp-1">{parentMuseum?.name}</span>
                    </div>

                    <p className="text-[11px] text-slate-600 group-hover:text-white/90 group-focus-within:text-white/90 transition-colors duration-300 line-clamp-2 leading-relaxed">
                      {exh.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#F1EFEA] group-hover:border-white/20 group-focus-within:border-white/20 transition-colors duration-300 flex items-center justify-between text-[11px]">
                    <span className="text-[#034A7F] group-hover:text-white/90 group-focus-within:text-white/90 font-medium flex items-center gap-1 transition-colors">
                      <Layers className="w-3 h-3 text-[#034A7F] group-hover:text-white group-focus-within:text-white" />
                      {exh.totalArtifacts || 8} hiện vật
                    </span>
                    <span className="text-[#034A7F] group-hover:text-white group-focus-within:text-white font-bold group-hover:translate-x-1 transition-transform">
                      Vào phòng &rarr;
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SECTION: BẢO VẬT QUỐC GIA & HIỆN VẬT TIÊU BIỂU                          */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-1">
              Di Sản Quý Giá
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#034A7F]">
              Bảo Vật Quốc Gia & Cổ Vật Tiêu Biểu
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Chiêm ngưỡng các hiện vật vô giá được số hóa chi tiết, kèm thuyết minh âm thanh đa phương tiện.
            </p>
          </div>

          <button
            onClick={() => navigate('explore')}
            className="px-6 py-2 rounded-full border border-[#034A7F] text-[#034A7F] hover:bg-[#034A7F] hover:text-white font-medium text-xs transition-all self-start sm:self-auto shadow-sm"
          >
            Xem tất cả hiện vật &rarr;
          </button>
        </div>

        {/* Grid 6 Artifacts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {nationalTreasures.map((artifact) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              onDetail={() => setSelectedArtifact(artifact)}
              onPlayAudio={() => playAudio(artifact)}
            />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SECTION SỨ MỆNH & GIỚI THIỆU (Rounded-t card phong cách trang nhã)      */}
      {/* ========================================================================= */}
      <section className="rounded-3xl bg-white border border-[#E2DED5] max-w-7xl mx-auto px-6 sm:px-12 py-14 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-2">
                Sứ Mệnh Di Sản
              </span>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#034A7F] leading-tight">
                Gìn Giữ Ký Ức & Tôn Vinh Hòa Bình
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#353535]">
              <strong>Museum Hub Vietnam</strong> kết nối 4 bảo tàng tiêu biểu thành một hệ sinh thái trải nghiệm trực tuyến thống nhất. Dự án mang đến cho du khách trong và ngoài nước góc nhìn chân thực, xúc động về lịch sử đấu tranh giữ nước, tinh hoa mỹ thuật và nét đẹp kiên cường của người phụ nữ Nam Bộ.
            </p>

            <div className="grid grid-cols-3 gap-4 py-2">
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED5] text-center">
                <div className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F]">04</div>
                <div className="text-[11px] text-[#666666] mt-1 font-medium">Bảo tàng trọng tâm</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED5] text-center">
                <div className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F]">24</div>
                <div className="text-[11px] text-[#666666] mt-1 font-medium">Không gian trưng bày</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E2DED5] text-center">
                <div className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F]">10</div>
                <div className="text-[11px] text-[#666666] mt-1 font-medium">Lộ trình tour tham quan</div>
              </div>
            </div>

            <p className="text-xs text-[#666666] leading-relaxed">
              Tất cả các bảo tàng đều hỗ trợ thuyết minh tự động (audio guide), gợi ý tour theo thời lượng 45p - 90p và biểu giá vé minh bạch.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E2DED5] h-80 sm:h-96">
              <img
                src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1000&q=80"
                alt="Kiến trúc bảo tàng di sản"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl border border-[#E2DED5] shadow-lg max-w-xs hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#034A7F]/10 flex items-center justify-center text-[#034A7F] flex-shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#034A7F]" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-[#213547]">Dữ Liệu Xác Thực</h5>
                <p className="text-[11px] text-[#666666]">Tư liệu thu thập trực tiếp từ các bảo tàng quốc gia</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. SECTION SỰ KIỆN & HOẠT ĐỘNG SẮP DIỄN RA                                 */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-1">
              Hoạt Động Bảo Tàng
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#034A7F]">
              Sự Kiện & Tọa Đàm Lịch Sử
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Giao lưu nhân chứng lịch sử, triển lãm chuyên đề và workshop trải nghiệm.
            </p>
          </div>

          <button
            onClick={() => navigate('events')}
            className="px-6 py-2 rounded-full border border-[#034A7F] text-[#034A7F] hover:bg-[#034A7F] hover:text-white font-medium text-xs transition-all self-start sm:self-auto shadow-sm"
          >
            Tất cả sự kiện &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => {
            const parentMuseum = museums.find(m => m.id === event.museumId);

            return (
              <div
                key={event.id}
                className="rounded-2xl bg-white border border-[#E2DED5] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={event.coverImage}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#034A7F] text-white text-[10px] font-bold uppercase tracking-wider">
                      {event.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang diễn ra'}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-bold text-[#42729A] uppercase tracking-wider block mb-1">
                      {parentMuseum?.name}
                    </span>
                    <h4 className="font-serif font-bold text-base text-[#213547] line-clamp-2 leading-snug">
                      {event.title}
                    </h4>
                    <p className="text-xs text-[#666666] line-clamp-2 mt-1 leading-relaxed">
                      {event.shortDescription || event.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1EFEA] flex items-center justify-between text-xs text-[#666666]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#034A7F]" />
                      <span>{new Date(event.startDate).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <span className="font-semibold text-[#034A7F]">
                      {event.ticketPrice === 0 ? 'Miễn phí' : `${event.ticketPrice.toLocaleString('vi-VN')} đ`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
