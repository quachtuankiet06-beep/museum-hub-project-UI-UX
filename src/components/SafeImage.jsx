import React, { useState, useRef, useLayoutEffect } from 'react';
import { assetUrl } from '../utils/assetPath';

/**
 * SafeImage - Component hiển thị ảnh an toàn cho bảo tàng và hiện vật
 * Nếu ảnh bị thiếu (null/undefined/empty) hoặc link lỗi (404/expired CDN),
 * sẽ hiển thị khung placeholder trang trọng kèm thuộc tính `alt` rõ ràng để tiện cập nhật sau.
 */
export default function SafeImage({
  src,
  alt = 'Hiện vật bảo tàng',
  className = '',
  imgClassName = '',
  aspectRatio = 'aspect-4/3',
  objectFit = 'cover',
  category = 'artifact',
  priority = false,
  onClick,
}) {
  const imgRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Kiểm tra src hợp lệ & chuẩn hóa đường dẫn theo BASE_URL
  const isValidSrc = Boolean(src && typeof src === 'string' && src.trim().length > 5 && !src.startsWith('hhttps://'));
  const effectiveSrc = isValidSrc && !hasError ? assetUrl(src.trim()) : null;

  // Khi đổi src hoặc mount lại DOM: nếu ảnh đã nằm trong cache trình duyệt thì hiện ngay, không hiện skeleton trễ
  useLayoutEffect(() => {
    setHasError(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    } else {
      setIsLoaded(false);
    }
  }, [effectiveSrc]);

  const isAuto = aspectRatio === 'auto' || !aspectRatio;
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';
  const sizeClass =
    objectFit === 'contain'
      ? `max-w-full max-h-full w-auto h-auto ${fitClass} rounded-2xl`
      : isAuto
        ? `w-full h-auto block ${fitClass}`
        : `w-full h-full ${fitClass}`;

  return (
    <div 
      className={`relative overflow-hidden ${objectFit === 'contain' ? 'bg-transparent' : 'bg-slate-100'} flex items-center justify-center ${
        isAuto ? 'w-full' : aspectRatio
      } ${!isLoaded && isAuto ? 'min-h-[220px]' : ''} ${className}`}
      onClick={onClick}
    >
      {effectiveSrc ? (
        <>
          {/* Skeleton loading mờ trước khi ảnh tải xong (chỉ hiện khi ảnh chưa có trong cache) */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center min-h-[220px]">
              <span className="text-xs text-slate-400">Đang tải tư liệu...</span>
            </div>
          )}
          <img
            ref={imgRef}
            src={effectiveSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`${sizeClass} transition-opacity duration-200 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
          />
        </>
      ) : (
        /* Fallback Placeholder khi không có ảnh hoặc ảnh lỗi: Hiển thị Alt trang nhã */
        <div className={`w-full ${isAuto ? 'min-h-[220px] py-8' : 'h-full'} flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/40 border border-slate-200/60 select-none`}>
          <div className="w-12 h-12 rounded-full bg-[#1C2024]/10 text-[#1C2024] flex items-center justify-center mb-2.5 shadow-xs">
            {category === 'museum' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            ) : category === 'tour' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            )}
          </div>
          <p className="text-xs font-semibold text-[#213547] line-clamp-2 max-w-[220px]">
            {alt}
          </p>
          <span className="mt-1.5 inline-block px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-[#1C2024] bg-[#1C2024]/10 rounded-full border border-[#1C2024]/20">
            Tư liệu đang cập nhật
          </span>
        </div>
      )}
    </div>
  );
}
