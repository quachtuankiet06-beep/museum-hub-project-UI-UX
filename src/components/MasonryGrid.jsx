import React, { useState, useEffect } from 'react';

/**
 * MasonryGrid - Bố cục thác nước phong cách Art & Editorial (Pinterest / Behance)
 * - Các cột có chiều rộng hoàn toàn bằng nhau (flex-1 min-w-0)
 * - Chiều cao tự do co giãn theo tỷ lệ gốc của từng tác phẩm
 * - Khối dưới trồi lên ngay sát chân khối trên trong cùng một cột (không khoảng trắng thừa)
 * - Tự động đáp ứng responsive: 1 cột (mobile), 2 cột (tablet), 3 cột (desktop)
 */
export default function MasonryGrid({
  items = [],
  renderItem,
  columns = { default: 3, md: 2, sm: 1 },
  gap = 'gap-6',
  className = '',
}) {
  const getInitialCols = () => {
    if (typeof window === 'undefined') return columns.default || 3;
    const w = window.innerWidth;
    if (w < 640) return columns.sm || 1;
    if (w < 1024) return columns.md || 2;
    return columns.default || 3;
  };

  const [colCount, setColCount] = useState(getInitialCols);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      let nextCols = columns.default || 3;
      if (w < 640) nextCols = columns.sm || 1;
      else if (w < 1024) nextCols = columns.md || 2;
      setColCount(nextCols);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [columns]);

  // Phân bổ items vào từng cột theo thứ tự xoay vòng (round-robin)
  const cols = Array.from({ length: colCount }, () => []);
  items.forEach((item, index) => {
    cols[index % colCount].push({ item, index });
  });

  return (
    <div className={`flex ${gap} items-start w-full ${className}`}>
      {cols.map((colItems, colIdx) => (
        <div key={colIdx} className={`flex-1 min-w-0 flex flex-col ${gap}`}>
          {colItems.map(({ item, index }) => (
            <div key={item.id || index} className="w-full">
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
