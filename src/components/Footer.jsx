import React, { useState } from 'react';
import { Landmark, Mail, MapPin, Phone, ExternalLink, Heart, Send } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function Footer({ navigate }) {
  const { museums, showToast } = useMuseum();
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
    <footer className="bg-[#02345B] border-t border-[#034A7F] pt-16 pb-10 text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#034A7F] font-bold shadow-md">
                <Landmark className="w-5 h-5 text-[#034A7F]" />
              </div>
              <span className="font-serif font-bold text-white text-lg tracking-wide">
                BẢO TÀNG <span className="text-[#AED2E8]">VIỆT NAM</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Nền tảng kết nối và số hóa di sản bảo tàng Việt Nam. Đem kho tàng lịch sử, nghệ thuật và hiện vật hòa bình đến gần hơn với công chúng và du khách quốc tế.
            </p>
            <div className="flex items-center gap-2 text-xs text-white/50 pt-1">
              <span>Đồ án thiết kế giao diện Web • Frontend Prototype</span>
            </div>
          </div>

          {/* Col 2: Museums Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 relative inline-block">
              Hệ Thống Bảo Tàng
              <span className="block w-8 h-0.5 bg-[#AED2E8] mt-1.5 rounded-full"></span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {museums.slice(0, 5).map(m => (
                <li key={m.id}>
                  <button
                    onClick={() => {
                      navigate(`museum-detail?slug=${m.slug}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors text-left flex items-center gap-1.5 text-white/70"
                  >
                    <span className="text-[#AED2E8] text-xs">▸</span> {m.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    navigate('museums');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[#AED2E8] text-xs font-semibold hover:underline mt-1 inline-block"
                >
                  Xem toàn bộ 8 bảo tàng &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Exploration Features */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 relative inline-block">
              Tính Năng Tương Tác
              <span className="block w-8 h-0.5 bg-[#AED2E8] mt-1.5 rounded-full"></span>
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button onClick={() => { navigate('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white text-left">
                  🏺 Khám phá hiện vật số
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('timeline'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white text-left">
                  ⏳ Trục thời gian lịch sử
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white text-left">
                  🎟️ Đặt vé tham quan trực tuyến
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('education'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white text-left">
                  📚 Trung tâm học tập di sản
                </button>
              </li>
              <li>
                <button onClick={() => { navigate('events'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white text-left">
                  📅 Triển lãm & Sự kiện mới
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-white text-base mb-4 relative inline-block">
              Bản Tin Di Sản
              <span className="block w-8 h-0.5 bg-[#AED2E8] mt-1.5 rounded-full"></span>
            </h4>
            <p className="text-sm text-white/70 mb-3">
              Nhận thông báo sớm nhất về các triển lãm đặc biệt và sự kiện chuyên đề văn hóa.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn..."
                  className="w-full px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-full bg-white text-[#034A7F] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:bg-slate-100 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Đăng Ký Ngay</span>
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © 2026 Museum Hub Vietnam. Lấy cảm hứng thiết kế từ Bảo tàng Chứng tích Chiến tranh.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Chính sách bảo mật</span>
            <span className="hover:text-white cursor-pointer">Điều khoản tham quan</span>
            <span className="hover:text-white cursor-pointer">Sơ đồ trang</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
