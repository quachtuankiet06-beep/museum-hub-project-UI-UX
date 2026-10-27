import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Heart, Ticket, Menu, X, Search, Globe, User } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Navbar({ currentRoute, navigate }) {
  const { favorites, showToast } = useMuseum();
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('VI');
  const [logoError, setLogoError] = useState(false);
  const lastScrollYRef = useRef(0);

  // Smart Hide + Transparent lúc ở trang 3D + Nền trắng khi vuốt xuống lại
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      // 1. Nếu cuộn xuống quá 60px và đang cuộn tiếp xuống dưới -> lướt lên ẩn
      if (currentScrollY > 60 && currentScrollY > lastScrollYRef.current + 6) {
        setIsVisible(false);
      } 
      // 2. Nếu cuộn ngược lên trên (vuốt xuống lại) -> hiện thanh bar ra
      else if (currentScrollY < lastScrollYRef.current - 6 || currentScrollY <= 60) {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = currentRoute === 'home' || currentRoute === '' || !currentRoute;
  // Trong suốt khi đang ở đầu trang 3D (<= 80px), còn khi lướt xuống rồi vuốt ngược lại thì nền màu trắng
  const isTransparent = isHomePage && scrollY <= 80;

  const navItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'museums', label: 'Bảo tàng' },
    { id: 'explore', label: 'Khám phá' },
    { id: 'timeline', label: 'Trục thời gian' },
    { id: 'booking', label: 'Đặt vé' },
    { id: 'education', label: 'Học tập' },
    { id: 'events', label: 'Sự kiện' },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isTransparent
            ? 'bg-transparent border-b border-transparent py-3 shadow-none'
            : 'bg-white/95 backdrop-blur-md border-b border-[#E2DED5] py-2 shadow-sm'
        } ${
          isVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full shadow-none pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Left: Brand Logo in Rectangular Border (Khung trong mờ Frosted Glass) */}
          <button
            onClick={() => handleNav('home')}
            className={`flex items-center gap-2.5 pl-1.5 pr-3.5 py-1 rounded-2xl transition-all text-left shadow-xs group ${
              isTransparent
                ? 'bg-white/35 backdrop-blur-xl border border-white/50 hover:bg-white/50 shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
                : 'bg-white/60 backdrop-blur-md border border-stone-200/80 hover:bg-white/80'
            }`}
          >
            {!logoError ? (
              <img
                src="/logo.jpg"
                alt="Logo Bảo Tàng Việt Nam"
                onError={() => setLogoError(true)}
                className="w-12 h-12 object-contain"
              />
            ) : (
              <div className="w-12 h-12 bg-[#034A7F] flex items-center justify-center text-white">
                <Landmark className="w-7 h-7" />
              </div>
            )}
            <div>
              <span className="font-serif font-bold text-base tracking-wider block uppercase leading-tight text-black">
                BẢO TÀNG VIỆT NAM
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold block text-stone-800">
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Language & Action Buttons */}
            <div className="flex items-center gap-3 text-xs">
              {/* Language Switcher — Chữ màu đen */}
              <div className="flex items-center gap-1 font-semibold text-[11px] pr-2 border-r border-black/20 text-black">
                <button
                  onClick={() => setLang('VI')}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    lang === 'VI' ? 'text-black font-black underline' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  VI
                </button>
                <span className="text-stone-400">|</span>
                <button
                  onClick={() => setLang('EN')}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    lang === 'EN' ? 'text-black font-black underline' : 'text-stone-700 hover:text-black'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Favorites Badge — Chữ/Icon đen */}
              <button
                onClick={() => handleNav('explore?filter=favorites')}
                className="relative p-1.5 rounded-full transition-colors text-black hover:text-rose-600 hover:bg-black/5"
                title="Bảo vật đã lưu"
              >
                <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-black'}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              {/* Đặt vé Pill Button */}
              <button
                onClick={() => handleNav('booking')}
                className="px-5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center gap-1.5 uppercase tracking-wider"
              >
                <Ticket className="w-3.5 h-3.5 text-black" />
                <span>Đặt vé</span>
              </button>

              {/* Đăng nhập Pill Button — Viền/Chữ đen */}
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className={`px-5 py-1 rounded-full font-semibold text-xs transition-all flex items-center gap-1 shadow-xs text-black border border-black/60 hover:bg-black hover:text-white ${
                  isTransparent ? 'bg-white/75 backdrop-blur-md' : 'bg-transparent'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>
            </div>

            {/* Bottom Tier: Main Navigation Menu — Chữ màu đen */}
            <nav className="flex items-center gap-6 pt-1">
              {navItems.map((item) => {
                const isActive = currentRoute === item.id || (item.id === 'museums' && currentRoute.startsWith('museum-detail'));
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`text-sm transition-all relative py-0.5 cursor-pointer font-medium ${
                      isActive
                        ? 'text-black font-black'
                        : 'text-stone-800 hover:text-black hover:font-semibold'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-black shadow-xs" />
                    )}
                  </button>
                );
              })}

              {/* Search Icon — Màu đen */}
              <button
                onClick={() => handleNav('explore')}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ml-1 cursor-pointer text-black ${
                  isTransparent
                    ? 'bg-white/75 border border-black/20 hover:border-black'
                    : 'bg-[#FAF8F5] border border-[#E2DED5] hover:border-black'
                }`}
                title="Tìm kiếm"
              >
                <Search className="w-3.5 h-3.5 text-black" />
              </button>
            </nav>

          </div>

          {/* Mobile Right: Menu button — Màu đen */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => handleNav('booking')}
              className="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold shadow-sm"
            >
              Đặt vé
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl transition-colors text-black hover:bg-black/5"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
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
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                    ? 'bg-black text-white font-bold'
                    : 'text-black hover:bg-stone-100'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-[#E2DED5] flex items-center justify-between px-2">
              <span className="text-xs text-stone-600">Ngôn ngữ: VI | EN</span>
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className="text-xs text-black font-bold underline"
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
