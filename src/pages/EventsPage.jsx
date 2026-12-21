import React, { useState } from 'react';
import { Calendar, MapPin, Ticket, Clock, Newspaper, ArrowRight, ExternalLink } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import SafeImage from '../components/SafeImage';

export default function EventsPage({ navigate }) {
  const { events, news } = useMuseum();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEvents = events.filter(e => {
    if (activeCategory === 'all') return true;
    return e.category === activeCategory;
  });

  const categories = [
    { id: 'all', label: 'Tất Cả Sự Kiện' },
    { id: 'exhibition', label: 'Triển Lãm Chuyên Đề' },
    { id: 'workshop', label: 'Workshop & Sáng Tạo' },
    { id: 'talk', label: 'Tọa Đàm Lịch Sử' },
    { id: 'tour', label: 'Tour Trải Nghiệm' },
  ];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-theme-accent uppercase tracking-widest block mb-2">Hoạt Động & Tin Tức</span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-theme-ink-strong">Sự Kiện & Tin Tức Di Sản</h1>
        <p className="text-sm sm:text-base text-theme-muted mt-3">
          Cập nhật lịch triển lãm chuyên đề, các workshop nghệ thuật truyền thống và bản tin hoạt động bảo tàng trên cả nước.
        </p>
      </div>

      {/* Events Section */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === c.id
                    ? 'bg-theme-accent text-white font-semibold shadow-sm'
                    : 'bg-theme-card text-theme-ink border border-theme-border hover:bg-theme-surface-soft'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-theme-muted self-start sm:self-auto font-medium">
            {filteredEvents.length} sự kiện khả dụng
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map(e => {
            const evDate = new Date(e.startDate);
            return (
              <div
                key={e.id}
                className="rounded-3xl bg-theme-card border border-theme-border hover:border-theme-accent/50 p-6 md:p-5 xl:p-6 flex flex-col sm:flex-row md:flex-col xl:flex-row gap-6 md:gap-4 xl:gap-6 transition-all hover:shadow-lg group overflow-hidden"
              >
                <div className="w-full sm:w-48 md:w-full xl:w-48 h-40 md:h-48 xl:h-40 rounded-2xl overflow-hidden flex-shrink-0 bg-theme-surface relative">
                  <SafeImage
                    src={e.coverImage}
                    alt={e.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    aspectRatio="auto"
                    category="event"
                  />
                  <div className="absolute top-2.5 right-2.5 px-3 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-stone-200/90 text-center shadow-md z-10 select-none min-w-[52px]">
                    <span className="text-sm font-black text-stone-950 block leading-none">{evDate.getDate()}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 block mt-0.5">Thg {evDate.getMonth() + 1}</span>
                  </div>
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold text-theme-ink-strong uppercase tracking-wider truncate">
                        {e.categoryLabel}
                      </span>
                      <span className={`shrink-0 whitespace-nowrap text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        e.status === 'ongoing' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-sky-50 text-sky-700 border border-sky-200'
                      }`}>
                        {e.status === 'ongoing' ? 'Đang diễn ra' : 'Sắp diễn ra'}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-theme-ink-strong group-hover:text-theme-ink-strong transition-colors mb-2">
                      {e.title}
                    </h3>

                    <p className="text-xs text-theme-muted line-clamp-2 leading-relaxed mb-4">
                      {e.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-theme-border flex items-center justify-between gap-2 text-xs">
                    <span className="text-theme-muted truncate min-w-0">📍 {e.location}</span>
                    <button
                      onClick={() => navigate('booking')}
                      className="shrink-0 whitespace-nowrap text-theme-ink-strong font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Tham gia</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* News & Heritage Stories Section */}
      <div className="space-y-8 pt-6 border-t border-theme-border">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-theme-ink-strong" />
          <h2 className="font-serif font-bold text-2xl text-theme-ink-strong">Tin Tức & Tiêu Điểm Di Sản</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map(item => (
            <div
              key={item.id}
              className="rounded-3xl bg-theme-card border border-theme-border overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-44 overflow-hidden bg-theme-surface">
                <SafeImage
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  aspectRatio="auto"
                  category="news"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-[10px] font-bold text-theme-ink-strong uppercase tracking-wider mb-1 block">
                  {item.categoryLabel} • {new Date(item.publishedAt).toLocaleDateString('vi-VN')}
                </span>
                <h4 className="font-serif font-bold text-base text-theme-ink-strong mb-2 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-theme-muted line-clamp-3 leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <div className="mt-auto text-[11px] text-theme-muted pt-3 border-t border-theme-border flex items-center justify-between">
                  <span>Bởi: {item.author}</span>
                  <span>{item.viewCount} lượt đọc</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
