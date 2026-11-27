import React, { useState } from 'react';
import { Landmark, Users, HelpCircle, Mail, MapPin, Phone, Send, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function AboutPage({ navigate }) {
  const { teamMembers, faqs, museums, showToast } = useMuseum();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      showToast('Vui lòng điền đầy đủ các trường thông tin!', 'warning');
      return;
    }
    showToast('✨ Cảm ơn bạn! Lời nhắn đã được gửi đến ban quản trị Museum Hub.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      {/* Header & Vision */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-theme-accent uppercase tracking-widest block">Về Dự Án</span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-theme-ink-strong">Sứ Mệnh Số Hóa Di Sản</h1>
        <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
          <strong>Museum Hub Vietnam</strong> là nền tảng số hóa trải nghiệm bảo tàng trực tuyến, kết nối 8 bảo tàng tiêu biểu trên cả nước. Mục tiêu của chúng tôi là xóa nhòa ranh giới địa lý, mang kho tàng hiện vật lịch sử và các câu chuyện văn hóa hòa bình đến gần hơn với công chúng và thế hệ trẻ qua giao diện tương tác số hiện đại.
        </p>
      </div>

      {/* 3 Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-center text-theme-ink-strong font-bold text-xl shadow-sm">
            🏛️
          </div>
          <h3 className="font-serif font-bold text-lg text-theme-ink-strong">Bảo Tồn Toàn Diện</h3>
          <p className="text-xs text-theme-muted leading-relaxed">
            Hợp tác lưu trữ và giới thiệu trung thực các hiện vật lịch sử, chứng tích hòa bình và bảo vật quốc gia từ các bảo tàng tiêu biểu trên toàn quốc.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-center text-theme-ink-strong font-bold text-xl shadow-sm">
            💡
          </div>
          <h3 className="font-serif font-bold text-lg text-theme-ink-strong">Trải Nghiệm Tương Tác</h3>
          <p className="text-xs text-theme-muted leading-relaxed">
            Tích hợp trục thời gian, thuyết minh âm thanh tự động đa phương tiện và các bộ câu hỏi trắc nghiệm kiến thức sinh động.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-center text-theme-ink-strong font-bold text-xl shadow-sm">
            🎟️
          </div>
          <h3 className="font-serif font-bold text-lg text-theme-ink-strong">Tiếp Cận Dễ Dàng</h3>
          <p className="text-xs text-theme-muted leading-relaxed">
            Hệ thống đặt vé điện tử QR Code nhanh chóng, tiện lợi, loại bỏ hoàn toàn cảnh xếp hàng chờ đợi tại quầy vé truyền thống.
          </p>
        </div>
      </div>

      {/* Team Members */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-widest block mb-2">Đội Ngũ Phát Triển</span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">Nhóm Thực Hiện Đồ Án</h2>
          <p className="text-xs text-theme-muted mt-2">Các thành viên nhiệt huyết xây dựng sản phẩm giao diện bảo tàng số</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map(member => (
            <div key={member.id} className="p-6 rounded-3xl bg-theme-card border border-theme-border text-center space-y-3 hover:border-theme-accent/50 transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-theme-accent p-0.5 shadow-sm">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <h4 className="font-bold text-theme-ink-strong text-base">{member.name}</h4>
                <div className="text-xs text-theme-ink-strong font-medium mt-0.5">{member.role}</div>
              </div>
              <p className="text-xs text-theme-muted leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Museum Partners */}
      <div className="space-y-6 pt-4 border-t border-theme-border">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-widest block mb-1">Mạng Lưới Đối Tác</span>
          <h2 className="font-serif font-bold text-2xl text-theme-ink-strong">8 Bảo Tàng Tiêu Biểu Trong Dự Án</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {museums.map(m => (
            <div
              key={m.id}
              onClick={() => navigate(`museum-detail?slug=${m.slug}`)}
              className="p-5 rounded-2xl bg-theme-card border border-theme-border hover:border-theme-accent/50 text-center space-y-1.5 cursor-pointer transition-all hover:bg-theme-page shadow-sm"
            >
              <div className="text-2xl">🏛️</div>
              <div className="text-xs font-bold text-theme-ink-strong line-clamp-1">{m.name}</div>
              <div className="text-[10px] text-theme-muted">📍 {m.city}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion & Contact Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start pt-6 border-t border-theme-border">

        {/* FAQ Accordion */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-theme-ink-strong" />
            <h2 className="font-serif font-bold text-2xl text-theme-ink-strong">Câu Hỏi Thường Gặp (FAQ)</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-theme-card border border-theme-border overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 text-sm font-bold text-theme-ink-strong hover:text-theme-ink-strong transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-theme-ink-strong flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-theme-muted leading-relaxed border-t border-theme-border animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div className="p-6 sm:p-8 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-4">
          <h2 className="font-serif font-bold text-2xl text-theme-ink-strong">Liên Hệ & Đóng Góp Ý Kiến</h2>
          <p className="text-xs text-theme-muted">
            Bạn có câu hỏi, đề xuất số hóa thêm bảo vật hoặc mong muốn hợp tác nghiên cứu? Hãy để lại lời nhắn cho chúng tôi.
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-3 pt-2">
            <div>
              <label className="text-xs text-theme-muted block mb-1">Họ và tên của bạn:</label>
              <input
                type="text"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                placeholder="Ví dụ: Hoàng Tuấn Kiệt"
                className="w-full bg-theme-page border border-theme-border rounded-full px-4 py-2 text-xs text-theme-ink-strong focus:outline-none focus:border-theme-accent"
              />
            </div>

            <div>
              <label className="text-xs text-theme-muted block mb-1">Email liên lạc:</label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                placeholder="Ví dụ: tuankiet@gmail.com"
                className="w-full bg-theme-page border border-theme-border rounded-full px-4 py-2 text-xs text-theme-ink-strong focus:outline-none focus:border-theme-accent"
              />
            </div>

            <div>
              <label className="text-xs text-theme-muted block mb-1">Chủ đề:</label>
              <input
                type="text"
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                placeholder="Góp ý giao diện / Đề xuất hiện vật"
                className="w-full bg-theme-page border border-theme-border rounded-full px-4 py-2 text-xs text-theme-ink-strong focus:outline-none focus:border-theme-accent"
              />
            </div>

            <div>
              <label className="text-xs text-theme-muted block mb-1">Nội dung tin nhắn:</label>
              <textarea
                rows={3}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Viết nội dung tin nhắn của bạn tại đây..."
                className="w-full bg-theme-page border border-theme-border rounded-2xl px-4 py-2 text-xs text-theme-ink-strong focus:outline-none focus:border-theme-accent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:brightness-105 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Gửi Lời Nhắn</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
