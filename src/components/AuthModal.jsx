import React, { useState, useEffect } from 'react';
import { X, LogIn, UserPlus, Mail, Phone, Lock, User, Eye, EyeOff, Ticket, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const {
    isAuthModalOpen,
    authModalTab,
    authPromptMessage,
    setAuthModalTab,
    closeAuthModal,
    login,
    register,
    loginWithDemo,
    demoAccounts,
  } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [loginForm, setLoginForm] = useState({
    identifier: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    setErrorMsg('');
    setShowPassword(false);
  }, [authModalTab, isAuthModalOpen]);

  useEffect(() => {
    if (!isAuthModalOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = login(loginForm);
    if (!res.ok) {
      setErrorMsg(res.error);
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = register(registerForm);
    if (!res.ok) {
      setErrorMsg(res.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md bg-theme-card border border-theme-border rounded-3xl shadow-2xl overflow-hidden relative animate-scale-up text-theme-ink"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Đóng cửa sổ đăng nhập"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-theme-surface border border-theme-border text-theme-muted hover:text-theme-ink-strong flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-theme-border bg-theme-surface/60">
          <span className="text-xs font-bold uppercase tracking-widest text-theme-accent-ink block mb-1">
            Tài Khoản Thành Viên
          </span>
          <h2 className="font-bold text-xl sm:text-2xl text-theme-ink-strong">
            {authModalTab === 'login' ? 'Đăng Nhập Tài Khoản' : 'Đăng Ký Thành Viên Mới'}
          </h2>
          <p className="text-xs text-theme-muted mt-1 leading-relaxed">
            {authModalTab === 'login'
              ? 'Đăng nhập để đặt vé nhanh chóng và quản lý mã QR, lịch sử tham quan của bạn.'
              : 'Tạo tài khoản một lần để tự động điền thông tin đặt vé và lưu trữ vé điện tử.'}
          </p>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 gap-1.5 mt-4 p-1 rounded-full bg-theme-page border border-theme-border">
            <button
              type="button"
              onClick={() => setAuthModalTab('login')}
              className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                authModalTab === 'login'
                  ? 'bg-[#E2B755] text-stone-950 shadow-xs'
                  : 'text-theme-muted hover:text-theme-ink-strong'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Đăng Nhập</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthModalTab('register')}
              className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                authModalTab === 'register'
                  ? 'bg-[#E2B755] text-stone-950 shadow-xs'
                  : 'text-theme-muted hover:text-theme-ink-strong'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Đăng Ký</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {authPromptMessage && (
            <div className="p-3 rounded-2xl bg-theme-accent-soft border border-theme-accent/30 text-xs text-theme-ink-strong flex items-start gap-2.5">
              <Ticket className="w-4 h-4 text-theme-accent-ink shrink-0 mt-0.5" />
              <span>{authPromptMessage}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs text-red-500 font-medium flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {authModalTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1.5">
                  Email hoặc Số điện thoại <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type="text"
                    required
                    placeholder="nguyenvanan@gmail.com hoặc 0912 345 678"
                    value={loginForm.identifier}
                    onChange={(e) => setLoginForm((p) => ({ ...p, identifier: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1.5">
                  Mật khẩu <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Nhập mật khẩu (mẫu: 123456)"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-10 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-muted hover:text-theme-ink-strong cursor-pointer"
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 font-bold text-xs uppercase tracking-wider shadow-md active:scale-98 transition-all cursor-pointer"
              >
                Đăng Nhập Ngay
              </button>

              {/* Quick Demo Login */}
              <div className="pt-3 border-t border-theme-border space-y-2">
                <span className="text-xs font-semibold text-theme-muted block">
                  Trải nghiệm nhanh bằng tài khoản mẫu (có sẵn lịch sử vé):
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {demoAccounts.map((acc) => (
                    <button
                      key={acc.userId}
                      type="button"
                      onClick={() => loginWithDemo(acc.userId)}
                      className="px-3 py-2 rounded-xl bg-theme-surface hover:bg-theme-page border border-theme-border hover:border-theme-accent/60 text-left transition-colors cursor-pointer group"
                    >
                      <span className="text-xs font-bold text-theme-ink-strong block truncate group-hover:text-theme-accent-ink">
                        {acc.fullName}
                      </span>
                      <span className="text-xs text-theme-muted block truncate">
                        {acc.bookingsCount} đơn vé cũ
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type="text"
                    required
                    placeholder="Ví dụ: Nguyễn Minh Tâm"
                    value={registerForm.fullName}
                    onChange={(e) => setRegisterForm((p) => ({ ...p, fullName: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    value={registerForm.phone}
                    onChange={(e) => setRegisterForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1">
                  Email nhận vé điện tử <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-4 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-1">
                  Mật khẩu (tối thiểu 6 ký tự) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="Nhập mật khẩu"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                    className="w-full rounded-xl pl-10 pr-10 py-2.5 text-sm bg-theme-page border border-theme-border text-theme-ink-strong focus:outline-none focus:border-theme-accent transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-muted hover:text-theme-ink-strong cursor-pointer"
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#E2B755] hover:bg-[#d4a843] text-stone-950 font-bold text-xs uppercase tracking-wider shadow-md active:scale-98 transition-all cursor-pointer mt-1"
              >
                Tạo Tài Khoản & Đăng Nhập
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
