import React, { useState, useMemo, useRef } from "react";
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  X,
  BookOpen,
  Calendar,
  Landmark,
  Ticket,
} from "lucide-react";

const COMMUNITY_ACTIVITIES = [
  {
    id: "comm-01",
    number: "01",
    tag: "TRAO ĐỔI & KẾT NỐI",
    title: "Sinh hoạt chuyên đề",
    description:
      "Các buổi nói chuyện, sinh hoạt chính trị, hội thảo và gặp gỡ nhân chứng giúp công chúng tiếp cận lịch sử từ nhiều góc nhìn.",
    ctaText: "Khám phá hoạt động",
  },
  {
    id: "comm-02",
    number: "02",
    tag: "HỌC TẬP SÁNG TẠO",
    title: "Hoạt động giáo dục",
    description:
      "Chuỗi sự kiện văn hóa, nghệ thuật và hoạt động cộng đồng đưa di sản đến gần hơn với học sinh, sinh viên và gia đình.",
    ctaText: "Xem chi tiết",
  },
];

const TARGET_AUDIENCES = [
  "Tất cả",
  "Tiểu học",
  "THCS / THPT",
  "Đại học",
  "Gia đình",
];

const HERITAGE_EXPERIENCES = [
  {
    id: "exp-01",
    code: "01",
    topic: "LỊCH SỬ CÁCH MẠNG",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Đấu tranh cách mạng & Ký ức Hòa bình",
    duration: "90 phút",
    fee: "Miễn phí",
    levels: ["THCS / THPT", "Đại học"],
    summary:
      "Tìm hiểu lịch sử đấu tranh bảo vệ hòa bình, các chuyên đề trưng bày thường xuyên và không gian giáo dục về giá trị độc lập.",
    objectives: [
      "Nắm bắt các dấu mốc lịch sử tiêu biểu và thông điệp vì hòa bình.",
      "Rèn luyện kỹ năng quan sát, phân tích tư liệu và hiện vật trưng bày.",
      "Bồi dưỡng tinh thần trách nhiệm của thế hệ trẻ trong thời bình.",
    ],
    schedule: [
      { time: "00:00 - 00:20", activity: "Đón đoàn tại sảnh chính, phổ biến nội quy và chia nhóm." },
      { time: "00:20 - 01:05", activity: "Tham quan phòng trưng bày chuyên đề và hoàn thành phiếu học tập." },
      { time: "01:05 - 01:30", activity: "Thảo luận nhóm, viết thông điệp hòa bình và tổng kết." },
    ],
  },
  {
    id: "exp-02",
    code: "02",
    topic: "KÝ ỨC & NHÂN VẬT",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Chiếc khăn thêu & Người tình báo trung kiên",
    duration: "75 phút",
    fee: "Miễn phí",
    levels: ["Tiểu học", "THCS / THPT"],
    summary:
      "Khám phá câu chuyện đằng sau hiện vật khăn thêu của người mẹ dành cho chiến sĩ tình báo.",
    objectives: [
      "Hiểu câu chuyện lịch sử qua hiện vật gắn liền với gia đình và quê hương.",
      "Rèn luyện kỹ năng đặt câu hỏi, ghi chép và kể lại câu chuyện lịch sử.",
      "Bồi đắp tình cảm gia đình, lòng biết ơn thế hệ đi trước.",
    ],
    schedule: [
      { time: "00:00 - 00:15", activity: "Giới thiệu câu chuyện hiện vật và bối cảnh lịch sử." },
      { time: "00:15 - 00:55", activity: "Quan sát hiện vật trưng bày và thảo luận ý nghĩa biểu tượng." },
      { time: "00:55 - 01:15", activity: "Trò chơi giải đố lịch sử và chia sẻ cảm nhận." },
    ],
  },
  {
    id: "exp-03",
    code: "03",
    topic: "GIÁO DỤC CÔNG DÂN",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Ẩm thực Nam Bộ thời kháng chiến",
    duration: "90 phút",
    fee: "Miễn phí",
    levels: ["Tiểu học", "THCS / THPT", "Gia đình"],
    summary:
      "Tìm hiểu những bữa cơm giản dị, nghĩa tình của quân và dân Nam Bộ trong kháng chiến qua trưng bày chuyên đề.",
    objectives: [
      "Thấu hiểu đời sống sinh hoạt và tinh thần tương trợ của người dân Nam Bộ.",
      "Liên hệ lịch sử với văn hóa ẩm thực và đời sống cộng đồng hiện nay.",
      "Tạo hoạt động trải nghiệm gần gũi cho học sinh và gia đình.",
    ],
    schedule: [
      { time: "00:00 - 00:25", activity: "Tham quan chuyên đề Ẩm thực Nam Bộ thời kháng chiến." },
      { time: "00:25 - 01:05", activity: "Tìm hiểu nguyên liệu, cách chế biến và câu chuyện hậu phương." },
      { time: "01:05 - 01:30", activity: "Tổng kết hành trình và ghi nhận cảm nhận của người tham gia." },
    ],
  },
  {
    id: "exp-04",
    code: "04",
    topic: "NGHIÊN CỨU & HÒA BÌNH",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Bảo tàng vì Hòa bình & Di sản",
    duration: "150 phút",
    fee: "60.000đ",
    levels: ["Đại học"],
    summary:
      "Chuyên đề học thuật dành cho sinh viên về vai trò của bảo tàng hòa bình, nghiên cứu lịch sử và truyền thông di sản.",
    objectives: [
      "Tiếp cận góc nhìn nghiên cứu về bảo tàng vì hòa bình và giáo dục di sản.",
      "Phân tích cách tổ chức trưng bày và truyền thông lịch sử tới công chúng trẻ.",
      "Ứng dụng tư liệu vào tiểu luận, dự án nghiên cứu hoặc thuyết trình nhóm.",
    ],
    schedule: [
      { time: "00:00 - 00:40", activity: "Khảo sát không gian trưng bày và tư liệu chuyên đề." },
      { time: "00:40 - 01:50", activity: "Thảo luận chuyên đề và phân tích kịch bản trưng bày." },
      { time: "01:50 - 02:30", activity: "Trình bày nhóm và trao đổi giải đáp." },
    ],
  },
  {
    id: "exp-05",
    code: "05",
    topic: "VĂN HÓA & NGHỆ THUẬT",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Giai điệu Hòa bình & Ký ức",
    duration: "75 phút",
    fee: "Miễn phí",
    levels: ["Gia đình"],
    summary:
      "Kết nối lịch sử và nghệ thuật biểu diễn để lan tỏa thông điệp hòa bình, gắn kết các thế hệ trong gia đình.",
    objectives: [
      "Cảm nhận giá trị của hòa bình qua ngôn ngữ nghệ thuật và câu chuyện lịch sử.",
      "Tạo không gian trải nghiệm văn hóa nhẹ nhàng, giàu cảm xúc cho gia đình.",
      "Khuyến khích thế hệ trẻ chia sẻ góc nhìn về di sản và tương lai.",
    ],
    schedule: [
      { time: "00:00 - 00:25", activity: "Tham quan và lắng nghe giới thiệu chủ đề hòa bình." },
      { time: "00:25 - 01:00", activity: "Thưởng thức tư liệu nghệ thuật và hoạt động tương tác." },
      { time: "01:00 - 01:15", activity: "Tổng kết và giao lưu chia sẻ." },
    ],
  },
  {
    id: "exp-06",
    code: "06",
    topic: "TRƯNG BÀY & HIỆN VẬT",
    museum: "BẢO TÀNG CHỨNG TÍCH CHIẾN TRANH",
    title: "Hành trình Khám phá Hiện vật & Chuyên đề",
    duration: "60 phút",
    fee: "Miễn phí",
    levels: ["THCS / THPT", "Đại học"],
    summary:
      "Buổi tham quan định hướng giúp học sinh, sinh viên làm quen với các chuyên đề trưng bày và cách khai thác thông tin bảo tàng.",
    objectives: [
      "Nắm cách đọc chú thích hiện vật và định hướng tham quan theo chủ đề.",
      "Rèn luyện kỹ năng ghi chép nhanh và tổng hợp thông tin lịch sử.",
      "Chuẩn bị nền tảng cho các buổi học tập ngoại khóa chuyên sâu.",
    ],
    schedule: [
      { time: "00:00 - 00:20", activity: "Giới thiệu tổng quan các khu vực trưng bày và nguyên tắc tham quan." },
      { time: "00:20 - 00:45", activity: "Tham quan theo tuyến chuyên đề và thực hành ghi chép." },
      { time: "00:45 - 01:00", activity: "Hỏi đáp và tổng kết buổi trải nghiệm." },
    ],
  },
];

