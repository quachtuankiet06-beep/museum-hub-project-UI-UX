import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Ticket, Menu, X, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ currentRoute, navigate }) {
  const { isLight, toggleTheme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
          isLight
            ? 'bg-white/95 backdrop-blur-xl border-b-2 border-[#D8CEBA] shadow-[0_4px_20px_rgba(0,0,0,0.06)] text-stone-900 py-2.5'
            : isTransparent
              ? 'bg-transparent border-b border-transparent py-3 shadow-none text-white'
              : 'bg-theme-card/95 backdrop-blur-md border-b border-theme-border py-2.5 shadow-sm text-theme-ink'
        } ${
          isVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full shadow-none pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Left: Brand Logo — Chuẩn khung kính mờ bo tròn theo mẫu */}
          <button
            onClick={() => handleNav('home')}
            className={`flex items-center gap-3 pl-2.5 pr-4 py-1.5 rounded-2xl transition-all text-left shadow-sm group cursor-pointer ${
              isLight
                ? 'bg-stone-50/90 hover:bg-stone-100/90 border border-stone-200/90 text-stone-900'
                : isTransparent
                  ? 'bg-black/45 backdrop-blur-xl border border-white/20 hover:bg-black/65 shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
                  : 'bg-theme-surface/90 backdrop-blur-md border border-theme-border hover:bg-theme-surface'
            }`}
          >
            {!logoError ? (
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 overflow-hidden transition-all ${
                !isLight
                  ? 'bg-[#FAF5EB] p-0.5 border border-[#E2B657]/60 shadow-[0_2px_10px_rgba(226,182,87,0.25)]'
                  : 'p-0.5'
              }`}>
                <img
                  src="/logo.jpg"
                  alt="Logo Bảo Tàng Việt Nam"
                  onError={() => setLogoError(true)}
                  className={`w-full h-full object-contain ${
                    isTransparent && isLight ? 'brightness-95 contrast-125' : ''
                  }`}
                />
              </div>
            ) : (
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                isLight ? 'bg-[#E2B755] text-stone-950' : (isTransparent ? 'bg-white/20 text-white border border-white/20' : 'bg-theme-accent text-theme-on-accent')
              }`}>
                <Landmark className="w-5 h-5" />
              </div>
            )}
            <div>
              <span className={`font-black text-sm tracking-wider block uppercase leading-tight ${
                isLight ? 'text-stone-950' : (isTransparent ? 'text-white drop-shadow-sm' : 'text-theme-ink-strong')
              }`}>
                BẢO TÀNG VIỆT NAM
              </span>
              <span className={`text-xs tracking-widest uppercase font-bold block ${
                isLight ? 'text-amber-800' : (isTransparent ? 'text-white/80' : 'text-theme-muted')
              }`}>
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout — Chuẩn bố cục theo ảnh mẫu */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Theme Toggle & Booking Button */}
            <div className="flex items-center gap-3 text-xs">
              
              {/* Theme Toggle Pill */}
              <button
                type="button"
                onClick={toggleTheme}
                className={`px-3 py-1 rounded-full font-semibold text-xs border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  isLight
                    ? 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200/90'
                    : isTransparent
                      ? 'bg-black/60 hover:bg-black/80 text-white border-white/25 backdrop-blur-md'
                      : 'bg-theme-surface hover:bg-theme-card text-theme-ink-strong border-theme-border-strong'
                }`}
                title={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
                aria-label={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              >
                {isLight ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-600" />
                    <span>Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#E2B657]" />
                    <span>Tối</span>
                  </>
                )}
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
                    className={`text-sm transition-all relative py-1 cursor-pointer group ${
                      isLight
                        ? (isActive ? 'text-black font-black' : 'text-black font-bold hover:text-black')
                        : isTransparent
                          ? (isActive ? 'text-white font-black drop-shadow-md' : 'text-white/85 hover:text-white drop-shadow-sm font-medium')
                          : (isActive ? 'text-theme-ink-strong font-black' : 'text-theme-muted hover:text-theme-ink-strong hover:font-semibold font-medium')
                    }`}
                  >
                    <span>{item.label}</span>
                    {/* Dấu highlight vàng ở dưới: hiện cố định khi active, và trượt mở khi hover/blur vào */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] rounded-full transition-all duration-200 pointer-events-none ${
                        isLight
                          ? 'bg-[#E2B755]'
                          : (isTransparent ? 'bg-white' : 'bg-theme-accent')
                      } ${
                        isActive
                          ? 'w-full opacity-100'
                          : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100 group-focus:w-full group-focus:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}

              {/* Search Icon */}
              <button
                onClick={() => handleNav('explore')}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ml-1 cursor-pointer shadow-xs ${
                  isLight
                    ? 'bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-700 hover:text-stone-950'
                    : isTransparent
                      ? 'bg-white/15 border border-white/30 text-white hover:bg-white/25 shadow-xs'
                      : 'bg-theme-surface border border-theme-border text-theme-ink-strong hover:border-theme-accent'
                }`}
                title="Tìm kiếm"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </nav>

          </div>

          {/* Mobile Right: Theme + Booking + Menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-full border transition-colors ${
                isLight
                  ? 'bg-amber-50 border-amber-200 text-amber-800'
                  : 'bg-black/60 border-white/25 text-[#E2B657]'
              }`}
              title={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              aria-label="Đổi chế độ màu"
            >
              {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => handleNav('booking')}
              className="px-3.5 py-1 rounded-full text-xs font-black shadow-sm transition-all bg-[#E2B755] text-stone-950"
            >
              ĐẶT VÉ
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isLight
                  ? 'text-stone-900 hover:bg-stone-100'
                  : isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-theme-ink-strong hover:bg-theme-surface'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-t px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-2xl ${
            isLight
              ? 'border-stone-200 bg-white/98 text-stone-900 backdrop-blur-xl'
              : 'border-theme-border bg-theme-card text-theme-ink'
          }`}>
            {navItems.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive 
                      ? (isLight ? 'bg-[#E2B755] text-stone-950 font-black' : 'bg-theme-accent text-theme-on-accent font-bold')
                      : (isLight ? 'text-stone-800 hover:bg-stone-100' : 'text-theme-ink hover:bg-theme-surface')
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

      </header>
    </>
  );
}
