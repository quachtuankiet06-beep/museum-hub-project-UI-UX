import React from 'react';
import { MapPin, Star, Ticket, ArrowRight, Layers } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from './SafeImage';

export default function MuseumCard({ museum, onDetail, onBooking }) {
  const { getTicketsByMuseum } = useMuseum();
  const museumTickets = getTicketsByMuseum ? getTicketsByMuseum(museum.id) : [];
  
  // Lấy giá vé thấp nhất từ danh mục vé độc lập (hoặc fallback)
  const prices = museumTickets.map(t => t.price).filter(p => typeof p === 'number');
  const minPrice = prices.length > 0 ? Math.min(...prices) : (museum.ticketPrices?.[0]?.price || 0);

  const getCategoryBadge = (cat) => {
    switch (cat) {
      case 'war':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'history':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'art':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-blue-50 text-[#1C2024] border-blue-200';
    }
  };

  return (
    <div className="group rounded-2xl bg-white border border-slate-200/90 hover:border-[#1C2024] overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1C2024]/10">
      
      {/* Cover Image với SafeImage */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <SafeImage
          src={museum.coverImage}
          alt={museum.name}
          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
          aspectRatio="h-full w-full"
          category="museum"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex gap-2 z-10">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-md uppercase tracking-wider ${getCategoryBadge(museum.category)}`}>
            {museum.categoryLabel}
          </span>
        </div>

        {/* Rating Bottom Right */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-amber-300 font-bold text-xs z-10">
          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
          <span>{museum.rating}</span>
          <span className="text-xs text-slate-300">({museum.totalReviews})</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 bg-white">
        <div className="flex items-center gap-1.5 text-xs text-[#1C2024] font-semibold mb-1">
          <MapPin className="w-3.5 h-3.5 text-[#1C2024]" />
          <span>{museum.city}</span>
        </div>

        <h3 className="font-bold text-[#213547] text-lg group-hover:text-[#1C2024] transition-colors line-clamp-1 mb-1.5">
          {museum.name}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-3">
          {museum.shortDescription || museum.description}
        </p>

        {/* Highlights Preview */}
        {museum.highlights && museum.highlights.length > 0 && (
          <div className="space-y-1 mb-4 flex-1">
            {museum.highlights.slice(0, 2).map((hl, idx) => (
              <div key={idx} className="text-xs text-slate-600 flex items-start gap-1.5">
                <span className="text-[#1C2024] font-bold">✓</span>
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        )}

        {/* Meta & Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
          <div>
            <span className="block text-xs uppercase tracking-wider text-slate-500 font-medium">Giá vé từ</span>
            <span className="text-xs sm:text-sm font-bold text-[#213547]">
              {minPrice === 0 ? (
                <span className="text-emerald-700">Miễn phí</span>
              ) : (
                `${minPrice.toLocaleString('vi-VN')} đ`
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onDetail(museum.slug || museum.id)}
              className="px-4 py-1.5 rounded-full bg-white hover:bg-[#1C2024]/10 text-[#1C2024] border border-[#1C2024] text-xs font-semibold transition-all cursor-pointer"
            >
              Chi tiết
            </button>
            <button
              onClick={() => onBooking(museum.slug || museum.id)}
              className="px-4 py-1.5 rounded-full bg-[#1C2024] hover:bg-[#0C1014] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              Đặt vé
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
