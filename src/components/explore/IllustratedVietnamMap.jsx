import React, { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

/**
 * IllustratedVietnamMap: An artistic SVG interactive map of Vietnam
 * highlighting key museum destinations and heritage networks.
 */
export default function IllustratedVietnamMap({ museums = [], hoveredMuseumId, onHoverMuseum, navigate, lang = 'VI' }) {
  const [internalHovered, setInternalHovered] = useState(null);
  const activeId = hoveredMuseumId || internalHovered;

  // Normalized visual coordinates on SVG viewbox (0 0 400 680)
  // Approximate S-curve representation for Vietnam geography
  const coordinatesMap = {
    'my-thuat-viet-nam': { x: 172, y: 110, labelAlign: 'left', code: 'VNFAM' },
    'chung-tich-chien-tranh': { x: 185, y: 550, labelAlign: 'right', code: 'WRM' },
    'lich-su-thanh-pho-ho-chi-minh': { x: 198, y: 535, labelAlign: 'right', code: 'HCMHIST' },
    'thanh-pho-ho-chi-minh': { x: 175, y: 565, labelAlign: 'left', code: 'HCMC' },
  };

  // Fallback points for other museums if present
  const getCoords = (m) => {
    if (coordinatesMap[m.id]) return coordinatesMap[m.id];
    if (m.region === 'north') return { x: 180, y: 120, labelAlign: 'left', code: 'HN' };
    if (m.region === 'central') return { x: 235, y: 320, labelAlign: 'right', code: 'CEN' };
    return { x: 190, y: 545, labelAlign: 'right', code: 'SGN' };
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#FAF8F5] select-none p-4 overflow-hidden">
      
      {/* Background Decorative Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="heritage-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1C2024" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heritage-grid)" />
      </svg>

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 400 680"
        className="w-full h-full max-h-[640px] drop-shadow-sm transition-all duration-300"
      >
        <defs>
          {/* Subtle gradient for Vietnam mainland */}
          <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECE7DE" />
            <stop offset="50%" stopColor="#E5DFD3" />
            <stop offset="100%" stopColor="#D8D2C4" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Stylized Vietnam Mainland Coastline (S-Shape Polyline/Path) */}
        <path
          d="M 140 40 
             Q 210 50 220 85 
             Q 210 115 175 125 
             Q 155 145 165 180 
             Q 200 230 235 290 
             Q 265 350 250 420 
             Q 235 480 200 520 
             Q 160 560 180 610 
             Q 150 635 120 620 
             Q 110 590 140 570 
             Q 170 540 180 480 
             Q 185 410 210 350 
             Q 185 280 150 230 
             Q 125 180 120 120 
             Q 100 80 140 40 Z"
          fill="url(#mapGradient)"
          stroke="#C8C2B3"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="transition-all duration-300"
        />

        {/* 2. Paracel and Spratly Islands (Hoàng Sa & Trường Sa representation) */}
        <g opacity="0.6">
          {/* Hoàng Sa */}
          <circle cx="330" cy="280" r="3" fill="#A8A295" />
          <circle cx="338" cy="275" r="2.5" fill="#A8A295" />
          <circle cx="345" cy="286" r="3.5" fill="#A8A295" />
          <text x="330" y="265" fontSize="9" fill="#8C8880" fontFamily="sans-serif" fontWeight="600">QĐ. HOÀNG SA</text>

          {/* Trường Sa */}
          <circle cx="310" cy="480" r="3" fill="#A8A295" />
          <circle cx="325" cy="495" r="3.5" fill="#A8A295" />
          <circle cx="295" cy="510" r="2.5" fill="#A8A295" />
          <circle cx="330" cy="530" r="3" fill="#A8A295" />
          <text x="310" y="465" fontSize="9" fill="#8C8880" fontFamily="sans-serif" fontWeight="600">QĐ. TRƯỜNG SA</text>
        </g>

        {/* 3. Heritage Axis Connection Network (Curved connecting lines between hubs) */}
        <path
          d="M 172 110 Q 240 330 185 550"
          fill="none"
          stroke="#1C2024"
          strokeWidth="2"
          strokeDasharray="5,6"
          opacity="0.45"
        />
        <path
          d="M 185 550 L 198 535 L 175 565 Z"
          fill="none"
          stroke="#1C2024"
          strokeWidth="1.5"
          strokeDasharray="3,3"
          opacity="0.4"
        />

        {/* 4. Museum Nodes / Interactive Pins */}
        {museums.map((m) => {
          const coords = getCoords(m);
          const isSelected = activeId === m.id;

          return (
            <g
              key={m.id}
              className="cursor-pointer transition-all duration-300"
              onMouseEnter={() => {
                setInternalHovered(m.id);
                if (onHoverMuseum) onHoverMuseum(m.id);
              }}
              onMouseLeave={() => {
                setInternalHovered(null);
                if (onHoverMuseum) onHoverMuseum(null);
              }}
              onClick={() => {
                if (navigate) {
                  navigate(`museum-detail?slug=${m.slug || m.id}`);
                } else {
                  window.location.hash = `#/museum-detail?slug=${m.slug || m.id}`;
                }
              }}
            >
              {/* Outer Pulse Ring when hovered */}
              {isSelected && (
                <circle
                  cx={coords.x}
                  cy={coords.y}
                  r="22"
                  fill="none"
                  stroke="#1C2024"
                  strokeWidth="2"
                  opacity="0.3"
                  className="animate-ping"
                />
              )}

              {/* Node Outer Halo */}
              <circle
                cx={coords.x}
                cy={coords.y}
                r={isSelected ? "14" : "10"}
                fill={isSelected ? "#1C2024" : "#FAF8F5"}
                stroke="#1C2024"
                strokeWidth={isSelected ? "3" : "2"}
                className="transition-all duration-300"
              />

              {/* Node Center Core */}
              <circle
                cx={coords.x}
                cy={coords.y}
                r={isSelected ? "5" : "4"}
                fill={isSelected ? "#FAF8F5" : "#1C2024"}
                className="transition-all duration-300"
              />

              {/* Museum Identifier Code Label */}
              <text
                x={coords.labelAlign === 'right' ? coords.x + 18 : coords.x - 18}
                y={coords.y + 4}
                textAnchor={coords.labelAlign === 'right' ? 'start' : 'end'}
                fontSize="11"
                fontFamily="sans-serif"
                fontWeight="700"
                fill={isSelected ? "#1C2024" : "#4A463F"}
                className="transition-colors duration-200 pointer-events-none"
              >
                {coords.code}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Tooltip Card when hovering a Museum */}
      {activeId && (() => {
        const target = museums.find((m) => m.id === activeId);
        if (!target) return null;

        return (
          <div className="absolute bottom-6 inset-x-6 sm:inset-x-auto sm:right-6 sm:max-w-xs bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#1C2024]/20 shadow-xl z-30 transition-all duration-300 animate-fadeIn">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#1C2024] font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#1C2024]" />
              <span>{target.regionLabel} • {target.city}</span>
            </div>
            <h4 className="font-serif font-bold text-sm text-[#242424] mt-1 line-clamp-1">
              {lang === 'VI' ? target.name : target.nameEn}
            </h4>
            <div className="text-[11px] text-[#6F6B64] font-mono mt-0.5">
              {target.totalArtifacts?.toLocaleString()} {lang === 'VI' ? 'hiện vật số hóa' : 'artifacts'}
            </div>
            <button
              onClick={() => {
                if (navigate) {
                  navigate(`museum-detail?slug=${target.slug || target.id}`);
                } else {
                  window.location.hash = `#/museum-detail?slug=${target.slug || target.id}`;
                }
              }}
              className="mt-3 w-full py-1.5 px-3 rounded-full bg-[#1C2024] hover:bg-black text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            >
              <span>{lang === 'VI' ? 'Xem chi tiết' : 'View details'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        );
      })()}

      {/* Map Legend */}
      <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-xs px-3 py-2 rounded-xl border border-[#E2DED5] text-[10px] font-mono text-[#6F6B64] space-y-1 pointer-events-none hidden sm:block">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1C2024]" />
          <span>Điểm đến bảo tàng trọng điểm</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 border-t-2 border-dashed border-[#1C2024]" />
          <span>Trục kết nối di sản quốc gia</span>
        </div>
      </div>

    </div>
  );
}

