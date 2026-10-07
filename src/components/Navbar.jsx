import React, { useState, useEffect } from 'react';
import { Landmark, Heart, Ticket, Menu, X, Search, Globe, User } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Navbar({ currentRoute, navigate }) {
  const { favorites, showToast } = useMuseum();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('VI');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'museums', label: 'Bảo tàng' },
    { id: 'explore', label: 'Khám phá' },
    { id: 'timeline', label: 'Trục thời gian' },
    { id: 'booking', label: 'Đặt vé' },
    { id: 'education', label: 'Học tập' },
    { id: 'events', label: 'Sự kiện' },
    { id: 'about', label: 'Giới thiệu' },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-[#E2DED5] ${
          scrolled ? 'py-2 shadow-sm' : 'py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Left: Brand Logo in Rectangular Border (Chuẩn Ảnh 1) */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 p-2 rounded-xl border border-[#034A7F]/30 bg-white hover:border-[#034A7F] transition-all text-left shadow-sm group"
          >
            <div className="w-10 h-10 rounded-lg bg-[#034A7F] flex items-center justify-center text-white shadow-sm font-bold flex-shrink-0">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-serif font-bold text-base tracking-wider text-[#034A7F] block uppercase leading-tight">
                BẢO TÀNG VIỆT NAM
              </span>
              <span className="text-[10px] tracking-widest text-[#42729A] uppercase font-medium block">
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout (Chuẩn Ảnh 1) */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Language & Action Buttons */}
            <div className="flex items-center gap-3 text-xs">
              {/* Language Switcher */}
              <div className="flex items-center gap-1 text-[#353535] font-semibold text-[11px] pr-2 border-r border-[#E2DED5]">
                <button
                  onClick={() => setLang('VI')}
                  className={`px-1.5 py-0.5 rounded ${lang === 'VI' ? 'text-[#034A7F] font-bold underline' : 'hover:text-[#034A7F]'}`}
                >
                  VI
                </button>
                <span>|</span>
                <button
                  onClick={() => setLang('EN')}
                  className={`px-1.5 py-0.5 rounded ${lang === 'EN' ? 'text-[#034A7F] font-bold underline' : 'hover:text-[#034A7F]'}`}
                >
                  EN
                </button>
              </div>

              {/* Favorites Badge */}
              <button
                onClick={() => handleNav('explore?filter=favorites')}
                className="relative p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#353535] hover:text-rose-600 transition-colors"
                title="Bảo vật đã lưu"
              >
                <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              {/* Đặt vé Pill Button */}
              <button
                onClick={() => handleNav('booking')}
                className="px-5 py-1 rounded-full btn-war-gradient text-white font-medium text-xs shadow-sm hover:brightness-105 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>Đặt vé</span>
              </button>

              {/* Đăng nhập Pill Button */}
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className="px-5 py-1 rounded-full border border-[#034A7F] text-[#034A7F] hover:bg-[#034A7F] hover:text-white font-medium text-xs transition-all flex items-center gap-1"
              >
                <User className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>
            </div>

            {/* Bottom Tier: Main Navigation Menu */}
            <nav className="flex items-center gap-6 pt-1">
              {navItems.map((item) => {
                const isActive = currentRoute === item.id || (item.id === 'museums' && currentRoute.startsWith('museum-detail'));
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`text-sm transition-all relative py-0.5 ${
                      isActive
                        ? 'text-[#034A7F] font-bold'
                        : 'text-[#353535] hover:text-[#034A7F] font-normal'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#034A7F] rounded-full" />
                    )}
                  </button>
                );
              })}

              {/* Search Icon */}
              <button
                onClick={() => handleNav('explore')}
                className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2DED5] flex items-center justify-center text-[#353535] hover:text-[#034A7F] hover:border-[#034A7F] transition-all ml-1"
                title="Tìm kiếm"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </nav>

          </div>

          {/* Mobile Right: Menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleNav('booking')}
              className="px-3.5 py-1 rounded-full btn-war-gradient text-white text-xs font-semibold shadow-sm"
            >
              Đặt vé
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#353535] hover:bg-[#FAF8F5] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E2DED5] bg-white px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-xl">
            {navItems.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#034A7F] text-white font-semibold'
                      : 'text-[#353535] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-[#E2DED5] flex items-center justify-between px-2">
              <span className="text-xs text-[#666666]">Ngôn ngữ: VI | EN</span>
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className="text-xs text-[#034A7F] font-semibold underline"
              >
                Đăng nhập
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
