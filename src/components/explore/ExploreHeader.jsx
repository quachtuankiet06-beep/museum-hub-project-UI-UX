import React, { useState, useEffect, useRef } from 'react';
import { Landmark, Menu, X, ArrowLeft, Globe, Ticket, User, Shield, FileText, Map, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPLORE_I18N } from '../../data/exploreData';

export default function ExploreHeader({ navigate, lang = 'VI', onToggleLang }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const t = EXPLORE_I18N[lang] || EXPLORE_I18N.VI;
  const drawerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Esc key and focus trap for hamburger drawer
  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const navLinks = [
    { id: 'home', label: lang === 'VI' ? 'Trang chủ' : 'Home' },
    { id: 'museums', label: lang === 'VI' ? 'Hệ thống bảo tàng' : 'Museums' },
    { id: 'explore', label: lang === 'VI' ? 'Khám phá di sản' : 'Explore' },
    { id: 'timeline', label: lang === 'VI' ? 'Trục thời gian' : 'Timeline' },
    { id: 'events', label: lang === 'VI' ? 'Sự kiện & Triển lãm' : 'Events' },
    { id: 'education', label: lang === 'VI' ? 'Không gian học tập' : 'Education' },
    { id: 'booking', label: lang === 'VI' ? 'Đặt vé tham quan' : 'Book Tickets' },
  ];

  const handleNav = (route) => {
    navigate(route);
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="absolute top-0 inset-x-0 z-40 h-24 px-4 sm:px-8 pt-2 flex items-center justify-between text-white select-none pointer-events-auto bg-gradient-to-b from-stone-950/90 via-stone-950/50 to-transparent">
        
        {/* Left: Home Return Pill */}
        <button
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/25 bg-black/30 hover:bg-black/50 hover:border-white/50 backdrop-blur-md text-xs sm:text-sm font-sans tracking-wide text-white transition-all duration-300 shadow-sm"
          title={t.homeBtn}
          aria-label={t.homeBtn}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{lang === 'VI' ? 'Trang chủ' : 'Home'}</span>
        </button>

        {/* Center: Logo Text */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('home')}>
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Landmark className="w-4 h-4 text-amber-300" />
          </div>
          <span className="font-serif font-bold text-sm sm:text-base md:text-lg tracking-[0.18em] text-white uppercase drop-shadow-md">
            BẢO TÀNG VIỆT NAM
          </span>
        </div>

        {/* Right: Language switch & Hamburger button */}
        <div className="flex items-center gap-2">
          {/* Language Switch */}
          <button
            onClick={() => onToggleLang(lang === 'VI' ? 'EN' : 'VI')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-black/30 hover:bg-black/50 text-xs font-mono font-medium text-amber-300 transition-colors"
            title="Đổi ngôn ngữ / Change Language"
          >
            <Globe className="w-3 h-3" />
            <span>{lang}</span>
          </button>

          {/* Hamburger Drawer Trigger */}
          <button
            ref={menuButtonRef}
            onClick={() => setDrawerOpen(true)}
            className="w-10 h-10 rounded-full border border-white/25 bg-black/30 hover:bg-black/50 hover:border-white/50 backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 shadow-sm"
            title={t.menu}
            aria-label={t.menu}
            aria-expanded={drawerOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Slide-over Hamburger Drawer with Focus Trap */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm"
            />

            {/* Drawer Body */}
            <motion.div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-sm h-full bg-[#02345B] text-white p-6 sm:p-8 flex flex-col justify-between shadow-2xl z-10 overflow-y-auto"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/15">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
                      🏛️
                    </div>
                    <div>
                      <span className="font-serif font-bold text-sm tracking-wider uppercase block text-white">
                        BẢO TÀNG VIỆT NAM
                      </span>
                      <span className="text-[10px] tracking-widest text-amber-300 uppercase">
                        HỆ THỐNG DI SẢN SỐ
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      menuButtonRef.current?.focus();
                    }}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                    title={t.closeBtn}
                    aria-label={t.closeBtn}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Primary Nav Links */}
                <nav className="py-6 space-y-1.5">
                  {navLinks.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNav(item.id)}
                      className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-white/10 text-stone-100 hover:text-amber-300 font-serif text-base transition-colors flex items-center justify-between group"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-mono text-white/30 group-hover:text-amber-300 transition-colors">→</span>
                    </button>
                  ))}
                </nav>

                {/* Action CTAs */}
                <div className="pt-4 border-t border-white/15 space-y-2.5">
                  <button
                    onClick={() => handleNav('booking')}
                    className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-sans font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{lang === 'VI' ? 'Đặt vé trực tuyến' : 'Book Tickets'}</span>
                  </button>

                  <div className="flex items-center justify-between px-2 pt-2 text-xs">
                    <button
                      onClick={() => onToggleLang(lang === 'VI' ? 'EN' : 'VI')}
                      className="inline-flex items-center gap-1 text-stone-300 hover:text-white transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-amber-300" />
                      <span>Ngôn ngữ: <strong>{lang}</strong></span>
                    </button>

                    <button
                      onClick={() => handleNav('login')}
                      className="inline-flex items-center gap-1 text-stone-300 hover:text-white transition-colors"
                    >
                      <User className="w-3.5 h-3.5 text-amber-300" />
                      <span>{lang === 'VI' ? 'Đăng nhập' : 'Login'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Requirement 13: Footer links (Chính sách bảo mật / Điều khoản tham quan / Sơ đồ trang) */}
              <div className="pt-6 border-t border-white/15 text-[11px] text-stone-300/80 space-y-2">
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => handleNav('about')}
                    className="text-left hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <Shield className="w-3 h-3 text-amber-400/80" />
                    <span>{t.privacyPolicy}</span>
                  </button>

                  <button
                    onClick={() => handleNav('about')}
                    className="text-left hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <FileText className="w-3 h-3 text-amber-400/80" />
                    <span>{t.termsOfVisit}</span>
                  </button>

                  <button
                    onClick={() => handleNav('home')}
                    className="text-left hover:text-amber-300 transition-colors flex items-center gap-1.5"
                  >
                    <Map className="w-3 h-3 text-amber-400/80" />
                    <span>{t.sitemap}</span>
                  </button>
                </div>

                <div className="pt-2 text-[10px] text-stone-400 font-mono">
                  © 2026 Bảo tàng Việt Nam • UNESCO inspired
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
