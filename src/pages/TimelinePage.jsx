import React, { useState, useMemo } from 'react';
import {
  Clock,
  Calendar,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Compass,
  Headphones,
  Star,
  Filter,
  ArrowUpDown,
  Landmark,
  Eye,
  MapPin,
  Layers,
  LayoutGrid,
  ListFilter,
  Play,
  Share2,
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from '../components/SafeImage';
import backgroundHeaderTimeline from '../assets/background_header_timeline_module.jpg';
import {
  MASTER_ERAS,
  MUSEUM_CONFIGS,
  enrichTimelineArtifacts,
} from '../utils/timelineUtils';

export default function TimelinePage({ navigate }) {
  const { artifacts, museums, exhibitions, setSelectedArtifact, playAudio, showToast } = useMuseum();

  // Kỷ nguyên đang chọn (mặc định là Kỷ nguyên 4 - Kháng chiến vì có nhiều tư liệu nhất)
  const [activeEraId, setActiveEraId] = useState('era-resistance');

  // Bộ lọc bảo tàng: 'all' hoặc museumId
  const [selectedMuseumId, setSelectedMuseumId] = useState('all');

  // Lọc chỉ bảo vật quốc gia
  const [onlyTreasure, setOnlyTreasure] = useState(false);

  // Sắp xếp thời gian: 'asc' (Cũ -> Mới) | 'desc' (Mới -> Cũ)
  const [sortOrder, setSortOrder] = useState('asc');

  // Chế độ hiển thị: 'stream' (Dòng thời gian dọc) | 'grid' (Lưới thẻ)
  const [viewMode, setViewMode] = useState('stream');

  // Đóng gói và làm giàu toàn bộ 50 hiện vật với thông tin kỷ nguyên & bảo tàng
  const allTimelineArtifacts = useMemo(() => {
    return enrichTimelineArtifacts(artifacts, museums, exhibitions);
  }, [artifacts, museums, exhibitions]);

  // Thống kê số lượng hiện vật cho từng kỷ nguyên
  const eraCounts = useMemo(() => {
    const counts = {};
    MASTER_ERAS.forEach(era => {
      counts[era.id] = allTimelineArtifacts.filter(a => a.eraId === era.id).length;
    });
    return counts;
  }, [allTimelineArtifacts]);

  // Thông tin kỷ nguyên đang chọn
  const activeEra = useMemo(() => {
    return MASTER_ERAS.find(e => e.id === activeEraId) || MASTER_ERAS[0];
  }, [activeEraId]);

  // Lọc và sắp xếp danh sách hiện vật hiển thị trong kỷ nguyên đang chọn
  const filteredArtifacts = useMemo(() => {
    let list = allTimelineArtifacts.filter(a => a.eraId === activeEraId);

    if (selectedMuseumId !== 'all') {
      list = list.filter(a => a.museumId === selectedMuseumId);
    }

    if (onlyTreasure) {
      list = list.filter(a => a.isNationalTreasure);
    }

    // Sắp xếp theo approxYear
    list.sort((a, b) => {
      return sortOrder === 'asc' ? a.approxYear - b.approxYear : b.approxYear - a.approxYear;
    });

    return list;
  }, [allTimelineArtifacts, activeEraId, selectedMuseumId, onlyTreasure, sortOrder]);

  // Xử lý chuyển kỷ nguyên trước / sau
  const handleNextEra = () => {
    const currentIndex = MASTER_ERAS.findIndex(e => e.id === activeEraId);
    if (currentIndex < MASTER_ERAS.length - 1) {
      setActiveEraId(MASTER_ERAS[currentIndex + 1].id);
      window.scrollTo({ top: 320, behavior: 'smooth' });
    }
  };

  const handlePrevEra = () => {
    const currentIndex = MASTER_ERAS.findIndex(e => e.id === activeEraId);
    if (currentIndex > 0) {
      setActiveEraId(MASTER_ERAS[currentIndex - 1].id);
      window.scrollTo({ top: 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-12 pb-24 bg-[#FAF9F6] text-[#213547] animate-fade-in">

      {/* ========================================================================= */}
      {/* 1. HERO HEADER VỚI BACKGROUND CHUYÊN ĐỀ TIMELINE                          */}
      {/* ========================================================================= */}
      <section className="relative min-h-[50vh] sm:min-h-[56vh] flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pb-20">
        {/* Background Image: Tư liệu lịch sử & di sản */}
        <img
          src={backgroundHeaderTimeline}
          alt="Trục thời gian di sản lịch sử"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.src = '/background_header_timeline_module.jpg';
          }}
        />

        {/* Dark overlay tinh tế để tăng độ tương phản cho tiêu đề */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/75" />

        {/* Soft Cream Gradient Fade-out ở đáy ảnh */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/60 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 pt-4 pb-4">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Trục Thời Gian Lịch Sử & Di Sản Toàn Cảnh</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif font-bold text-3xl sm:text-5xl md:text-6xl text-white tracking-wide leading-tight drop-shadow-md">
            DÒNG CHẢY DI SẢN NGÀN NĂM
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-white/95 font-light max-w-2xl mx-auto leading-relaxed drop-shadow">
            Hành trình du hành qua 5 kỷ nguyên hào hùng của dân tộc Việt Nam, kết nối trọn vẹn kho tàng bảo vật và chứng tích lịch sử từ cả 4 bảo tàng hàng đầu.
          </p>

          {/* Huy hiệu số liệu bảo chứng */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs font-semibold text-white">
            <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-xs flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-300" />
              <span><strong>5</strong> Kỷ Nguyên Lịch Sử</span>
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-xs flex items-center gap-1.5">
              <Landmark className="w-4 h-4 text-amber-300" />
              <span><strong>4</strong> Bảo Tàng Tiêu Biểu</span>
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-xs flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-300" />
              <span><strong>50</strong> Hiện Vật Số Hóa</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Container Nội Dung */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

      {/* ========================================================================= */}
      {/* 2. THANH RAY KỶ NGUYÊN (ERA NAVIGATION SCRUBBER)                           */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white border border-[#E2DED5] shadow-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <span className="text-xs font-bold text-[#034A7F] uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Chọn Kỷ Nguyên Khám Phá:</span>
          </span>
          <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
            Nhấp vào từng mốc để chuyển đổi dòng thời gian
          </span>
        </div>

        {/* 5 Cột Mốc Kỷ Nguyên */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
          {MASTER_ERAS.map((era) => {
            const isActive = era.id === activeEraId;
            const count = eraCounts[era.id] || 0;

            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setActiveEraId(era.id)}
                className={`p-3 sm:p-3.5 rounded-2xl border-2 text-left transition-all duration-300 relative group flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-blue-50/70 border-[#034A7F] shadow-sm ring-2 ring-[#034A7F]/20 scale-[1.02]'
                    : 'bg-white border-[#E2DED5] hover:border-slate-400 hover:bg-slate-50/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`w-6 h-6 rounded-lg text-[11px] font-bold flex items-center justify-center transition-colors ${
                    isActive ? 'bg-[#034A7F] text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                  }`}>
                    0{era.order}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-amber-400 text-[#034A7F]' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {count} hiện vật
                  </span>
                </div>

                <div>
                  <h4 className={`text-xs sm:text-sm font-bold line-clamp-1 transition-colors ${
                    isActive ? 'text-[#034A7F]' : 'text-[#242424] group-hover:text-[#034A7F]'
                  }`}>
                    {era.name}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-[#666666] mt-0.5 font-medium truncate">
                    {era.timeRange}
                  </p>
                </div>

                {/* Dấu chấm active */}
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-[#034A7F]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. THẺ TIÊU ĐIỂM KỶ NGUYÊN (ERA SPOTLIGHT CARD)                           */}
      {/* ========================================================================= */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FAF8F5] via-white to-[#F5EFE6] border-2 border-[#E2DED5] shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white border border-[#E2DED5] text-[#034A7F] shadow-2xs">
                Kỷ Nguyên 0{activeEra.order} / 05
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${activeEra.badgeColor}`}>
                {activeEra.timeRange}
              </span>
            </div>

            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F] tracking-tight">
              {activeEra.name}
            </h2>
            <p className="text-xs sm:text-sm italic text-[#42729A] font-serif">
              {activeEra.nameEn}
            </p>
          </div>

          {/* Điều hướng nhanh giữa các kỷ nguyên */}
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={handlePrevEra}
              disabled={activeEra.order === 1}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-white border border-[#E2DED5] text-xs font-semibold text-[#353535] hover:bg-[#EAE5DC] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1 shadow-2xs"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Kỷ nguyên trước</span>
            </button>
            <button
              type="button"
              onClick={handleNextEra}
              disabled={activeEra.order === 5}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-[#034A7F] text-xs font-semibold text-white hover:brightness-110 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1 shadow-2xs"
            >
              <span className="hidden sm:inline">Kỷ nguyên kế tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Trích dẫn hào hùng */}
        {activeEra.quote && (
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/80 border-l-4 border-[#034A7F] text-xs sm:text-sm italic text-[#242424] font-serif shadow-2xs">
            {activeEra.quote}
          </div>
        )}

        <p className="text-xs sm:text-sm leading-relaxed text-[#444444]">
          {activeEra.summary}
        </p>
      </div>

      {/* ========================================================================= */}
      {/* 4. THANH BỘ LỌC ĐA NĂNG & SẮP XẾP (FILTER & SORT TOOLBAR)                 */}
      {/* ========================================================================= */}
      <div className="p-4 rounded-2xl bg-white border border-[#E2DED5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 flex-wrap">

        {/* Lọc theo bảo tàng */}
        <div className="flex items-center gap-1.5 flex-wrap overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-[#555555] uppercase tracking-wider mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Bảo tàng:</span>
          </span>

          <button
            type="button"
            onClick={() => setSelectedMuseumId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedMuseumId === 'all'
                ? 'bg-[#034A7F] text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tất cả ({eraCounts[activeEraId] || 0})
          </button>

          {Object.entries(MUSEUM_CONFIGS).map(([mId, cfg]) => {
            const isSelected = selectedMuseumId === mId;
            const countInMuseum = allTimelineArtifacts.filter(a => a.eraId === activeEraId && a.museumId === mId).length;
            if (countInMuseum === 0) return null;

            return (
              <button
                key={mId}
                type="button"
                onClick={() => setSelectedMuseumId(mId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? `${cfg.tagColor} shadow-xs ring-1 ring-black/20`
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cfg.icon}</span>
                <span>{cfg.shortName}</span>
                <span className="text-[10px] opacity-80">({countInMuseum})</span>
              </button>
            );
          })}
        </div>

        {/* Các nút tùy biến: Bảo vật quốc gia & Sắp xếp thời gian & Chế độ xem */}
        <div className="flex items-center gap-2 self-end md:self-auto flex-wrap">
          {/* Lọc bảo vật quốc gia */}
          <button
            type="button"
            onClick={() => setOnlyTreasure(!onlyTreasure)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1 border ${
              onlyTreasure
                ? 'bg-amber-400 text-[#034A7F] border-amber-500 shadow-xs'
                : 'bg-white border-[#E2DED5] text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyTreasure ? 'fill-current' : ''}`} />
            <span>Bảo vật Quốc gia</span>
          </button>

          {/* Sắp xếp thời gian */}
          <button
            type="button"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#E2DED5] text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-2xs"
            title="Đổi thứ tự hiển thị"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#034A7F]" />
            <span>{sortOrder === 'asc' ? 'Cũ → Mới' : 'Mới → Cũ'}</span>
          </button>

          {/* Toggle View Mode */}
          <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-200 flex items-center">
            <button
              type="button"
              onClick={() => setViewMode('stream')}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                viewMode === 'stream' ? 'bg-white shadow-2xs text-[#034A7F]' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Chế độ Trục Thời Gian Liên Tục"
            >
              <ListFilter className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                viewMode === 'grid' ? 'bg-white shadow-2xs text-[#034A7F]' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Chế độ Thẻ Lưới (Grid)"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 5. DANH SÁCH HIỆN VẬT THEO DÒNG THỜI GIAN                                  */}
      {/* ========================================================================= */}
      {filteredArtifacts.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-3xl bg-white border border-[#E2DED5] space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl">
            🏛️
          </div>
          <h4 className="font-serif font-bold text-lg text-[#242424]">Không tìm thấy hiện vật phù hợp</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Không có hiện vật nào thuộc bộ lọc bạn đã chọn trong kỷ nguyên này. Vui lòng chọn hiển thị tất cả bảo tàng.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedMuseumId('all');
              setOnlyTreasure(false);
            }}
            className="px-4 py-2 rounded-full bg-[#034A7F] text-white text-xs font-semibold hover:brightness-110 transition-all"
          >
            Xem tất cả hiện vật ({eraCounts[activeEraId] || 0})
          </button>
        </div>
      ) : viewMode === 'stream' ? (
        /* CHẾ ĐỘ 1: DÒNG THỜI GIAN DỌC (VERTICAL TIMELINE STREAM) */
        <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:top-4 before:bottom-4 before:left-2 sm:before:left-4 before:w-1 before:bg-gradient-to-b before:from-[#034A7F] before:via-amber-500 before:to-[#034A7F]/40 before:rounded-full">
          {filteredArtifacts.map((artifact, index) => {
            return (
              <div key={artifact.id} className="relative group animate-fade-in">

                {/* Node tròn mốc thời gian */}
                <div className="absolute -left-6 sm:-left-10 top-6 w-5 h-5 rounded-full bg-white border-4 border-[#034A7F] group-hover:scale-125 group-hover:border-amber-500 transition-all duration-300 shadow-sm z-10 flex items-center justify-center" />

                {/* Khung Thẻ Hiện Vật Di Sản */}
                <div className="p-4 sm:p-6 rounded-3xl bg-white border border-[#E2DED5] hover:border-[#034A7F]/50 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-5 items-start">

                  {/* Ảnh hiện vật kèm SafeImage */}
                  <div
                    onClick={() => setSelectedArtifact(artifact)}
                    className="w-full md:w-64 sm:h-52 rounded-2xl overflow-hidden shrink-0 cursor-pointer relative group/img shadow-2xs"
                  >
                    <SafeImage
                      src={artifact.thumbnailImage || (artifact.images && artifact.images[0])}
                      alt={artifact.name}
                      aspectRatio="aspect-16/10 md:aspect-auto"
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                    />

                    {/* Huy hiệu Bảo vật Quốc gia */}
                    {artifact.isNationalTreasure && (
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 z-10">
                        <Star className="w-3 h-3 fill-current" />
                        <span>Bảo vật Quốc gia</span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1">
                      <Eye className="w-4 h-4" />
                      <span>Xem phóng to</span>
                    </div>
                  </div>

                  {/* Thông tin chi tiết */}
                  <div className="flex-1 space-y-3 w-full">

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Huy hiệu bảo tàng */}
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${artifact.museumBadgeColor}`}>
                          <span>{artifact.museumIcon}</span>
                          <span>{artifact.museumShortName}</span>
                        </span>

                        {/* Tên phòng trưng bày */}
                        <span className="text-[11px] text-[#666666] flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#034A7F]" />
                          <span>{artifact.exhibitionName}</span>
                        </span>
                      </div>

                      {/* Niên đại nổi bật */}
                      <div className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E2DED5] text-xs font-bold text-[#034A7F] shadow-2xs font-mono">
                        📅 {artifact.period}
                      </div>
                    </div>

                    {/* Tên hiện vật */}
                    <div>
                      <h3
                        onClick={() => setSelectedArtifact(artifact)}
                        className="font-serif font-bold text-lg sm:text-xl text-[#242424] hover:text-[#034A7F] cursor-pointer transition-colors leading-snug"
                      >
                        {artifact.name}
                      </h3>
                      {artifact.nameEn && (
                        <p className="text-xs italic text-[#777777] font-serif mt-0.5">
                          {artifact.nameEn}
                        </p>
                      )}
                    </div>

                    {/* Mô tả ngắn */}
                    <p className="text-xs sm:text-sm text-[#555555] line-clamp-3 leading-relaxed">
                      {artifact.description || artifact.shortDescription}
                    </p>

                    {/* Tags */}
                    {artifact.tags && artifact.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {artifact.tags.slice(0, 4).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] text-slate-600 font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Thanh hành động tương tác */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        {/* Nút Audio Guide */}
                        {artifact.audioGuideUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              playAudio(artifact.audioGuideUrl, artifact.name, artifact.museumShortName);
                              showToast(`Đang phát thuyết minh: ${artifact.name}`);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#034A7F] text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs"
                          >
                            <Headphones className="w-3.5 h-3.5" />
                            <span>Nghe Thuyết Minh</span>
                          </button>
                        )}

                        {/* Nút mở modal xem chi tiết */}
                        <button
                          type="button"
                          onClick={() => setSelectedArtifact(artifact)}
                          className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#EAE5DC] border border-[#E2DED5] text-xs font-semibold text-[#353535] transition-colors"
                        >
                          Chi Tiết Hiện Vật
                        </button>
                      </div>

                      {/* Nút điều hướng sang phòng trưng bày */}
                      {artifact.exhibitionId && (
                        <button
                          type="button"
                          onClick={() => {
                            if (navigate) {
                              navigate(`exhibition-detail?id=${artifact.exhibitionId}&museum=${artifact.museumSlug}`);
                            }
                          }}
                          className="text-xs font-semibold text-[#034A7F] hover:underline flex items-center gap-1"
                        >
                          <span>Xem trong phòng trưng bày</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* CHẾ ĐỘ 2: DẠNG LƯỚI THẺ (GRID CARDS) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {filteredArtifacts.map((artifact) => (
            <div
              key={artifact.id}
              className="rounded-3xl bg-white border border-[#E2DED5] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div
                  onClick={() => setSelectedArtifact(artifact)}
                  className="relative aspect-16/10 overflow-hidden cursor-pointer bg-slate-100"
                >
                  <SafeImage
                    src={artifact.thumbnailImage || (artifact.images && artifact.images[0])}
                    alt={artifact.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {artifact.isNationalTreasure && (
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 z-10">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Bảo vật Quốc gia</span>
                    </div>
                  )}
                  <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-[10px] font-bold font-mono">
                    {artifact.period}
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className={`px-2 py-0.5 rounded-full font-bold border ${artifact.museumBadgeColor}`}>
                      {artifact.museumIcon} {artifact.museumShortName}
                    </span>
                    <span className="text-slate-500 truncate max-w-[150px]">
                      {artifact.exhibitionName}
                    </span>
                  </div>

                  <h4
                    onClick={() => setSelectedArtifact(artifact)}
                    className="font-serif font-bold text-base text-[#242424] group-hover:text-[#034A7F] cursor-pointer line-clamp-1 transition-colors"
                  >
                    {artifact.name}
                  </h4>

                  <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed">
                    {artifact.description || artifact.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                {artifact.audioGuideUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      playAudio(artifact.audioGuideUrl, artifact.name, artifact.museumShortName);
                      showToast(`Đang phát: ${artifact.name}`);
                    }}
                    className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#034A7F] text-xs font-semibold flex items-center gap-1 transition-colors"
                    title="Nghe Audio Guide"
                  >
                    <Headphones className="w-4 h-4" />
                    <span className="text-[11px]">Nghe</span>
                  </button>
                ) : <div />}

                <button
                  type="button"
                  onClick={() => setSelectedArtifact(artifact)}
                  className="px-3 py-1.5 rounded-xl bg-[#034A7F] text-white text-xs font-semibold hover:brightness-110 transition-all flex items-center gap-1 shadow-2xs"
                >
                  <span>Chi tiết</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. BĂNG CHUYỀN ĐIỀU HƯỚNG CUỐI TRANG                                      */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-3xl bg-slate-50 border border-[#E2DED5] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-serif font-bold text-base text-[#034A7F]">
            Tiếp tục hành trình qua các kỷ nguyên lịch sử
          </h4>
          <p className="text-xs text-[#666666] mt-0.5">
            Mỗi thời đại mang một câu chuyện hào hùng và những bảo vật di sản độc bản.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrevEra}
            disabled={activeEra.order === 1}
            className="px-4 py-2 rounded-full bg-white border border-[#E2DED5] text-xs font-semibold text-[#353535] hover:bg-[#EAE5DC] disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1 shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kỷ nguyên trước</span>
          </button>
          <button
            type="button"
            onClick={handleNextEra}
            disabled={activeEra.order === 5}
            className="px-5 py-2 rounded-full bg-[#034A7F] text-xs font-semibold text-white hover:brightness-110 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center gap-1 shadow-2xs"
          >
            <span>Kỷ nguyên tiếp theo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      </div>
    </div>
  );
}
