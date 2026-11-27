import React, { useState } from 'react';
import { Landmark, Mail, MapPin, Phone, ExternalLink, Heart, Send } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';

export default function Footer({ navigate }) {
  const { museums, showToast } = useMuseum();
  const { isLight } = useTheme();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Vui lòng nhập địa chỉ email hợp lệ!', 'warning');
      return;
    }
    showToast('🎉 Đăng ký nhận bản tin di sản thành công!');
    setEmail('');
  };

  return (
    <footer className={`pt-16 pb-10 transition-colors duration-300 ${
      isLight
        ? 'bg-[#FAF1DC] border-t-2 border-[#D8C18E] text-stone-900 shadow-[inset_0_2px_8px_rgba(217,164,65,0.06)]'
        : 'bg-theme-footer border-t border-theme-border text-theme-ink'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b ${
          isLight ? 'border-[#E2CCA0]' : 'border-theme-border'
        }`}>

          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-md bg-theme-accent text-theme-on-accent">
                <Landmark className="w-5 h-5" />
              </div>
              <span className={`font-serif font-bold text-lg tracking-wide ${
                isLight ? 'text-stone-950' : 'text-theme-ink-strong'
              }`}>
                BẢO TÀNG <span className={isLight ? 'text-amber-800' : 'text-theme-accent-ink'}>VIỆT NAM</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${
              isLight ? 'text-stone-700' : 'text-theme-muted'
            }`}>
              Nền tảng kết nối và số hóa di sản bảo tàng Việt Nam. Đem kho tàng lịch sử, nghệ thuật và hiện vật hòa bình đến gần hơn với công chúng và du khách quốc tế.
            </p>
            <div className={`flex items-center gap-2 text-xs pt-1 ${
              isLight ? 'text-stone-600' : 'text-theme-muted/80'
            }`}>
              <span>Đồ án thiết kế giao diện Web • Frontend Prototype</span>
            </div>
          </div>

          {/* Col 2: Museums Quick Links */}
          <div>
            <h4 className={`font-serif font-bold text-base mb-4 relative inline-block ${
              isLight ? 'text-stone-950' : 'text-theme-ink-strong'
            }`}>
              Hệ Thống Bảo Tàng
              <span className="block w-8 h-0.5 mt-1.5 rounded-full bg-theme-accent"></span>
            </h4>
            <ul className={`space-y-2.5 text-sm ${
              isLight ? 'text-stone-700' : 'text-theme-muted'
            }`}>
              {museums.slice(0, 5).map(m => (
                <li key={m.id}>
                  <button
                    onClick={() => {
                      navigate(`museum-detail?slug=${m.slug}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`transition-colors text-left flex items-center gap-1.5 ${
                      isLight ? 'text-stone-700 hover:text-amber-900 font-medium' : 'text-theme-muted hover:text-theme-accent-ink'
                    }`}
                  >
                    <span className={isLight ? 'text-amber-700 font-bold' : 'text-theme-accent-ink'}>▸</span> {m.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    navigate('museums');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-xs font-semibold hover:underline mt-1 inline-block ${
                    isLight ? 'text-amber-800 font-bold' : 'text-theme-accent-ink'
                  }`}
                >
                  Xem toàn bộ 8 bảo tàng &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Exploration Features */}
          <div>
            <h4 className={`font-serif font-bold text-base mb-4 relative inline-block ${
              isLight ? 'text-stone-950' : 'text-theme-ink-strong'
            }`}>
              Tính Năng Tương Tác
              <span className="block w-8 h-0.5 mt-1.5 rounded-full bg-theme-accent"></span>
            </h4>
            <ul className={`space-y-2.5 text-sm ${
              isLight ? 'text-stone-700 font-medium' : 'text-theme-muted'
            }`}>
              <li>
                <button onClick={() => { navigate('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`text-left flex items-center gap-1.5 ${isLight ? 'hover:text-amber-900' : 'hover:text-theme-accent-ink'}`}>
                  <span className={isLight ? 'text-amber-700 font-bold' : 'text-theme-accent-ink'}>▸</span> Khám phá hiện vật số
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('timeline'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`text-left flex items-center gap-1.5 ${isLight ? 'hover:text-amber-900' : 'hover:text-theme-accent-ink'}`}>
                  <span className={isLight ? 'text-amber-700 font-bold' : 'text-theme-accent-ink'}>▸</span> Trục thời gian lịch sử
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`text-left flex items-center gap-1.5 ${isLight ? 'hover:text-amber-900' : 'hover:text-theme-accent-ink'}`}>
                  <span className={isLight ? 'text-amber-700 font-bold' : 'text-theme-accent-ink'}>▸</span> Đặt vé tham quan trực tuyến
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('events'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`text-left flex items-center gap-1.5 ${isLight ? 'hover:text-amber-900' : 'hover:text-theme-accent-ink'}`}>
                  <span className={isLight ? 'text-amber-700 font-bold' : 'text-theme-accent-ink'}>▸</span> Triển lãm & Sự kiện mới
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className={`font-serif font-bold text-base mb-4 relative inline-block ${
              isLight ? 'text-stone-950' : 'text-theme-ink-strong'
            }`}>
              Bản Tin Di Sản
              <span className="block w-8 h-0.5 mt-1.5 rounded-full bg-theme-accent"></span>
            </h4>
            <p className={`text-sm mb-3 ${
              isLight ? 'text-stone-700' : 'text-theme-muted'
            }`}>
              Nhận thông báo sớm nhất về các triển lãm đặc biệt và sự kiện chuyên đề văn hóa.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn..."
                  className={`w-full px-4 py-2.5 rounded-full text-sm focus:outline-none border shadow-xs ${
                    isLight
                      ? 'bg-white border-[#D6C197] text-stone-900 placeholder-stone-400 focus:border-amber-600'
                      : 'bg-theme-card border-theme-border text-theme-ink placeholder-theme-muted/60 focus:border-theme-accent'
                  }`}
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-all bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Đăng Ký Ngay</span>
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
          isLight ? 'text-stone-600' : 'text-theme-muted'
        }`}>
          <div>
            © 2026 Museum Hub Vietnam. Lấy cảm hứng thiết kế từ Bảo tàng Chứng tích Chiến tranh.
          </div>
          <div className="flex items-center gap-6">
            <span className={`cursor-pointer ${isLight ? 'hover:text-stone-950' : 'hover:text-theme-ink-strong'}`}>Chính sách bảo mật</span>
            <span className={`cursor-pointer ${isLight ? 'hover:text-stone-950' : 'hover:text-theme-ink-strong'}`}>Điều khoản tham quan</span>
            <span className={`cursor-pointer ${isLight ? 'hover:text-stone-950' : 'hover:text-theme-ink-strong'}`}>Sơ đồ trang</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
