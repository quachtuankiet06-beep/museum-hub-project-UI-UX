import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Compass, Sparkles, Volume2, MapPin, Clock, 
  Layers, ChevronRight, ChevronLeft, Info, Share2, Award, 
  BookOpen, Eye, ArrowRight, CornerDownRight, Landmark,
  Maximize2, Image as ImageIcon
} from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import SafeImage from '../components/SafeImage';

export default function ExhibitionDetailPage({ exhibitionId, museumSlug, navigate }) {
  const { 
    museums, 
    exhibitions, 
    artifacts, 
    getMuseumBySlug, 
    getExhibitionsByMuseum, 
    getArtifactsByExhibition,
    setSelectedArtifact,
    playAudio,
    showToast
  } = useMuseum();

  // Tìm triển lãm hiện tại
  const currentExhibition = useMemo(() => {
    if (exhibitionId) {
      const found = exhibitions.find(e => e.id === exhibitionId);
      if (found) return found;
    }
    return exhibitions[0];
  }, [exhibitionId, exhibitions]);

  // Tìm bảo tàng cha của triển lãm này
  const parentMuseum = useMemo(() => {
    if (museumSlug) {
      const found = getMuseumBySlug(museumSlug);
      if (found) return found;
    }
    if (currentExhibition?.museumId) {
      const found = museums.find(m => m.id === currentExhibition.museumId);
      if (found) return found;
    }
    return museums[0];
  }, [museumSlug, currentExhibition, museums, getMuseumBySlug]);

  // Danh sách tất cả chuyên đề của bảo tàng này (để chuyển phòng)
  const museumExhibitions = useMemo(() => {
    if (!parentMuseum) return [];
    return getExhibitionsByMuseum(parentMuseum.id);
  }, [parentMuseum, getExhibitionsByMuseum]);

  // Vị trí của chuyên đề hiện tại trong danh sách
  const currentIndex = museumExhibitions.findIndex(e => e.id === currentExhibition?.id);
  const prevExhibition = currentIndex > 0 ? museumExhibitions[currentIndex - 1] : null;
  const nextExhibition = currentIndex >= 0 && currentIndex < museumExhibitions.length - 1 
    ? museumExhibitions[currentIndex + 1] 
    : null;

  // Lấy các hiện vật thuộc phòng trưng bày này
  const roomArtifacts = useMemo(() => {
    if (!currentExhibition) return [];
    return getArtifactsByExhibition(currentExhibition.id);
  }, [currentExhibition, getArtifactsByExhibition]);

  // Đếm số bảo vật quốc gia trong phòng
  const nationalTreasuresCount = roomArtifacts.filter(a => a.isNationalTreasure).length;

  // Filter thể loại hiện vật trong phòng
  const [categoryFilter, setCategoryFilter] = useState('all');
  const filteredArtifacts = useMemo(() => {
    if (categoryFilter === 'all') return roomArtifacts;
    if (categoryFilter === 'treasure') return roomArtifacts.filter(a => a.isNationalTreasure);
    return roomArtifacts.filter(a => a.category === categoryFilter);
  }, [roomArtifacts, categoryFilter]);

  // Danh sách các category duy nhất có trong phòng
  const availableCategories = useMemo(() => {
    const cats = new Set(roomArtifacts.map(a => a.category).filter(Boolean));
    return Array.from(cats);
  }, [roomArtifacts]);

  if (!currentExhibition) {
    return (
      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-theme-ink-strong">Không tìm thấy phòng trưng bày</h2>
        <p className="text-sm text-slate-500">Chuyên đề này không tồn tại hoặc đã được chuyển dời.</p>
        <button
          onClick={() => navigate('museums')}
          className="px-6 py-2.5 rounded-full bg-theme-accent text-theme-on-accent text-xs font-semibold shadow-sm"
        >
          Quay lại danh sách bảo tàng
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-page text-theme-ink pb-24 transition-colors duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER: KHÔNG GIAN PHÒNG TRƯNG BÀY VỚI ẢNH COVER GỐC RÕ NÉT       */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-slate-900 light:bg-theme-surface text-white light:text-theme-ink-strong min-h-[580px] lg:min-h-[640px] flex items-center pt-24 pb-16">
        
        {/* Background Image: LẤY CHÍNH ẢNH GIAN PHÒNG TRƯNG BÀY LÀM NỀN RÕ RÀNG */}
        <div className="absolute inset-0">
          <SafeImage
            src={currentExhibition.coverImage}
            alt={currentExhibition.name}
            className="w-full h-full object-cover object-center light:brightness-110"
            aspectRatio="h-full w-full"
            category="artifact"
            priority={true}
          />
        </div>

        {/* Lớp phủ gradient thông minh */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/75 to-black/35 light:from-white/95 light:via-white/80 light:to-white/25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-theme-page via-transparent to-black/40 light:to-white/30 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          
          {/* Top Breadcrumb & Return Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-6">
            <button
              onClick={() => navigate(`museum-detail?slug=${parentMuseum.slug || parentMuseum.id}`)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/25 transition-all font-medium cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Trở về {parentMuseum.name}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  showToast('Đã sao chép liên kết phòng trưng bày!');
                }}
                className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md border border-white/25 transition-all cursor-pointer shadow-sm"
                title="Chia sẻ phòng trưng bày"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Khối Nội Dung Chính Trải Rộng Trên Nền Ảnh Background Gian Phòng Thực Tế */}
          <div className="max-w-4xl space-y-6">
            
            {/* Exhibition Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-theme-accent text-theme-on-accent shadow-md border border-blue-300/40">
                {currentExhibition.typeLabel || (currentExhibition.type === 'permanent' ? 'Trưng bày thường xuyên' : 'Triển lãm chuyên đề')}
              </span>

              {currentExhibition.locationRoom && (
                <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-black/60 text-slate-100 backdrop-blur-md border border-white/25 flex items-center gap-1.5 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{currentExhibition.locationRoom}</span>
                </span>
              )}

              {currentExhibition.timeScope && (
                <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-black/60 text-slate-100 backdrop-blur-md border border-white/25 flex items-center gap-1.5 shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                  <span>Thời kỳ: {currentExhibition.timeScope}</span>
                </span>
              )}

              {currentExhibition.topicBranchLabel && (
                <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/80 text-white border border-amber-300/40 shadow-sm">
                  {currentExhibition.topicBranchLabel}
                </span>
              )}
            </div>

            {/* Room Title */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5" />
                <span>Không gian phòng trưng bày chuyên đề</span>
              </span>
              <h1 className="font-serif font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-wide leading-tight drop-shadow-xl">
                {currentExhibition.name}
              </h1>
              {currentExhibition.nameEn && (
                <p className="text-sm sm:text-base italic text-slate-200 font-serif drop-shadow">
                  {currentExhibition.nameEn}
                </p>
              )}
            </div>

            {/* Quick Stats in Hero */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 pt-1">
              <span className="flex items-center gap-1.5 font-medium bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-sm">
                <Layers className="w-3.5 h-3.5 text-blue-300" />
                <span>Hiện vật số hóa: <strong>{roomArtifacts.length}</strong></span>
              </span>

              {nationalTreasuresCount > 0 && (
                <span className="flex items-center gap-1.5 font-semibold text-amber-300 bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-400/30 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Bảo vật Quốc gia: <strong>{nationalTreasuresCount}</strong></span>
                </span>
              )}

              <span className="flex items-center gap-1.5 font-medium bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-sm">
                <Landmark className="w-3.5 h-3.5 text-slate-300" />
                <span>{parentMuseum.name}</span>
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CHUYỂN NHANH GIỮA CÁC PHÒNG (INTER-ROOM NAVIGATION BAR)                */}
      {/* ========================================================================= */}
      <div className="sticky top-[64px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Previous Room Button */}
          {prevExhibition ? (
            <button
              onClick={() => navigate(`exhibition-detail?id=${prevExhibition.id}&museum=${parentMuseum.slug || parentMuseum.id}`)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-theme-ink-strong hover:text-[#0C1014] transition-all cursor-pointer group truncate max-w-[45%]"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform shrink-0" />
              <span className="truncate">Phòng trước: {prevExhibition.name}</span>
            </button>
          ) : (
            <span className="text-xs text-slate-400">Đầu hành trình</span>
          )}

          {/* Current Room Counter */}
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider shrink-0 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200">
            Phòng {currentIndex + 1} / {museumExhibitions.length}
          </div>

          {/* Next Room Button */}
          {nextExhibition ? (
            <button
              onClick={() => navigate(`exhibition-detail?id=${nextExhibition.id}&museum=${parentMuseum.slug || parentMuseum.id}`)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-theme-ink-strong hover:text-[#0C1014] transition-all cursor-pointer group truncate max-w-[45%]"
            >
              <span className="truncate">Phòng kế tiếp: {nextExhibition.name}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          ) : (
            <span className="text-xs text-slate-400">Cuối hành trình</span>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. KHU VỰC THÂN TRANG (MAIN BODY)                                         */}
      {/* ========================================================================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        
        {/* ======================================================================= */}
        {/* 3.1 LỜI GIỚI THIỆU KHÔNG GIAN TRƯNG BÀY (ĐẶT Ở ĐẦU BODY TRANG TRỌNG)     */}
        {/* ======================================================================= */}
        <div className="rounded-3xl bg-theme-card border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2 text-theme-ink-strong font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-theme-ink-strong" />
              <span>Lời Giới Thiệu Không Gian Trưng Bày</span>
            </div>

            {currentExhibition.locationRoom && (
              <span className="text-xs text-slate-600 font-medium flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80">
                <MapPin className="w-3.5 h-3.5 text-theme-ink-strong" />
                <span>{currentExhibition.locationRoom}</span>
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-theme-ink-strong font-normal">
            {currentExhibition.description}
          </p>

          <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <span className="flex items-center gap-1.5 font-medium">
              <Layers className="w-4 h-4 text-theme-ink-strong" />
              <span>Hiện vật số hóa: <strong>{roomArtifacts.length}</strong> hiện vật</span>
            </span>

            {nationalTreasuresCount > 0 && (
              <span className="flex items-center gap-1.5 font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Bảo vật Quốc gia: <strong>{nationalTreasuresCount}</strong> bảo vật</span>
              </span>
            )}

            <span className="flex items-center gap-1.5 font-medium text-slate-500">
              <Landmark className="w-3.5 h-3.5 text-theme-ink-strong" />
              <span>{parentMuseum.name}</span>
            </span>
          </div>
        </div>
        
        {/* Section Header & Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-widest block mb-1">
              Bục Trưng Bày & Tủ Hiện Vật
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">
              Bộ Sưu Tập Hiện Vật Tại Phòng Này
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Nhấn vào từng hiện vật để quan sát ảnh tư liệu phóng to và lắng nghe câu chuyện lịch sử.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-theme-accent text-theme-on-accent shadow-sm'
                  : 'bg-theme-card hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              Tất cả ({roomArtifacts.length})
            </button>

            {nationalTreasuresCount > 0 && (
              <button
                onClick={() => setCategoryFilter('treasure')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                  categoryFilter === 'treasure'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-theme-card hover:bg-amber-50 text-amber-700 border border-amber-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bảo vật ({nationalTreasuresCount})</span>
              </button>
            )}

            {availableCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer capitalize ${
                  categoryFilter === cat
                    ? 'bg-theme-accent text-theme-on-accent shadow-sm'
                    : 'bg-theme-card hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Artifacts Grid */}
        {filteredArtifacts.length === 0 ? (
          <div className="p-16 text-center bg-theme-card rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-theme-ink-strong mx-auto flex items-center justify-center">
              <Info className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-lg text-theme-ink-strong">
              Hiện vật phòng trưng bày này đang được cập nhật
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Ban quản lý bảo tàng đang tiến hành số hóa 3D và ghi âm thuyết minh cho các hiện vật bổ sung của chủ đề này.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate(`museum-detail?slug=${parentMuseum.slug || parentMuseum.id}`)}
                className="px-6 py-2.5 rounded-full bg-theme-accent text-theme-on-accent text-xs font-semibold shadow-sm hover:bg-[#0C1014] transition-all cursor-pointer"
              >
                Khám phá các phòng trưng bày khác
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredArtifacts.map(art => (
              <ArtifactCard
                key={art.id}
                artifact={art}
                onClick={() => setSelectedArtifact(art)}
              />
            ))}
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. KHÁM PHÁ CÁC PHÒNG TRƯNG BÀY KHÁC TRONG BẢO TÀNG                       */}
        {/* ========================================================================= */}
        <section className="pt-12 border-t border-slate-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-wider block mb-1">
                Lộ Trình Khám Phá Tiếp Theo
              </span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-theme-ink-strong">
                Các Không Gian Trưng Bày Khác Tại {parentMuseum.name}
              </h3>
            </div>

            <button
              onClick={() => navigate(`museum-detail?slug=${parentMuseum.slug || parentMuseum.id}`)}
              className="text-xs text-theme-ink-strong hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>Xem sơ đồ toàn bảo tàng</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {museumExhibitions
              .filter(e => e.id !== currentExhibition.id)
              .slice(0, 3)
              .map(otherExh => (
                  <div
                    key={otherExh.id}
                    onClick={() => navigate(`exhibition-detail?id=${otherExh.id}&museum=${parentMuseum.slug || parentMuseum.id}`)}
                    className="group rounded-2xl bg-theme-card border border-slate-200/90 hover:border-theme-accent p-4 flex gap-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-theme-accent"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      <SafeImage
                        src={otherExh.coverImage}
                        alt={otherExh.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        aspectRatio="h-full w-full"
                        category="artifact"
                      />
                    </div>
                    <div className="flex flex-col justify-between min-w-0">
                      <div>
                        <span className="text-[10px] font-semibold text-theme-ink-strong group-hover:text-blue-200 transition-colors uppercase tracking-wider block">
                          {otherExh.locationRoom || 'Phòng trưng bày'}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-theme-ink-strong group-hover:text-white transition-colors line-clamp-2 mt-0.5">
                          {otherExh.name}
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-theme-ink-strong group-hover:text-white transition-colors flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Bước vào phòng &rarr;
                      </span>
                    </div>
                  </div>
              ))}
          </div>
        </section>

      </main>

    </div>
  );
}
