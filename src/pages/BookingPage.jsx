import React, { useState, useEffect } from 'react';
import { Ticket, Calendar, Clock, User, Phone, Mail, CreditCard, QrCode, CheckCircle2, Download, Printer, ArrowLeft, ArrowRight, Sparkles, Headphones, Building2, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMuseum } from '../context/MuseumContext';
import PaymentQRModal from '../components/PaymentQRModal';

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

  // Wizard state: 1 (Select), 2 (Tickets), 3 (Customer), 4 (Confirmation)
  const [step, setStep] = useState(1);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [audioGuideCount, setAudioGuideCount] = useState(0);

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
      if (!customer.fullName || !customer.phone || !customer.email) {
        showToast('Vui lòng điền đầy đủ thông tin liên hệ!', 'warning');
        return;
      }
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
      <div className="text-center max-w-xl mx-auto">
        <span className="text-xs font-bold text-[#1C2024] uppercase tracking-widest block mb-2">Hệ Thống Bán Vé Điện Tử</span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#1C2024]">Đặt Vé Tham Quan Bảo Tàng</h1>
        <p className="text-sm text-[#555555] mt-2">
          Thủ tục nhanh chóng, nhận vé mã QR vào cổng trực tiếp không cần xếp hàng mua vé giấy.
        </p>
      </div>

      {/* Stepper Wizard Indicator */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
        {[
          { num: 1, title: 'Bảo Tàng & Ngày' },
          { num: 2, title: 'Chọn Loại Vé' },
          { num: 3, title: 'Thông Tin & TT' },
          { num: 4, title: 'Xác Nhận & QR' },
        ].map(s => {
          const isCurrent = step === s.num;
          const isDone = step > s.num;
          return (
            <div key={s.num} className="space-y-1">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-all ${
                isDone
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : isCurrent
                    ? 'bg-[#1C2024] border-[#1C2024] text-white shadow-md'
                    : 'bg-white border-[#E2DED5] text-[#888888]'
              }`}>
                {isDone ? '✓' : s.num}
              </div>
              <span className={`text-[10px] sm:text-xs block font-semibold truncate ${
                isCurrent ? 'text-[#1C2024]' : 'text-[#666666]'
              }`}>
                {s.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Container Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#E2DED5] shadow-sm space-y-8">

        {/* STEP 1: Select Museum, Date & Time */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="font-serif font-bold text-xl text-[#1C2024] flex items-center gap-2">
              <Ticket className="w-5 h-5 text-[#1C2024]" />
              <span>Bước 1: Chọn Bảo Tàng & Thời Gian Tham Quan</span>
            </h3>

            <div className="space-y-4">
              {/* Museum Selector */}
              <div>
                <label className="text-xs font-semibold text-[#555555] block mb-2">Chọn Bảo Tàng:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {museums.map(m => (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMuseumId(m.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                        selectedMuseumId === m.id
                          ? 'bg-[#FAF8F5] border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]'
                          : 'bg-white border-[#E2DED5] text-[#353535] hover:border-[#1C2024]/40'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#ECE7DE] flex-shrink-0">
                        <img src={m.coverImage} alt={m.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#242424] truncate">{m.name}</div>
                        <div className="text-[10px] text-[#666666]">📍 {m.city}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-semibold text-[#555555] block mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1C2024]" />
                    <span>Ngày tham quan:</span>
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-[#FAF8F5] border border-[#E2DED5] rounded-full px-4 py-2.5 text-sm text-[#242424] focus:outline-none focus:border-[#1C2024]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#555555] block mb-2 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1C2024]" />
                    <span>Khung giờ vào cổng:</span>
                  </label>
                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-[#FAF8F5] border border-[#E2DED5] rounded-full px-4 py-2.5 text-sm text-[#242424] focus:outline-none focus:border-[#1C2024]"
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
            <h3 className="font-serif font-bold text-xl text-[#1C2024] flex items-center gap-2">
              <Ticket className="w-5 h-5 text-[#1C2024]" />
              <span>Bước 2: Chọn Số Lượng Vé ({activeMuseum.name})</span>
            </h3>

            <div className="space-y-3">
              {activeMuseumTickets.map(tp => {
                const qty = ticketQuantities[tp.id] || 0;
                return (
                  <div
                    key={tp.id}
                    className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E2DED5] flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-bold text-[#242424] text-sm">{tp.name}</h4>
                      <p className="text-[11px] text-[#666666] line-clamp-1">{tp.description}</p>
                      <span className="text-xs text-[#1C2024] font-semibold mt-0.5 block">
                        {tp.price === 0 ? 'Miễn phí' : `${tp.price.toLocaleString('vi-VN')} đ / vé`}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <button
                        onClick={() => handleQtyChange(tp.id, -1)}
                        className="w-8 h-8 rounded-full border border-[#1C2024] text-[#1C2024] hover:bg-[#1C2024] hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-[#242424] text-sm">{qty}</span>
                      <button
                        onClick={() => handleQtyChange(tp.id, 1)}
                        className="w-8 h-8 rounded-full border border-[#1C2024] text-[#1C2024] hover:bg-[#1C2024] hover:text-white flex items-center justify-center font-bold text-base transition-colors"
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
              <div className="flex items-center justify-between pb-1 border-b border-[#E2DED5]">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1C2024] flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-[#1C2024]" />
                    <span>DỊCH VỤ BỔ SUNG</span>
                  </h4>
                  <p className="text-xs text-[#666666]">
                    Dịch vụ tùy chọn giúp nâng cao trải nghiệm tham quan của bạn
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                  Đề xuất khi mua vé
                </span>
              </div>

              {/* Card Dịch vụ Thiết Bị Máy Thuyết Minh */}
              <div className="p-4 rounded-2xl bg-white border border-[#1C2024]/30 hover:border-[#1C2024] shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                      <h5 className="font-bold text-[#213547] text-sm sm:text-base">
                        Thiết Bị Thuyết Minh Tự Động (Audio Guide)
                      </h5>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1C2024] border border-blue-200">
                        8 Ngôn ngữ
                      </span>
                    </div>
                    <p className="text-xs text-[#666666] mt-0.5 leading-relaxed max-w-xl">
                      Thiết bị cầm tay kèm tai nghe chuyên dụng, tự động phát thuyết minh đa ngôn ngữ (Việt, Anh, Pháp, Nga, Tây Ban Nha, Hàn, Nhật, Hoa) khi bạn di chuyển qua từng gian trưng bày.
                    </p>
                    <span className="text-xs sm:text-sm font-bold text-[#1C2024] mt-1.5 block">
                      20.000 đ / thiết bị
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center flex-shrink-0 bg-[#FAF8F5] p-2 rounded-2xl border border-[#E2DED5]">
                  <button
                    type="button"
                    onClick={() => setAudioGuideCount(prev => Math.max(0, prev - 1))}
                    className="w-8 h-8 rounded-full border border-[#1C2024] text-[#1C2024] hover:bg-[#1C2024] hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-bold text-[#242424] text-sm">{audioGuideCount}</span>
                  <button
                    type="button"
                    onClick={() => setAudioGuideCount(prev => prev + 1)}
                    className="w-8 h-8 rounded-full border border-[#1C2024] text-[#1C2024] hover:bg-[#1C2024] hover:text-white flex items-center justify-center font-bold text-base transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Total Summary */}
            <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E2DED5] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#666666] block">Tổng số lượng vé & dịch vụ:</span>
                <span className="text-sm font-bold text-[#242424]">
                  {totalTicketsCount} vé {audioGuideCount > 0 ? `+ ${audioGuideCount} máy Audio Guide` : ''}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#666666] block">Tổng thanh toán:</span>
                <span className="text-xl font-bold text-[#1C2024]">
                  {calculateTotal().toLocaleString('vi-VN')} đ
                </span>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-2.5 rounded-full bg-[#EAE5DC] hover:bg-[#D3CFC2] text-[#353535] font-semibold text-xs flex items-center gap-1.5 transition-colors"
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
            <h3 className="font-serif font-bold text-xl text-[#1C2024] flex items-center gap-2">
              <User className="w-5 h-5 text-[#1C2024]" />
              <span>Bước 3: Thông Tin Khách Hàng & Thanh Toán</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#555555] block mb-1">Họ và tên người nhận vé:</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E2DED5] rounded-full px-4 py-2.5 text-sm text-[#242424] focus:outline-none focus:border-[#1C2024]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#555555] block mb-1">Số điện thoại di động:</label>
                <input
                  type="tel"
                  placeholder="Ví dụ: 0912 345 678"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E2DED5] rounded-full px-4 py-2.5 text-sm text-[#242424] focus:outline-none focus:border-[#1C2024]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-[#555555] block mb-1">Email nhận vé điện tử (QR Code):</label>
                <input
                  type="email"
                  placeholder="Ví dụ: nguyenvanan@gmail.com"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E2DED5] rounded-full px-4 py-2.5 text-sm text-[#242424] focus:outline-none focus:border-[#1C2024]"
                />
              </div>
            </div>

            {/* Payment Method Selector: Gộp MoMo & Ngân Hàng thành 1 Frame và Frame Thẻ Quốc Tế */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-semibold text-[#555555] block">
                Phương thức thanh toán trực tuyến:
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* FRAME 1: Chuyển khoản Ngân Hàng & Ví MoMo (Gộp chung trong 1 Frame) */}
                <div
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'transfer_momo' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                    customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet'
                      ? 'bg-blue-50/40 border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]'
                      : 'bg-white border-[#E2DED5] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#242424]">
                          Chuyển Khoản Ngân Hàng & Ví MoMo
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-400 text-[#1C2024]">
                          Khuyên dùng
                        </span>
                      </div>
                      <div className="text-[11px] text-[#666666] mt-1 leading-relaxed">
                        Quét mã VietQR thanh toán 24/7 từ ứng dụng MoMo hoặc bất kỳ ngân hàng nào
                      </div>
                    </div>

                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 border-[#1C2024]">
                      {(customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet') && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1C2024]" />
                      )}
                    </div>
                  </div>

                  {/* Logo MoMo và Logo Ngân Hàng */}
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-slate-200 flex items-center shadow-2xs">
                      <img src={momoLogo} alt="MoMo" className="h-4 w-auto object-contain" />
                    </div>
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-slate-200 flex items-center shadow-2xs">
                      <img src={bankLogo} alt="Ngân hàng" className="h-4 w-auto object-contain" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">VietQR / MB / VCB / TCB / BIDV...</span>
                  </div>
                </div>

                {/* FRAME 2: Thẻ Quốc Tế (Visa / Mastercard) & ATM */}
                <div
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'card' })}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                    customer.paymentMethod === 'card'
                      ? 'bg-blue-50/40 border-[#1C2024] shadow-sm ring-1 ring-[#1C2024]'
                      : 'bg-white border-[#E2DED5] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#242424]">
                        Thẻ Quốc Tế (Visa / Mastercard) & ATM
                      </div>
                      <div className="text-[11px] text-[#666666] mt-1 leading-relaxed">
                        Thanh toán bảo mật chuẩn quốc tế qua thẻ tín dụng và thẻ ghi nợ
                      </div>
                    </div>

                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 border-[#1C2024]">
                      {customer.paymentMethod === 'card' && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1C2024]" />
                      )}
                    </div>
                  </div>

                  {/* Logo Visa & Mastercard */}
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                    <div className="h-6 px-1.5 py-0.5 bg-white rounded border border-slate-200 flex items-center shadow-2xs">
                      <img src={visaMastercardLogo} alt="Visa & Mastercard" className="h-4 w-auto object-contain" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">Visa, Mastercard, Napas</span>
                  </div>
                </div>
              </div>

              {/* BƯỚC TÍCH CHỌN: KHI CHỌN KHUNG CHUYỂN KHOẢN (MOMO HOẶC NGÂN HÀNG VIỆT NAM) */}
              {(customer.paymentMethod === 'transfer_momo' || customer.paymentMethod === 'transfer' || customer.paymentMethod === 'ewallet') && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#FAF8F5] to-white border-2 border-[#1C2024]/25 shadow-sm space-y-4 animate-fade-in mt-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-[#E2DED5]">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#1C2024]" />
                      <h4 className="text-xs font-bold text-[#1C2024] uppercase tracking-wider">
                        Tích Chọn Kênh Thanh Toán (Ví MoMo Hoặc Ngân Hàng):
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-500">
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
                          ? 'bg-pink-50/80 border-[#A50064] shadow-xs ring-1 ring-[#A50064]'
                          : 'bg-white border-[#E2DED5] hover:border-pink-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-white p-1 border border-pink-200 shadow-2xs flex items-center justify-center shrink-0">
                          <img src={momoLogo} alt="Logo Ví MoMo" className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#242424]">Ví Điện Tử MoMo</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#A50064] text-white">
                              Siêu tốc
                            </span>
                          </div>
                          <p className="text-[11px] text-[#666666] mt-0.5">
                            Quét mã thanh toán trực tiếp qua MoMo
                          </p>
                        </div>
                      </div>

                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 border-[#A50064]">
                        {paymentChannel === 'momo' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#A50064]" />
                        )}
                      </div>
                    </div>

                    {/* TÙY CHỌN 2: NGÂN HÀNG VIỆT NAM (CÓ LOGO BANK VIETNAM) */}
                    <div
                      onClick={() => setPaymentChannel('bank')}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        paymentChannel === 'bank'
                          ? 'bg-blue-50/80 border-[#1C2024] shadow-xs ring-1 ring-[#1C2024]'
                          : 'bg-white border-[#E2DED5] hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 px-2 py-1 rounded-xl bg-white border border-blue-200 shadow-2xs flex items-center justify-center shrink-0">
                          <img src={bankLogo} alt="Logo Bank Vietnam" className="h-7 w-auto object-contain max-w-[100px]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#242424]">Ngân Hàng Việt Nam</span>
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#1C2024] text-white">
                              VietQR 24/7
                            </span>
                          </div>
                          <p className="text-[11px] text-[#666666] mt-0.5 truncate">
                            {SUPPORTED_BANKS.find(b => b.id === selectedBankId)?.name || 'Hệ thống liên ngân hàng'}
                          </p>
                        </div>
                      </div>

                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 border-[#1C2024]">
                        {paymentChannel === 'bank' && (
                          <div className="w-2.5 h-2.5 rounded-full bg-[#1C2024]" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* NẾU TÍCH CHỌN NGÂN HÀNG VIỆT NAM: HIỂN THỊ DANH SÁCH CÁC NGÂN HÀNG CỤ THỂ NẰM TRONG LOGO BANK VIETNAM */}
                  {paymentChannel === 'bank' && (
                    <div className="pt-2 border-t border-[#E2DED5] space-y-2.5 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#333333] flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-[#1C2024]" />
                          <span>Tích chọn ngân hàng của bạn trong danh sách đối tác:</span>
                        </label>
                        <span className="text-[10px] text-slate-500 font-medium">12 Ngân hàng VietQR</span>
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
                                  ? 'border-[#1C2024] bg-blue-50/90 shadow-2xs ring-1 ring-[#1C2024]'
                                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${bank.color}`}>
                                  {bank.shortName}
                                </span>
                                <div className="min-w-0">
                                  <strong className="text-xs text-[#242424] block truncate">{bank.name}</strong>
                                  <span className="text-[9px] text-slate-500 block truncate">{bank.fullName}</span>
                                </div>
                              </div>

                              <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-[#1C2024] bg-[#1C2024]' : 'border-slate-300'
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
                className="px-6 py-2.5 rounded-full bg-[#EAE5DC] hover:bg-[#D3CFC2] text-[#353535] font-semibold text-xs flex items-center gap-1.5 transition-colors"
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

            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#1C2024]">
              Vé Điện Tử Của Bạn Đã Sẵn Sàng!
            </h3>

            <p className="text-xs text-[#555555] max-w-md mx-auto">
              Vui lòng xuất trình mã QR này tại cổng soát vé hoặc tải xuống để quét trực tiếp tại cửa bảo tàng.
            </p>

            {/* Ticket Voucher Display */}
            <div className="max-w-md mx-auto p-6 rounded-3xl bg-[#FAF8F5] border-2 border-dashed border-[#1C2024] shadow-md text-left space-y-4">

              <div className="flex items-center justify-between pb-3 border-b border-[#E2DED5]">
                <div>
                  <span className="text-[10px] text-[#1C2024] uppercase font-bold tracking-widest block">Mã Vé Điện Tử</span>
                  <strong className="text-base font-mono text-[#242424] tracking-wider">{confirmedBooking.bookingCode}</strong>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#1C2024]/10 flex items-center justify-center text-[#1C2024] font-bold text-xs">
                  🏛️
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-[#1C2024] text-base">{confirmedBooking.museumName}</h4>
                <div className="text-xs text-[#555555] mt-1 flex items-center gap-2">
                  <span>📅 Ngày: <strong>{confirmedBooking.visitDate}</strong></span>
                  <span>•</span>
                  <span>⏰ Giờ: <strong>{confirmedBooking.visitTime}</strong></span>
                </div>
              </div>

              {/* Tickets Breakdown */}
              <div className="p-3.5 rounded-2xl bg-white border border-[#E2DED5] space-y-1 text-xs">
                {(confirmedBooking.tickets || confirmedBooking.items || []).map((t, i) => (
                  <div key={i} className="flex justify-between text-[#555555]">
                    <span>{t.name || t.label} x {t.quantity}</span>
                    <strong className="text-[#242424]">{t.subtotal === 0 ? 'Miễn phí' : `${t.subtotal.toLocaleString('vi-VN')} đ`}</strong>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#E2DED5] flex justify-between font-bold text-[#1C2024]">
                  <span>Tổng cộng:</span>
                  <span>{confirmedBooking.totalAmount.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

              {/* QR Code Container - Sử dụng ảnh qrcode_pay_ticket.png */}
              <div className="flex flex-col items-center justify-center pt-2">
                <div className="p-3 bg-white rounded-2xl shadow-sm border border-[#E2DED5] inline-block">
                  <img
                    src={qrPayImg}
                    alt="Mã QR vé điện tử"
                    className="w-36 h-36 object-contain"
                  />
                </div>
                <span className="text-[11px] text-[#666666] mt-2 font-mono">Quét mã tại cửa kiểm soát</span>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-full bg-[#FAF8F5] border border-[#E2DED5] text-[#353535] text-xs font-semibold flex items-center gap-2 hover:bg-[#EAE5DC] transition-all"
              >
                <Printer className="w-4 h-4 text-[#1C2024]" />
                <span>In Vé / Lưu PDF</span>
              </button>

              <button
                onClick={() => {
                  setStep(1);
                  setConfirmedBooking(null);
                }}
                className="px-6 py-2.5 rounded-full bg-[#1C2024] text-white text-xs font-semibold shadow-sm hover:brightness-110 transition-all"
              >
                Đặt Thêm Vé Khác
              </button>
            </div>

          </div>
        )}

      </div>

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
