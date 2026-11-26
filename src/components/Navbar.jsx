import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Ticket, Menu, X, Search, Globe, Sun, Moon } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ currentRoute, navigate }) {
  const { favorites, showToast } = useMuseum();
  const { isLight, toggleTheme } = useTheme();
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
            : 'bg-theme-card/95 backdrop-blur-md border-b border-theme-border py-2 shadow-sm'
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
                ? isLight
                  ? 'bg-white/70 backdrop-blur-xl border border-white/80 hover:bg-white/90 shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
                  : 'bg-black/45 backdrop-blur-xl border border-white/20 hover:bg-black/65 shadow-[0_4px_20px_rgba(0,0,0,0.25)]'
                : 'bg-theme-surface/90 backdrop-blur-md border border-theme-border hover:bg-theme-surface'
            }`}
          >
            {!logoError ? (
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden transition-all ${
                !isLight
                  ? 'bg-[#FAF5EB] p-1 border border-[#E2B657]/60 shadow-[0_2px_10px_rgba(226,182,87,0.25)]'
                  : 'p-0.5'
              }`}>
                <img
                  src="/logo.jpg"
                  alt="Logo Bảo Tàng Việt Nam"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-12 h-12 bg-theme-accent flex items-center justify-center text-theme-on-accent rounded-xl">
                <Landmark className="w-7 h-7" />
              </div>
            )}
            <div>
              <span className={`font-serif font-bold text-base tracking-wider block uppercase leading-tight ${
                isTransparent && !isLight ? 'text-white' : 'text-theme-ink-strong'
              }`}>
                BẢO TÀNG VIỆT NAM
              </span>
              <span className={`text-[10px] tracking-widest uppercase font-semibold block ${
                isTransparent && !isLight ? 'text-white/80' : 'text-theme-muted'
              }`}>
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Action Buttons */}
            <div className="flex items-center gap-2.5 text-xs">
              {/* Theme Toggle Pill */}
              <button
                type="button"
                onClick={toggleTheme}
                className={`px-3 py-1 rounded-full font-semibold text-xs border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  isLight
                    ? 'bg-theme-accent-soft hover:bg-theme-accent text-theme-ink-strong border-theme-border-strong'
                    : isTransparent
                      ? 'bg-black/60 hover:bg-black/80 text-white border-white/25 backdrop-blur-md'
                      : 'bg-theme-surface hover:bg-theme-card text-theme-ink-strong border-theme-border-strong'
                }`}
                title={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
                aria-label={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              >
                {isLight ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-theme-accent-ink" />
                    <span>Sáng</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#E2B657]" />
                    <span>Tối</span>
                  </>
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
                      isTransparent && !isLight
                        ? isActive ? 'text-white font-black' : 'text-white/80 hover:text-white'
                        : isActive
                          ? 'text-theme-ink-strong font-black'
                          : 'text-theme-muted hover:text-theme-ink-strong hover:font-semibold'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full shadow-xs ${
                        isTransparent && !isLight ? 'bg-theme-accent' : 'bg-theme-accent'
                      }`} />
                    )}
                  </button>
                );
              })}

              {/* Search Icon */}
              <button
                onClick={() => handleNav('explore')}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ml-1 cursor-pointer ${
                  isTransparent
                    ? isLight
                      ? 'bg-white/80 border border-theme-border-strong text-theme-ink-strong hover:border-theme-accent'
                      : 'bg-black/45 border border-white/25 text-white hover:border-theme-accent'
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
                  ? 'bg-theme-accent-soft border-theme-border-strong text-theme-accent-ink'
                  : 'bg-black/60 border-white/25 text-[#E2B657]'
              }`}
              title={isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              aria-label="Đổi chế độ màu"
            >
              {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => handleNav('booking')}
              className="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold shadow-sm"
            >
              Đặt vé
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl transition-colors ${
                isTransparent && !isLight ? 'text-white hover:bg-white/10' : 'text-theme-ink-strong hover:bg-theme-surface'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-theme-border bg-theme-card px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-xl">
            {navItems.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
                    ? 'bg-theme-accent text-theme-on-accent font-bold'
                    : 'text-theme-ink hover:bg-theme-surface'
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
