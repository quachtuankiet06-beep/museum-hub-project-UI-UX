import React, { useState, useEffect, useRef } from 'react';
import { MapPin, ArrowRight, ExternalLink, Calendar, Landmark, Map as MapIcon, List, Sparkles } from 'lucide-react';
import { EXPLORE_MUSEUMS, EXPLORE_I18N } from '../../data/exploreData';

export default function MuseumsContent({
  activeRegion = 'all',
  onRegionChange,
  onSelectMuseumArtifacts,
  navigate,
  lang = 'VI',
}) {
  const [hoveredMuseumId, setHoveredMuseumId] = useState(null);
  const [mobileTab, setMobileTab] = useState('list'); // 'list' | 'map'
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;

  // Filter museums by region
  const filteredMuseums = EXPLORE_MUSEUMS.filter((m) => {
    if (activeRegion === 'all') return true;
    return m.region === activeRegion;
  });

  // Initialize Leaflet Map (Lazy loaded using window.L)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initMap = () => {
      if (!mapContainerRef.current) return;
      if (typeof window.L === 'undefined') return;

      // Clean up previous instance
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Center map across Vietnam
      const map = window.L.map(mapContainerRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([16.0544, 107.5], 6);

      mapInstanceRef.current = map;

      // CartoDB Voyager Clean Map Tiles
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 18,
      }).addTo(map);

      // Add pins for all 8 museums
      markersRef.current = {};
      filteredMuseums.forEach((m) => {
        const isHovered = hoveredMuseumId === m.id;
        const iconHtml = `
          <div style="background: ${isHovered ? '#D97706' : '#034A7F'}; color: white; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; border: 2.5px solid white; box-shadow: 0 4px 14px rgba(0,0,0,0.3); transition: all 0.3s ease; cursor: pointer; transform: ${isHovered ? 'scale(1.25)' : 'scale(1)'};">
            🏛️
          </div>
        `;

        const customIcon = window.L.divIcon({
          className: 'museum-marker-pin',
          html: iconHtml,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        });

        const marker = window.L.marker([m.coordinates.lat, m.coordinates.lng], { icon: customIcon }).addTo(map);

        marker.on('mouseover', () => {
          setHoveredMuseumId(m.id);
        });

        marker.on('click', () => {
          navigate(`museum-detail?slug=${m.slug}`);
        });

        marker.bindPopup(`
          <div style="font-family: inherit; font-size: 13px; max-width: 220px;">
            <strong style="color: #034A7F; font-size: 14px; display: block; margin-bottom: 4px;">${m.name}</strong>
            <p style="margin: 0; color: #666; font-size: 12px;">${m.city} • ${m.totalArtifacts.toLocaleString()} hiện vật</p>
          </div>
        `);

        markersRef.current[m.id] = marker;
      });
    };

    // Delay slightly to ensure container layout dimensions are ready
    const timer = setTimeout(initMap, 150);
    return () => clearTimeout(timer);
  }, [activeRegion, mobileTab]);

  // Sync pin highlight when card is hovered on left list
  useEffect(() => {
    if (!mapInstanceRef.current || !hoveredMuseumId) return;
    const target = filteredMuseums.find((m) => m.id === hoveredMuseumId);
    if (target && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([target.coordinates.lat, target.coordinates.lng], 9, {
        duration: 1.2,
      });
      const marker = markersRef.current[hoveredMuseumId];
      if (marker) marker.openPopup();
    }
  }, [hoveredMuseumId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

      {/* Mobile Toggle: Danh sách / Bản đồ */}
      {/* Mobile Switcher (List vs Map) */}
      <div className="flex lg:hidden items-center justify-center p-1 rounded-full bg-[#FAF8F5] border border-[#E2DED5] max-w-xs mx-auto">
        <button
          onClick={() => setMobileTab('list')}
          className={`flex-1 py-1.5 rounded-full text-xs font-sans font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mobileTab === 'list' ? 'bg-[#034A7F] text-white shadow-xs' : 'text-[#353535]'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span>{t.listView} ({filteredMuseums.length})</span>
        </button>

        <button
          onClick={() => setMobileTab('map')}
          className={`flex-1 py-1.5 rounded-full text-xs font-sans font-semibold flex items-center justify-center gap-1.5 transition-all ${
            mobileTab === 'map' ? 'bg-[#034A7F] text-white shadow-xs' : 'text-[#353535]'
          }`}
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span>{t.mapView}</span>
        </button>
      </div>

      {/* Desktop 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: 8 MUSEUM CARDS (5 cols on LG) */}
        <div className={`lg:col-span-6 space-y-4 ${mobileTab === 'map' ? 'hidden lg:block' : 'block'}`}>
          <div className="flex items-center justify-between text-xs text-[#6F6B64] font-sans pb-1 border-b border-[#E2DED5]">
            <span>
              Khu vực: <strong>{activeRegion === 'all' ? 'Toàn quốc' : activeRegion === 'north' ? 'Miền Bắc' : activeRegion === 'central' ? 'Miền Trung' : 'Miền Nam'}</strong>
            </span>
            <span className="font-mono">{filteredMuseums.length} bảo tàng</span>
          </div>

          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-none">
            {filteredMuseums.map((museum) => {
              const isHovered = hoveredMuseumId === museum.id;

              return (
                <div
                  key={museum.id}
                  onMouseEnter={() => setHoveredMuseumId(museum.id)}
                  onMouseLeave={() => setHoveredMuseumId(null)}
                  className={`p-4 sm:p-5 rounded-2xl bg-white border transition-all duration-300 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between shadow-xs ${
                    isHovered
                      ? 'border-[#034A7F] ring-2 ring-[#034A7F]/25 shadow-md bg-[#EBF3F8]/30'
                      : 'border-[#E2DED5] hover:border-[#034A7F]/40'
                  }`}
                >
                  {/* Photo & Info */}
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#FAF8F5] shrink-0 border border-[#E2DED5]">
                      <img
                        src={museum.coverImage}
                        alt={museum.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#034A7F] font-bold">
                          {museum.regionLabel}
                        </span>
                        {museum.ongoingEvents > 0 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium border border-emerald-200">
                            <span className="w-1 h-1 rounded-full bg-emerald-500" />
                            <span>{museum.ongoingEvents} sự kiện</span>
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif font-bold text-base sm:text-lg text-[#242424] truncate leading-snug">
                        {lang === 'VI' ? museum.name : museum.nameEn}
                      </h4>

                      <div className="flex items-center gap-2 text-xs text-[#6F6B64] font-sans">
                        <MapPin className="w-3.5 h-3.5 text-[#034A7F] shrink-0" />
                        <span className="truncate">{museum.city}</span>
                        <span>•</span>
                        <span className="font-mono text-[11px]">{museum.totalArtifacts.toLocaleString()} hiện vật</span>
                      </div>

                      {museum.highlight && (
                        <p className="text-[11px] font-sans text-[#6F6B64] line-clamp-1 italic pt-0.5">
                          "{lang === 'VI' ? museum.highlight : museum.highlightEn}"
                        </p>
                      )}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E2DED5] shrink-0">
                    <button
                      onClick={() => navigate(`museum-detail?slug=${museum.slug}`)}
                      className="px-4 py-2 rounded-full bg-[#034A7F] hover:bg-[#023359] text-white font-sans text-xs font-semibold tracking-wide transition-all shadow-xs"
                    >
                      {t.viewMuseumDetail}
                    </button>

                    {/* Requirement 1: Nếu không có hiện vật trong DB -> hiện nhãn "Đang số hóa", không dẫn đến kết quả rỗng */}
                    {museum.hasArtifactsInDb ? (
                      <button
                        onClick={() => onSelectMuseumArtifacts(museum.id)}
                        className="text-[11px] font-sans text-[#034A7F] hover:underline font-medium text-right"
                      >
                        {t.viewMuseumArtifacts}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAF8F5] text-[#6F6B64] text-[10px] font-medium border border-[#E2DED5]">
                        <Sparkles className="w-3 h-3 text-[#6F6B64]" />
                        <span>{t.digitalizingBadge}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE LEAFLET MAP (6 cols on LG) */}
        <div className={`lg:col-span-6 h-[460px] lg:h-[70vh] rounded-3xl overflow-hidden border border-[#E2DED5] shadow-sm relative bg-[#FAF8F5] ${mobileTab === 'list' ? 'hidden lg:block' : 'block'}`}>
          <div ref={mapContainerRef} className="w-full h-full z-10" />

          {/* Map Overlay Badge */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <span className="px-3.5 py-1.5 rounded-full bg-[#034A7F]/90 backdrop-blur-md text-[#AED2E8] text-[10px] font-mono tracking-wider uppercase border border-[#AED2E8]/30 shadow-md">
              {lang === 'VI' ? `MẠNG LƯỚI BẢO TÀNG TRỌNG ĐIỂM (${filteredMuseums.length} ĐIỂM ĐẾN)` : `KEY MUSEUM NETWORK (${filteredMuseums.length} DESTINATIONS)`}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
