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
    <div className="group rounded-2xl bg-theme-card border border-theme-border hover:border-theme-accent overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-theme-accent/10">
      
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
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full border backdrop-blur-md uppercase tracking-wider ${getCategoryBadge(museum.category)}`}>
            {museum.categoryLabel}
          </span>
        </div>

        {/* Rating Bottom Right */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-amber-300 font-bold text-xs z-10">
          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
          <span>{museum.rating}</span>
          <span className="text-[10px] text-slate-300">({museum.totalReviews})</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 bg-theme-card">
        <div className="flex items-center gap-1.5 text-xs text-theme-accent font-semibold mb-1">
          <MapPin className="w-3.5 h-3.5 text-theme-accent" />
          <span>{museum.city}</span>
        </div>

        <h3 className="font-serif font-bold text-theme-ink-strong text-lg group-hover:text-theme-accent transition-colors line-clamp-1 mb-1.5">
          {museum.name}
        </h3>

        <p className="text-xs text-theme-muted line-clamp-2 leading-relaxed mb-3">
          {museum.shortDescription || museum.description}
        </p>

        {/* Highlights Preview */}
        {museum.highlights && museum.highlights.length > 0 && (
          <div className="space-y-1 mb-4 flex-1">
            {museum.highlights.slice(0, 2).map((hl, idx) => (
              <div key={idx} className="text-[11px] text-theme-muted flex items-start gap-1.5">
                <span className="text-theme-accent font-bold">✓</span>
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        )}

        {/* Meta & Actions */}
        <div className="pt-3 border-t border-theme-border flex items-center justify-between gap-3 mt-auto">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-theme-muted/70">Giá vé từ</span>
            <span className="text-xs sm:text-sm font-bold text-theme-ink-strong">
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
              className="px-4 py-1.5 rounded-full bg-theme-card hover:bg-theme-accent/10 text-theme-accent border border-theme-accent text-xs font-semibold transition-all cursor-pointer"
            >
              Chi tiết
            </button>
            <button
              onClick={() => onBooking(museum.slug || museum.id)}
              className="px-4 py-1.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              Đặt vé
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
