import React, { useState, useEffect } from 'react';
import { QrCode, CheckCircle2, Copy, Check, Clock, ShieldCheck, X, Loader2, Landmark, ArrowLeft, ChevronRight, Sparkles, Building2 } from 'lucide-react';
import qrImage from '../assets/qrcode_pay_ticket.png';
import momoLogo from '../assets/MoMo_Logo_App.svg.webp';
import visaMastercardLogo from '../assets/visa_mastercard.png';
import bankLogo from '../assets/bank_logo.avif';

// Danh sách các ngân hàng phục vụ thanh toán VietQR
const SUPPORTED_BANKS = [
  { id: 'vcb', name: 'Vietcombank', fullName: 'Ngân hàng Ngoại Thương Việt Nam', shortName: 'VCB', accNo: '0071001928374', color: 'bg-emerald-700 text-white' },
  { id: 'mbb', name: 'MB Bank', fullName: 'Ngân hàng Quân Đội', shortName: 'MB', accNo: '190088899988', color: 'bg-blue-600 text-white' },
  { id: 'tcb', name: 'Techcombank', fullName: 'Ngân hàng Kỹ Thương Việt Nam', shortName: 'TCB', accNo: '190366688822', color: 'bg-red-600 text-white' },
  { id: 'bidv', name: 'BIDV', fullName: 'Ngân hàng Đầu tư & Phát triển VN', shortName: 'BIDV', accNo: '1201000888899', color: 'bg-teal-700 text-white' },
  { id: 'ctg', name: 'VietinBank', fullName: 'Ngân hàng Công Thương Việt Nam', shortName: 'CTG', accNo: '101888999000', color: 'bg-sky-700 text-white' },
  { id: 'acb', name: 'ACB', fullName: 'Ngân hàng Á Châu', shortName: 'ACB', accNo: '288899998888', color: 'bg-blue-800 text-white' },
  { id: 'tpb', name: 'TPBank', fullName: 'Ngân hàng Tiên Phong', shortName: 'TPB', accNo: '039988899901', color: 'bg-purple-700 text-white' },
  { id: 'vpb', name: 'VPBank', fullName: 'Ngân hàng VN Thịnh Vượng', shortName: 'VPB', accNo: '189988822211', color: 'bg-emerald-600 text-white' },
  { id: 'agr', name: 'Agribank', fullName: 'Ngân hàng Nông nghiệp & PTNT', shortName: 'VBA', accNo: '1401205888999', color: 'bg-red-800 text-white' },
  { id: 'stb', name: 'Sacombank', fullName: 'Ngân hàng Sài Gòn Thương Tín', shortName: 'STB', accNo: '060288899911', color: 'bg-blue-700 text-white' },
  { id: 'hdb', name: 'HDBank', fullName: 'Ngân hàng Phát triển TP.HCM', shortName: 'HDB', accNo: '088704088899', color: 'bg-amber-600 text-white' },
  { id: 'msb', name: 'MSB', fullName: 'Ngân hàng Hàng Hải Việt Nam', shortName: 'MSB', accNo: '031010188899', color: 'bg-orange-600 text-white' },
];

