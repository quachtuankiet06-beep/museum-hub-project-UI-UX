import React, { useState, useEffect } from 'react';
import { Ticket, Calendar, Clock, User, Phone, Mail, CreditCard, QrCode, CheckCircle2, Download, Printer, ArrowLeft, ArrowRight, Sparkles, Headphones, Building2, Check, Search, UserCheck, MapPin, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMuseum } from '../context/MuseumContext';
import { useTheme } from '../context/ThemeContext';
import PaymentQRModal from '../components/PaymentQRModal';
import userBookingsData from '../data/user_bookings.json';

import momoLogo from '../assets/MoMo_Logo_App.svg.webp';
import visaMastercardLogo from '../assets/visa_mastercard.png';
import bankLogo from '../assets/bank_logo.avif';
import audioGuideImg from '../assets/thiet-bi-thuyet-minh-otg-2003.png';
import qrPayImg from '../assets/qrcode_pay_ticket.png';

// Danh sách các ngân hàng phục vụ thanh toán VietQR (nằm trong logo bank vietnam)
const SUPPORTED_BANKS = [
  { id: 'vcb', name: 'Vietcombank', fullName: 'Ngoại Thương Việt Nam', shortName: 'VCB', accNo: '0071001928374', color: 'bg-emerald-700 text-white' },
  { id: 'mbb', name: 'MB Bank', fullName: 'Quân Đội', shortName: 'MB', accNo: '190088899988', color: 'bg-blue-600 text-white' },
  { id: 'tcb', name: 'Techcombank', fullName: 'Kỹ Thương Việt Nam', shortName: 'TCB', accNo: '190366688822', color: 'bg-red-600 text-white' },
  { id: 'bidv', name: 'BIDV', fullName: 'Đầu tư & Phát triển VN', shortName: 'BIDV', accNo: '1201000888899', color: 'bg-teal-700 text-white' },
  { id: 'ctg', name: 'VietinBank', fullName: 'Công Thương Việt Nam', shortName: 'CTG', accNo: '101888999000', color: 'bg-sky-700 text-white' },
  { id: 'acb', name: 'ACB', fullName: 'Á Châu', shortName: 'ACB', accNo: '288899998888', color: 'bg-blue-800 text-white' },
  { id: 'tpb', name: 'TPBank', fullName: 'Tiên Phong', shortName: 'TPB', accNo: '039988899901', color: 'bg-purple-700 text-white' },
  { id: 'vpb', name: 'VPBank', fullName: 'VN Thịnh Vượng', shortName: 'VPB', accNo: '189988822211', color: 'bg-emerald-600 text-white' },
  { id: 'agr', name: 'Agribank', fullName: 'Nông nghiệp & PTNT', shortName: 'VBA', accNo: '1401205888999', color: 'bg-red-800 text-white' },
  { id: 'stb', name: 'Sacombank', fullName: 'Sài Gòn Thương Tín', shortName: 'STB', accNo: '060288899911', color: 'bg-blue-700 text-white' },
  { id: 'hdb', name: 'HDBank', fullName: 'Phát triển TP.HCM', shortName: 'HDB', accNo: '088704088899', color: 'bg-amber-600 text-white' },
  { id: 'msb', name: 'MSB', fullName: 'Hàng Hải Việt Nam', shortName: 'MSB', accNo: '031010188899', color: 'bg-orange-600 text-white' },
];

