import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Ticket, Menu, X, Search, Sun, Moon, User, LogIn, LogOut, History, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { assetUrl } from '../utils/assetPath';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ currentRoute, navigate }) {
  const { isLight, toggleTheme } = useTheme();
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const [isVisible, setIsVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const lastScrollYRef = useRef(0);
  const userMenuRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full max-w-[100vw] overflow-x-clip z-50 transition-all duration-300 ease-in-out ${
          isLight
            ? 'bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-b border-stone-200/70 shadow-[0_8px_30px_rgba(0,0,0,0.05)] text-stone-900 py-2.5'
            : isTransparent
              ? 'bg-black/15 backdrop-blur-md border-b border-white/10 py-3 shadow-none text-white'
              : 'bg-[#141311]/70 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] text-theme-ink'
        } ${
          isVisible || mobileMenuOpen ? 'translate-y-0' : '-translate-y-full shadow-none pointer-events-none'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 box-border">

          {/* Left: Brand Logo — Chuẩn khung kính mờ bo tròn theo mẫu */}
          <button
            onClick={() => handleNav('home')}
            className={`flex items-center gap-2 sm:gap-3 pl-1.5 pr-2.5 sm:pl-2.5 sm:pr-4 py-1 sm:py-1.5 rounded-2xl transition-all text-left shadow-sm group cursor-pointer min-w-0 shrink ${
              isLight
                ? 'bg-white/60 hover:bg-white/85 backdrop-blur-md border border-stone-200/80 text-stone-900'
                : isTransparent
                  ? 'bg-black/30 backdrop-blur-xl border border-white/20 hover:bg-black/50 shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
                  : 'bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/12'
            }`}
          >
            {!logoError ? (
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 overflow-hidden transition-all bg-[#FAF5EB] ${
                !isLight
                  ? 'border border-[#E2B657]/60 shadow-[0_2px_10px_rgba(226,182,87,0.25)]'
                  : 'border border-stone-200/80 shadow-xs'
              }`}>
                <img
                  src={assetUrl('/logo.jpg')}
                  alt="Logo Bảo Tàng Việt Nam"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${
                isLight ? 'bg-[#E2B755] text-stone-950' : (isTransparent ? 'bg-white/20 text-white border border-white/20' : 'bg-theme-accent text-theme-on-accent')
              }`}>
                <Landmark className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            )}
            <div className="min-w-0">
              <span className={`font-black text-[11px] sm:text-sm tracking-wide sm:tracking-wider block uppercase leading-tight truncate ${
                isLight ? 'text-stone-950' : (isTransparent ? 'text-white drop-shadow-sm' : 'text-theme-ink-strong')
              }`}>
                BẢO TÀNG VIỆT NAM
              </span>
              <span className={`text-[9px] sm:text-xs tracking-wider sm:tracking-widest uppercase font-bold block truncate ${
                isLight ? 'text-amber-800' : (isTransparent ? 'text-white/80' : 'text-theme-muted')
              }`}>
                DI SẢN & HÒA BÌNH
              </span>
            </div>
          </button>

          {/* Right: 2-Tier Layout — Chuẩn bố cục theo ảnh mẫu */}
          <div className="hidden lg:flex flex-col items-end gap-1.5">

            {/* Top Tier: Theme Toggle, Auth Button & Booking Button */}
            <div className="flex items-center gap-2.5 text-xs">
              
              {/* Theme Toggle Pill */}
              <button
                type="button"
                onClick={toggleTheme}
                className={`px-3 py-1 rounded-full font-semibold text-xs border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                  isLight
                    ? 'bg-amber-50/75 hover:bg-amber-100/90 backdrop-blur-md text-amber-900 border-amber-200/80'
                    : isTransparent
                      ? 'bg-black/35 hover:bg-black/55 text-white border-white/20 backdrop-blur-md'
                      : 'bg-white/8 hover:bg-white/15 backdrop-blur-md text-theme-ink-strong border-white/15'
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

              {/* Auth Pill: Đăng nhập hoặc Tài khoản đã đăng nhập */}
              {isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className={`pl-1.5 pr-3 py-1 rounded-full font-semibold text-xs border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                      isLight
                        ? 'bg-white/85 hover:bg-white text-stone-900 border-stone-300'
                        : isTransparent
                          ? 'bg-black/45 hover:bg-black/65 text-white border-white/25 backdrop-blur-md'
                          : 'bg-white/10 hover:bg-white/15 text-theme-ink-strong border-white/20 backdrop-blur-md'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#E2B755] text-stone-950 font-black text-[10px] flex items-center justify-center shrink-0">
                      {(user?.fullName || 'U').trim().charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-[120px] truncate">{user?.fullName}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-theme-card border border-theme-border shadow-2xl overflow-hidden z-50 animate-fade-in">
                      <div className="px-4 py-3 border-b border-theme-border bg-theme-surface/60">
                        <p className="text-xs font-bold text-theme-ink-strong truncate">{user?.fullName}</p>
                        <p className="text-xs text-theme-muted truncate">{user?.email}</p>
                      </div>
                      <div className="p-1.5 space-y-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            handleNav('booking?tab=lookup');
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-theme-ink-strong hover:bg-theme-surface flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <History className="w-3.5 h-3.5 text-theme-accent-ink" />
                          <span>Lịch sử đặt vé của tôi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            handleNav('booking');
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-theme-ink-strong hover:bg-theme-surface flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <Ticket className="w-3.5 h-3.5 text-theme-accent-ink" />
                          <span>Đặt vé tham quan</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            logout();
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-500/10 flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className={`px-3.5 py-1 rounded-full font-semibold text-xs border transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${
                    isLight
                      ? 'bg-white/80 hover:bg-white text-stone-900 border-stone-300'
                      : isTransparent
                        ? 'bg-black/40 hover:bg-black/60 text-white border-white/25 backdrop-blur-md'
                        : 'bg-white/10 hover:bg-white/18 text-theme-ink-strong border-white/20 backdrop-blur-md'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 text-[#E2B755]" />
                  <span>Đăng nhập</span>
                </button>
              )}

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
                    ? 'bg-white/65 hover:bg-white/90 backdrop-blur-md border border-stone-300/80 text-stone-700 hover:text-stone-950'
                    : isTransparent
                      ? 'bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white/25 shadow-xs'
                      : 'bg-white/8 hover:bg-white/15 backdrop-blur-md border border-white/15 text-theme-ink-strong hover:border-theme-accent'
                }`}
                title="Tìm kiếm"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </nav>

          </div>

          {/* Mobile Right: Theme + Booking + Menu button */}
          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full border shrink-0 transition-colors ${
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
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-black whitespace-nowrap shrink-0 shadow-sm transition-all bg-[#E2B755] text-stone-950"
            >
              ĐẶT VÉ
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl shrink-0 transition-colors cursor-pointer ${
                isLight
                  ? 'text-stone-900 hover:bg-stone-100'
                  : isTransparent
                    ? 'text-white hover:bg-white/10'
                    : 'text-theme-ink-strong hover:bg-theme-surface'
              }`}
              aria-label="Mở menu điều hướng"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-t px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-2xl ${
            isLight
              ? 'border-stone-200/70 bg-white/85 text-stone-900 backdrop-blur-2xl'
              : 'border-white/10 bg-[#141311]/85 text-theme-ink backdrop-blur-2xl'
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

            {/* Mobile Auth Section */}
            <div className={`pt-3 mt-2 border-t space-y-2 ${isLight ? 'border-stone-200' : 'border-white/10'}`}>
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2 rounded-xl bg-theme-surface/60 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#E2B755] text-stone-950 font-black text-xs flex items-center justify-center shrink-0">
                      {(user?.fullName || 'U').trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{user?.fullName}</p>
                      <p className="text-xs opacity-75 truncate">{user?.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNav('booking?tab=lookup')}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors ${
                      isLight ? 'text-stone-800 hover:bg-stone-100' : 'text-theme-ink hover:bg-theme-surface'
                    }`}
                  >
                    <History className="w-4 h-4 text-[#E2B755]" />
                    <span>Lịch sử đặt vé của tôi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Đăng xuất</span>
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('login');
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold border border-theme-border bg-theme-surface text-theme-ink-strong flex items-center justify-center gap-1.5"
                  >
                    <LogIn className="w-4 h-4 text-[#E2B755]" />
                    <span>Đăng nhập</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('register');
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#E2B755] text-stone-950 flex items-center justify-center gap-1.5"
                  >
                    <User className="w-4 h-4" />
                    <span>Đăng ký</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </header>
    </>
  );
}
