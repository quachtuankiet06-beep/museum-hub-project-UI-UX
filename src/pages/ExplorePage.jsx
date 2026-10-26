import React, { useState } from 'react';
import { Search, Sparkles, Filter, RotateCcw, Heart } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';
import MasonryGrid from '../components/MasonryGrid';

export default function ExplorePage({ filterMode = 'all', navigate }) {
  const { artifacts, museums, historicalPeriods, favorites, setSelectedArtifact } = useMuseum();

  const [search, setSearch] = useState('');
  const [selectedMuseum, setSelectedMuseum] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedCat, setSelectedCat] = useState('all');
  const [onlyTreasure, setOnlyTreasure] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(filterMode === 'favorites' && favorites.length > 0);

  // Filter artifacts
  const filteredArtifacts = artifacts.filter(art => {
    if (onlyFavorites && !favorites.includes(art.id)) return false;
    if (onlyTreasure && !art.isNationalTreasure) return false;
    if (selectedMuseum !== 'all' && art.museumId !== selectedMuseum) return false;
    if (selectedPeriod !== 'all' && art.period !== selectedPeriod) return false;
    if (selectedCat !== 'all' && art.category !== selectedCat) return false;
    if (search) {
      const q = search.toLowerCase();
      const match = art.name.toLowerCase().includes(q) ||
        art.nameEn.toLowerCase().includes(q) ||
        art.origin.toLowerCase().includes(q) ||
        art.material.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSearch('');
    setSelectedMuseum('all');
    setSelectedPeriod('all');
    setSelectedCat('all');
    setOnlyTreasure(false);
    setOnlyFavorites(false);
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-2">Kho Tàng Số Hóa</span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-[#034A7F]">Khám Phá Cổ Vật & Bảo Vật</h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3">
          Chiêm ngưỡng hơn 200.000 hiện vật quý hiếm cùng hàng chục bảo vật quốc gia được bảo tồn qua các thời kỳ lịch sử hào hùng.
        </p>
      </div>

      {/* Advanced Filter Card */}
      <div className="p-6 rounded-3xl bg-white border border-[#E2DED5] shadow-sm space-y-5">

        {/* Top Row: Search & Toggles */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-[#888888] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên hiện vật, chất liệu, xuất xứ..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FAF8F5] border border-[#E2DED5] text-sm text-[#242424] placeholder-[#888888] focus:outline-none focus:border-[#034A7F]"
            />
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
            {/* National Treasure Checkbox */}
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#034A7F] bg-[#FAF8F5] border border-[#E2DED5] px-3.5 py-2 rounded-full shadow-sm hover:border-[#034A7F]">
              <input
                type="checkbox"
                checked={onlyTreasure}
                onChange={(e) => setOnlyTreasure(e.target.checked)}
                className="w-4 h-4 accent-[#034A7F] rounded"
              />
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Bảo vật Quốc gia</span>
              </span>
            </label>

            {/* Favorites Toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-rose-600 bg-[#FAF8F5] border border-[#E2DED5] px-3.5 py-2 rounded-full shadow-sm hover:border-rose-400">
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={(e) => setOnlyFavorites(e.target.checked)}
                className="w-4 h-4 accent-rose-500 rounded"
              />
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>Đã lưu ({favorites.length})</span>
              </span>
            </label>
          </div>
        </div>

        {/* Dropdowns Row: Museum, Period, Category */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-4 border-t border-[#E2DED5] items-center">

          <div>
            <label className="text-[11px] text-[#666666] font-medium block mb-1">Bảo tàng lưu giữ:</label>
            <select
              value={selectedMuseum}
              onChange={(e) => setSelectedMuseum(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E2DED5] text-xs text-[#242424] rounded-full px-4 py-2 focus:outline-none focus:border-[#034A7F]"
            >
              <option value="all">Tất cả bảo tàng</option>
              {museums.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] text-[#666666] font-medium block mb-1">Thời kỳ lịch sử:</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E2DED5] text-xs text-[#242424] rounded-full px-4 py-2 focus:outline-none focus:border-[#034A7F]"
            >
              <option value="all">Tất cả thời kỳ</option>
              {historicalPeriods.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] text-[#666666] font-medium block mb-1">Loại hiện vật / Chất liệu:</label>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#E2DED5] text-xs text-[#242424] rounded-full px-4 py-2 focus:outline-none focus:border-[#034A7F]"
            >
              <option value="all">Tất cả loại hiện vật</option>
              <option value="ceramic">Đồng / Đồ gốm cổ</option>
              <option value="sculpture">Điêu khắc / Tượng</option>
              <option value="painting">Hội họa / Sơn mài</option>
              <option value="weapon">Khí tài / Vũ khí</option>
              <option value="vehicle">Phương tiện chiến đấu</option>
              <option value="specimen">Tiêu bản sinh vật</option>
              <option value="fossil">Hóa thạch / Khảo cổ</option>
              <option value="document">Tư liệu lịch sử</option>
            </select>
          </div>

          <div className="flex sm:self-end pt-2 sm:pt-0">
            <button
              onClick={resetFilters}
              className="w-full py-2 px-4 rounded-full bg-[#EAE5DC] hover:bg-[#D3CFC2] text-[#353535] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại bộ lọc</span>
            </button>
          </div>

        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-[#666666]">
        <span>Hiển thị <strong>{filteredArtifacts.length}</strong> hiện vật</span>
        <span className="text-[#034A7F] font-medium">Bấm vào bất kỳ hiện vật nào để mở hộp xem 3D & nghe Thuyết minh tự động</span>
      </div>

      {/* Artifacts Grid */}
      {filteredArtifacts.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-3xl bg-white border border-[#E2DED5] max-w-md mx-auto space-y-4 shadow-xs">
          <div className="text-4xl">{onlyFavorites ? '❤️' : '🏺'}</div>
          <h3 className="font-serif font-bold text-xl text-[#034A7F]">
            {onlyFavorites ? 'Chưa có bảo vật nào được lưu' : 'Không tìm thấy hiện vật phù hợp'}
          </h3>
          <p className="text-xs text-[#666666] leading-relaxed">
            {onlyFavorites
              ? 'Bạn chưa lưu bảo vật nào vào danh sách riêng. Hãy bấm biểu tượng trái tim ❤️ ở bất kỳ hiện vật nào để lưu lại danh sách yêu thích của bạn!'
              : 'Hãy thử đổi tiêu chí lọc hoặc tìm kiếm với từ khóa khác.'}
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-full bg-[#034A7F] text-white font-medium text-xs shadow-sm hover:brightness-110"
          >
            {onlyFavorites ? 'Khám phá tất cả hiện vật' : 'Đặt lại tất cả bộ lọc'}
          </button>
        </div>
      ) : (
        <MasonryGrid
          items={filteredArtifacts}
          gap="gap-6"
          columns={{ sm: 1, md: 2, default: 3 }}
          renderItem={(artifact) => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              aspectRatio="auto"
              onClick={(art) => setSelectedArtifact(art)}
            />
          )}
        />
      )}

    </div>
  );
}
