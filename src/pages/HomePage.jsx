import React, { useState, useRef } from 'react';
import {
  Play, Pause, ChevronDown, ChevronUp, ArrowRight, Calendar,
  BookOpen, HeartHandshake, Headphones, Globe2, Compass, Landmark,
  ShieldCheck, Award, Ticket
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import SafeImage from '../components/SafeImage';
import Museum3DDoorEntrance from '../components/Museum3DDoorEntrance';
import backgroundHomepage from '../assets/background_homepage.jpg';

export default function HomePage({ navigate }) {
  const { museums, events, setSelectedArtifact } = useMuseum();
  const { isLight } = useTheme();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const videoRef = useRef(null);
  const [isVideoPlaying, setIsPlaying] = useState(true);
  const [bgLastFrame, setBgLastFrame] = useState(null);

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
    <div className="relative text-theme-ink transition-colors duration-300">

      {/* ========================================================================= */}
      {/* BLURRED AMBIENT BACKGROUND (Ảnh sảnh bảo tàng mờ nghệ thuật)              */}
      {/* ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <img
          src={bgLastFrame || '/entrance-sequence/frame_0161.webp'}
          alt="Không gian sảnh bảo tàng làm nền"
          className="w-full h-full object-cover filter blur-3xl scale-110 opacity-30 brightness-95 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-theme-page/85 via-theme-page/92 to-theme-page" />
      </div>

      {/* ========================================================================= */}
      {/* SECTION 0 (TỐI): 3D DYNAMIC ENTRANCE PORTAL (Cổng 3D cuộn mượt mà)        */}
      {/* ========================================================================= */}
      <Museum3DDoorEntrance onLastFrameReady={setBgLastFrame} />

      {/* ========================================================================= */}
      {/* SECTION 1 (SÁNG): SOLEMN HERITAGE WELCOME PAVILION (Căn lề trái)          */}
      {/* ========================================================================= */}
      <section className="w-full bg-theme-page pt-14 pb-16 text-left relative z-10 border-b border-theme-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-b from-theme-card via-theme-surface-soft to-theme-card border border-theme-border p-8 sm:p-12 shadow-sm overflow-hidden text-left relative">

            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/50 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-4xl text-left space-y-4">

              {/* Left-aligned pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-theme-accent/25 bg-theme-accent/5 text-theme-accent text-xs uppercase tracking-[0.2em] font-semibold">
                <span className="w-1.5 h-1.5 rotate-45 bg-theme-accent" />
                <span>Không Gian Di Sản & Lịch Sử Quốc Gia</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-theme-accent" />
              </div>

              {/* Left-aligned Dignified Heading */}
              <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-theme-ink-strong tracking-[0.03em] uppercase leading-tight text-left">
                BẢO TÀNG VÌ HÒA BÌNH & KÝ ỨC DÂN TỘC
              </h2>

              {/* Left-aligned decorative line */}
              <div className="flex items-center gap-3 py-1">
                <span className="h-[2px] w-20 bg-gradient-to-r from-amber-600 via-amber-400 to-transparent" />
                <span className="w-2 h-2 rotate-45 border border-amber-600 bg-amber-400" />
              </div>

              {/* Left-aligned Slogan text */}
              <p className="text-sm sm:text-base md:text-lg text-theme-muted font-serif italic max-w-3xl leading-relaxed text-left">
                "Cánh cửa mở ra hàng ngàn năm văn hiến, nơi quá khứ hào hùng soi sáng hiện tại và truyền đi thông điệp hòa bình bất diệt."
              </p>

              {/* 3 Quick solemn feature cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-left">
                <div className="p-4 rounded-xl bg-theme-card border border-theme-border shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-theme-ink-strong font-bold text-xs uppercase tracking-wider">
                    <Landmark className="w-4 h-4 text-amber-600" />
                    <span>Hệ Thống Đa Bảo Tàng</span>
                  </div>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    Số hóa và kết nối kho tàng của các bảo tàng lịch sử, chứng tích chiến tranh và văn hóa nghệ thuật tiêu biểu trên toàn quốc.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-theme-card border border-theme-border shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-theme-ink-strong font-bold text-xs uppercase tracking-wider">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>Bảo Vật Quốc Gia</span>
                  </div>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    Kho tàng cổ vật quý hiếm từ văn hóa Đông Sơn, Óc Eo, Chăm Pa đến triều Nguyễn được số hóa chuẩn xác.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-theme-card border border-theme-border shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-theme-ink-strong font-bold text-xs uppercase tracking-wider">
                    <Headphones className="w-4 h-4 text-amber-600" />
                    <span>Audio Guide Đa Ngữ</span>
                  </div>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    Thuyết minh thông minh hỗ trợ 8 ngôn ngữ với lộ trình tham quan chi tiết theo từng hiện vật.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: HỆ THỐNG ĐA BẢO TÀNG SỐ HÓA (Căn lề trái)                      */}
      {/* ========================================================================= */}
      <section
        id="core-museums-section"
        className="w-full py-20 relative overflow-hidden border-b transition-colors duration-300 bg-theme-section-dark text-theme-ink border-theme-border"
      >

        {/* Subtle background ambient glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10 text-left">

          {/* Section Heading — Căn lề trái */}
          <div className="space-y-2 text-left max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs uppercase tracking-widest font-semibold border-theme-accent/30 bg-theme-accent-soft text-theme-accent-ink">
              <span className="w-1.5 h-1.5 rotate-45 bg-theme-accent" />
              <span>Hệ Thống Đa Bảo Tàng Số Hóa</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl tracking-wide text-theme-ink-strong">
              Không Gian Bảo Tàng Tiêu Biểu
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed font-light text-theme-muted">
              Cổng kết nối các không gian bảo tàng tiêu biểu trên cả nước — nơi lưu giữ kho tàng hiện vật, nghệ thuật và chứng tích lịch sử dân tộc.
            </p>
          </div>

          {/* Grid Bảo tàng */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {coreMuseums.map((m) => (
              <div
                key={m.id}
                onClick={() => navigate(`museum-detail?slug=${m.slug}`)}
                className="group cursor-pointer rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 backdrop-blur-sm bg-theme-card border-theme-border hover:border-theme-accent/60 shadow-lg hover:shadow-xl"
              >
                {/* Image Top */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-900">
                  <SafeImage
                    src={m.coverImage}
                    alt={m.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    aspectRatio="h-full w-full"
                    category="museum"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/15 opacity-75" />

                  {/* Category Pill Top Left */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md backdrop-blur-md border text-[11px] font-semibold uppercase tracking-wider shadow-sm bg-theme-card/90 text-theme-accent-ink border-theme-accent/35">
                      {m.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-4 text-left">
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl sm:text-2xl transition-colors leading-snug text-theme-ink-strong group-hover:text-theme-accent-ink">
                      {m.name}
                    </h3>
                    <p className="text-xs italic font-serif text-theme-accent-ink/85">
                      {m.nameEn}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed line-clamp-2 pt-1 font-light text-theme-muted">
                      {m.shortDescription || m.description}
                    </p>
                  </div>

                  {/* Footer Meta */}
                  <div className="pt-4 border-t flex items-center justify-between text-xs border-theme-border text-theme-muted">
                    <span>
                      {m.city || 'TP. Hồ Chí Minh'} • {m.openingHours?.weekday || '07:30 - 17:30'}
                    </span>
                    <span className="font-serif font-semibold group-hover:underline flex items-center gap-1.5 text-theme-accent-ink">
                      <span>Khám phá không gian</span>
                      <span className="font-sans transition-transform group-hover:translate-x-1">&rarr;</span>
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
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border font-serif font-medium text-xs sm:text-sm tracking-wide transition-all shadow-sm active:scale-98 cursor-pointer bg-theme-card hover:bg-theme-accent-soft border-theme-border-strong hover:border-theme-accent text-theme-ink-strong hover:text-theme-accent-ink"
            >
              <span>Xem tất cả bảo tàng trong hệ thống</span>
              <span className="font-sans transition-transform group-hover:translate-x-1.5 text-theme-accent-ink">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 (SÁNG): VỀ HỆ THỐNG BẢO TÀNG DI SẢN (Căn lề trái)              */}
      {/* ========================================================================= */}
      <section className="w-full bg-theme-page py-20 text-left border-b border-theme-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-theme-card rounded-2xl border border-theme-border p-6 sm:p-10 lg:p-12 shadow-sm space-y-10 text-left">

            {/* Header Giới thiệu — Căn lề trái */}
            <div className="max-w-3xl space-y-3 text-left">
              <div className="inline-block px-3.5 py-1 rounded-md bg-theme-accent/10 text-theme-accent text-xs font-bold uppercase tracking-widest">
                Về Hệ Thống Bảo Tàng Di Sản
              </div>
              <h2 className="font-serif font-bold text-2xl sm:text-4xl text-theme-ink-strong leading-tight text-left">
                Bảo Tồn Ký Ức Lịch Sử & Lan Tỏa Thông Điệp Vì Hòa Bình
              </h2>
              <p className="text-sm sm:text-base text-theme-muted leading-relaxed text-left">
                Kế thừa và lan tỏa tinh thần từ <strong className="text-theme-ink-strong font-semibold">Bảo tàng Chứng tích Chiến tranh</strong> — đơn vị thành viên của Hiệp hội Bảo tàng Quốc tế (ICOM) và Mạng lưới Bảo tàng vì Hòa bình Quốc tế (INMP), hệ thống liên kết các không gian bảo tàng tiêu biểu trên toàn quốc mang sứ mệnh gìn giữ chứng tích, tôn vinh nghệ thuật và kết nối công chúng toàn cầu.
              </p>
            </div>

            {/* Grid Nội dung & Trụ cột sứ mệnh */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">

              {/* Cột trái: Thông điệp và Chỉ số bảo chứng */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="p-6 rounded-xl bg-theme-surface-soft border-l-4 border-l-theme-accent border border-theme-border space-y-2.5 text-left">
                  <div className="text-amber-800 font-semibold text-xs uppercase tracking-wider">
                    Điểm đến văn hóa & lịch sử hàng đầu
                  </div>
                  <blockquote className="font-serif italic text-base sm:text-lg text-theme-ink-strong leading-snug">
                    "Chứng tích lịch sử không chỉ để tưởng niệm quá khứ, mà là lời hiệu triệu mạnh mẽ cho lương tri nhân loại cùng gìn giữ nền hòa bình và tương lai."
                  </blockquote>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    Hệ thống bảo tàng tự hào được du khách quốc tế bình chọn vị trí số 1 trong Top 10 bảo tàng đáng tham quan nhất châu Á theo giải thưởng thường niên của Tripadvisor.
                  </p>
                </div>

                {/* 4 Thống kê ấn tượng */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1 text-left">
                  <div className="p-4 rounded-xl bg-theme-card border border-theme-border text-left shadow-2xs">
                    <div className="text-2xl sm:text-3xl font-bold font-serif text-theme-ink-strong tracking-tight">1.4M+</div>
                    <div className="text-[11px] sm:text-xs text-theme-muted font-medium mt-1 leading-tight">Lượt khách / năm</div>
                  </div>
                  <div className="p-4 rounded-xl bg-theme-card border border-theme-border text-left shadow-2xs">
                    <div className="text-2xl sm:text-3xl font-bold font-serif text-theme-ink-strong tracking-tight">#1 Châu Á</div>
                    <div className="text-[11px] sm:text-xs text-theme-muted font-medium mt-1 leading-tight">Tripadvisor Choice</div>
                  </div>
                  <div className="p-4 rounded-xl bg-theme-card border border-theme-border text-left shadow-2xs">
                    <div className="text-2xl sm:text-3xl font-bold font-serif text-theme-ink-strong tracking-tight">20.000+</div>
                    <div className="text-[11px] sm:text-xs text-theme-muted font-medium mt-1 leading-tight">Hiện vật & tư liệu</div>
                  </div>
                  <div className="p-4 rounded-xl bg-theme-card border border-theme-border text-left shadow-2xs">
                    <div className="text-2xl sm:text-3xl font-bold font-serif text-theme-ink-strong tracking-tight">100%</div>
                    <div className="text-[11px] sm:text-xs text-theme-muted font-medium mt-1 leading-tight">Audio Guide số</div>
                  </div>
                </div>
              </div>

              {/* Cột phải: 4 Trụ cột hoạt động */}
              <div className="lg:col-span-5 flex flex-col gap-3.5 text-left">

                <div className="p-4 rounded-xl bg-theme-surface-soft hover:bg-theme-card border border-theme-border hover:border-theme-accent/40 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-lg bg-theme-accent/10 flex items-center justify-center text-theme-accent flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-theme-ink-strong group-hover:text-theme-accent transition-colors">Sưu tầm & Bảo quản Di sản</h4>
                    <p className="text-xs text-theme-muted leading-relaxed">
                      Nghiên cứu khoa học, lưu trữ và bảo quản nghiêm ngặt hàng vạn chứng tích chiến tranh và bảo vật quốc gia.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-theme-surface-soft hover:bg-theme-card border border-theme-border hover:border-theme-accent/40 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-lg bg-theme-accent/10 flex items-center justify-center text-theme-accent flex-shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-theme-ink-strong group-hover:text-theme-accent transition-colors">Giáo dục Truyền thống & Hòa bình</h4>
                    <p className="text-xs text-theme-muted leading-relaxed">
                      Tổ chức tọa đàm nhân chứng, chuyên đề học đường và lan tỏa tinh thần chống chiến tranh phi nghĩa.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-theme-surface-soft hover:bg-theme-card border border-theme-border hover:border-theme-accent/40 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-lg bg-theme-accent/10 flex items-center justify-center text-theme-accent flex-shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-theme-ink-strong group-hover:text-theme-accent transition-colors">Thuyết minh Đa ngữ thông minh</h4>
                    <p className="text-xs text-theme-muted leading-relaxed">
                      Dịch vụ Audio Guide cá nhân hóa bằng 8 ngôn ngữ, mang đến trải nghiệm tiếp cận sâu rộng cho khách quốc tế.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-theme-surface-soft hover:bg-theme-card border border-theme-border hover:border-theme-accent/40 shadow-xs transition-colors flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-lg bg-theme-accent/10 flex items-center justify-center text-theme-accent flex-shrink-0">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-serif font-bold text-sm text-theme-ink-strong group-hover:text-theme-accent transition-colors">Chuyển đổi số & Dịch vụ Công chúng</h4>
                    <p className="text-xs text-theme-muted leading-relaxed">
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
      {/* SECTION 4: SỰ KIỆN & TỌA ĐÀM LỊCH SỬ (Căn lề trái)                        */}
      {/* ========================================================================= */}
      <section className="w-full py-20 relative overflow-hidden border-b text-left transition-colors duration-300 bg-theme-section-dark text-theme-ink border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
            <div className="space-y-2 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs uppercase tracking-widest font-semibold border-theme-accent/30 bg-theme-accent-soft text-theme-accent-ink">
                <span className="w-1.5 h-1.5 rotate-45 bg-theme-accent" />
                <span>Hoạt Động & Sự Kiện Nổi Bật</span>
              </div>
              <h2 className="font-serif font-bold text-3xl sm:text-4xl text-theme-ink-strong">
                Sự Kiện Đang Được Quan Tâm
              </h2>
              <p className="text-xs sm:text-sm max-w-xl font-light text-theme-muted">
                Các buổi tọa đàm lịch sử, chuyên đề văn hóa và triển lãm nổi bật đang thu hút đông đảo du khách tham quan.
              </p>
            </div>

            <button
              onClick={() => navigate('events')}
              className="px-5 py-2.5 rounded-full border font-semibold text-xs tracking-wider uppercase transition-all self-start sm:self-auto shadow-sm active:scale-95 cursor-pointer border-theme-accent text-theme-accent-ink hover:bg-theme-accent hover:text-theme-on-accent"
            >
              Tất cả sự kiện &rarr;
            </button>
          </div>

          {/* Grid 3 Sự kiện */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {upcomingEvents.map((event) => {
              const parentMuseum = museums.find(m => m.id === event.museumId);

              return (
                <div
                  key={event.id}
                  onClick={() => navigate('events')}
                  className="rounded-2xl border overflow-hidden transition-all flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 text-left bg-theme-card border-theme-border hover:border-theme-accent/50 shadow-md hover:shadow-xl"
                >
                  <div className="relative h-48 overflow-hidden bg-stone-900">
                    <SafeImage
                      src={event.coverImage || 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=1200&q=80'}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      aspectRatio="h-full w-full"
                      category="event"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="px-3 py-1 rounded-md backdrop-blur-md border text-[10px] font-semibold uppercase tracking-wider bg-theme-card/90 text-theme-accent-ink border-theme-accent/35">
                        {event.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang diễn ra'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-4 text-left">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider block text-theme-accent-ink">
                        {parentMuseum?.name}
                      </span>
                      <h4 className="font-serif font-bold text-base sm:text-lg transition-colors line-clamp-2 leading-snug text-theme-ink-strong group-hover:text-theme-accent-ink">
                        {event.title}
                      </h4>
                      <p className="text-xs line-clamp-2 leading-relaxed font-light text-theme-muted">
                        {event.shortDescription || event.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t flex items-center justify-between text-xs border-theme-border text-theme-muted">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-theme-accent-ink" />
                        <span>{new Date(event.startDate).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <span className="font-semibold text-theme-accent-ink">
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
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border font-serif font-medium text-xs sm:text-sm tracking-wide transition-all shadow-sm active:scale-98 cursor-pointer bg-theme-card hover:bg-theme-accent-soft border-theme-border-strong hover:border-theme-accent text-theme-ink-strong hover:text-theme-accent-ink"
            >
              <span>Xem tất cả sự kiện & triển lãm</span>
              <span className="font-sans transition-transform group-hover:translate-x-1.5 text-theme-accent-ink">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5 (SÁNG): THƯỚC PHIM TƯ LIỆU DI SẢN (Căn lề trái)                 */}
      {/* ========================================================================= */}
      <section className="w-full bg-theme-page py-20 text-left border-b border-theme-border transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">

          <div className="space-y-2 text-left max-w-3xl">
            <div className="inline-block px-3.5 py-1 rounded-md bg-theme-accent/10 text-theme-accent text-xs font-bold uppercase tracking-widest">
              Tư Liệu Điện Ảnh
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl text-theme-ink-strong">
              Thước Phim Di Sản & Ký Ức Vì Hòa Bình
            </h2>
            <p className="text-xs sm:text-sm text-theme-muted">
              Những khoảnh khắc sống động của hiện vật, không gian trưng bày và thông điệp di sản truyền đời.
            </p>
          </div>

          {/* Cinema Theater Frame */}
          <div className="relative rounded-2xl overflow-hidden border border-theme-border bg-stone-900 shadow-2xl">
            <div className="relative h-72 sm:h-96 md:h-[450px] w-full overflow-hidden">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                poster={backgroundHomepage}
                className="w-full h-full object-cover scale-105 transition-transform duration-1000 ease-out brightness-90"
              >
                <source src="/bgvideo.mp4" type="video/mp4" />
                <img
                  src={backgroundHomepage}
                  alt="Không gian bảo tàng di sản và hòa bình"
                  className="w-full h-full object-cover"
                />
              </video>

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/60 pointer-events-none" />

              {/* Content overlay */}
              <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between z-10 text-left">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-200 text-xs font-semibold uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>Thước Phim Di Sản Tư Liệu</span>
                  </div>

                  <button
                    onClick={toggleVideoPlay}
                    className="px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white/90 border border-white/20 text-xs backdrop-blur-md transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    {isVideoPlaying ? <Pause className="w-3.5 h-3.5 text-amber-300" /> : <Play className="w-3.5 h-3.5 text-amber-300" />}
                    <span className="text-[11px] font-medium tracking-wider uppercase">
                      {isVideoPlaying ? "Tạm dừng" : "Phát tiếp"}
                    </span>
                  </button>
                </div>

                <div className="space-y-2 max-w-2xl text-left">
                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight drop-shadow-md text-left">
                    Ký Ức Lịch Sử & Hành Trình Khát Vọng Vì Hòa Bình
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed drop-shadow-sm text-left">
                    Thước phim ghi lại những khoảnh khắc sống động của hiện vật, không gian trưng bày và cảm xúc của hàng triệu du khách quốc tế khi chiêm ngưỡng di sản văn hóa Việt Nam.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: CÂU HỎI THƯỜNG GẶP FAQ & ĐẶT VÉ (Căn lề trái)                  */}
      {/* ========================================================================= */}
      <section className="w-full py-20 relative overflow-hidden border-t text-left transition-colors duration-300 bg-theme-section-dark text-theme-ink border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">

          {/* Section Heading — Căn lề trái */}
          <div className="space-y-2 text-left max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs uppercase tracking-widest font-semibold border-theme-accent/30 bg-theme-accent-soft text-theme-accent-ink">
              <span className="w-1.5 h-1.5 rotate-45 bg-theme-accent" />
              <span>Hỗ Trợ Khách Tham Quan</span>
            </div>
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-left text-theme-ink-strong">
              Câu Hỏi Thường Gặp (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-left font-light text-theme-muted">
              Những giải đáp hữu ích về giờ mở cửa, giá vé, dịch vụ Audio Guide thuyết minh và quy định khi tham quan bảo tàng.
            </p>
          </div>

          {/* Layout 2 cột: Accordion bên trái, Box Trợ giúp bên phải */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">

            {/* Cột Accordion (8 cột) */}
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
                    className={`rounded-xl transition-all duration-200 border overflow-hidden ${
                      isOpen
                        ? 'bg-theme-card border-theme-accent/55 shadow-md ring-1 ring-theme-accent/20'
                        : 'bg-theme-card/85 border-theme-border hover:border-theme-accent/35'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      className="w-full py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className={`font-serif text-sm sm:text-base font-semibold transition-colors ${
                        isOpen ? 'text-theme-accent-ink' : 'text-theme-ink-strong'
                      }`}>
                        {faq.q}
                      </span>
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen ? 'bg-theme-accent text-theme-on-accent' : 'bg-theme-surface text-theme-muted'
                      }`}>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm leading-relaxed border-t text-left text-theme-muted border-theme-border bg-theme-surface-soft/70">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cột phải: Box Hỗ trợ & Đặt vé (4 cột) */}
            <div className="lg:col-span-4 space-y-4 text-left">
              <div className="p-6 rounded-2xl border shadow-xl space-y-4 text-left bg-gradient-to-br from-theme-accent-soft/60 to-theme-surface border-theme-accent/35 text-theme-ink-strong">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-theme-accent-ink">
                  <Ticket className="w-4 h-4" />
                  <span>Vé Tham Quan Trực Tuyến</span>
                </div>
                <h4 className="font-serif font-bold text-xl text-theme-ink-strong">
                  Bạn Chưa Có Vé Tham Quan?
                </h4>
                <p className="text-xs leading-relaxed font-light text-theme-muted">
                  Đăng ký vé điện tử để nhận mã QR vào cổng không cần xếp hàng, tích hợp đầy đủ thông tin hướng dẫn và lộ trình tham quan.
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => navigate('booking')}
                    className="w-full py-3 px-4 rounded-xl font-bold text-xs tracking-wider uppercase shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer bg-theme-accent hover:bg-theme-accent-hover text-theme-on-accent"
                  >
                    <span>Mua vé trực tuyến ngay</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </div>

              {/* Box Liên hệ hỗ trợ trực tiếp */}
              <div className="p-5 rounded-2xl border space-y-3 text-left bg-theme-card border-theme-border">
                <h5 className="font-bold text-xs uppercase tracking-wider text-theme-accent-ink">
                  Cần Hỗ Trợ Trực Tiếp?
                </h5>
                <div className="space-y-2 text-xs text-theme-muted">
                  <div className="flex items-center justify-between">
                    <span>Hotline hỗ trợ khách:</span>
                    <strong className="text-theme-ink-strong">(028) 3930 2112</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Hỗ trợ vé trực tuyến:</span>
                    <strong className="text-theme-ink-strong">1900 6886</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Email tiếp nhận:</span>
                    <span className="font-medium text-theme-accent-ink">contact@museumhub.vn</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('about')}
                  className="w-full mt-2 py-2.5 rounded-xl border font-medium text-xs transition-colors cursor-pointer border-theme-border-strong text-theme-ink-strong hover:bg-theme-surface"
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
