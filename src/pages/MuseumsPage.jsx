import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Star, LayoutGrid, List, Map as MapIcon, SlidersHorizontal, ArrowRight, ExternalLink } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import MuseumCard from '../components/MuseumCard';
import SafeImage from '../components/SafeImage';

export default function MuseumsPage({ navigate, initialFilter = {} }) {
  const { museums } = useMuseum();
  const [category, setCategory] = useState(initialFilter.category || 'all');
  const [city, setCity] = useState(initialFilter.city || 'all');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list' | 'map'
  const mapRef = useRef(null);
  const leafletMapInstance = useRef(null);

  // Filtered museums list
  const filteredMuseums = museums.filter(m => {
    const matchCat = category === 'all' || m.category === category;
    const matchCity = city === 'all' || m.city.toLowerCase().includes(city.toLowerCase());
    const matchSearch = !search || 
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.city.toLowerCase().includes(search.toLowerCase()) ||
      m.shortDescription.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchCity && matchSearch;
  });

  // Initialize Leaflet Map when viewMode === 'map'
  useEffect(() => {
    if (viewMode === 'map' && mapRef.current) {
      if (typeof window.L === 'undefined') return;

      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove();
        leafletMapInstance.current = null;
      }

      const map = window.L.map(mapRef.current).setView([16.0544, 107.5], 6);
      leafletMapInstance.current = map;

      // Clean bright CartoDB Voyager map tiles
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      filteredMuseums.forEach(m => {
        const customIcon = window.L.divIcon({
          className: 'custom-leaflet-marker',
          html: `
            <div style="background: #034A7F; color: white; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; border: 2.5px solid white; box-shadow: 0 4px 14px rgba(3,74,127,0.4); cursor: pointer;">
              🏛️
            </div>
          `,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const marker = window.L.marker([m.coordinates.lat, m.coordinates.lng], { icon: customIcon }).addTo(map);
        marker.bindPopup(`
          <div style="color: #242424; min-width: 220px; font-family: sans-serif; padding: 4px;">
            <h4 style="margin: 0 0 4px; font-weight: bold; font-size: 14px; color: #034A7F;">${m.name}</h4>
            <div style="font-size: 12px; color: #6F6B64; margin-bottom: 6px;">📍 ${m.city} • ★ ${m.rating}</div>
            <p style="font-size: 11px; margin-bottom: 8px; color: #4A4A4A; line-height: 1.4;">${m.shortDescription}</p>
            <div style="display: flex; gap: 6px;">
              <a href="#/museum-detail?slug=${m.slug}" style="display: inline-block; background: #034A7F; color: white; padding: 5px 10px; border-radius: 9999px; font-size: 11px; text-decoration: none; font-weight: bold;">Chi tiết</a>
              <a href="#/booking?museum=${m.slug}" style="display: inline-block; background: linear-gradient(to right, #42729A, #034A7F); color: white; padding: 5px 10px; border-radius: 9999px; font-size: 11px; text-decoration: none; font-weight: bold;">Đặt vé</a>
            </div>
          </div>
        `);
      });
    }

    return () => {
      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove();
        leafletMapInstance.current = null;
      }
    };
  }, [viewMode, filteredMuseums]);

  const categories = [
    { id: 'all', label: `Tất Cả (${museums.length})` },
    { id: 'war', label: 'Chứng Tích & Chiến Tranh' },
    { id: 'history', label: 'Lịch Sử & Khảo Cổ' },
    { id: 'art', label: 'Mỹ Thuật & Điêu Khắc' },
    { id: 'science', label: 'Khoa Học & Tự Nhiên' },
  ];

  return (
    <div className="pt-8 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-1">
          Hệ Thống Tham Quan
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#034A7F]">
          Hệ Thống Các Bảo Tàng Tiêu Biểu Việt Nam
        </h1>
        <p className="text-xs sm:text-sm text-[#6F6B64] mt-2">
          Thông tin chi tiết về không gian trưng bày, hiện vật, giờ phục vụ và đặt vé trực tuyến tại Hà Nội, TP. Hồ Chí Minh, Nha Trang.
        </p>
      </div>

      {/* Control Bar: Filter, Search & View toggle */}
      <div className="p-5 rounded-xl bg-white border border-[#E2DED5] shadow-sm space-y-4">
        
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#6F6B64] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm bảo tàng, thành phố..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FAF8F5] border border-[#D3CFC2] text-xs sm:text-sm text-[#242424] placeholder-[#8C8880] focus:outline-none focus:border-[#034A7F]"
            />
          </div>

          {/* City Dropdown & View Mode Switcher */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#6F6B64] font-medium">Thành phố:</span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-[#FAF8F5] border border-[#D3CFC2] text-xs text-[#242424] rounded-full px-3 py-1.5 focus:outline-none focus:border-[#034A7F]"
              >
                <option value="all">Tất cả thành phố</option>
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                <option value="Nha Trang">Nha Trang</option>
              </select>
            </div>

            {/* View Mode Buttons */}
            <div className="flex items-center p-1 rounded-full bg-[#FAF8F5] border border-[#D3CFC2]">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                  viewMode === 'grid' ? 'bg-[#034A7F] text-white shadow-sm' : 'text-[#6F6B64] hover:text-[#034A7F]'
                }`}
                title="Dạng lưới"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lưới</span>
              </button>

              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                  viewMode === 'list' ? 'bg-[#034A7F] text-white shadow-sm' : 'text-[#6F6B64] hover:text-[#034A7F]'
                }`}
                title="Dạng danh sách"
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Danh sách</span>
              </button>

              <button
                onClick={() => setViewMode('map')}
                className={`p-1.5 px-3 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                  viewMode === 'map' ? 'bg-[#034A7F] text-white shadow-sm' : 'text-[#6F6B64] hover:text-[#034A7F]'
                }`}
                title="Bản đồ số"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Bản đồ</span>
              </button>
            </div>
          </div>

        </div>

        {/* Category Filter Pills (Phong cách viên thuốc tròn) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-[#E2DED5]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                category === cat.id
                  ? 'bg-[#034A7F] text-white shadow-sm'
                  : 'bg-[#FAF8F5] hover:bg-[#EBF3F8] text-[#4A4A4A] border border-[#D3CFC2]'
              }`}
            >
              {cat.label}
            </button>
          ))}
          {(category !== 'all' || city !== 'all' || search) && (
            <button
              onClick={() => {
                setCategory('all');
                setCity('all');
                setSearch('');
              }}
              className="text-xs text-[#C93B2B] hover:underline px-2 whitespace-nowrap font-medium"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

      </div>

      {/* Main Content Area */}
      {filteredMuseums.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-xl bg-white border border-[#E2DED5] max-w-md mx-auto space-y-3">
          <div className="text-4xl">🔍</div>
          <h3 className="font-serif font-bold text-lg text-[#034A7F]">Không tìm thấy bảo tàng phù hợp</h3>
          <p className="text-xs text-[#6F6B64]">Hãy thử đổi tiêu chí tìm kiếm hoặc xóa các bộ lọc hiện tại.</p>
          <button
            onClick={() => {
              setCategory('all');
              setCity('all');
              setSearch('');
            }}
            className="px-5 py-2 rounded-full bg-[#034A7F] text-white font-medium text-xs shadow-sm"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : viewMode === 'map' ? (
        /* Leaflet Map Mode */
        <div className="rounded-xl overflow-hidden bg-white p-4 border border-[#E2DED5] shadow-sm">
          <div className="flex items-center justify-between pb-3 px-2">
            <h3 className="font-serif font-bold text-[#034A7F] text-base">Bản Đồ Số 8 Bảo Tàng Tiêu Biểu</h3>
            <span className="text-xs text-[#6F6B64]">Bấm vào biểu tượng để xem nhanh thông tin bảo tàng</span>
          </div>
          <div ref={mapRef} className="w-full h-[520px] rounded-lg overflow-hidden z-10 border border-[#D3CFC2]" />
        </div>
      ) : viewMode === 'list' ? (
        /* List Mode */
        <div className="space-y-4">
          {filteredMuseums.map(museum => (
            <div
              key={museum.id}
              className="rounded-xl bg-white border border-[#E2DED5] hover:border-[#034A7F]/40 p-5 flex flex-col md:flex-row gap-6 transition-all hover:shadow-md"
            >
              <div className="w-full md:w-64 h-44 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                <SafeImage
                  src={museum.coverImage}
                  alt={museum.name}
                  className="w-full h-full"
                  aspectRatio="h-full w-full"
                  category="museum"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#034A7F] uppercase tracking-wider">
                      📍 {museum.city} • {museum.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1 text-amber-600 font-bold text-xs bg-[#FAF8F5] px-2 py-0.5 rounded-full border border-[#E2DED5]">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{museum.rating}</span>
                      <span className="text-[#6F6B64] text-[10px]">({museum.totalReviews})</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[#242424] hover:text-[#034A7F] transition-colors mb-2">
                    {museum.name}
                  </h3>

                  <p className="text-xs text-[#6F6B64] line-clamp-2 leading-relaxed mb-3">
                    {museum.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {(museum.highlights || []).map((hl, i) => (
                      <span key={i} className="text-[11px] px-3 py-0.5 rounded-full bg-[#FAF8F5] text-[#4A4A4A] border border-[#E2DED5]">
                        ✓ {hl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2DED5] flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-[#6F6B64]">Vé từ: </span>
                    <strong className="text-[#242424] font-bold">
                      {(museum.ticketPrices?.[0]?.price ?? 0) === 0 ? 'Miễn phí / Có ưu đãi' : `${museum.ticketPrices[0].price.toLocaleString('vi-VN')} đ`}
                    </strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`museum-detail?slug=${museum.slug}`)}
                      className="px-4 py-1.5 rounded-full bg-white hover:bg-[#EBF3F8] text-[#034A7F] border border-[#034A7F] text-xs font-medium transition-colors"
                    >
                      Xem chi tiết
                    </button>
                    <button
                      onClick={() => navigate(`booking?museum=${museum.slug}`)}
                      className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#42729A] to-[#034A7F] hover:from-[#366083] hover:to-[#023359] text-white text-xs font-medium transition-all shadow-sm"
                    >
                      Đặt vé ngay
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Default Grid Mode */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMuseums.map(museum => (
            <MuseumCard
              key={museum.id}
              museum={museum}
              onDetail={(slug) => navigate(`museum-detail?slug=${slug}`)}
              onBooking={(slug) => navigate(`booking?museum=${slug}`)}
            />
          ))}
        </div>
      )}

    </div>
  );
}
