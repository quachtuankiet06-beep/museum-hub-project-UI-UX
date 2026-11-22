import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Heart, Ticket, Menu, X, Search, User } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Navbar({ currentRoute, navigate }) {
  const { favorites, showToast } = useMuseum();
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('VI');
  const [logoError, setLogoError] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      // Cuộn xuống quá 60px và đang cuộn tiếp -> ẩn thanh bar
      if (currentScrollY > 60 && currentScrollY > lastScrollYRef.current + 6) {
        setIsVisible(false);
      } 
      // Cuộn ngược lên trên -> hiện thanh bar
      else if (currentScrollY < lastScrollYRef.current - 6 || currentScrollY <= 60) {
        setIsVisible(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = currentRoute === 'home' || currentRoute === '' || !currentRoute;
  const isTransparent = isHomePage && scrollY <= 80;

  const navItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'museums', label: 'Bảo tàng' },
    { id: 'explore', label: 'Khám phá' },
    { id: 'timeline', label: 'Trục thời gian' },
    { id: 'education', label: 'Thư viện' },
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
            ? 'bg-transparent border-b border-transparent py-3 shadow-none text-white'
            : 'bg-white/95 backdrop-blur-md border-b border-[#E2DED5] py-2.5 shadow-sm text-black'
        } ${
          isVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full shadow-none pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Left: Brand Logo — Chuẩn khung kính mờ bo tròn theo mẫu */}
          <button
            onClick={() => handleNav('home')}
            className={`flex items-center gap-3 pl-2.5 pr-4 py-1.5 rounded-2xl transition-all text-left shadow-md group cursor-pointer ${
              isTransparent
                ? 'bg-black/40 backdrop-blur-md border border-white/25 hover:bg-black/60 text-white'
                : 'bg-white/90 backdrop-blur-md border border-stone-300 hover:bg-white text-black'
            }`}
          >
            {!logoError ? (
              <img
                src="/logo.jpg"
                alt="Logo Bảo Tàng Việt Nam"
                onError={() => setLogoError(true)}
                className={`w-9 h-9 object-contain shrink-0 transition-all duration-300 ${
                  isTransparent
                    ? 'brightness-0 invert drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]'
                    : 'brightness-95 contrast-125'
                }`}
              />
            ) : (
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                isTransparent ? 'bg-white/20 text-white border border-white/20' : 'bg-[#1C2024] text-white'
              }`}>
                <Landmark className="w-5 h-5" />
              </div>
            )}
            <div>
              <span className={`font-black text-sm tracking-wider block uppercase leading-tight ${
                isTransparent ? 'text-white drop-shadow-sm' : 'text-stone-950'
              }`}>
                BẢO TÀNG VIỆT NAM
              </span>
              <span className={`text-xs tracking-widest uppercase font-bold block ${
                isTransparent ? 'text-white/80' : 'text-stone-700'
              }`}>
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout — Chuẩn bố cục theo ảnh mẫu */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Language & Action Buttons */}
            <div className="flex items-center gap-3.5 text-xs">
              
              {/* Language Switcher */}
              <div className={`flex items-center gap-1 font-semibold text-xs pr-2.5 border-r ${
                isTransparent ? 'border-white/30 text-white' : 'border-black/20 text-black'
              }`}>
                <button
                  onClick={() => setLang('VI')}
                  className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                    lang === 'VI' ? 'font-black underline' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  VI
                </button>
                <span className="opacity-60">|</span>
                <button
                  onClick={() => setLang('EN')}
                  className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                    lang === 'EN' ? 'font-black underline' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Favorites Badge */}
              <button
                onClick={() => handleNav('explore?filter=favorites')}
                className={`relative p-1.5 rounded-full transition-colors cursor-pointer ${
                  isTransparent 
                    ? 'text-white hover:text-rose-400 hover:bg-white/10' 
                    : 'text-stone-800 hover:text-rose-600 hover:bg-black/5'
                }`}
                title="Bảo vật & sự kiện đã lưu"
              >
                <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : 'currentColor'}`} />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                    {favorites.length}
                  </span>
                )}
              </button>

              {/* Đăng nhập Button */}
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className={`px-4 py-1.5 rounded-full font-semibold text-xs transition-all flex items-center gap-1.5 shadow-xs cursor-pointer ${
                  isTransparent
                    ? 'border border-white/35 bg-black/30 hover:bg-white/20 text-white backdrop-blur-xs'
                    : 'border border-black/40 text-black hover:bg-black hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Đăng nhập</span>
              </button>

              {/* ĐẶT VÉ Button — Viên thuốc vàng hoàng kim chuẩn ảnh mẫu */}
              <button
                onClick={() => handleNav('booking')}
                className="px-5 py-1.5 rounded-full font-black text-xs shadow-md active:scale-95 transition-all flex items-center gap-1.5 uppercase tracking-wider cursor-pointer bg-[#E2B755] hover:bg-[#d4a843] text-stone-950"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>ĐẶT VÉ</span>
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
                    className={`text-sm transition-all relative py-0.5 cursor-pointer font-medium ${
                      isTransparent
                        ? (isActive ? 'text-white font-bold drop-shadow-md' : 'text-white/85 hover:text-white drop-shadow-sm')
                        : (isActive ? 'text-black font-black' : 'text-stone-800 hover:text-black')
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full shadow-xs ${
                        isTransparent ? 'bg-white' : 'bg-black'
                      }`} />
                    )}
                  </button>
                );
              })}

              {/* Search Icon */}
              <button
                onClick={() => handleNav('explore')}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ml-1 cursor-pointer ${
                  isTransparent
                    ? 'bg-white/15 border border-white/30 text-white hover:bg-white/25 shadow-xs'
                    : 'bg-[#FAF8F5] border border-[#E2DED5] text-black hover:border-black'
                }`}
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
              className="px-3.5 py-1 rounded-full text-xs font-black shadow-sm transition-all bg-[#E2B755] text-stone-950"
            >
              ĐẶT VÉ
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isTransparent ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/5'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-2xl bg-white border-[#E2DED5] text-[#242424]">
            {navItems.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive ? 'bg-black text-white font-bold' : 'text-black hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-[#E2DED5] flex items-center justify-between px-2 text-stone-700">
              <span className="text-xs font-medium">Ngôn ngữ: VI | EN</span>
              <button
                onClick={() => showToast('Tính năng thành viên đang được cập nhật!')}
                className="text-xs font-bold text-black underline"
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
