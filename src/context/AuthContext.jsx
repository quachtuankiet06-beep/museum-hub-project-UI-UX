import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import userBookingsData from '../data/user_bookings.json';
import { useMuseum } from './MuseumContext';

const AuthContext = createContext(null);

const USERS_STORAGE_KEY = 'mh_auth_users_v1';
const SESSION_STORAGE_KEY = 'mh_auth_session_v1';

const normalizePhone = (value) => (value || '').replace(/\D/g, '');
const normalizeEmail = (value) => (value || '').trim().toLowerCase();

// Tạo danh sách tài khoản mẫu từ user_bookings.json (mật khẩu mặc định: 123456)
const SEEDED_DEMO_USERS = userBookingsData.map((u) => ({
  userId: u.userId,
  fullName: u.fullName,
  phone: u.phone,
  email: u.email,
  password: '123456',
  isDemo: true,
  bookingsCount: Array.isArray(u.bookings) ? u.bookings.length : 0,
}));

function sanitizePublicUser(u) {
  if (!u) return null;
  return {
    userId: u.userId,
    fullName: u.fullName,
    phone: u.phone,
    email: u.email,
    isDemo: Boolean(u.isDemo),
    createdAt: u.createdAt || null,
  };
}

export function AuthProvider({ children }) {
  const { showToast } = useMuseum();

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      return null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login'); // 'login' | 'register'
  const [authPromptMessage, setAuthPromptMessage] = useState('');
  const pendingSuccessRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(registeredUsers));
    } catch (e) {
      console.error(e);
    }
  }, [registeredUsers]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const allUsers = [...SEEDED_DEMO_USERS, ...registeredUsers];

  const openAuthModal = useCallback((tab = 'login', options = {}) => {
    setAuthModalTab(tab === 'register' ? 'register' : 'login');
    setAuthPromptMessage(options.message || '');
    pendingSuccessRef.current = typeof options.onSuccess === 'function' ? options.onSuccess : null;
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setAuthPromptMessage('');
    pendingSuccessRef.current = null;
  }, []);

  const completeAuthSuccess = useCallback((loggedUser, toastMsg) => {
    const publicUser = sanitizePublicUser(loggedUser);
    setUser(publicUser);
    setIsAuthModalOpen(false);
    setAuthPromptMessage('');
    if (toastMsg) {
      showToast(toastMsg, 'success');
    }
    const callback = pendingSuccessRef.current;
    pendingSuccessRef.current = null;
    if (callback) {
      setTimeout(() => callback(publicUser), 50);
    }
    return publicUser;
  }, [showToast]);

  const login = useCallback(({ identifier, password }) => {
    const rawId = (identifier || '').trim();
    const cleanEmail = normalizeEmail(rawId);
    const cleanPhone = normalizePhone(rawId);

    if (!rawId || !password) {
      return { ok: false, error: 'Vui lòng nhập đầy đủ Email/SĐT và Mật khẩu.' };
    }

    const matched = allUsers.find((u) => {
      const emailMatch = cleanEmail && normalizeEmail(u.email) === cleanEmail;
      const phoneMatch = cleanPhone.length >= 8 && normalizePhone(u.phone) === cleanPhone;
      return emailMatch || phoneMatch;
    });

    if (!matched) {
      return { ok: false, error: 'Không tìm thấy tài khoản với Email hoặc Số điện thoại này.' };
    }

    if (matched.password !== password) {
      return { ok: false, error: 'Mật khẩu chưa chính xác. (Tài khoản mẫu dùng mật khẩu: 123456)' };
    }

    const publicUser = completeAuthSuccess(matched, `Chào mừng ${matched.fullName} đã quay trở lại!`);
    return { ok: true, user: publicUser };
  }, [allUsers, completeAuthSuccess]);

  const register = useCallback(({ fullName, phone, email, password }) => {
    const trimmedName = (fullName || '').trim();
    const trimmedPhone = (phone || '').trim();
    const trimmedEmail = (email || '').trim();
    const cleanEmail = normalizeEmail(trimmedEmail);
    const cleanPhone = normalizePhone(trimmedPhone);

    if (!trimmedName) {
      return { ok: false, error: 'Vui lòng nhập họ và tên.' };
    }
    if (cleanPhone.length < 9 || cleanPhone.length > 11) {
      return { ok: false, error: 'Số điện thoại không hợp lệ (cần 9–11 chữ số).' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return { ok: false, error: 'Địa chỉ email chưa đúng định dạng.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Mật khẩu cần có ít nhất 6 ký tự.' };
    }

    const duplicate = allUsers.find(
      (u) => normalizeEmail(u.email) === cleanEmail || normalizePhone(u.phone) === cleanPhone
    );
    if (duplicate) {
      return { ok: false, error: 'Email hoặc Số điện thoại này đã được đăng ký. Vui lòng đăng nhập.' };
    }

    const newUser = {
      userId: `usr-${cleanPhone || Date.now()}`,
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      password,
      isDemo: false,
      createdAt: new Date().toISOString(),
    };

    setRegisteredUsers((prev) => [newUser, ...prev]);
    const publicUser = completeAuthSuccess(
      newUser,
      `Đăng ký thành công! Xin chào ${trimmedName}.`
    );
    return { ok: true, user: publicUser };
  }, [allUsers, completeAuthSuccess]);

  const loginWithDemo = useCallback((userId) => {
    const demoUser = SEEDED_DEMO_USERS.find((u) => u.userId === userId);
    if (!demoUser) {
      return { ok: false, error: 'Không tìm thấy tài khoản trải nghiệm.' };
    }
    const publicUser = completeAuthSuccess(
      demoUser,
      `Đã đăng nhập tài khoản mẫu: ${demoUser.fullName}`
    );
    return { ok: true, user: publicUser };
  }, [completeAuthSuccess]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('Bạn đã đăng xuất khỏi tài khoản.');
  }, [showToast]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        demoAccounts: SEEDED_DEMO_USERS,
        isAuthModalOpen,
        authModalTab,
        authPromptMessage,
        setAuthModalTab,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        loginWithDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