export default function EducationPage() {
  const [selectedAudience, setSelectedAudience] = useState("Tất cả");
  const [activeProgram, setActiveProgram] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    leaderName: "",
    phone: "",
    organization: "",
    studentCount: "35",
    visitDate: "",
    note: "",
  });

  const heritageSectionRef = useRef(null);

  const filteredExperiences = useMemo(() => {
    if (selectedAudience === "Tất cả") return HERITAGE_EXPERIENCES;
    return HERITAGE_EXPERIENCES.filter((item) =>
      item.levels.includes(selectedAudience)
    );
  }, [selectedAudience]);

  const scrollToHeritage = () => {
    heritageSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const openDetailModal = (program) => {
    setActiveProgram(program);
    setIsSubmitted(false);
  };

  const closeDetailModal = () => {
    setActiveProgram(null);
    setIsSubmitted(false);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      className="min-h-screen bg-[#EAE9E4] text-[#1E1E1E] antialiased selection:bg-[#C5A059] selection:text-white"
    >
      {/* 1. HERO BANNER TÔNG XÁM ĐEN */}
      <section className="relative w-full overflow-hidden bg-[#181818] text-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-zinc-300 uppercase">
            <span className="h-[1px] w-7 bg-[#C5A059]" />
            <span>HOẠT ĐỘNG GIÁO DỤC · 2025</span>
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl leading-[1.12]">
            <span className="block text-white">Chạm vào di sản.</span>
            <span className="block italic text-[#C5A059] mt-1">
              Mở lối tương lai.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed font-normal">
            Những hành trình học tập sống động, nơi lịch sử không chỉ được ghi
            nhớ — mà được{" "}
            <span className="italic text-white">quan sát, đối thoại</span> và tự
            tay khám phá.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8">
            <button
              onClick={scrollToHeritage}
              className="inline-flex items-center gap-4 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#181818] shadow-lg transition hover:bg-[#C5A059] hover:text-white"
            >
              <span>Tìm chương trình</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-semibold text-white">
                06
              </span>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                TRẢI NGHIỆM TUYỂN CHỌN
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHÂN KHU "HOẠT ĐỘNG GIÁO DỤC." (SINH HOẠT CHUYÊN ĐỀ & HOẠT ĐỘNG GIÁO DỤC) */}
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-14 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
              <span className="h-[1px] w-7 bg-[#C5A059]" />
              <span>KẾT NỐI CỘNG ĐỒNG</span>
            </div>
            <h2 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#1E1E1E]">
              Hoạt động
              <span className="block italic text-[#C5A059]">giáo dục.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pb-2">
            <p className="max-w-md text-sm sm:text-base text-zinc-600 leading-relaxed lg:ml-auto">
              Không gian gặp gỡ, trao đổi và cùng nhau khám phá những giá trị
              lịch sử — văn hóa của Thành phố Hồ Chí Minh.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {COMMUNITY_ACTIVITIES.map((item) => (
            <article
              key={item.id}
              onClick={scrollToHeritage}
              className="group cursor-pointer flex flex-col justify-between rounded-2xl bg-[#232322] p-8 text-white shadow-xl min-h-[280px] transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="text-[11px] font-semibold tracking-[0.16em] text-[#C5A059] uppercase">
                  {item.number} · {item.tag}
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-semibold leading-snug text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#C5A059] transition-colors">
                <span>{item.ctaText}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. PHÂN KHU "TRẢI NGHIỆM DI SẢN." & BỘ LỌC ĐỐI TƯỢNG */}
      <section
        ref={heritageSectionRef}
        className="mx-auto max-w-7xl px-6 pt-12 pb-24 sm:px-10 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#1E1E1E]">
              Trải nghiệm
              <span className="block italic text-[#C5A059]">Di sản.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pb-2">
            <p className="max-w-md text-sm sm:text-base text-zinc-600 leading-relaxed lg:ml-auto">
              Chọn hành trình phù hợp với độ tuổi, mục tiêu học tập và nhịp khám
              phá của bạn.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-300/90 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-3 text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              ĐỐI TƯỢNG
            </span>

            {TARGET_AUDIENCES.map((audience) => {
              const isActive = selectedAudience === audience;
              return (
                <button
                  key={audience}
                  onClick={() => setSelectedAudience(audience)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#232322] text-white shadow-sm"
                      : "border border-zinc-300 bg-transparent text-zinc-700 hover:border-zinc-500 hover:text-black"
                  }`}
                >
                  {audience}
                </button>
              );
            })}
          </div>

          <div className="text-[11px] font-semibold tracking-[0.16em] text-zinc-500 uppercase">
            {String(filteredExperiences.length).padStart(2, "0")} CHƯƠNG TRÌNH
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredExperiences.map((item) => (
            <article
              key={item.id}
              onClick={() => openDetailModal(item)}
              className="group cursor-pointer flex flex-col justify-between rounded-2xl bg-[#232322] p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-[#1E1E1E] shadow">
                    {item.code}
                  </span>

                  <span className="rounded-full border border-white/20 bg-zinc-800/80 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-zinc-200 uppercase truncate">
                    {item.topic}
                  </span>
                </div>

                <div className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-[#C5A059] uppercase">
                  {item.museum}
                </div>

                <h3 className="mt-2 text-xl font-semibold leading-snug text-white group-hover:text-[#C5A059] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                  {item.summary}
                </p>

                <div className="mt-5 flex items-center justify-between text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-zinc-400" />
                    {item.duration}
                  </span>
                  <span className="font-medium text-zinc-200">{item.fee}</span>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.levels.map((lvl) => (
                    <span
                      key={lvl}
                      className="rounded border border-zinc-700 bg-zinc-800/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-zinc-300 uppercase"
                    >
                      {lvl}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs font-semibold text-white group-hover:text-[#C5A059] transition-colors">
                <span>Xem chi tiết</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. BANNER TRÍCH DẪN & CHÂN TRANG DI SẢN */}
      <section className="bg-[#323230] px-6 py-20 text-center text-white sm:px-10">
        <div className="mx-auto max-w-4xl">
          <blockquote className="text-2xl sm:text-4xl font-normal leading-snug tracking-tight text-white">
            “Bảo tàng không chỉ lưu giữ quá khứ.
            <span className="block mt-1">
              Đó là nơi thế hệ mới{" "}
              <span className="italic text-[#C5A059]">
                học cách kiến tạo tương lai.
              </span>
              ”
            </span>
          </blockquote>

          <p className="mt-7 text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
            HOẠT ĐỘNG GIÁO DỤC · DI SẢN THÀNH PHỐ
          </p>
        </div>
      </section>

      <footer className="bg-[#1C1C1B] border-t border-zinc-800 px-6 py-8 text-zinc-400 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-600 text-sm italic text-[#C5A059]">
              D
            </span>
            <div className="text-[11px] font-semibold tracking-[0.16em] text-zinc-200 uppercase leading-tight">
              DI SẢN
              <span className="block">THÀNH PHỐ</span>
            </div>
          </div>

          <p className="text-xs text-zinc-400">
            Trải nghiệm di sản dành cho trường học, sinh viên và gia đình.
          </p>

          <a
            href="mailto:education@disanthanhpho.vn"
            className="text-xs font-medium text-zinc-200 hover:text-[#C5A059] transition-colors"
          >
            education@disanthanhpho.vn
          </a>
        </div>
      </footer>

      {/* 5. MODAL CHI TIẾT & FORM ĐĂNG KÝ THEO ĐOÀN */}
      {activeProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative my-8 w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#1E1E1D] text-white shadow-2xl">
            <button
              onClick={closeDetailModal}
              aria-label="Đóng"
              className="absolute top-4 right-4 z-10 rounded-full border border-zinc-700 bg-zinc-900/90 p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[88vh] overflow-y-auto">
              <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-zinc-800 space-y-6">
                <div>
                  <span className="inline-block rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#C5A059] uppercase">
                    {activeProgram.topic}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-white">
                    {activeProgram.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#C5A059]">
                    <Landmark className="h-4 w-4" />
                    {activeProgram.museum}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-[#C5A059]" />
                    Thời lượng: {activeProgram.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-300">
                    <Ticket className="h-3.5 w-3.5 text-[#C5A059]" />
                    Học phí: {activeProgram.fee}
                  </span>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300">
                    <BookOpen className="h-4 w-4 text-[#C5A059]" />
                    Mục tiêu học tập
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeProgram.objectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300">
                    <Calendar className="h-4 w-4 text-[#C5A059]" />
                    Lịch trình hoạt động thực tế
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    {activeProgram.schedule.map((step, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-sm"
                      >
                        <span className="text-xs font-semibold text-[#C5A059]">
                          {step.time}
                        </span>
                        <p className="mt-1 text-zinc-300">{step.activity}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#161615] p-6 sm:p-8 flex flex-col justify-center">
                {isSubmitted ? (
                  <div className="text-center space-y-4 py-8">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="text-xl font-semibold text-white">
                      Đăng ký đoàn thành công!
                    </h4>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      Cảm ơn{" "}
                      <strong className="text-white">
                        {formData.leaderName}
                      </strong>{" "}
                      ({formData.organization}). Bảo tàng đã ghi nhận lịch tham
                      quan cho{" "}
                      <strong className="text-white">
                        {formData.studentCount} học sinh/thành viên
                      </strong>{" "}
                      vào ngày{" "}
                      <strong className="text-white">
                        {formData.visitDate}
                      </strong>
                      .
                    </p>
                    <button
                      onClick={closeDetailModal}
                      className="mt-2 w-full rounded-full bg-[#C5A059] px-5 py-2.5 text-sm font-semibold text-[#181818] hover:bg-[#d4b06a]"
                    >
                      Hoàn tất
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-white">
                        Đăng ký tham quan theo đoàn
                      </h4>
                      <p className="mt-1 text-xs text-zinc-400">
                        Điền thông tin để bảo tàng bố trí hướng dẫn viên và
                        không gian trải nghiệm.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Họ tên người phụ trách *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="VD: Nguyễn Văn A"
                        value={formData.leaderName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            leaderName: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Số điện thoại liên hệ *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="VD: 0901 234 567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Trường / Lớp / Đơn vị *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="VD: Lớp 8A2 - THCS Lê Quý Đôn"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organization: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-zinc-300 mb-1">
                          Số lượng học sinh *
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="300"
                          required
                          value={formData.studentCount}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              studentCount: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-[#C5A059] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-zinc-300 mb-1">
                          Ngày dự kiến *
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.visitDate}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              visitDate: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:border-[#C5A059] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">
                        Ghi chú thêm
                      </label>
                      <textarea
                        rows="2"
                        placeholder="Yêu cầu thuyết minh chuyên sâu..."
                        value={formData.note}
                        onChange={(e) =>
                          setFormData({ ...formData, note: e.target.value })
                        }
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-[#C5A059] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#C5A059] px-5 py-3 text-sm font-semibold text-[#181818] transition hover:bg-[#d4b06a]"
                    >
                      Gửi đăng ký Trải nghiệm
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}