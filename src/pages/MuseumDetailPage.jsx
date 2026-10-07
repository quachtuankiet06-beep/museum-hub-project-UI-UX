import React, { useState, useMemo } from 'react';
import { 
  MapPin, Star, Ticket, Clock, Phone, Globe, ExternalLink, Calendar, 
  CheckCircle2, ChevronRight, Layers, MessageSquare, Compass, Volume2, 
  Info, Sparkles, Plus, Minus, ArrowRight, Share2, Heart, Award
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import SafeImage from '../components/SafeImage';

export default function MuseumDetailPage({ slug, navigate }) {
  const { 
    museums, 
    artifacts, 
    events, 
    reviews, 
    getMuseumBySlug,
    getExhibitionsByMuseum,
    getArtifactsByMuseum,
    getArtifactsByExhibition,
    getToursByMuseum,
    getTicketsByMuseum,
    getEventsByMuseum,
    getReviewsByMuseum,
    setSelectedArtifact, 
    playAudio,
    showToast,
    favorites,
    toggleFavorite
  } = useMuseum();

  // Tìm bảo tàng hiện tại
  const museum = useMemo(() => {
    return getMuseumBySlug(slug) || museums[0];
  }, [slug, museums, getMuseumBySlug]);

  // Lấy dữ liệu nhánh của bảo tàng này
  const museumExhibitions = useMemo(() => getExhibitionsByMuseum(museum.id), [museum.id, getExhibitionsByMuseum]);
  const museumArtifacts = useMemo(() => getArtifactsByMuseum(museum.id), [museum.id, getArtifactsByMuseum]);
  const museumTours = useMemo(() => getToursByMuseum(museum.id), [museum.id, getToursByMuseum]);
  const museumTickets = useMemo(() => getTicketsByMuseum(museum.id), [museum.id, getTicketsByMuseum]);
  const museumEvents = useMemo(() => getEventsByMuseum(museum.id), [museum.id, getEventsByMuseum]);
  const museumReviews = useMemo(() => getReviewsByMuseum(museum.id), [museum.id, getReviewsByMuseum]);

  // Tab State
  const [activeTab, setActiveTab] = useState('exhibitions'); // 'exhibitions' | 'tours' | 'tickets' | 'events' | 'reviews'

  // Sub-filter cho Tab Trưng bày
  const [exhFilter, setExhFilter] = useState('all'); // 'all' | 'permanent' | 'temporary'
  const [selectedExhibitionId, setSelectedExhibitionId] = useState(null);

  // Sub-filter cho Tab Tour
  const [selectedTourId, setSelectedTourId] = useState(null);

  // State cho Widget Đặt Vé Nhanh (Tab Tickets)
  const [ticketQuantities, setTicketQuantities] = useState({});
  const [visitDate, setVisitDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  });

  // Lọc exhibitions theo tab
  const filteredExhibitions = useMemo(() => {
    if (exhFilter === 'all') return museumExhibitions;
    return museumExhibitions.filter(e => e.type === exhFilter);
  }, [museumExhibitions, exhFilter]);

  // Hiện vật hiển thị trong Tab Trưng bày
  const displayedArtifacts = useMemo(() => {
    if (selectedExhibitionId) {
      return getArtifactsByExhibition(selectedExhibitionId);
    }
    return museumArtifacts;
  }, [selectedExhibitionId, museumArtifacts, getArtifactsByExhibition]);

  // Active Tour được chọn
  const activeTour = useMemo(() => {
    if (selectedTourId) {
      return museumTours.find(t => t.id === selectedTourId) || museumTours[0];
    }
    return museumTours[0];
  }, [selectedTourId, museumTours]);

  // Tính tổng tiền đặt vé nhanh
  const calculateTotal = useMemo(() => {
    let total = 0;
    museumTickets.forEach(t => {
      const q = ticketQuantities[t.id] || 0;
      total += q * (t.price || 0);
    });
    return total;
  }, [museumTickets, ticketQuantities]);

  const updateQuantity = (tId, delta) => {
    setTicketQuantities(prev => {
      const cur = prev[tId] || 0;
      const next = Math.max(0, cur + delta);
      return { ...prev, [tId]: next };
    });
  };

  const tabs = [
    { id: 'exhibitions', label: `🏺 Không Gian Trưng Bày (${museumExhibitions.length})` },
    { id: 'tours', label: `🧭 Lộ Trình Tham Quan (${museumTours.length})` },
    { id: 'tickets', label: `🎟️ Biểu Giá Vé & Đặt Vé (${museumTickets.length})` },
    { id: 'events', label: `📅 Sự Kiện (${museumEvents.length})` },
    { id: 'reviews', label: `💬 Đánh Giá (${museumReviews.length})` },
  ];

  return (
    <div className="space-y-10 pb-24 bg-[#FAF9F6] text-[#213547]">

      {/* ========================================================================= */}
      {/* 1. HERO BANNER BẢO TÀNG (Ảnh nền toàn cảnh bao trọn toàn bộ Header)       */}
      {/* ========================================================================= */}
      <div className="relative min-h-[420px] sm:min-h-[500px] overflow-hidden flex items-end">
        {/* Cover Image Background Phủ kín 100% toàn bộ Header */}
        <div className="absolute inset-0 w-full h-full">
          <SafeImage
            src={museum.coverImage}
            alt={museum.name}
            className="w-full h-full object-cover"
            aspectRatio="h-full w-full"
            category="museum"
            priority={true}
          />
        </div>

        {/* Lớp Overlay điện ảnh: Tối vừa đủ để nổi bật chữ & fade mượt đáy vào nền trang */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-black/60 to-black/40 pointer-events-none" />

        {/* Content Inside Banner */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          
          {/* Breadcrumb & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs text-white/90">
              <button onClick={() => navigate('home')} className="hover:underline">Trang chủ</button>
              <span>/</span>
              <button onClick={() => navigate('museums')} className="hover:underline">Bảo tàng</button>
              <span>/</span>
              <span className="font-semibold text-white line-clamp-1">{museum.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  showToast('Đã sao chép liên kết bảo tàng!');
                }}
                className="p-2 rounded-full bg-white/80 hover:bg-white text-[#213547] backdrop-blur-md shadow-sm transition-all"
                title="Chia sẻ"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#034A7F] text-white shadow-sm border border-white/20">
              {museum.categoryLabel}
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#E2DED5] text-amber-500 text-xs font-bold shadow-sm">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-[#242424]">{museum.rating}</span>
              <span className="text-[#666666] text-[10px]">({museum.totalReviews} đánh giá)</span>
            </div>
            <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-white/90 text-[#353535] backdrop-blur-md border border-[#E2DED5] shadow-sm flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#034A7F]" />
              {museum.city}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif font-bold text-3xl sm:text-5xl text-white drop-shadow-md mb-2 leading-tight">
            {museum.name}
          </h1>

          <div className="text-sm sm:text-base italic text-white/90 font-serif mb-3 drop-shadow">
            {museum.nameEn}
          </div>

          <p className="max-w-3xl text-xs sm:text-sm text-white/95 font-normal line-clamp-2 leading-relaxed drop-shadow">
            {museum.shortDescription || museum.description}
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-NAVIGATION STICKY TAB BAR (5 NHÁNH CỐT LÕI)                        */}
      {/* ========================================================================= */}
      <div className="sticky top-[64px] z-30 bg-white/95 backdrop-blur-md border-y border-[#E2DED5] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedExhibitionId(null);
                }}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#034A7F] text-white font-semibold shadow-sm'
                    : 'bg-[#FAF9F6] hover:bg-[#EBF3F8] text-[#353535] border border-[#E2DED5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. NỘI DUNG CHÍNH THEO TỪNG TAB                                           */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ----------------------------------------------------------------------- */}
        {/* TAB 1: KHÔNG GIAN TRƯNG BÀY & HIỆN VẬT (EXHIBITIONS & ARTIFACTS)        */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'exhibitions' && (
          <div className="space-y-10 animate-fade-in">
            
            {/* Header tab & Filter pills */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2DED5]">
              <div>
                <h2 className="font-serif font-bold text-2xl text-[#034A7F]">
                  Không Gian & Chủ Đề Trưng Bày
                </h2>
                <p className="text-xs sm:text-sm text-[#666666] mt-1">
                  Chọn một chủ đề để xem các hiện vật tương ứng hoặc duyệt toàn bộ kho sưu tập.
                </p>
              </div>

              {/* Filter Types */}
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: 'Tất cả chủ đề' },
                  { id: 'permanent', label: 'Thường xuyên' },
                  { id: 'temporary', label: 'Chuyên đề' },
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => {
                      setExhFilter(f.id);
                      setSelectedExhibitionId(null);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                      exhFilter === f.id
                        ? 'bg-[#034A7F] text-white shadow-sm'
                        : 'bg-white hover:bg-slate-100 text-[#4A4A4A] border border-[#E2DED5]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Danh sách Thẻ Chủ Đề Trưng Bày (Exhibitions Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExhibitions.map(exh => {
                const isSelected = selectedExhibitionId === exh.id;
                const exhArtifactsCount = getArtifactsByExhibition(exh.id).length;

                return (
                  <div
                    key={exh.id}
                    onClick={() => navigate(`exhibition-detail?id=${exh.id}&museum=${museum.slug || museum.id}`)}
                    className="cursor-pointer rounded-2xl overflow-hidden border border-[#E2DED5] hover:border-[#034A7F] bg-white transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:-translate-y-1.5 group"
                  >
                    {/* Cover Image */}
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <SafeImage
                        src={exh.coverImage}
                        alt={exh.name}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                        aspectRatio="h-full w-full"
                        category="artifact"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      
                      <div className="absolute top-3 left-3 z-10">
                        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#034A7F] text-[10px] font-bold uppercase tracking-wider shadow-sm transition-all duration-300 group-hover:bg-black/60 group-hover:text-white group-hover:border group-hover:border-white/40">
                          {exh.typeLabel || (exh.type === 'permanent' ? 'Trưng bày thường xuyên' : 'Chuyên đề')}
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 left-3 right-3 text-white z-10">
                        {exh.topicBranchLabel && (
                          <span className="text-[10px] text-amber-300 font-medium block">
                            Phân nhánh: {exh.topicBranchLabel || exh.topicBranch}
                          </span>
                        )}
                        <div className="text-xs text-white/90 line-clamp-1 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{exh.locationRoom || museum.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Body: Chuyển màu nền sang Xanh Bảo Tàng #034A7F khi Hover/Blur chuẩn web gốc */}
                    <div className="p-5 flex flex-col flex-1 justify-between space-y-3.5 bg-white group-hover:bg-[#034A7F] group-focus-within:bg-[#034A7F] transition-colors duration-300">
                      <div>
                        {/* Tag Thường Xuyên / Chuyên Đề (Pill viền mỏng bo tròn) */}
                        <div className="mb-2.5">
                          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-medium border transition-all duration-300 border-[#034A7F]/30 text-[#034A7F] bg-blue-50/70 group-hover:border-white/80 group-hover:text-white group-hover:bg-transparent group-focus-within:border-white/80 group-focus-within:text-white group-focus-within:bg-transparent">
                            {exh.type === 'permanent' ? 'Thường xuyên' : 'Chuyên đề'}
                          </span>
                        </div>

                        {/* Tiêu đề Chuyên đề */}
                        <h4 className="font-serif font-bold text-lg sm:text-xl text-[#213547] group-hover:text-white group-focus-within:text-white transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                          {exh.name}
                        </h4>

                        {/* Tên bảo tàng & Địa điểm */}
                        <div className="flex items-center gap-1.5 text-xs text-[#034A7F] group-hover:text-white/95 group-focus-within:text-white/95 transition-colors duration-300 font-medium mb-3">
                          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#034A7F] group-hover:text-white group-focus-within:text-white transition-colors duration-300" />
                          <span className="line-clamp-1">{museum.name}</span>
                        </div>

                        {/* Mô tả tóm tắt */}
                        <p className="text-xs sm:text-sm text-slate-600 group-hover:text-white/90 group-focus-within:text-white/90 transition-colors duration-300 line-clamp-3 leading-relaxed">
                          {exh.description}
                        </p>
                      </div>

                      {/* Footer thẻ */}
                      <div className="pt-3.5 border-t border-slate-100 group-hover:border-white/20 group-focus-within:border-white/20 transition-colors duration-300 flex items-center justify-between text-xs">
                        <span className="text-slate-500 group-hover:text-white/85 group-focus-within:text-white/85 transition-colors duration-300 font-medium flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#034A7F] group-hover:text-white group-focus-within:text-white transition-colors duration-300" />
                          {exhArtifactsCount} hiện vật số hóa
                        </span>
                        <span className="font-semibold text-[#034A7F] group-hover:text-white group-focus-within:text-white transition-colors duration-300 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                          Vào phòng trưng bày &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Danh sách Hiện vật tương ứng */}
            <div className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#034A7F] flex items-center gap-2">
                    <span>Bộ Sưu Tập Hiện Vật</span>
                    {selectedExhibitionId && (
                      <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-[#034A7F] text-white">
                        Lọc theo chủ đề đã chọn
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Hiển thị {displayedArtifacts.length} hiện vật được lưu giữ và số hóa.
                  </p>
                </div>

                {selectedExhibitionId && (
                  <button
                    onClick={() => setSelectedExhibitionId(null)}
                    className="text-xs text-[#034A7F] hover:underline font-semibold"
                  >
                    Xem toàn bộ hiện vật của bảo tàng &rarr;
                  </button>
                )}
              </div>

              {displayedArtifacts.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-3xl border border-[#E2DED5] text-[#666666] space-y-2">
                  <Info className="w-8 h-8 text-[#42729A] mx-auto" />
                  <p>Hiện vật của chủ đề này đang được cập nhật thêm tư liệu số hóa.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {displayedArtifacts.map(art => (
                    <ArtifactCard
                      key={art.id}
                      artifact={art}
                      onDetail={() => setSelectedArtifact(art)}
                      onPlayAudio={() => playAudio(art)}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 2: LỘ TRÌNH THAM QUAN THEO CHỦ ĐỀ (CURATED THEMED TOURS)            */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'tours' && (
          <div className="space-y-10 animate-fade-in">
            <div className="pb-4 border-b border-[#E2DED5]">
              <h2 className="font-serif font-bold text-2xl text-[#034A7F]">
                Lộ Trình Tham Quan Theo Chủ Đề (Curated Themed Tours)
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1">
                Gợi ý lộ trình được thiết kế tối ưu theo thời lượng, giúp bạn không bỏ lỡ các hiện vật và câu chuyện lịch sử quan trọng nhất.
              </p>
            </div>

            {/* Tour Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {museumTours.map(t => {
                const isSelected = activeTour?.id === t.id;

                return (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTourId(t.id)}
                    className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#034A7F] ring-2 ring-[#034A7F]/30 shadow-md'
                        : 'bg-white border-[#E2DED5] hover:border-[#034A7F] shadow-sm'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#EBF3F8] text-[#034A7F] font-bold text-xs">
                          ⏱️ {t.durationLabel || `${t.durationMinutes} phút`}
                        </span>
                        <span className="text-xs text-[#666666]">
                          {t.stops?.length || 0} trạm dừng chân
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-lg text-[#213547]">
                        {t.title}
                      </h3>

                      <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                        {t.description}
                      </p>

                      <div className="text-[11px] text-[#42729A] italic">
                        Phù hợp: {t.targetAudience}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#F1EFEA] flex items-center justify-between text-xs mt-4">
                      <span className="text-[#034A7F] font-semibold">
                        {isSelected ? '✓ Đang xem lộ trình này' : 'Chọn xem lộ trình này'}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#034A7F]" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tour Interactive Timeline Details */}
            {activeTour && (
              <div className="bg-white rounded-3xl border border-[#E2DED5] p-6 sm:p-10 shadow-sm space-y-8">
                
                {/* Active Tour Header */}
                <div className="space-y-2 border-b border-[#F1EFEA] pb-6">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#034A7F]" />
                    <span className="text-xs font-bold text-[#034A7F] uppercase tracking-wider">
                      Chi Tiết Các Trạm Dừng Lộ Trình
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-[#213547]">
                    {activeTour.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed max-w-4xl">
                    {activeTour.description}
                  </p>
                </div>

                {/* Stops Timeline */}
                <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#CBD5E1]">
                  {(activeTour.stops || []).map((stop, sIdx) => {
                    const stopArtifact = museumArtifacts.find(a => a.id === stop.artifactId);

                    return (
                      <div key={sIdx} className="relative group">
                        {/* Dot marker */}
                        <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-[#034A7F] text-white text-xs font-bold flex items-center justify-center ring-4 ring-white shadow-sm">
                          {stop.stopNumber || sIdx + 1}
                        </div>

                        {/* Stop Card */}
                        <div className="rounded-2xl p-5 bg-[#FAF9F6] border border-[#E2DED5] hover:border-[#034A7F]/50 transition-all space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-serif font-bold text-base text-[#034A7F]">
                              {stop.name}
                            </h4>
                            <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-medium text-[#666666] border border-[#E2DED5]">
                              ⏱️ {stop.timeSpent || '10 - 15 phút'}
                            </span>
                          </div>

                          <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
                            {stop.story}
                          </p>

                          {stop.tip && (
                            <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-xs text-[#92400E] flex items-start gap-2">
                              <Sparkles className="w-4 h-4 flex-shrink-0 text-[#D97706] mt-0.5" />
                              <span><strong>Mẹo quan sát:</strong> {stop.tip}</span>
                            </div>
                          )}

                          {/* Artifact highlight at this stop */}
                          {stopArtifact && (
                            <div className="pt-3 border-t border-[#E2DED5]/60 flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <SafeImage
                                  src={stopArtifact.thumbnailImage || stopArtifact.images?.[0]}
                                  alt={stopArtifact.name}
                                  className="w-12 h-12 rounded-lg border border-[#E2DED5]"
                                  aspectRatio="w-12 h-12"
                                  category="artifact"
                                />
                                <div>
                                  <span className="text-[10px] text-[#666666] uppercase block">Hiện vật tâm điểm</span>
                                  <span className="font-semibold text-xs text-[#213547] line-clamp-1">{stopArtifact.name}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => playAudio(stopArtifact)}
                                  className="px-3 py-1.5 rounded-full bg-[#EBF3F8] hover:bg-[#D5E8F3] text-[#034A7F] text-xs font-medium flex items-center gap-1.5 transition-all"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>Nghe kể chuyện</span>
                                </button>
                                <button
                                  onClick={() => setSelectedArtifact(stopArtifact)}
                                  className="px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 text-[#213547] border border-[#CBD5E1] text-xs font-medium transition-all"
                                >
                                  Xem hiện vật
                                </button>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            )}

          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 3: BIỂU GIÁ VÉ & ĐẶT VÉ (STANDALONE TICKETING PORTAL)                */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'tickets' && (
          <div className="space-y-10 animate-fade-in">
            <div className="pb-4 border-b border-[#E2DED5]">
              <h2 className="font-serif font-bold text-2xl text-[#034A7F]">
                Biểu Giá Vé Tham Quan & Đặt Vé Trực Tuyến
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1">
                Bảo tàng áp dụng chính sách giá vé minh bạch cho từng nhóm đối tượng du khách, hỗ trợ miễn phí chính sách theo quy định.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Left Column (2 Cols): Bảng Danh Mục Vé Độc Lập */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="font-serif font-bold text-lg text-[#213547]">
                  Danh Mục Các Loại Vé Đang Mở Bán
                </h3>

                <div className="space-y-3">
                  {museumTickets.map(tkt => (
                    <div
                      key={tkt.id}
                      className="p-5 rounded-2xl bg-white border border-[#E2DED5] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-base text-[#034A7F]">
                            {tkt.name}
                          </h4>
                          {tkt.type === 'combo' && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                              Ưu đãi Combo
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#555555]">
                          {tkt.description}
                        </p>
                        {tkt.condition && (
                          <span className="text-[11px] text-[#8B2500] italic block">
                            * Điều kiện: {tkt.condition}
                          </span>
                        )}
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-[#F1EFEA]">
                        <span className="font-serif font-bold text-lg text-[#034A7F]">
                          {tkt.price === 0 ? 'Miễn phí' : `${tkt.price.toLocaleString('vi-VN')} đ`}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() => updateQuantity(tkt.id, -1)}
                            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-[#213547] flex items-center justify-center font-bold text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center font-bold text-sm">
                            {ticketQuantities[tkt.id] || 0}
                          </span>
                          <button
                            onClick={() => updateQuantity(tkt.id, 1)}
                            className="w-7 h-7 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white flex items-center justify-center font-bold text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Thông tin quy định tham quan */}
                <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E2DED5] text-xs text-[#555555] space-y-2">
                  <h5 className="font-bold text-[#034A7F]">Lưu Ý Khi Tham Quan Bảo Tàng:</h5>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Vui lòng xuất trình thẻ Học sinh/Sinh viên hoặc CCCD đối với các loại vé ưu đãi khi qua cổng soát vé.</li>
                    <li>Không mang vũ khí, chất cháy nổ và hành lý cồng kềnh vào khu vực trưng bày hiện vật.</li>
                    <li>Giữ gìn trật tự và không sờ chạm vào các hiện vật gốc có biển báo nhắc nhở.</li>
                  </ul>
                </div>
              </div>

              {/* Right Column (1 Col): Widget Tính Tiền & Đặt Vé Nhanh */}
              <div className="p-6 rounded-3xl bg-white border border-[#E2DED5] shadow-lg space-y-6 sticky top-24">
                <div className="space-y-1 border-b border-[#F1EFEA] pb-4">
                  <div className="flex items-center gap-2 text-[#034A7F]">
                    <Ticket className="w-5 h-5" />
                    <h4 className="font-serif font-bold text-lg">Đơn Đặt Vé Của Bạn</h4>
                  </div>
                  <p className="text-xs text-[#666666]">
                    Bảo tàng: <strong>{museum.name}</strong>
                  </p>
                </div>

                {/* Chọn ngày tham quan */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#213547] block">
                    Ngày Tham Quan Dự Kiến
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#CBD5E1] text-xs focus:outline-none focus:ring-2 focus:ring-[#034A7F]"
                  />
                </div>

                {/* Tóm tắt vé đã chọn */}
                <div className="space-y-2 pt-2 border-t border-[#F1EFEA]">
                  <span className="text-xs font-semibold text-[#666666] block">Vé Đã Chọn:</span>
                  {Object.entries(ticketQuantities).filter(([_, q]) => q > 0).length === 0 ? (
                    <div className="text-xs text-[#888888] italic py-2">
                      Chưa chọn loại vé nào. Vui lòng bấm (+) ở danh sách bên trái.
                    </div>
                  ) : (
                    <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                      {Object.entries(ticketQuantities)
                        .filter(([_, q]) => q > 0)
                        .map(([tId, qty]) => {
                          const tkt = museumTickets.find(t => t.id === tId);
                          if (!tkt) return null;
                          return (
                            <div key={tId} className="flex justify-between text-xs text-[#444444]">
                              <span className="line-clamp-1">{tkt.name} x{qty}</span>
                              <span className="font-semibold text-[#034A7F]">
                                {(qty * tkt.price).toLocaleString('vi-VN')} đ
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* Tổng thanh toán */}
                <div className="pt-4 border-t border-[#E2DED5] flex items-center justify-between">
                  <span className="font-bold text-sm text-[#213547]">Tổng Thanh Toán:</span>
                  <span className="font-serif font-bold text-xl text-[#034A7F]">
                    {calculateTotal.toLocaleString('vi-VN')} đ
                  </span>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    navigate(`booking?museum=${museum.slug}`);
                    showToast('Đang chuyển sang cổng thanh toán vé...');
                  }}
                  className="w-full py-3.5 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white font-semibold text-xs tracking-wider uppercase shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Tiến Hành Đặt Vé Trực Tuyến</span>
                </button>

                <p className="text-[11px] text-[#666666] text-center">
                  Xác nhận vé điện tử tức thì qua mã QR
                </p>
              </div>

            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 4: HOẠT ĐỘNG & SỰ KIỆN (EVENTS & ACTIVITIES)                         */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'events' && (
          <div className="space-y-8 animate-fade-in">
            <div className="pb-4 border-b border-[#E2DED5]">
              <h2 className="font-serif font-bold text-2xl text-[#034A7F]">
                Sự Kiện & Hoạt Động Văn Hóa
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1">
                Các chương trình tọa đàm, giao lưu nhân chứng lịch sử và workshop trải nghiệm diễn ra tại bảo tàng.
              </p>
            </div>

            {museumEvents.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-[#E2DED5] text-[#666666]">
                Hiện tại bảo tàng chưa có sự kiện mới sắp diễn ra.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {museumEvents.map(ev => (
                  <div
                    key={ev.id}
                    className="rounded-2xl bg-white border border-[#E2DED5] overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <SafeImage
                        src={ev.coverImage}
                        alt={ev.title}
                        className="w-full h-full"
                        aspectRatio="h-full w-full"
                        category="event"
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#034A7F] text-white text-[10px] font-bold uppercase tracking-wider">
                          {ev.status === 'upcoming' ? 'Sắp diễn ra' : 'Đang diễn ra'}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
                      <div>
                        <h4 className="font-serif font-bold text-base text-[#213547] leading-snug">
                          {ev.title}
                        </h4>
                        <p className="text-xs text-[#555555] line-clamp-3 mt-1.5 leading-relaxed">
                          {ev.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#F1EFEA] space-y-1.5 text-xs text-[#666666]">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#034A7F]" />
                          <span>{new Date(ev.startDate).toLocaleDateString('vi-VN')}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#034A7F]" />
                          <span className="line-clamp-1">{ev.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ----------------------------------------------------------------------- */}
        {/* TAB 5: ĐÁNH GIÁ & CẢM NHẬN (REVIEWS & TESTIMONIALS)                      */}
        {/* ----------------------------------------------------------------------- */}
        {activeTab === 'reviews' && (
          <div className="space-y-8 animate-fade-in">
            <div className="pb-4 border-b border-[#E2DED5]">
              <h2 className="font-serif font-bold text-2xl text-[#034A7F]">
                Đánh Giá & Cảm Nhận Của Du Khách
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] mt-1">
                Những chia sẻ xúc động và chân thực từ du khách trong nước và quốc tế sau chuyến tham quan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {museumReviews.map(rv => (
                <div
                  key={rv.id}
                  className="p-6 rounded-2xl bg-white border border-[#E2DED5] shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    {/* Author & Star */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={rv.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                          alt={rv.authorName}
                          className="w-9 h-9 rounded-full object-cover border border-[#E2DED5]"
                        />
                        <div>
                          <h5 className="font-bold text-xs text-[#213547]">{rv.authorName}</h5>
                          <span className="text-[10px] text-[#888888]">{rv.visitDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: rv.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <h4 className="font-serif font-bold text-sm text-[#034A7F]">
                      "{rv.title}"
                    </h4>

                    <p className="text-xs text-[#4A4A4A] leading-relaxed italic">
                      "{rv.content}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1EFEA] flex items-center justify-between text-[11px] text-[#666666]">
                    <span>Đã tham quan thực tế</span>
                    <span>👍 {rv.helpful || 20} hữu ích</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
