import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  Compass,
  RotateCcw,
  Layers,
  Navigation,
  ArrowRight,
  Ticket,
  Clock,
  Building2,
  ArrowLeft,
  ExternalLink,
  Satellite,
  Map as MapIcon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SafeImage from './SafeImage';
import { VIETNAM_PROVINCES, VIETNAM_CENTERS } from '../data/vietnamMapPaths';

// Dữ liệu vị trí & địa chỉ chuẩn xác của 4 bảo tàng trọng tâm
const MUSEUM_LOCATIONS = [
  {
    id: 'chung-tich-chien-tranh',
    shortName: 'Chứng tích Chiến tranh',
    fullName: 'Bảo tàng Chứng tích Chiến tranh',
    address: 'Số 28 Võ Văn Tần, Phường Xuân Hòa (trước đây là Phường 6, Quận 3), Thành phố Hồ Chí Minh',
    mapQuery: 'Bảo tàng Chứng tích Chiến tranh, 28 Võ Văn Tần, Quận 3, Thành phố Hồ Chí Minh',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 3 (P. Xuân Hòa)',
    gps: '10.7795° N, 106.6921° E',
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.45)',
    badge: 'Chứng tích & Hòa bình',
    // Tọa độ chuẩn trên bản đồ 3D Việt Nam (%)
    vnPos: { x: 50.8, y: 81.5 },
    labelSide: 'left',
    // Tọa độ trên bản đồ 3D cụm TP.HCM (%)
    hcmPos: { x: 24, y: 45 },
    streetHint: 'Đường Võ Văn Tần',
    buildingHeight: 34,
  },
  {
    id: 'my-thuat-viet-nam',
    shortName: 'Mỹ thuật Việt Nam',
    fullName: 'Bảo tàng Mỹ thuật Việt Nam (Cấp Quốc gia)',
    address: '66 Nguyễn Thái Học, phường Ba Đình, thành phố Hà Nội',
    mapQuery: 'Bảo tàng Mỹ thuật Việt Nam, 66 Nguyễn Thái Học, Ba Đình, Hà Nội',
    city: 'Hà Nội',
    district: 'Q. Ba Đình',
    gps: '21.0306° N, 105.8371° E',
    color: '#E2B657',
    glow: 'rgba(226, 182, 87, 0.5)',
    badge: 'Mỹ thuật & Điêu khắc',
    vnPos: { x: 48.4, y: 19.8 },
    labelSide: 'top',
    hcmPos: null, // Thuộc khu vực Hà Nội
    streetHint: 'Đường Nguyễn Thái Học',
    buildingHeight: 40,
  },
  {
    id: 'lich-su-thanh-pho-ho-chi-minh',
    shortName: 'Lịch sử TP.HCM',
    fullName: 'Bảo tàng Lịch sử Thành phố Hồ Chí Minh',
    address: 'Số 2 Nguyễn Bỉnh Khiêm, Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh',
    mapQuery: 'Bảo tàng Lịch sử Thành phố Hồ Chí Minh, 2 Nguyễn Bỉnh Khiêm, Quận 1, Thành phố Hồ Chí Minh',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 1 (P. Bến Nghé)',
    gps: '10.7880° N, 106.7047° E',
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.45)',
    badge: 'Lịch sử & Khảo cổ',
    vnPos: { x: 58.0, y: 80.0 },
    labelSide: 'right',
    hcmPos: { x: 76, y: 26 },
    streetHint: 'Đường Nguyễn Bỉnh Khiêm',
    buildingHeight: 36,
  },
  {
    id: 'thanh-pho-ho-chi-minh',
    shortName: 'Bảo tàng TP.HCM',
    fullName: 'Bảo tàng Thành phố Hồ Chí Minh',
    address: 'Số 65 Lý Tự Trọng, Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh',
    mapQuery: 'Bảo tàng Thành phố Hồ Chí Minh, 65 Lý Tự Trọng, Quận 1, Thành phố Hồ Chí Minh',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 1 (P. Bến Nghé)',
    gps: '10.7760° N, 106.6996° E',
    color: '#0EA5E9',
    glow: 'rgba(14, 165, 233, 0.45)',
    badge: 'Lịch sử & Kiến trúc',
    vnPos: { x: 54.8, y: 86.0 },
    labelSide: 'bottom',
    hcmPos: { x: 54, y: 69 },
    streetHint: 'Đường Lý Tự Trọng',
    buildingHeight: 38,
  },
];

