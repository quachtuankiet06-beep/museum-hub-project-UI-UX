import React, { useState } from 'react';
import { 
  Compass, Sparkles, ArrowRight, ShieldCheck, Ticket, Calendar, Clock, 
  Star, Landmark, Volume2, ChevronRight, Layers, MapPin, 
  HelpCircle, ChevronDown, ChevronUp, Award, BookOpen, HeartHandshake, Headphones, Globe2
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import SafeImage from '../components/SafeImage';
import backgroundHomepage from '../assets/background_homepage.jpg';

export default function HomePage({ navigate }) {
  const { museums, artifacts, events, exhibitions, getTicketsByMuseum, setSelectedArtifact, playAudio } = useMuseum();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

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
      {/* 2. GIỚI THIỆU: VỀ HỆ THỐNG BẢO TÀNG & SỨ MỆNH VÌ HÒA BÌNH               */}
      {/* (Tham khảo cấu trúc từ Bảo tàng Chứng tích Chiến tranh)                 */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-white rounded-3xl border border-[#E2DED5] p-6 sm:p-10 lg:p-12 shadow-sm space-y-10">
          
          {/* Header Giới thiệu */}
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#034A7F]/10 text-[#034A7F] text-xs font-bold uppercase tracking-widest">
              <Landmark className="w-3.5 h-3.5" />
              <span>Về Hệ Thống Bảo Tàng Di Sản</span>
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#034A7F] leading-tight">
              Bảo Tồn Ký Ức Lịch Sử & Lan Tỏa Thông Điệp Vì Hòa Bình
            </h2>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              Kế thừa và lan tỏa tinh thần từ <strong className="text-[#213547]">Bảo tàng Chứng tích Chiến tranh</strong> — đơn vị thành viên của Hiệp hội Bảo tàng Quốc tế (ICOM) và Mạng lưới Bảo tàng vì Hòa bình Quốc tế (INMP), hệ thống liên kết 4 không gian bảo tàng trọng tâm tại TP. Hồ Chí Minh mang sứ mệnh gìn giữ chứng tích, tôn vinh nghệ thuật và kết nối công chúng toàn cầu.
            </p>
          </div>

          {/* Grid Nội dung & Trụ cột sứ mệnh */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Cột trái: Thông điệp và Chỉ số bảo chứng */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E2DED5] space-y-3">
                <div className="flex items-center gap-2 text-amber-700 font-semibold text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Điểm đến văn hóa & lịch sử hàng đầu</span>
                </div>
                <blockquote className="font-serif italic text-base sm:text-lg text-[#213547] leading-snug">
                  "Chứng tích lịch sử không chỉ để tưởng niệm quá khứ, mà là lời hiệu triệu mạnh mẽ cho lương tri nhân loại cùng gìn giữ nền hòa bình và tương lai."
                </blockquote>
                <p className="text-xs text-[#666666]">
                  Hệ thống bảo tàng tự hào được du khách quốc tế bình chọn vị trí số 1 trong Top 10 bảo tàng đáng tham quan nhất châu Á theo giải thưởng thường niên của Tripadvisor.
                </p>
              </div>

              {/* 4 Thống kê ấn tượng */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-[#E2DED5] text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#034A7F]">1.4M+</div>
                  <div className="text-[11px] text-[#666666] font-medium mt-0.5">Lượt khách / năm</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-[#E2DED5] text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#034A7F]">#1 Châu Á</div>
                  <div className="text-[11px] text-[#666666] font-medium mt-0.5">Tripadvisor Choice</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-[#E2DED5] text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#034A7F]">20.000+</div>
                  <div className="text-[11px] text-[#666666] font-medium mt-0.5">Hiện vật & tư liệu</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-[#E2DED5] text-center">
                  <div className="text-xl sm:text-2xl font-bold font-serif text-[#034A7F]">100%</div>
                  <div className="text-[11px] text-[#666666] font-medium mt-0.5">Audio Guide số</div>
                </div>
              </div>
            </div>

            {/* Cột phải: 4 Trụ cột hoạt động */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              
              <div className="p-4 rounded-2xl bg-white border border-[#E2DED5] shadow-xs flex items-start gap-3.5 hover:border-[#034A7F]/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#034A7F]/10 flex items-center justify-center text-[#034A7F] flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-[#034A7F]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#213547]">Sưu tầm & Bảo quản Di sản</h4>
                  <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed">
                    Nghiên cứu khoa học, lưu trữ và bảo quản nghiêm ngặt hàng vạn chứng tích chiến tranh và bảo vật quốc gia.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2DED5] shadow-xs flex items-start gap-3.5 hover:border-[#034A7F]/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#034A7F]/10 flex items-center justify-center text-[#034A7F] flex-shrink-0">
                  <HeartHandshake className="w-5 h-5 text-[#034A7F]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#213547]">Giáo dục Truyền thống & Hòa bình</h4>
                  <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed">
                    Tổ chức tọa đàm nhân chứng, chuyên đề học đường và lan tỏa tinh thần chống chiến tranh phi nghĩa.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2DED5] shadow-xs flex items-start gap-3.5 hover:border-[#034A7F]/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#034A7F]/10 flex items-center justify-center text-[#034A7F] flex-shrink-0">
                  <Headphones className="w-5 h-5 text-[#034A7F]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#213547]">Thuyết minh Đa ngữ thông minh</h4>
                  <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed">
                    Dịch vụ Audio Guide cá nhân hóa bằng 8 ngôn ngữ, mang đến trải nghiệm tiếp cận sâu rộng cho khách quốc tế.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E2DED5] shadow-xs flex items-start gap-3.5 hover:border-[#034A7F]/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#034A7F]/10 flex items-center justify-center text-[#034A7F] flex-shrink-0">
                  <Globe2 className="w-5 h-5 text-[#034A7F]" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#213547]">Chuyển đổi số & Vé điện tử</h4>
                  <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed">
                    Số hóa 3D không gian trưng bày, đặt vé trực tuyến không tiền mặt và kiểm soát vào cửa tự động bằng mã QR.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SHOWCASE 4 BẢO TÀNG TRỌNG TÂM (CORE MUSEUM HUBS)                      */}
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

      {/* ========================================================================= */}
      {/* 7. SECTION CÂU HỎI THƯỜNG GẶP (FAQ ACCORDION)                             */}
      {/* (Tham khảo cấu trúc từ website Bảo tàng Chứng tích Chiến tranh)          */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#034A7F]/10 text-[#034A7F] text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Thông Tin Dành Cho Du Khách</span>
          </div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl text-[#034A7F]">
            Câu Hỏi Thường Gặp (FAQ)
          </h2>
          <p className="text-sm text-[#555555]">
            Những giải đáp hữu ích về giờ mở cửa, giá vé, dịch vụ Audio Guide thuyết minh và quy định khi tham quan bảo tàng.
          </p>
        </div>

        {/* Layout 2 cột: Accordion bên trái, Box Trợ giúp / Hỗ trợ bên phải */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cột Accordion (8 cột) */}
          <div className="lg:col-span-8 space-y-3.5">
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
                      ? 'bg-white border-[#034A7F]/40 shadow-md ring-1 ring-[#034A7F]/20' 
                      : 'bg-white border-[#E2DED5] hover:border-[#034A7F]/30 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    className="w-full py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className={`font-serif text-sm sm:text-base font-semibold transition-colors ${
                      isOpen ? 'text-[#034A7F]' : 'text-[#213547]'
                    }`}>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen ? 'bg-[#034A7F] text-white' : 'bg-slate-100 text-[#666666]'
                    }`}>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#555555] leading-relaxed border-t border-slate-100 bg-[#FAF9F6]/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cột phải: Box Hỗ trợ & Đặt vé (4 cột) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#034A7F] to-[#022D4F] text-white shadow-lg space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Ticket className="w-6 h-6 text-white" />
              </div>

              <div>
                <h4 className="font-serif font-bold text-lg text-white">
                  Bạn Chưa Có Vé Tham Quan?
                </h4>
                <p className="text-xs text-white/80 mt-1 leading-relaxed">
                  Đặt vé điện tử ngay hôm nay để nhận mã QR vào cổng không cần xếp hàng, tích hợp đầy đủ thông tin hướng dẫn và bảo tàng lựa chọn.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigate('booking')}
                  className="w-full py-3 px-4 rounded-xl bg-white text-[#034A7F] font-semibold text-xs tracking-wider uppercase shadow-md hover:bg-slate-100 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Mua vé trực tuyến ngay</span>
                </button>
              </div>
            </div>

            {/* Box Liên hệ hỗ trợ trực tiếp */}
            <div className="p-5 rounded-2xl bg-white border border-[#E2DED5] space-y-3">
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#034A7F]">
                Cần Hỗ Trợ Trực Tiếp?
              </h5>
              <div className="space-y-2 text-xs text-[#555555]">
                <div className="flex items-center justify-between">
                  <span>Hotline hỗ trợ khách:</span>
                  <strong className="text-[#213547]">(028) 3930 2112</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Hỗ trợ vé trực tuyến:</span>
                  <strong className="text-[#213547]">1900 6886</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Email tiếp nhận:</span>
                  <span className="text-[#034A7F] font-medium">contact@museumhub.vn</span>
                </div>
              </div>
              <button
                onClick={() => navigate('contact')}
                className="w-full mt-2 py-2.5 rounded-lg border border-[#034A7F] text-[#034A7F] hover:bg-[#034A7F] hover:text-white font-medium text-xs transition-colors"
              >
                Gửi câu hỏi cho chúng tôi
              </button>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