export default function BookingPage({ initialMuseumSlug = '', navigate }) {
  const { museums, getTicketsByMuseum, showToast } = useMuseum();
  const { isLight } = useTheme();

  // Tab điều hướng chính: 'book' (Đặt vé) | 'lookup' (Tra cứu vé)
  const [activeTab, setActiveTab] = useState('book');

  // Wizard state: 1 (Select), 2 (Tickets), 3 (Customer), 4 (Confirmation)
  const [step, setStep] = useState(1);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [audioGuideCount, setAudioGuideCount] = useState(0);

  // State phục vụ Tra cứu thông tin vé đã đặt
  const [searchPhone, setSearchPhone] = useState('');
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [viewingQRBooking, setViewingQRBooking] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [lookupErrors, setLookupErrors] = useState({});

  // Kênh thanh toán: 'momo' | 'bank' và ngân hàng cụ thể được chọn
  const [paymentChannel, setPaymentChannel] = useState('momo');
  const [selectedBankId, setSelectedBankId] = useState('vcb');

  // Form State
  const defaultMuseum = museums.find(m => m.slug === initialMuseumSlug) || museums[0];
  const [selectedMuseumId, setSelectedMuseumId] = useState(defaultMuseum.id);
  const [visitDate, setVisitDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [visitTime, setVisitTime] = useState('09:00');

  // Tickets state
  const activeMuseum = museums.find(m => m.id === selectedMuseumId) || museums[0];
  const activeMuseumTickets = getTicketsByMuseum ? getTicketsByMuseum(activeMuseum.id) : [];
  const [ticketQuantities, setTicketQuantities] = useState({});

  useEffect(() => {
    // initialize quantities for this museum's ticket types
    const init = {};
    activeMuseumTickets.forEach((tp, idx) => {
      init[tp.id] = (tp.type === 'adult' || idx === 0) ? 1 : 0;
    });
    setTicketQuantities(init);
  }, [selectedMuseumId, activeMuseumTickets.length]);

  // Customer state
  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    email: '',
    paymentMethod: 'transfer_momo',
  });

  // Confirmed booking state
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Price calculations
  const calculateTotal = () => {
    let total = 0;
    activeMuseumTickets.forEach(tp => {
      const qty = ticketQuantities[tp.id] || 0;
      total += qty * (tp.price || 0);
    });
    total += audioGuideCount * 20000;
    return total;
  };

  const totalTicketsCount = Object.values(ticketQuantities).reduce((acc, q) => acc + q, 0);

  const handleQtyChange = (ticketId, delta) => {
    setTicketQuantities(prev => {
      const curr = prev[ticketId] || 0;
      const next = Math.max(0, curr + delta);
      return { ...prev, [ticketId]: next };
    });
  };

  const finalizeBooking = (bookingData) => {
    setConfirmedBooking(bookingData);
    setStep(4);
    setIsQRModalOpen(false);

    // Lưu đơn đặt vé vào localStorage để hỗ trợ tra cứu tức thời
    try {
      const existing = JSON.parse(localStorage.getItem('mh_user_bookings') || '[]');
      existing.unshift(bookingData);
      localStorage.setItem('mh_user_bookings', JSON.stringify(existing));
    } catch (e) { }

    // Trigger Confetti!
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1C2024', '#D8D5CD', '#10b981'],
      });
    } catch (e) { }
    showToast('🎉 Thanh toán thành công! Vé điện tử kèm mã QR đã sẵn sàng.');
  };

  // Hàm xử lý tra cứu thông tin vé qua Số điện thoại và Email
  const executeLookup = (phoneToSearch, emailToSearch) => {
    const rawPhone = (phoneToSearch || '').trim();
    const rawEmail = (emailToSearch || '').trim();

    const lErrors = {};
    if (!rawPhone) lErrors.phone = 'Vui lòng nhập số điện thoại';
    if (!rawEmail) lErrors.email = 'Vui lòng nhập địa chỉ email';

    if (Object.keys(lErrors).length > 0) {
      setLookupErrors(lErrors);
      showToast('Vui lòng điền đầy đủ Số điện thoại và Email để tra cứu vé!', 'warning');
      return;
    }
    setLookupErrors({});

    const cleanPhone = rawPhone.replace(/\D/g, '');
    const cleanEmail = rawEmail.toLowerCase();

    // 1. Tìm trong mock data file user_bookings.json
    let matchedUser = userBookingsData.find(u => {
      const uPhone = (u.phone || '').replace(/\D/g, '');
      const uEmail = (u.email || '').trim().toLowerCase();
      return uPhone === cleanPhone && uEmail === cleanEmail;
    });

    let combinedUser = matchedUser ? JSON.parse(JSON.stringify(matchedUser)) : null;

    // 2. Tìm thêm các vé người dùng mới đặt trong phiên hiện tại từ localStorage
    try {
      const localBookings = JSON.parse(localStorage.getItem('mh_user_bookings') || '[]');
      const matchingLocal = localBookings.filter(b => {
        const bPhone = (b.customer?.phone || '').replace(/\D/g, '');
        const bEmail = (b.customer?.email || '').trim().toLowerCase();
        return bPhone === cleanPhone && bEmail === cleanEmail;
      });

      if (matchingLocal.length > 0) {
        const formattedLocal = matchingLocal.map(lb => ({
          bookingId: lb.bookingCode,
          bookingCode: lb.bookingCode,
          museumId: lb.museumId,
          museumName: lb.museumName,
          museumAddress: museums.find(m => m.id === lb.museumId)?.address || '',
          visitDate: lb.visitDate,
          visitTime: lb.visitTime,
          bookingCreatedAt: new Date().toISOString(),
          paymentMethod: lb.customer?.paymentMethod || lb.paymentMethod || 'transfer_momo',
          paymentStatus: 'paid',
          totalAmount: lb.totalAmount,
          totalTickets: (lb.tickets || []).reduce((acc, t) => acc + (t.quantity || 0), 0) || 1,
          ticketItems: (lb.tickets || []).map(t => ({
            ticketId: t.ticketId || t.id,
            ticketType: t.ticketType || 'standard',
            ticketName: t.name || t.ticketName,
            unitPrice: t.unitPrice || t.price || 0,
            quantity: t.quantity || 1,
            subtotal: t.subtotal || ((t.unitPrice || t.price || 0) * (t.quantity || 1)),
          }))
        }));

        if (combinedUser) {
          combinedUser.bookings = [...formattedLocal, ...(combinedUser.bookings || [])];
          combinedUser.totalTicketsPurchased = (combinedUser.totalTicketsPurchased || 0) + formattedLocal.reduce((acc, b) => acc + b.totalTickets, 0);
        } else {
          const first = matchingLocal[0];
          combinedUser = {
            userId: `usr-${cleanPhone}`,
            fullName: first.customer?.fullName || 'Khách hàng',
            phone: first.customer?.phone || rawPhone,
            email: first.customer?.email || rawEmail,
            totalTicketsPurchased: formattedLocal.reduce((acc, b) => acc + b.totalTickets, 0),
            bookings: formattedLocal,
          };
        }
      }
    } catch (e) { }

    setHasSearched(true);
    if (combinedUser) {
      setSearchResult(combinedUser);
      showToast('✅ Đã tìm thấy thông tin đơn đặt vé của quý khách!');
    } else {
      setSearchResult(null);
      showToast('Không tìm thấy thông tin vé phù hợp với SĐT và Email này.', 'warning');
    }
  };

  const handleLookupSubmit = (e) => {
    e.preventDefault();
    executeLookup(searchPhone, searchEmail);
  };

  const fillSampleUser = (sample) => {
    setSearchPhone(sample.phone);
    setSearchEmail(sample.email);
    executeLookup(sample.phone, sample.email);
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!visitDate) {
        showToast('Vui lòng chọn ngày tham quan!', 'warning');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (totalTicketsCount === 0) {
        showToast('Vui lòng chọn ít nhất 1 vé tham quan!', 'warning');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      const errors = {};
      if (!customer.fullName.trim()) {
        errors.fullName = 'Vui lòng nhập họ và tên người nhận vé';
      }
      if (!customer.phone.trim()) {
        errors.phone = 'Vui lòng nhập số điện thoại di động';
      }
      if (!customer.email.trim()) {
        errors.email = 'Vui lòng nhập email nhận vé điện tử';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
        errors.email = 'Địa chỉ email chưa đúng định dạng';
      }

      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        showToast('Vui lòng điền đầy đủ các trường thông tin bắt buộc được tô đỏ!', 'warning');
        return;
      }
      setFormErrors({});
      // Tạo mã đơn và booking data
      const code = `MH-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

      // Danh sách vé và dịch vụ đã chọn
      const bookedItems = activeMuseumTickets.map(tp => ({
        ticketId: tp.id,
        name: tp.name,
        quantity: ticketQuantities[tp.id] || 0,
        unitPrice: tp.price,
        subtotal: (ticketQuantities[tp.id] || 0) * (tp.price || 0),
      })).filter(t => t.quantity > 0);

      // Thêm dịch vụ máy thuyết minh nếu khách có chọn
      if (audioGuideCount > 0) {
        bookedItems.push({
          ticketId: 'service-audio-guide',
          name: 'Thiết bị Thuyết minh Tự động (Audio Guide)',
          quantity: audioGuideCount,
          unitPrice: 20000,
          subtotal: audioGuideCount * 20000,
          isService: true,
        });
      }

      const chosenBank = SUPPORTED_BANKS.find(b => b.id === selectedBankId) || SUPPORTED_BANKS[0];

      let payChannelInfo = {
        type: 'card',
        name: 'Thẻ Quốc Tế (Visa / Mastercard)',
        shortName: 'Visa / Mastercard',
        accNo: 'Cổng thanh toán thẻ quốc tế',
      };

      if (customer.paymentMethod === 'transfer_momo') {
        if (paymentChannel === 'momo') {
          payChannelInfo = {
            type: 'momo',
            name: 'Ví Điện Tử MoMo',
            shortName: 'MoMo',
            accNo: '0912 345 678 (Bảo Tàng Hub)',
            color: 'bg-[#A50064] text-white',
          };
        } else {
          payChannelInfo = {
            type: 'bank',
            ...chosenBank,
          };
        }
      }

      const bookingData = {
        id: `bk-${Date.now()}`,
        bookingCode: code,
        museumId: activeMuseum.id,
        museumName: activeMuseum.name,
        visitDate,
        visitTime,
        items: bookedItems,
        tickets: bookedItems,
        audioGuideCount,
        totalAmount: calculateTotal(),
        customer,
        paymentMethod: customer.paymentMethod,
        selectedChannel: payChannelInfo,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      setPendingBooking(bookingData);

      // Luôn mở Modal hiển thị mã QR (từ qrcode_pay_ticket.png)
      setIsQRModalOpen(true);
    }
  };

  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-theme-accent uppercase tracking-widest block mb-2">Hệ Thống Bán Vé Điện Tử</span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-theme-ink-strong">
          {activeTab === 'book' ? 'Đặt Vé Tham Quan Bảo Tàng' : 'Tra Cứu Thông Tin Vé Điện Tử'}
        </h1>
        <p className="text-sm text-theme-muted mt-2 leading-relaxed">
          {activeTab === 'book'
            ? 'Thủ tục nhanh chóng, nhận vé mã QR vào cổng trực tiếp không cần xếp hàng mua vé giấy.'
            : 'Kiểm tra thông tin vé, lịch sử các lần đặt vé và lấy mã QR vào cổng bằng Số điện thoại & Email.'}
        </p>
      </div>

      {/* Navigation Tabs: Đặt vé mới vs Tra cứu thông tin vé */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 rounded-full bg-theme-surface-soft border border-theme-border shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'book'
                ? 'bg-theme-accent text-white shadow-sm'
                : 'text-theme-muted hover:text-theme-ink-strong'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Đặt Vé Mới</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('lookup')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'lookup'
                ? 'bg-theme-accent text-white shadow-sm'
                : 'text-theme-muted hover:text-theme-ink-strong'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Tra Cứu Thông Tin Vé</span>
          </button>
        </div>
      </div>

      {/* TAB 1: FLOW ĐẶT VÉ MỚI (4 BƯỚC WIZARD) */}
      {activeTab === 'book' && (
        <div className="space-y-10 animate-fade-in">
          {/* Stepper Wizard Indicator with Green Progress Line */}
          <div className="relative">
            {/* Background Track Line */}
            <div className="absolute top-4 sm:top-5 -translate-y-1/2 left-[12.5%] right-[12.5%] h-1 bg-[#E2DED5] rounded-full z-0">
              {/* Active Green Progress Line (Line màu xanh lá biểu thị tiến trình) */}
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-in-out shadow-xs"
                style={{
                  width: `${((step - 1) / 3) * 100}%`
                }}
              />
            </div>

            {/* Stepper Steps Grid */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center relative z-10">
              {[
                { num: 1, title: 'Bảo Tàng & Ngày' },
                { num: 2, title: 'Chọn Loại Vé' },
                { num: 3, title: 'Thông Tin & TT' },
                { num: 4, title: 'Xác Nhận & QR' },
              ].map(s => {
                const isCurrent = step === s.num;
                const isDone = step > s.num;
                return (
                  <div
                    key={s.num}
                    className="space-y-1.5 cursor-pointer"
                    onClick={() => s.num < step && setStep(s.num)}
                  >
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-all ${
                      isDone
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                        : isCurrent
                          ? 'bg-theme-accent border-emerald-500 text-white shadow-md ring-4 ring-emerald-500/20'
                          : 'bg-theme-card border-theme-border text-theme-muted'
                    }`}>
                      {isDone ? '✓' : s.num}
                    </div>
                    <span className={`text-[10px] sm:text-xs block font-semibold truncate transition-colors ${
                      isCurrent
                        ? 'text-emerald-700 font-bold'
                        : isDone
                          ? 'text-theme-ink-strong'
                          : 'text-theme-muted'
                    }`}>
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

      {/* Step Container Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-8">

        {/* STEP 1: Select Museum, Date & Time */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="font-serif font-bold text-xl text-theme-ink-strong flex items-center gap-2">
              <Ticket className="w-5 h-5 text-theme-ink-strong" />
              <span>Bước 1: Chọn Bảo Tàng & Thời Gian Tham Quan</span>
            </h3>

            <div className="space-y-4">
              {/* Museum Selector */}
              <div>
                <label className="text-xs font-semibold text-theme-muted block mb-2">Chọn Bảo Tàng:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {museums.map(m => (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMuseumId(m.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                        selectedMuseumId === m.id
                          ? 'bg-theme-page border-theme-accent shadow-sm ring-1 ring-theme-accent'
                          : 'bg-theme-card border-theme-border text-theme-ink hover:border-theme-accent/40'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-theme-surface flex-shrink-0">
                        <img src={m.coverImage} alt={m.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-theme-ink-strong truncate">{m.name}</div>
                        <div className="text-[10px] text-theme-muted">📍 {m.city}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-semibold text-theme-muted block mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-theme-ink-strong" />
                    <span>Ngày tham quan:</span>
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-theme-page border border-theme-border rounded-full px-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none focus:border-theme-accent"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-theme-muted block mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-theme-ink-strong" />
                    <span>Khung giờ vào cổng:</span>
                  </label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-theme-page border border-theme-border rounded-full px-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none focus:border-theme-accent"
                  >
                    <option value="08:30">08:30 - 10:00 (Sáng sớm)</option>
                    <option value="09:00">09:00 - 10:30 (Buổi sáng)</option>
                    <option value="10:30">10:30 - 12:00 (Trưa)</option>
                    <option value="13:30">13:30 - 15:00 (Đầu giờ chiều)</option>
                    <option value="15:00">15:00 - 16:30 (Chiều mát)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={handleNextStep}
                className="px-8 py-3 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm hover:brightness-105 transition-all"
              >
                <span>Tiếp Theo: Chọn Loại Vé</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Select Ticket Quantities */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="font-serif font-bold text-xl text-theme-ink-strong flex items-center gap-2">
              <Ticket className="w-5 h-5 text-theme-ink-strong" />
              <span>Bước 2: Chọn Số Lượng Vé ({activeMuseum.name})</span>
            </h3>

            <div className="space-y-3">
              {activeMuseumTickets.map(tp => {
                const qty = ticketQuantities[tp.id] || 0;
                return (
                  <div
                    key={tp.id}
                    className="p-4 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-theme-ink-strong text-sm">{tp.name}</h4>
                      <p className="text-[11px] text-theme-muted line-clamp-1">{tp.description}</p>
                      <span className="text-xs text-theme-ink-strong font-semibold mt-0.5 block">
                        {tp.price === 0 ? 'Miễn phí' : `${tp.price.toLocaleString('vi-VN')} đ / vé`}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <button
                        onClick={() => handleQtyChange(tp.id, -1)}
                        className="w-8 h-8 rounded-full border border-theme-accent text-theme-ink-strong hover:bg-theme-accent hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-theme-ink-strong text-sm">{qty}</span>
                      <button
                        onClick={() => handleQtyChange(tp.id, 1)}
                        className="w-8 h-8 rounded-full border border-theme-accent text-theme-ink-strong hover:bg-theme-accent hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DỊCH VỤ BỔ SUNG: Dịch vụ tùy chọn cho chuyến tham quan (Chuẩn ticket.baotangchungtichchientranh.vn) */}
            <div className="pt-2 space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-theme-border">
                <div>
                  <h4 className="font-serif font-bold text-base text-theme-ink-strong flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-theme-ink-strong" />
                    <span>DỊCH VỤ BỔ SUNG</span>
                  </h4>
                  <p className="text-xs text-theme-muted">
                    Dịch vụ tùy chọn giúp nâng cao trải nghiệm tham quan của bạn
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                  Đề xuất khi mua vé
                </span>
              </div>

              {/* Card Dịch vụ Thiết Bị Máy Thuyết Minh */}
              <div className="p-4 rounded-2xl bg-theme-card border border-theme-accent/30 hover:border-theme-accent shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-slate-50 p-1 flex-shrink-0 border border-slate-200 flex items-center justify-center">
                    <img
                      src={audioGuideImg}
                      alt="Thiết bị thuyết minh tự động Audio Guide OTG-2003"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.src = '/thiet-bi-thuyet-minh-otg-2003.png';
                      }}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h5 className="font-bold text-theme-ink-strong text-sm sm:text-base">
                        Thiết Bị Thuyết Minh Tự Động (Audio Guide)
                      </h5>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-theme-ink-strong border border-blue-200">
                        8 Ngôn ngữ
                      </span>
                    </div>
                    <p className="text-xs text-theme-muted mt-0.5 leading-relaxed max-w-xl">
                      Thiết bị cầm tay kèm tai nghe chuyên dụng, tự động phát thuyết minh đa ngôn ngữ (Việt, Anh, Pháp, Nga, Tây Ban Nha, Hàn, Nhật, Hoa) khi bạn di chuyển qua từng gian trưng bày.
                    </p>
                    <span className="text-xs sm:text-sm font-bold text-theme-ink-strong mt-1.5 block">
                      20.000 đ / thiết bị
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center flex-shrink-0 bg-theme-page p-2 rounded-2xl border border-theme-border">
                  <button
                    type="button"
                    onClick={() => setAudioGuideCount(prev => Math.max(0, prev - 1))}
                    className="w-8 h-8 rounded-full border border-theme-accent text-theme-ink-strong hover:bg-theme-accent hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-bold text-theme-ink-strong text-sm">{audioGuideCount}</span>
                  <button
                    type="button"
                    onClick={() => setAudioGuideCount(prev => prev + 1)}
                    className="w-8 h-8 rounded-full border border-theme-accent text-theme-ink-strong hover:bg-theme-accent hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Total Summary */}
            <div className="p-4 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-between">
              <div>
                <span className="text-xs text-theme-muted block">Tổng số lượng vé & dịch vụ:</span>
                <span className="text-sm font-bold text-theme-ink-strong">
                  {totalTicketsCount} vé {audioGuideCount > 0 ? `+ ${audioGuideCount} máy Audio Guide` : ''}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-theme-muted block">Tổng thanh toán:</span>
                <span className="text-xl font-bold text-theme-ink-strong">
                  {calculateTotal().toLocaleString('vi-VN')} đ
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-2.5 rounded-full bg-theme-surface hover:bg-[#D3CFC2] text-theme-ink font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại</span>
              </button>

              <button
                onClick={handleNextStep}
                className="px-8 py-3 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm hover:brightness-105 transition-all"
              >
                <span>Tiếp Theo: Thông Tin Khách Hàng</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Customer Information & Payment Method */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="font-serif font-bold text-xl text-theme-ink-strong flex items-center gap-2">
              <User className="w-5 h-5 text-theme-ink-strong" />
              <span>Bước 3: Thông Tin Khách Hàng & Thanh Toán</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`text-xs font-semibold block mb-1 ${formErrors.fullName ? 'text-red-500 font-bold' : 'text-theme-muted'}`}>
                  Họ và tên người nhận vé <span className="text-red-500 font-bold">*</span>:
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={customer.fullName}
                  onChange={(e) => {
                    setCustomer({ ...customer, fullName: e.target.value });
                    if (formErrors.fullName) setFormErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  className={`w-full rounded-full px-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none border transition-all ${
                    formErrors.fullName
                      ? 'bg-red-500/5 border-red-500 ring-2 ring-red-500/20 focus:border-red-500'
                      : 'bg-theme-page border-theme-border focus:border-theme-accent'
                  }`}
                />
                {formErrors.fullName && (
                  <p className="text-[11px] text-red-500 font-medium mt-1 pl-2">{formErrors.fullName}</p>
                )}
              </div>

              <div>
                <label className={`text-xs font-semibold block mb-1 ${formErrors.phone ? 'text-red-500 font-bold' : 'text-theme-muted'}`}>
                  Số điện thoại di động <span className="text-red-500 font-bold">*</span>:
                </label>
                <input
                  type="tel"
                  placeholder="Ví dụ: 0912 345 678"
                  value={customer.phone}
                  onChange={(e) => {
                    setCustomer({ ...customer, phone: e.target.value });
                    if (formErrors.phone) setFormErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className={`w-full rounded-full px-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none border transition-all ${
                    formErrors.phone
                      ? 'bg-red-500/5 border-red-500 ring-2 ring-red-500/20 focus:border-red-500'
                      : 'bg-theme-page border-theme-border focus:border-theme-accent'
                  }`}
                />
                {formErrors.phone && (
                  <p className="text-[11px] text-red-500 font-medium mt-1 pl-2">{formErrors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className={`text-xs font-semibold block mb-1 ${formErrors.email ? 'text-red-500 font-bold' : 'text-theme-muted'}`}>
                  Email nhận vé điện tử (QR Code) <span className="text-red-500 font-bold">*</span>:
                </label>
                <input
                  type="email"
                  placeholder="Ví dụ: nguyenvanan@gmail.com"
                  value={customer.email}
                  onChange={(e) => {
                    setCustomer({ ...customer, email: e.target.value });
                    if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className={`w-full rounded-full px-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none border transition-all ${
                    formErrors.email
                      ? 'bg-red-500/5 border-red-500 ring-2 ring-red-500/20 focus:border-red-500'
                      : 'bg-theme-page border-theme-border focus:border-theme-accent'
                  }`}
                />
                {formErrors.email && (
                  <p className="text-[11px] text-red-500 font-medium mt-1 pl-2">{formErrors.email}</p>
                )}
              </div>
            </div>

            {/* Payment Method Selector: Gộp MoMo & Ngân Hàng thành 1 Frame và Frame Thẻ Quốc Tế */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-semibold text-theme-muted block">
                Phương thức thanh toán trực tuyến:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* FRAME 1: Chuyển khoản Ngân Hàng & Ví MoMo (Gộp chung trong 1 Frame) */}
                <div
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'transfer_momo' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                    customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet'
                      ? 'bg-theme-accent-soft border-theme-accent shadow-sm ring-1 ring-theme-accent'
                      : 'bg-theme-card border-theme-border hover:border-theme-border-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-theme-ink-strong">
                          Chuyển Khoản Ngân Hàng & Ví MoMo
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-400 text-stone-950">
                          Khuyên dùng
                        </span>
                      </div>
                      <div className="text-[11px] text-theme-muted mt-1 leading-relaxed">
                        Quét mã VietQR thanh toán 24/7 từ ứng dụng MoMo hoặc bất kỳ ngân hàng nào
                      </div>
                    </div>

                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 border-theme-accent">
                      {(customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet') && (
                        <div className="w-2.5 h-2.5 rounded-full bg-theme-accent" />
                      )}
                    </div>
                  </div>

                  {/* Logo MoMo và Logo Ngân Hàng */}
                  <div className="pt-2 border-t border-theme-border flex items-center gap-2 flex-wrap">
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-theme-border flex items-center shadow-2xs">
                      <img src={momoLogo} alt="MoMo" className="h-4 w-auto object-contain" />
                    </div>
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-theme-border flex items-center shadow-2xs">
                      <img src={bankLogo} alt="Ngân hàng" className="h-4 w-auto object-contain" />
                    </div>
                    <span className="text-[10px] text-theme-muted font-medium">VietQR / MB / VCB / TCB / BIDV...</span>
                  </div>
                </div>

                {/* FRAME 2: Thẻ Quốc Tế (Visa / Mastercard) & ATM */}
                <div
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'card' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                    customer.paymentMethod === 'card'
                      ? 'bg-theme-accent-soft border-theme-accent shadow-sm ring-1 ring-theme-accent'
                      : 'bg-theme-card border-theme-border hover:border-theme-border-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-theme-ink-strong">
                        Thẻ Quốc Tế (Visa / Mastercard) & ATM
                      </div>
                      <div className="text-[11px] text-theme-muted mt-1 leading-relaxed">
                        Thanh toán bảo mật chuẩn quốc tế qua thẻ tín dụng và thẻ ghi nợ
                      </div>
                    </div>

                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 border-theme-accent">
                      {customer.paymentMethod === 'card' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-theme-accent" />
                      )}
                    </div>
                  </div>

                  {/* Logo Visa & Mastercard */}
                  <div className="pt-2 border-t border-theme-border flex items-center gap-2">
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-theme-border flex items-center shadow-2xs">
                      <img src={visaMastercardLogo} alt="Visa & Mastercard" className="h-4 w-auto object-contain" />
                    </div>
                    <span className="text-[10px] text-theme-muted font-medium">Visa, Mastercard, Napas</span>
                  </div>
                </div>
              </div>

              {/* BƯỚC TÍCH CHỌN: KHI CHỌN KHUNG CHUYỂN KHOẢN (MOMO HOẶC NGÂN HÀNG VIỆT NAM) */}
              {(customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet') && (
                <div className="p-4 sm:p-5 rounded-2xl bg-theme-surface border-2 border-theme-accent/35 shadow-sm space-y-4 animate-fade-in mt-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-theme-border">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-theme-accent" />
                      <h4 className="text-xs font-bold text-theme-ink-strong uppercase tracking-wider">
                        Tích Chọn Kênh Thanh Toán (Ví MoMo Hoặc Ngân Hàng):
                      </h4>
                    </div>
                    <span className="text-[11px] text-theme-muted">
                      Chọn trước khi bấm xác nhận xuất mã QR
                    </span>
                  </div>

                  {/* 2 Khung Lựa Chọn: Logo MoMo & Logo Ngân Hàng Việt Nam */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* TÙY CHỌN 1: VÍ MOMO */}
                    <div
                      onClick={() => setPaymentChannel('momo')}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        paymentChannel === 'momo'
                          ? isLight
                            ? 'bg-pink-50/80 border-[#A50064] shadow-xs ring-1 ring-[#A50064]'
                            : 'bg-[#A50064]/15 border-[#E1339A] shadow-xs ring-1 ring-[#E1339A]/70'
                          : 'bg-theme-card border-theme-border hover:border-pink-400/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white p-1 border border-pink-200 shadow-2xs flex items-center justify-center shrink-0">
                          <img src={momoLogo} alt="Logo Ví MoMo" className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-theme-ink-strong">Ví Điện Tử MoMo</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#A50064] text-white">
                              Siêu tốc
                            </span>
                          </div>
                          <p className="text-[11px] text-theme-muted mt-0.5">
                            Quét mã thanh toán trực tiếp qua MoMo
                          </p>
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isLight ? 'border-[#A50064]' : 'border-[#E1339A]'
                      }`}>
                        {paymentChannel === 'momo' && (
                          <div className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-[#A50064]' : 'bg-[#E1339A]'}`} />
                        )}
                      </div>
                    </div>

                    {/* TÙY CHỌN 2: NGÂN HÀNG VIỆT NAM (CÓ LOGO BANK VIETNAM) */}
                    <div
                      onClick={() => setPaymentChannel('bank')}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        paymentChannel === 'bank'
                          ? 'bg-theme-accent-soft border-theme-accent shadow-xs ring-1 ring-theme-accent'
                          : 'bg-theme-card border-theme-border hover:border-theme-border-strong'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 px-2 py-1 rounded-xl bg-white border border-theme-border shadow-2xs flex items-center justify-center shrink-0">
                          <img src={bankLogo} alt="Logo Bank Vietnam" className="h-7 w-auto object-contain max-w-[100px]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-theme-ink-strong">Ngân Hàng Việt Nam</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-theme-accent text-theme-on-accent">
                              VietQR 24/7
                            </span>
                          </div>
                          <p className="text-[11px] text-theme-muted mt-0.5 truncate">
                            {SUPPORTED_BANKS.find(b => b.id === selectedBankId)?.name || 'Hệ thống liên ngân hàng'}
                          </p>
                        </div>
                      </div>

                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 border-theme-accent">
                        {paymentChannel === 'bank' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-theme-accent" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* NẾU TÍCH CHỌN NGÂN HÀNG VIỆT NAM: HIỂN THỊ DANH SÁCH CÁC NGÂN HÀNG CỤ THỂ NẰM TRONG LOGO BANK VIETNAM */}
                  {paymentChannel === 'bank' && (
                    <div className="pt-2 border-t border-theme-border space-y-2.5 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-theme-ink-strong flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-theme-accent-ink" />
                          <span>Tích chọn ngân hàng của bạn trong danh sách đối tác:</span>
                        </label>
                        <span className="text-[10px] text-theme-muted font-medium">12 Ngân hàng VietQR</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-56 overflow-y-auto pr-1">
                        {SUPPORTED_BANKS.map((bank) => {
                          const isSelected = selectedBankId === bank.id;
                          return (
                            <div
                              key={bank.id}
                              onClick={() => setSelectedBankId(bank.id)}
                              className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-1.5 ${
                                isSelected
                                  ? 'border-theme-accent bg-blue-50/90 shadow-2xs ring-1 ring-theme-accent'
                                  : 'border-slate-200 bg-theme-card hover:border-slate-300 hover:bg-slate-50/70'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${bank.color}`}>
                                  {bank.shortName}
                                </span>
                                <div className="min-w-0">
                                  <strong className="text-xs text-theme-ink-strong block truncate">{bank.name}</strong>
                                  <span className="text-[9px] text-slate-500 block truncate">{bank.fullName}</span>
                                </div>
                              </div>

                              <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-theme-accent bg-theme-accent' : 'border-slate-300'
                              }`}>
                                {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-full bg-theme-surface hover:bg-[#D3CFC2] text-theme-ink font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại</span>
              </button>

              <button
                onClick={handleNextStep}
                className="px-8 py-3 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md hover:brightness-105 transition-all"
              >
                {customer.paymentMethod === 'card' ? (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Xác Nhận & Lấy Mã QR Thẻ Quốc Tế</span>
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4" />
                    <span>Xác Nhận & Lấy Mã QR Thanh Toán</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Confirmation & Dynamic QR Code Voucher */}
        {step === 4 && confirmedBooking && (
          <div className="space-y-6 text-center animate-fade-in">

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Đặt vé thành công</span>
            </div>

            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">
              Vé Điện Tử Của Bạn Đã Sẵn Sàng!
            </h3>

            <p className="text-xs text-theme-muted max-w-md mx-auto">
              Vui lòng xuất trình mã QR này tại cổng soát vé hoặc tải xuống để quét trực tiếp tại cửa bảo tàng.
            </p>

            {/* Ticket Voucher Display */}
            <div className="max-w-md mx-auto p-6 rounded-3xl bg-theme-page border-2 border-dashed border-theme-accent shadow-md text-left space-y-4">

              <div className="flex items-center justify-between pb-3 border-b border-theme-border">
                <div>
                  <span className="text-[10px] text-theme-ink-strong uppercase font-bold tracking-widest block">Mã Vé Điện Tử</span>
                  <strong className="text-base font-mono text-theme-ink-strong tracking-wider">{confirmedBooking.bookingCode}</strong>
                </div>
                <div className="w-8 h-8 rounded-full bg-theme-accent/10 flex items-center justify-center text-theme-ink-strong font-bold text-xs">
                  🏛️
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-theme-ink-strong text-base">{confirmedBooking.museumName}</h4>
                <div className="text-xs text-theme-muted mt-1 flex items-center gap-2">
                  <span>📅 Ngày: <strong>{confirmedBooking.visitDate}</strong></span>
                  <span>•</span>
                  <span>⏰ Giờ: <strong>{confirmedBooking.visitTime}</strong></span>
                </div>
              </div>

              {/* Tickets Breakdown */}
              <div className="p-3.5 rounded-2xl bg-theme-card border border-theme-border space-y-1 text-xs">
                {(confirmedBooking.tickets || confirmedBooking.items || []).map((t, i) => (
                  <div key={i} className="flex justify-between text-theme-muted">
                    <span>{t.name || t.label} x {t.quantity}</span>
                    <strong className="text-theme-ink-strong">{t.subtotal === 0 ? 'Miễn phí' : `${t.subtotal.toLocaleString('vi-VN')} đ`}</strong>
                  </div>
                ))}
                <div className="pt-2 border-t border-theme-border flex justify-between font-bold text-theme-ink-strong">
                  <span>Tổng cộng:</span>
                  <span>{confirmedBooking.totalAmount.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

              {/* QR Code Container - Sử dụng ảnh qrcode_pay_ticket.png */}
              <div className="flex flex-col items-center justify-center pt-2">
                <div className="p-3 bg-theme-card rounded-2xl shadow-sm border border-theme-border inline-block">
                  <img
                    src={qrPayImg}
                    alt="Mã QR vé điện tử"
                    className="w-36 h-36 object-contain"
                  />
                </div>
                <span className="text-[11px] text-theme-muted mt-2 font-mono">Quét mã tại cửa kiểm soát</span>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-full bg-theme-page border border-theme-border text-theme-ink text-xs font-semibold flex items-center gap-2 hover:bg-theme-surface transition-all"
              >
                <Printer className="w-4 h-4 text-theme-ink-strong" />
                <span>In Vé / Lưu PDF</span>
              </button>

              <button
                onClick={() => {
                  setStep(1);
                  setConfirmedBooking(null);
                }}
                className="px-6 py-2.5 rounded-full bg-theme-accent text-theme-on-accent text-xs font-semibold shadow-sm hover:brightness-110 transition-all"
              >
                Đặt Thêm Vé Khác
              </button>
            </div>

          </div>
        )}

      </div>
      </div>
      )}

      {/* TAB 2: TRA CỨU THÔNG TIN VÉ QUA SỐ ĐIỆN THOẠI & EMAIL */}
      {activeTab === 'lookup' && (
        <div className="space-y-8 animate-fade-in">
          {/* Card Form Nhập Số Điện Thoại & Email */}
          <div className="p-6 sm:p-10 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-6">
            <div className="pb-4 border-b border-theme-border">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-theme-ink-strong flex items-center gap-2">
                <Search className="w-5 h-5 text-theme-ink-strong" />
                <span>Tra Cứu Vé & Lịch Sử Mua Hàng</span>
              </h3>
              <p className="text-xs sm:text-sm text-theme-muted mt-1">
                Nhập chính xác Số điện thoại và Email quý khách đã sử dụng để mua vé trực tuyến. Hệ thống sẽ trích xuất mã vé, mã QR và chi tiết các loại vé đã mua.
              </p>
            </div>

            <form onSubmit={handleLookupSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`text-xs font-semibold block mb-1.5 ${lookupErrors.phone ? 'text-red-500 font-bold' : 'text-theme-muted'}`}>
                    Số điện thoại đặt vé <span className="text-red-500 font-bold">*</span>:
                  </label>
                  <div className="relative">
                    <Phone className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 ${lookupErrors.phone ? 'text-red-500' : 'text-theme-muted'}`} />
                    <input
                      type="tel"
                      placeholder="Ví dụ: 0912 345 678"
                      value={searchPhone}
                      onChange={(e) => {
                        setSearchPhone(e.target.value);
                        if (lookupErrors.phone) setLookupErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      className={`w-full rounded-full pl-11 pr-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none border transition-all ${
                        lookupErrors.phone
                          ? 'bg-red-500/5 border-red-500 ring-2 ring-red-500/20 focus:border-red-500'
                          : 'bg-theme-page border-theme-border focus:border-theme-accent'
                      }`}
                    />
                  </div>
                  {lookupErrors.phone && (
                    <p className="text-[11px] text-red-500 font-medium mt-1 pl-2">{lookupErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1.5 ${lookupErrors.email ? 'text-red-500 font-bold' : 'text-theme-muted'}`}>
                    Email nhận vé điện tử <span className="text-red-500 font-bold">*</span>:
                  </label>
                  <div className="relative">
                    <Mail className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 ${lookupErrors.email ? 'text-red-500' : 'text-theme-muted'}`} />
                    <input
                      type="email"
                      placeholder="Ví dụ: nguyenvanan@gmail.com"
                      value={searchEmail}
                      onChange={(e) => {
                        setSearchEmail(e.target.value);
                        if (lookupErrors.email) setLookupErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      className={`w-full rounded-full pl-11 pr-4 py-2.5 text-sm text-theme-ink-strong focus:outline-none border transition-all ${
                        lookupErrors.email
                          ? 'bg-red-500/5 border-red-500 ring-2 ring-red-500/20 focus:border-red-500'
                          : 'bg-theme-page border-theme-border focus:border-theme-accent'
                      }`}
                    />
                  </div>
                  {lookupErrors.email && (
                    <p className="text-[11px] text-red-500 font-medium mt-1 pl-2">{lookupErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Dữ liệu mẫu tiện ích cho đồ án / demo */}
              <div className="p-3.5 rounded-2xl bg-theme-page border border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 text-xs text-theme-muted">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="font-semibold text-theme-ink-strong">Dữ liệu mẫu thử nghiệm:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Nguyễn Văn An', phone: '0912 345 678', email: 'nguyenvanan@gmail.com' },
                    { name: 'Lê Thị Mai', phone: '0988 776 655', email: 'lethimai@outlook.com' },
                    { name: 'Trần Quốc Tuấn', phone: '0903 123 456', email: 'tran.quoc.tuan@yahoo.com' },
                    { name: 'Phạm Thị Hoa', phone: '0934 567 890', email: 'phamthihoa.art@gmail.com' },
                  ].map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => fillSampleUser(s)}
                      className="px-2.5 py-1 rounded-full bg-theme-card hover:bg-theme-surface border border-theme-border text-[11px] font-medium text-theme-ink-strong transition-colors"
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-8 py-3 rounded-full bg-theme-accent text-theme-on-accent hover:brightness-110 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>Tra Cứu Thông Tin Vé</span>
                </button>
              </div>
            </form>
          </div>

          {/* KẾT QUẢ TRA CỨU */}
          {hasSearched && (
            <div className="space-y-6">
              {searchResult ? (
                <div className="space-y-6">
                  {/* Khung Thông Tin Khách Hàng */}
                  <div className="p-6 rounded-3xl bg-theme-card border border-theme-border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-theme-accent text-theme-on-accent flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
                        <UserCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-lg text-theme-ink-strong">{searchResult.fullName}</h4>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Khách hàng đã xác thực
                          </span>
                        </div>
                        <div className="text-xs text-theme-muted flex flex-wrap items-center gap-2 mt-1">
                          <span>📞 SĐT: <strong>{searchResult.phone}</strong></span>
                          <span>•</span>
                          <span>✉️ Email: <strong>{searchResult.email}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 self-start md:self-auto bg-theme-page px-5 py-2.5 rounded-2xl border border-theme-border">
                      <div className="text-center">
                        <span className="text-[10px] text-theme-muted uppercase font-bold block">Tổng số vé đã mua</span>
                        <span className="text-base font-bold text-emerald-700">{searchResult.totalTicketsPurchased} vé</span>
                      </div>
                      <div className="w-px h-8 bg-[#E2DED5]" />
                      <div className="text-center">
                        <span className="text-[10px] text-theme-muted uppercase font-bold block">Số lần đặt vé</span>
                        <span className="text-base font-bold text-theme-ink-strong">{searchResult.bookings?.length || 0} đơn</span>
                      </div>
                    </div>
                  </div>

                  {/* Danh Sách Các Đơn Đặt Vé */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif font-bold text-lg text-theme-ink-strong">
                        Danh Sách Đơn Đặt Vé ({searchResult.bookings?.length || 0})
                      </h4>
                      <span className="text-xs text-theme-muted">Được sắp xếp theo thời gian mới nhất</span>
                    </div>

                    {searchResult.bookings.map((b, idx) => (
                      <div
                        key={idx}
                        className="p-6 rounded-3xl bg-theme-card border border-theme-border shadow-xs space-y-4 hover:border-theme-accent/40 transition-colors"
                      >
                        {/* Header Đơn Hàng */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-theme-border">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-theme-page border border-theme-border text-theme-ink-strong">
                              {b.bookingCode}
                            </span>
                            <span className="text-xs text-theme-muted">
                              Ngày đặt: {b.bookingCreatedAt ? new Date(b.bookingCreatedAt).toLocaleDateString('vi-VN') : 'Gần đây'}
                            </span>
                          </div>

                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đã Thanh Toán Thành Công</span>
                          </div>
                        </div>

                        {/* Thông tin Bảo Tàng & Lịch Trình */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <span className="text-[10px] text-theme-muted uppercase font-bold block">Địa điểm bảo tàng</span>
                            <h5 className="font-serif font-bold text-base text-theme-ink-strong">{b.museumName}</h5>
                            {b.museumAddress && (
                              <p className="text-xs text-theme-muted mt-0.5 flex items-start gap-1">
                                <MapPin className="w-3.5 h-3.5 text-theme-muted shrink-0 mt-0.5" />
                                <span>{b.museumAddress}</span>
                              </p>
                            )}
                          </div>

                          <div>
                            <span className="text-[10px] text-theme-muted uppercase font-bold block">Thời gian tham quan</span>
                            <p className="text-xs font-semibold text-theme-ink-strong mt-1 flex items-center gap-2">
                              <span>📅 Ngày: <strong>{b.visitDate}</strong></span>
                              <span>•</span>
                              <span>⏰ Khung giờ: <strong>{b.visitTime}</strong></span>
                            </p>
                            <p className="text-[11px] text-theme-muted mt-1">
                              Hình thức TT: <strong>{b.paymentMethod === 'visa_mastercard' ? 'Thẻ Quốc Tế (Visa/Mastercard)' : 'Chuyển khoản VietQR / MoMo'}</strong>
                            </p>
                          </div>
                        </div>

                        {/* Bảng Chi Tiết Từng Loại Vé (Liên kết thực thể vé) */}
                        <div className="rounded-2xl bg-theme-page border border-theme-border p-4 space-y-2">
                          <div className="flex justify-between items-center text-[11px] font-bold text-theme-muted uppercase tracking-wider pb-1 border-b border-theme-border/60">
                            <span>Loại vé & Dịch vụ</span>
                            <span>Số lượng / Thành tiền</span>
                          </div>

                          <div className="divide-y divide-[#E2DED5]/50 text-xs">
                            {(b.ticketItems || []).map((t, tIdx) => (
                              <div key={tIdx} className="py-2 flex items-center justify-between text-[#333333]">
                                <div>
                                  <span className="font-semibold text-theme-ink-strong block">{t.ticketName}</span>
                                  <span className="text-[10px] text-theme-muted">
                                    Mã vé: <code className="font-mono bg-theme-card px-1 py-0.5 rounded border border-theme-border">{t.ticketId}</code>
                                    {t.ticketType && ` • Phân loại: ${t.ticketType}`}
                                  </span>
                                </div>
                                <div className="text-right">
                                  <span className="font-bold text-theme-ink-strong block">
                                    {(t.subtotal || 0).toLocaleString('vi-VN')} đ
                                  </span>
                                  <span className="text-[10px] text-theme-muted">
                                    {t.quantity} vé × {(t.unitPrice || 0).toLocaleString('vi-VN')} đ
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2.5 border-t border-theme-border flex justify-between items-center font-bold text-sm text-theme-ink-strong">
                            <span>Tổng đơn hàng ({b.totalTickets || (b.ticketItems || []).reduce((a, c) => a + (c.quantity || 0), 0)} vé):</span>
                            <span className="text-base text-emerald-700">{(b.totalAmount || 0).toLocaleString('vi-VN')} đ</span>
                          </div>
                        </div>

                        {/* Nút Tương Tác */}
                        <div className="pt-2 flex flex-wrap items-center justify-end gap-2.5">
                          <button
                            type="button"
                            onClick={() => setViewingQRBooking(b)}
                            className="px-4 py-2 rounded-full bg-theme-accent text-theme-on-accent hover:brightness-110 text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>Xem Mã QR Vào Cổng</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-10 rounded-3xl bg-theme-card border border-theme-border text-center space-y-4 shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
                    <Search className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif font-bold text-xl text-theme-ink-strong">Không Tìm Thấy Thông Tin Vé</h4>
                  <p className="text-xs sm:text-sm text-theme-muted max-w-md mx-auto">
                    Hệ thống không tìm thấy đơn đặt vé nào khớp với Số điện thoại <strong>{searchPhone}</strong> và Email <strong>{searchEmail}</strong>.
                  </p>
                  <p className="text-xs text-theme-muted max-w-sm mx-auto">
                    Quý khách vui lòng kiểm tra lại chính xác số điện thoại và email đã nhập khi mua vé, hoặc thử với các dữ liệu mẫu đã lưu trong hệ thống.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('book')}
                      className="px-6 py-2.5 rounded-full bg-theme-accent text-theme-on-accent text-xs font-semibold hover:brightness-110 transition-all"
                    >
                      Đặt Vé Mới Ngay
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchPhone('0912 345 678');
                        setSearchEmail('nguyenvanan@gmail.com');
                        setTimeout(() => executeLookup('0912 345 678', 'nguyenvanan@gmail.com'), 50);
                      }}
                      className="px-6 py-2.5 rounded-full bg-theme-page border border-theme-border text-[#333333] text-xs font-semibold hover:bg-theme-surface transition-all"
                    >
                      Thử Với Dữ Liệu Mẫu (Nguyễn Văn An)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Modal Xem Mã QR Vé Vào Cổng trong Tra Cứu */}
      {viewingQRBooking && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-md bg-theme-card rounded-3xl border border-theme-border shadow-2xl p-6 sm:p-7 space-y-5 text-center relative animate-scale-up">
            <button
              onClick={() => setViewingQRBooking(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-theme-page border border-theme-border text-theme-muted hover:text-theme-ink-strong flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[10px] text-theme-ink-strong uppercase font-bold tracking-widest block mb-1">
                Vé Điện Tử Cổng Soát Vé
              </span>
              <h3 className="font-serif font-bold text-xl text-theme-ink-strong">
                {viewingQRBooking.museumName}
              </h3>
              <p className="text-xs text-theme-muted mt-0.5">
                Ngày tham quan: <strong>{viewingQRBooking.visitDate}</strong> • Khung giờ: <strong>{viewingQRBooking.visitTime}</strong>
              </p>
            </div>

            <div className="p-4 bg-theme-page rounded-2xl border-2 border-dashed border-theme-accent inline-block mx-auto">
              <img
                src={qrPayImg}
                alt="Mã QR vé điện tử"
                className="w-48 h-48 object-contain mx-auto"
              />
              <span className="font-mono font-bold text-xs tracking-wider text-theme-ink-strong block mt-2">
                Mã vé: {viewingQRBooking.bookingCode}
              </span>
            </div>

            <p className="text-xs text-theme-muted max-w-xs mx-auto">
              Quý khách xuất trình mã QR này tại cổng kiểm soát vé bảo tàng để vào tham quan trực tiếp.
            </p>

            <div className="flex gap-2.5 justify-center pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2 rounded-full bg-theme-page border border-theme-border text-xs font-semibold text-theme-ink-strong hover:bg-theme-surface flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>In Vé</span>
              </button>
              <button
                type="button"
                onClick={() => setViewingQRBooking(null)}
                className="px-6 py-2 rounded-full bg-theme-accent text-theme-on-accent text-xs font-semibold hover:brightness-110 transition-all"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Giả lập Quét mã QR thanh toán */}
      <PaymentQRModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        bookingData={pendingBooking}
        onPaymentSuccess={() => finalizeBooking(pendingBooking)}
      />

    </div>
  );
}