export default function Museum3DMap({ museums = [], navigate }) {
  const { isLight } = useTheme();
  const [viewMode, setViewMode] = useState('vietnam'); // 'vietnam' | 'hcm' | 'google'
  const [selectedId, setSelectedId] = useState('chung-tich-chien-tranh');
  const [hoveredId, setHoveredId] = useState(null);
  const [googleMapType, setGoogleMapType] = useState('m'); // 'm' (street) | 'k' (satellite)
  const [isZooming, setIsZooming] = useState(false);
  const [iframeResizeKey, setIframeResizeKey] = useState(0);

  // Tự động vẽ lại iframe Google Maps khi đổi kích thước màn hình / xoay ngang dọc trên mobile
  useEffect(() => {
    if (viewMode !== 'google') return;
    let timer;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIframeResizeKey((k) => k + 1);
      }, 280);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [viewMode]);

  // Góc xoay 3D tương tác (pitch = rotateX, yaw = rotateZ)
  const [tilt, setTilt] = useState({ x: 52, z: -12 });
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  // Kết hợp dữ liệu từ MuseumContext với thông tin tọa độ/địa chỉ chuẩn
  const enrichedMuseums = MUSEUM_LOCATIONS.map((loc) => {
    const found = museums.find((m) => m.id === loc.id) || {};
    return {
      ...found,
      ...loc,
      coverImage: found.coverImage || '/museum-entrance.jpg',
      shortDescription:
        found.shortDescription ||
        'Điểm đến di sản tiêu biểu lưu giữ giá trị lịch sử, văn hóa và nghệ thuật đặc sắc của Việt Nam.',
      openHours: found.openHours || '07:30 – 17:30 (Mở cửa hàng ngày)',
      slug: found.slug || loc.id,
    };
  });

  const activeMuseum =
    enrichedMuseums.find((m) => m.id === selectedId) || enrichedMuseums[0];

  // Khi nhấn vào 1 bảo tàng: thực hiện hiệu ứng zoom 3D rồi phóng thẳng tới bản đồ Google Maps chi tiết
  const handleSelectMuseum = (museum) => {
    setSelectedId(museum.id);
    if (viewMode === 'google') {
      return; // Đã ở chế độ Google Map -> chuyển ngay địa điểm mới
    }
    setIsZooming(true);
    setTimeout(() => {
      setViewMode('google');
      setIsZooming(false);
    }, 340);
  };

  // Xử lý kéo chuột xoay bản đồ 3D
  const handleMouseDown = (e) => {
    if (e.target.closest('button')) return;
    isDragging.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastMouse.current.x;
    const dy = e.clientY - lastMouse.current.y;
    lastMouse.current = { x: e.clientX, y: e.clientY };

    setTilt((prev) => ({
      x: Math.max(20, Math.min(68, prev.x - dy * 0.35)),
      z: Math.max(-45, Math.min(45, prev.z + dx * 0.35)),
    }));
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const displayedPins =
    viewMode === 'vietnam'
      ? enrichedMuseums
      : enrichedMuseums.filter((m) => m.hcmPos !== null);

  return (
    <div
      className={`rounded-3xl overflow-hidden border transition-all duration-300 shadow-xl ${
        isLight
          ? 'bg-[#FAF8F4] border-[#D8CEBA] text-stone-900'
          : 'bg-[#181715] border-[#38342E] text-[#F5F0E6]'
      }`}
    >
      {/* Header Bar */}
      <div
        className={`px-5 py-4 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
          isLight
            ? 'bg-white/90 border-[#E5DEC9]'
            : 'bg-[#22201D]/90 border-[#38342E]'
        }`}
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#E2B755] text-stone-950 flex items-center justify-center shadow-sm shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-black text-sm sm:text-base uppercase tracking-wider flex flex-wrap items-center gap-2">
              <span>Bản Đồ 3D Phân Bố Bảo Tàng</span>
              <span className="shrink-0 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E2B755]/20 text-[#B8860B] dark:text-[#E2B657] border border-[#E2B755]/40">
                4 Điểm Trọng Tâm
              </span>
            </h3>
            <p className="text-xs opacity-70">
              {viewMode === 'google'
                ? `Đang phóng to Google Maps tại ${activeMuseum.fullName}`
                : 'Kéo chuột xoay 3D • Nhấp vào bảo tàng để phóng to trực tiếp kiểu Google Maps'}
            </p>
          </div>
        </div>

        {/* Controls: View Mode & Camera Angle */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className={`inline-flex p-1 rounded-full border ${
              isLight
                ? 'bg-stone-100 border-stone-200'
                : 'bg-[#141311] border-[#38342E]'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setViewMode('vietnam');
                setTilt({ x: 52, z: -12 });
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'vietnam'
                  ? 'bg-[#E2B755] text-stone-950 shadow-sm'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D Việt Nam</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('google')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'google'
                  ? 'bg-[#E2B755] text-stone-950 shadow-sm'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Chi tiết Google Maps</span>
            </button>
          </div>

          {viewMode === 'google' && (
            <button
              type="button"
              onClick={() =>
                setGoogleMapType((prev) => (prev === 'm' ? 'k' : 'm'))
              }
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                isLight
                  ? 'bg-white hover:bg-stone-100 border-stone-300 text-stone-800'
                  : 'bg-[#2A2723] hover:bg-[#332F2A] border-[#454038] text-[#E6DFD3]'
              }`}
              title="Chuyển chế độ Đường phố / Vệ tinh"
            >
              <Satellite className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{googleMapType === 'm' ? 'Xem Vệ tinh' : 'Xem Đường phố'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content: 3D Map Viewport + Museum Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT: 3D Interactive Stage OR Zoomed Google Maps (7 cols) */}
        {viewMode === 'google' ? (
          <div className="lg:col-span-7 relative w-full h-[400px] sm:h-[460px] md:h-[520px] bg-stone-200 overflow-hidden">
            {/* Google Maps Zoomed Embed */}
            <iframe
              key={`${activeMuseum.id}-${googleMapType}-${iframeResizeKey}`}
              title={`Bản đồ Google Maps - ${activeMuseum.fullName}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                activeMuseum.mapQuery
              )}&t=${googleMapType}&z=17&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              className="absolute inset-0 block w-full h-full min-w-full min-h-full border-0"
              style={{ width: '100%', height: '100%' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Top Floating Navigation Bar inside Google Maps */}
            <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <button
                type="button"
                onClick={() => setViewMode('vietnam')}
                className="pointer-events-auto px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/95 hover:bg-white text-stone-950 font-bold text-[11px] sm:text-xs whitespace-nowrap shadow-lg border border-stone-200 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Toàn cảnh 3D</span>
                <span className="hidden sm:inline">Toàn cảnh 3D Việt Nam</span>
              </button>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  activeMuseum.mapQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 font-black text-[11px] sm:text-xs whitespace-nowrap shadow-lg flex items-center gap-1.5 transition-all active:scale-95"
              >
                <span className="sm:hidden">Google Maps</span>
                <span className="hidden sm:inline">Mở Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            {/* Quick Bottom Museum Switcher Pills */}
            <div className="absolute bottom-3 inset-x-3 z-20 flex flex-wrap items-center justify-center gap-1.5 pointer-events-none">
              {enrichedMuseums.map((m) => {
                const isSelected = selectedId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMuseum(m)}
                    className={`pointer-events-auto px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1.5 shadow-md ${
                      isSelected
                        ? 'bg-[#E2B755] text-stone-950 border-white scale-105'
                        : 'bg-white/95 hover:bg-white text-stone-900 border-stone-300'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: m.color }}
                    />
                    <span>{m.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`lg:col-span-7 relative h-[440px] sm:h-[460px] md:h-[520px] overflow-hidden select-none cursor-grab active:cursor-grabbing flex items-center justify-center ${
            isLight
              ? 'bg-[radial-gradient(circle_at_50%_45%,#FFFDF9_0%,#F2ECE0_65%,#E6DEC8_100%)]'
              : 'bg-[radial-gradient(circle_at_50%_45%,#2A2722_0%,#1A1815_65%,#11100E_100%)]'
          }`}
        >
          {/* Ambient Coordinate HUD Overlay */}
          <div className="absolute top-3.5 left-4 z-20 pointer-events-none flex flex-col gap-1">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-bold border backdrop-blur-md ${
                isLight
                  ? 'bg-white/80 border-stone-300 text-stone-700'
                  : 'bg-black/50 border-white/15 text-[#E2B657]'
              }`}
            >
              {viewMode === 'vietnam'
                ? '3D HERITAGE TERRAIN • VIỆT NAM'
                : '3D URBAN DISTRICT • TRUNG TÂM TP.HCM'}
            </span>
          </div>

          {/* Isolated 3D Perspective Wrapper so 3D slab never overlaps 2D HUD/pills on iOS WebKit */}
          <div
            className="relative z-10 flex items-center justify-center"
            style={{ perspective: '1150px' }}
          >
          {/* 3D Rotatable Map Board */}
          <div
            className={`relative -mt-20 sm:mt-0 w-[250px] h-[250px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] transition-all ease-out ${
              isZooming ? 'duration-300 scale-150 opacity-0' : 'duration-150 scale-100 opacity-100'
            }`}
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.x}deg) rotateZ(${tilt.z}deg)`,
            }}
          >
            {/* Base 3D Extruded Pedestal Slab */}
            <div
              className={`absolute inset-0 rounded-3xl border-2 transition-colors ${
                isLight
                  ? 'bg-[#EAE2D0] border-[#D4C7AE] shadow-[0_30px_60px_rgba(60,45,20,0.28)]'
                  : 'bg-[#211F1B] border-[#3F3A32] shadow-[0_30px_70px_rgba(0,0,0,0.75)]'
              }`}
              style={{
                transform: 'translateZ(-18px)',
              }}
            />

            {/* Main Top Surface of 3D Map */}
            <div
              className={`absolute inset-0 rounded-3xl border overflow-hidden ${
                isLight
                  ? 'bg-gradient-to-br from-[#FBF8F1] via-[#F4EEE0] to-[#EAE1CD] border-[#D8CCB4]'
                  : 'bg-gradient-to-br from-[#282520] via-[#1F1D19] to-[#171512] border-[#443E35]'
              }`}
              style={{
                transform: 'translateZ(0px)',
                boxShadow: isLight
                  ? 'inset 0 0 30px rgba(180,140,60,0.1)'
                  : 'inset 0 0 40px rgba(226,182,87,0.08)',
              }}
            >
              {/* 3D Topographic Grid Lines */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  backgroundImage: isLight
                    ? 'linear-gradient(to right, #C8BCA4 1px, transparent 1px), linear-gradient(to bottom, #C8BCA4 1px, transparent 1px)'
                    : 'linear-gradient(to right, #4A4338 1px, transparent 1px), linear-gradient(to bottom, #4A4338 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />

              {/* SVG 3D RELIEF MAP OF VIETNAM (CHÍNH XÁC 63 TỈNH THÀNH) */}
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full pointer-events-none"
              >
                  <defs>
                    <linearGradient
                      id="vnLand3D"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor={isLight ? '#EADBBF' : '#40392E'}
                      />
                      <stop
                        offset="100%"
                        stopColor={isLight ? '#D4BFA0' : '#2C261F'}
                      />
                    </linearGradient>
                  </defs>

                  {/* Extruded Shadow Layer (3D Depth Illusion) */}
                  <g transform="translate(4, 6)" opacity="0.65">
                    {VIETNAM_PROVINCES.map((prov) => (
                      <path
                        key={`shadow-${prov.id}`}
                        d={prov.d}
                        fill={isLight ? '#B4A07E' : '#0B0A09'}
                      />
                    ))}
                  </g>

                  {/* Main Vietnam 63 Provinces Layer (Màu sắc phân vùng bản đồ trực quan) */}
                  <g>
                    {VIETNAM_PROVINCES.map((prov, idx) => {
                      const isHN = prov.id === 'vn-318';
                      const isHCM = prov.id === 'vn-hc';
                      const darkPalette = [
                        '#1F5E4B', // Ngọc lục bảo
                        '#1D566E', // Xanh lam biển
                        '#5E5024', // Vàng đất di sản
                        '#2B6342', // Xanh rừng
                        '#6E3F2C', // Đỏ đất nung
                        '#324B6E', // Xanh chàm
                      ];
                      const lightPalette = [
                        '#BCE2CC', // Xanh ngọc nhạt
                        '#B9DCEE', // Xanh trời dịu
                        '#F3DFB4', // Vàng cát
                        '#CEE4BA', // Xanh cốm
                        '#F1CBB8', // Hồng đất nung
                        '#D1D6EE', // Tím lam nhạt
                      ];
                      const fill = isHN
                        ? '#E2B657'
                        : isHCM
                          ? '#F59E0B'
                          : (isLight ? lightPalette : darkPalette)[idx % 6];

                      return (
                        <path
                          key={prov.id}
                          d={prov.d}
                          fill={fill}
                          stroke={
                            isHN || isHCM
                              ? '#FFFFFF'
                              : isLight
                                ? '#9C8763'
                                : '#1B1916'
                          }
                          strokeWidth={isHN || isHCM ? '1.3' : '0.65'}
                          strokeLinejoin="round"
                        />
                      );
                    })}
                  </g>

                  {/* Hệ thống Đảo & Quần đảo Việt Nam (Biển Đông & Vịnh Thái Lan) */}
                  <g opacity="0.9">
                    {/* Quần đảo Hoàng Sa */}
                    <circle cx="322" cy="196" r="2.8" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="332" cy="192" r="2.2" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="328" cy="203" r="2.5" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text
                      x="300"
                      y="182"
                      fontSize="8"
                      fontWeight="800"
                      fill={isLight ? '#78623C' : '#D5C9B6'}
                    >
                      QĐ. HOÀNG SA
                    </text>

                    {/* Quần đảo Trường Sa */}
                    <circle cx="316" cy="318" r="2.8" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="328" cy="328" r="3" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="306" cy="332" r="2.2" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text
                      x="295"
                      y="305"
                      fontSize="8"
                      fontWeight="800"
                      fill={isLight ? '#78623C' : '#D5C9B6'}
                    >
                      QĐ. TRƯỜNG SA
                    </text>

                    {/* Đảo Cô Tô (Quảng Ninh) */}
                    <circle cx="246" cy="86" r="1.7" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="249" cy="84" r="1.1" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="253" y="86" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Cô Tô
                    </text>

                    {/* Đảo Cát Bà (Hải Phòng) */}
                    <circle cx="229" cy="92" r="1.8" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="233" y="95" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Cát Bà
                    </text>

                    {/* Đảo Bạch Long Vĩ (Hải Phòng) */}
                    <circle cx="248" cy="108" r="1.9" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="252" y="110" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Bạch Long Vĩ
                    </text>

                    {/* Đảo Cồn Cỏ (Quảng Trị) */}
                    <circle cx="242" cy="180" r="1.6" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="246" y="182" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Cồn Cỏ
                    </text>

                    {/* Cù Lao Chàm (Quảng Nam) */}
                    <circle cx="266" cy="204" r="1.7" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="270" y="206" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Cù Lao Chàm
                    </text>

                    {/* Đảo Lý Sơn (Quảng Ngãi) */}
                    <circle cx="280" cy="223" r="1.9" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="284" y="225" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Lý Sơn
                    </text>

                    {/* Đảo Phú Quý (Bình Thuận) */}
                    <circle cx="277" cy="336" r="2.0" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="281" y="338" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Phú Quý
                    </text>

                    {/* Quần đảo Côn Đảo (Bà Rịa - Vũng Tàu) */}
                    <circle cx="236" cy="374" r="2.4" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="240" cy="371" r="1.3" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="233" cy="378" r="1.2" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="244" y="376" fontSize="5.8" fontWeight="700" fill={isLight ? '#78623C' : '#E2B657'}>
                      Côn Đảo
                    </text>

                    {/* Đảo Hòn Khoai (Cà Mau) */}
                    <circle cx="183" cy="383" r="1.7" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="187" y="386" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Hòn Khoai
                    </text>

                    {/* Đảo Phú Quốc (Kiên Giang - đã có hình khối đảo trong vn-kg) */}
                    <text x="128" y="350" fontSize="5.6" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Phú Quốc
                    </text>

                    {/* Quần đảo Thổ Chu (Kiên Giang) */}
                    <circle cx="140" cy="366" r="1.6" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <circle cx="143" cy="369" r="1.1" fill={isLight ? '#9C7A40' : '#E2B657'} />
                    <text x="112" y="368" fontSize="5.4" fontWeight="600" fill={isLight ? '#78623C' : '#C7BBA8'}>
                      Thổ Chu
                    </text>
                  </g>

                  {/* Glowing Heritage Route connecting Hà Nội -> TP.HCM */}
                  <path
                    d={`M ${VIETNAM_CENTERS.hanoi.x} ${VIETNAM_CENTERS.hanoi.y} Q 285 205 ${VIETNAM_CENTERS.hcmc.x} ${VIETNAM_CENTERS.hcmc.y}`}
                    fill="none"
                    stroke="#E2B657"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                    opacity="0.9"
                  />

                  {/* City Labels (Placed cleanly away from pins) */}
                  <text
                    x="108"
                    y="82"
                    fontSize="10.5"
                    fontWeight="900"
                    fill={isLight ? '#3E3220' : '#F5F0E6'}
                  >
                    HÀ NỘI
                  </text>
                  <text
                    x="82"
                    y="322"
                    fontSize="10.5"
                    fontWeight="900"
                    fill={isLight ? '#3E3220' : '#F5F0E6'}
                  >
                    TP. HỒ CHÍ MINH
                  </text>
                </svg>
            </div>

            {/* ============================================================= */}
            {/* 3D EXTRUDED ARCHITECTURAL PINS (ALWAYS STANDING UPRIGHT IN 3D) */}
            {/* ============================================================= */}
            {enrichedMuseums.map((m) => {
              const pos = m.vnPos;
              if (!pos) return null;
              const isSelected = selectedId === m.id;
              const isHovered = hoveredId === m.id;
              const active = isSelected || isHovered;

              return (
                <div
                  key={m.id}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transformStyle: 'preserve-3d',
                    zIndex: isSelected ? 45 : isHovered ? 40 : 25,
                  }}
                  className="absolute w-0 h-0"
                >
                  {/* Radar Pulse Ring flat on the map floor centered at exact (0,0) */}
                  <div
                    className={`w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-all duration-500 ${
                      active ? 'scale-150 opacity-95' : 'scale-100 opacity-65'
                    }`}
                    style={{
                      background: `radial-gradient(circle, ${m.glow} 0%, transparent 70%)`,
                      border: `1.5px solid ${m.color}`,
                    }}
                  />

                  {/* 3D Upright Standing Marker pivoted around its bottom tip (50% 100%) */}
                  <button
                    type="button"
                    onClick={() => handleSelectMuseum(m)}
                    onMouseEnter={() => setHoveredId(m.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-label={m.shortName}
                    title={m.shortName}
                    className="group absolute bottom-0 left-0 cursor-pointer focus:outline-none flex flex-col items-center"
                    style={{
                      transformOrigin: '50% 100%',
                      transform: `translate(-50%, 0%) rotateZ(${-tilt.z}deg) rotateX(${-tilt.x}deg) ${
                        active ? 'scale(1.12)' : 'scale(1)'
                      }`,
                      transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {/* Floating Label Card (Ẩn trên mobile để tránh bị che chữ, giữ nguyên từ md trở lên) */}
                    <div
                      className={`hidden md:flex px-2 py-0.5 rounded-lg text-[10px] font-bold whitespace-nowrap shadow-lg border transition-all items-center gap-1.5 ${
                        viewMode === 'vietnam'
                          ? m.labelSide === 'left'
                            ? 'absolute right-full mr-2 bottom-3'
                            : m.labelSide === 'right'
                              ? 'absolute left-full ml-2 bottom-3'
                              : m.labelSide === 'bottom'
                                ? 'absolute left-1/2 -translate-x-1/2 top-full mt-1.5'
                                : 'mb-1'
                          : 'mb-1'
                      } ${
                        isSelected
                          ? 'bg-[#E2B755] text-stone-950 border-white shadow-xl z-50'
                          : isLight
                            ? 'bg-white/95 text-stone-900 border-stone-300 group-hover:bg-white'
                            : 'bg-[#25221E]/95 text-[#F5F0E6] border-[#4A4338] group-hover:border-[#E2B657]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span>{m.shortName}</span>
                    </div>

                    {/* 3D Pin Head + Stem + Exact Ground Tip */}
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
                      style={{
                        backgroundColor: m.color,
                        boxShadow: `0 6px 14px ${m.glow}`,
                      }}
                    >
                      <MapPin className="w-3 h-3 text-white" />
                    </div>
                    <div
                      className="w-0.5"
                      style={{
                        height: `${m.buildingHeight * 0.38}px`,
                        backgroundColor: m.color,
                      }}
                    />
                    <div
                      className="w-2 h-2 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: m.color }}
                    />
                  </button>
                </div>
              );
            })}
          </div>
          </div>

          {/* Quick Bottom Museum Selector Pills inside 3D Viewport */}
          <div className="absolute bottom-3 inset-x-3 z-30 flex flex-wrap items-center justify-center gap-1.5">
            {enrichedMuseums.map((m) => {
              const isSelected = selectedId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMuseum(m)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1.5 backdrop-blur-md ${
                    isSelected
                      ? 'bg-[#E2B755] text-stone-950 border-[#E2B755] shadow-md'
                      : isLight
                        ? 'bg-white/85 hover:bg-white text-stone-800 border-stone-300'
                        : 'bg-black/65 hover:bg-black/85 text-[#E6DFD3] border-white/15'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: m.color }}
                  />
                  <span>{m.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
        )}

        {/* RIGHT: Active Museum Information Card (5 cols) */}
        <div
          className={`lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l ${
            isLight
              ? 'bg-white border-[#E5DEC9]'
              : 'bg-[#1F1D1A] border-[#38342E]'
          }`}
        >
          <div className="space-y-4">
            {/* Museum Photo */}
            <div className="relative h-44 sm:h-48 rounded-2xl overflow-hidden border border-black/10 shadow-sm">
              <SafeImage
                src={activeMuseum.coverImage}
                alt={activeMuseum.fullName}
                className="w-full h-full object-cover"
                aspectRatio="auto"
                category="museum"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-sm"
                  style={{ backgroundColor: activeMuseum.color }}
                >
                  {activeMuseum.badge}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[11px] font-mono opacity-85 block">
                  📍 {activeMuseum.city} • {activeMuseum.district}
                </span>
                <h4 className="font-black text-base sm:text-lg leading-snug">
                  {activeMuseum.fullName}
                </h4>
              </div>
            </div>

            {/* Address & GPS Box */}
            <div
              className={`p-3.5 rounded-2xl border space-y-2 ${
                isLight
                  ? 'bg-[#FAF6EC] border-[#E5D7B7]'
                  : 'bg-[#272420] border-[#3E3932]'
              }`}
            >
              <div className="flex items-start gap-2.5 text-xs">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold uppercase tracking-wider text-[10px] opacity-65 block">
                    Địa chỉ chính thức
                  </span>
                  <p className="font-semibold leading-relaxed mt-0.5">
                    {activeMuseum.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10 text-[11px]">
                <span className="flex items-center gap-1.5 opacity-80">
                  <Navigation className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span className="font-mono">{activeMuseum.gps}</span>
                </span>
                <span className="flex items-center gap-1.5 opacity-80">
                  <Clock className="w-3.5 h-3.5 text-[#D9A441]" />
                  <span>{activeMuseum.openHours}</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm opacity-80 leading-relaxed line-clamp-3">
              {activeMuseum.shortDescription}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-5 mt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                navigate && navigate(`museum-detail?slug=${activeMuseum.slug}`)
              }
              className="flex-1 py-2.5 px-4 rounded-full bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Xem Chi Tiết</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => navigate && navigate('booking')}
              className={`py-2.5 px-4 rounded-full font-bold text-xs uppercase tracking-wider border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                isLight
                  ? 'border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-900'
                  : 'border-[#4A4338] bg-[#2B2823] hover:bg-[#35312B] text-[#F5F0E6]'
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Đặt Vé</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