export default function PaymentQRModal({
  isOpen,
  onClose,
  bookingData,
  onPaymentSuccess,
}) {
  // modalStep: 'select_method' (Bước 1: Chọn Ngân hàng / MoMo) -> 'show_qr' (Bước 2: Quét mã QR)
  const [modalStep, setModalStep] = useState('select_method');
  const [selectedMethod, setSelectedMethod] = useState({
    type: 'bank',
    ...SUPPORTED_BANKS[0],
  });

  const [timeLeft, setTimeLeft] = useState(600); // 10 phút
  const [isCopied, setIsCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset và nhận phương thức đã chọn từ bookingData khi mở modal
  useEffect(() => {
    if (!isOpen) return;
    if (bookingData?.selectedChannel) {
      setSelectedMethod(bookingData.selectedChannel);
    }
    // Hiển thị trực tiếp mã QR vì người dùng đã chọn kênh tại bước thanh toán
    setModalStep('show_qr');
    setTimeLeft(600);
    setIsProcessing(false);
    setIsSuccess(false);

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, bookingData]);

  if (!isOpen || !bookingData) return null;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const copyTransferContent = () => {
    const content = bookingData.bookingCode || 'MUSEUM-TICKET';
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Chọn MoMo -> sang bước hiển thị mã QR
  const handleSelectMoMo = () => {
    setSelectedMethod({
      type: 'momo',
      name: 'Ví Điện Tử MoMo',
      shortName: 'MoMo',
      accNo: '0912 345 678 (Bảo Tàng Hub)',
      color: 'bg-[#A50064] text-white',
    });
    setModalStep('show_qr');
  };

  // Chọn Ngân hàng bất kỳ -> sang bước hiển thị mã QR
  const handleSelectBank = (bank) => {
    setSelectedMethod({
      type: 'bank',
      ...bank,
    });
    setModalStep('show_qr');
  };

  const handleConfirmPaid = () => {
    setIsProcessing(true);
    // Độ trễ đối soát giao dịch
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        if (onPaymentSuccess) {
          onPaymentSuccess();
        }
      }, 1200);
    }, 1500);
  };

  const totalAmount = bookingData.totalAmount || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-theme-card rounded-3xl shadow-2xl border border-theme-border overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Header Modal */}
        <div className="p-4 sm:p-5 bg-theme-accent text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            {modalStep === 'show_qr' && !isSuccess && selectedMethod.type !== 'card' ? (
              <button
                type="button"
                onClick={() => setModalStep('select_method')}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Quay lại chọn kênh khác"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <QrCode className="w-5 h-5 text-white" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-base sm:text-lg">
                  {modalStep === 'select_method'
                    ? 'Chọn Ngân Hàng Hoặc Ví MoMo'
                    : selectedMethod.type === 'card'
                    ? 'Thanh Toán Thẻ Quốc Tế (Visa / Mastercard)'
                    : `Thanh Toán Qua ${selectedMethod.shortName || selectedMethod.name}`}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-theme-ink-strong">
                  {selectedMethod.type === 'card' ? 'Secure 3D' : 'VietQR 24/7'}
                </span>
              </div>
              <p className="text-xs text-blue-100 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>
                  {modalStep === 'select_method'
                    ? 'Lựa chọn phương thức thanh toán thuận tiện nhất'
                    : 'Quét mã QR bằng ứng dụng để hoàn tất thanh toán vé'}
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">

          {/* ========================================================================= */}
          {/* BƯỚC 1: LỰA CHỌN TÊN NGÂN HÀNG HOẶC VÍ MOMO (Dự phòng)                     */}
          {/* ========================================================================= */}
          {modalStep === 'select_method' && (
            <div className="space-y-5 animate-fade-in">
              {/* Tổng tiền cần thanh toán */}
              <div className="p-4 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-theme-muted block uppercase tracking-wider font-semibold">
                    Tổng số tiền thanh toán
                  </span>
                  <span className="font-serif font-bold text-2xl text-theme-ink-strong">
                    {totalAmount.toLocaleString('vi-VN')} đ
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-theme-muted block">Mã vé tham quan:</span>
                  <span className="font-mono font-bold text-xs text-theme-ink-strong">
                    {bookingData.bookingCode}
                  </span>
                </div>
              </div>

              {/* LỰA CHỌN 1: VÍ ĐIỆN TỬ MOMO */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#333333] uppercase tracking-wider block">
                  1. Thanh toán qua Ví Điện Tử:
                </label>

                <div
                  onClick={handleSelectMoMo}
                  className="p-4 rounded-2xl border-2 border-pink-200 hover:border-[#A50064] bg-gradient-to-r from-pink-50/60 via-white to-pink-50/30 hover:bg-pink-50/80 cursor-pointer transition-all shadow-xs hover:shadow-md flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm sm:text-base text-theme-ink-strong group-hover:text-[#A50064] transition-colors">
                          Ví Điện Tử MoMo
                        </h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#A50064] text-white">
                          Siêu tốc
                        </span>
                      </div>
                      <p className="text-xs text-theme-muted mt-0.5">
                        Quét mã thanh toán trực tiếp từ ứng dụng MoMo trên điện thoại
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[#A50064] font-semibold text-xs group-hover:translate-x-1 transition-transform shrink-0">
                    <span>Chọn & Lấy mã QR</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* LỰA CHỌN 2: DANH SÁCH CÁC NGÂN HÀNG PHỤC VỤ (VIETQR 24/7) */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#333333] uppercase tracking-wider block">
                    2. Hoặc chọn Ngân hàng phục vụ (VietQR 24/7):
                  </label>
                  <span className="text-[11px] text-theme-muted">
                    Hỗ trợ tất cả ngân hàng tại VN
                  </span>
                </div>

                {/* Grid danh sách các ngân hàng cụ thể */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {SUPPORTED_BANKS.map(bank => (
                    <button
                      key={bank.id}
                      type="button"
                      onClick={() => handleSelectBank(bank)}
                      className="p-3 rounded-2xl border border-theme-border bg-theme-card hover:border-theme-accent hover:bg-blue-50/40 text-left cursor-pointer transition-all shadow-2xs hover:shadow-sm flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${bank.color} shrink-0`}>
                          {bank.shortName}
                        </span>
                        <div className="min-w-0">
                          <strong className="text-xs text-theme-ink-strong group-hover:text-theme-ink-strong block line-clamp-1 transition-colors">
                            {bank.name}
                          </strong>
                          <span className="text-[10px] text-theme-muted block line-clamp-1">
                            {bank.fullName}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-theme-ink-strong group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* BƯỚC 2: MÀN HÌNH QUÉT MÃ QR (CHỈ HIỆN MÃ QR & THÔNG TIN CẦN THIẾT)         */}
          {/* ========================================================================= */}
          {modalStep === 'show_qr' && (
            <>
              {/* Trạng thái thành công */}
              {isSuccess ? (
                <div className="text-center py-10 space-y-3 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto scale-110 animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-serif font-bold text-2xl text-theme-ink-strong">
                    Thanh Toán Thành Công!
                  </h4>
                  <p className="text-xs text-theme-muted">
                    Hệ thống đã xác thực giao dịch chuyển khoản. Đang khởi tạo vé điện tử...
                  </p>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in">

                  {/* Kênh thanh toán và mã đơn (Text đơn giản, không chèn logo) */}
                  <div className="flex items-center justify-between text-xs px-1 text-slate-600">
                    <span>Kênh thanh toán: <strong className="text-theme-ink-strong">{selectedMethod.name}</strong></span>
                    <span className="font-mono text-slate-500">Mã: <strong>{bookingData.bookingCode}</strong></span>
                  </div>

                  {/* Tổng số tiền & Countdown */}
                  <div className="p-4 rounded-2xl bg-theme-page border border-theme-border flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-theme-muted block uppercase tracking-wider font-semibold">
                        Số tiền cần thanh toán
                      </span>
                      <span className="font-serif font-bold text-2xl text-theme-ink-strong">
                        {totalAmount.toLocaleString('vi-VN')} đ
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-theme-muted block flex items-center gap-1 justify-end">
                        <Clock className="w-3 h-3 text-amber-500" />
                        Mã hết hạn trong:
                      </span>
                      <span className="font-mono font-bold text-sm text-rose-600">
                        {formatTime(timeLeft)}
                      </span>
                    </div>
                  </div>

                  {/* Khung Quét Mã QR Chính (Tệp qrcode_pay_ticket.png từ dataset) */}
                  <div className="flex flex-col items-center justify-center pt-1">
                    <div className="relative p-3.5 bg-theme-card rounded-2xl border-2 border-theme-accent/40 shadow-md group">
                      
                      {/* Hiển thị QR Code bằng file ảnh qrcode trong data */}
                      <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-xl overflow-hidden bg-white flex items-center justify-center">
                        <img
                          src={qrImage}
                          alt="Mã QR thanh toán vé bảo tàng"
                          className="w-full h-full object-contain p-2"
                          onError={(e) => {
                            e.target.src = '/qrcode_pay_ticket.png';
                          }}
                        />

                        {/* Vệt Laser quét giả lập chạy lên xuống */}
                        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#1C2024] to-transparent shadow-[0_0_12px_#1C2024] animate-[bounce_2.5s_infinite] pointer-events-none opacity-80" />
                      </div>

                      {/* Huy hiệu trạng thái */}
                      <div className="absolute top-2 right-2 bg-emerald-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-theme-card animate-ping" />
                        Chờ quét mã
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-theme-muted text-center flex-wrap">
                      <span>Mở ứng dụng <strong>{selectedMethod.type === 'card' ? 'Ngân hàng / Ví điện tử' : selectedMethod.name}</strong> quét mã QR bên trên để thanh toán</span>
                    </div>
                  </div>

                  {/* Chi tiết thông tin chuyển khoản */}
                  <div className="p-3.5 rounded-2xl bg-theme-surface-soft border border-theme-border text-xs space-y-2">
                    <div className="flex justify-between items-center pb-2 border-b border-theme-border">
                      <span className="text-theme-muted">Đơn vị thụ hưởng:</span>
                      <strong className="text-theme-ink-strong text-right font-semibold">
                        {bookingData.museumName || 'Hệ Thống Bảo Tàng Việt Nam'}
                      </strong>
                    </div>

                    <div className="flex justify-between items-center pb-2 border-b border-theme-border">
                      <span className="text-theme-muted">Tài khoản / Kênh thanh toán:</span>
                      <span className="font-semibold text-theme-ink-strong">
                        {selectedMethod.name} ({selectedMethod.shortName})
                      </span>
                    </div>

                    <div className="flex justify-between items-center pb-2 border-b border-theme-border">
                      <span className="text-theme-muted">Số tài khoản / Cổng thanh toán:</span>
                      <strong className="font-mono text-theme-ink-strong text-sm">
                        {selectedMethod.accNo}
                      </strong>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-theme-muted">Nội dung chuyển khoản:</span>
                      <div className="flex items-center gap-1.5">
                        <strong className="font-mono text-theme-ink-strong bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {bookingData.bookingCode}
                        </strong>
                        <button
                          type="button"
                          onClick={copyTransferContent}
                          title="Sao chép nội dung"
                          className="p-1 rounded hover:bg-slate-200 text-theme-ink-strong transition-colors"
                        >
                          {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Nút Hoàn Tất Chuyển Khoản */}
                  <div className="pt-1 space-y-2">
                    <button
                      type="button"
                      onClick={handleConfirmPaid}
                      disabled={isProcessing}
                      className="w-full py-3.5 rounded-full bg-theme-accent hover:bg-theme-accent-hover text-white font-semibold text-xs tracking-wider uppercase shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Đang kiểm tra biến động số dư từ {selectedMethod.shortName}...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Tôi Đã Hoàn Tất Chuyển Khoản</span>
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-theme-muted">
                      Hệ thống tự động phát hành vé điện tử sau khi ghi nhận thanh toán thành công.
                    </p>
                  </div>

                </div>
              )}
            </>
          )}

        </div>

        {/* Footer Modal */}
        <div className="p-3.5 bg-slate-50 border-t border-theme-border flex items-center justify-between text-xs text-theme-muted">
          <span className="flex items-center gap-1">
            <Landmark className="w-3.5 h-3.5 text-theme-ink-strong" />
            <span>Mã đơn: <strong>{bookingData.bookingCode}</strong></span>
          </span>

          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="text-xs text-slate-500 hover:text-slate-800 font-medium underline"
          >
            Đóng lại
          </button>
        </div>

      </div>
    </div>
  );
}
