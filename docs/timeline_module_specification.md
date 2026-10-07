# TÀI LIỆU ĐẶC TẢ KỸ THUẬT MODULE TRỤC THỜI GIAN (MASTER HISTORY TIMELINE)
**Dự án:** Museum Hub Vietnam  
**Vị trí lưu:** `docs/timeline_module_specification.md`  
**Ngày khởi tạo:** 07/10/2026  
**Định hướng phát triển:** Hướng 1 – Trục Thời Gian Toàn Cảnh (Master History Timeline - Dòng Chảy Lịch Sử & Di Sản)

---

## 1. TỔNG QUAN MODULE (MODULE OVERVIEW)

### 1.1 Mục Đích & Vai Trò
Module **Trục Thời Gian Lịch Sử (Timeline Module)** được phát triển nhằm mục tiêu:
- Kết nối kho dữ liệu hiện vật và phòng trưng bày từ **tất cả 4 bảo tàng** trong hệ thống vào **một dòng chảy lịch sử xuyên suốt của dân tộc Việt Nam**, từ thời Tiền sử (500.000 năm trước) đến Đương đại.
- Cung cấp cho du khách trải nghiệm "du hành thời gian" tương tác trực quan (Interactive Chronological Storytelling), giúp người xem hiểu được bối cảnh lịch sử, ý nghĩa và vị trí của từng bảo vật trong tiến trình phát triển văn hóa, kháng chiến và nghệ thuật.
- Giải quyết bài toán phân mảnh dữ liệu khi hiện vật thuộc nhiều bảo tàng khác nhau nhưng cùng chung một thời kỳ lịch sử.

### 1.2 Triết Lý Thiết Kế
- **Toàn cảnh & Liền mạch (Panoramic & Seamless)**: Không tách rời các bảo tàng thành các đảo thông tin riêng biệt mà đặt chúng cạnh nhau trên cùng một tọa độ thời gian.
- **Dữ liệu thực chứng (Artifact-Driven)**: Mọi mốc thời gian đều được bảo chứng bởi hiện vật cụ thể có trong dataset thật (hình ảnh thực tế, mô tả, audio guide thuyết minh, phòng trưng bày lưu giữ).
- **Trải nghiệm giàu tính tương tác (Rich Interactive UX)**: Điều hướng kỷ nguyên mượt mà, lọc linh hoạt theo từng bảo tàng, nghe thuyết minh tức thì.

---

## 2. HIỆN TRẠNG DỮ LIỆU & BÀI TOÁN KỸ THUẬT

### 2.1 Thống Kê Dữ Liệu Thực Tế
Dựa trên khảo sát toàn bộ cơ sở dữ liệu `src/data/mockdata.json` và các tệp JSON chuyên sâu trong `data/`:
- **Tổng số bảo tàng**: 4 bảo tàng
  1. *Bảo tàng Chứng tích Chiến tranh* (`chung-tich-chien-tranh`)
  2. *Bảo tàng Mỹ thuật Việt Nam* (`my-thuat-viet-nam`)
  3. *Bảo tàng Hồ Chí Minh & Lịch sử TP.HCM* (`bao-tang-ho-chi-minh`)
  4. *Bảo tàng Phụ nữ Nam Bộ* (`phu-nu-nam-bo`)
- **Tổng số phòng trưng bày**: 25 phòng
- **Tổng số hiện vật số hóa**: 50 hiện vật

### 2.2 Vấn Đề Kỹ Thuật (Data Mapping Bottleneck)
- Trong phiên bản cũ, `TimelinePage` lọc hiện vật bằng điều kiện cứng:  
  `artifacts.filter(a => a.period === activePeriodId)`.
- Tuy nhiên, trong dataset thực tế:
  - Bảng `historical_periods` lưu ID dạng mã: `'prehistoric'`, `'dongson'`, `'ly'`, `'modern'`,...
  - Bảng `artifacts` lại lưu trường `period` bằng văn bản niên đại lịch sử tự nhiên:  
    `"1968"`, `"1965 - 1975"`, `"Thế kỷ XVII"`, `"Cuối thế kỷ XIX"`, `"2500 - 2000 năm cách ngày nay"`, `"1944"`, `"Năm 1656"`,...
- **Hệ quả**: Điều kiện so sánh chuỗi bằng nhau (`===`) trả về **0 hiện vật** trên hầu hết các thời kỳ, gây lỗi trống dữ liệu trên giao diện.

### 2.3 Giải Pháp Chuẩn Hóa Thông Minh (Smart Era Classification)
Xây dựng một bộ hàm phân loại và chuẩn hóa niên đại (`classifyEra`) phân tích cả trường `period` và `name` của hiện vật, tự động gán hiện vật vào **5 Kỷ Nguyên Cốt Lõi**, đạt tỷ lệ bao phủ **100% (50/50 hiện vật)**.

---

## 3. DATA SCHEMA & PHÂN LOẠI KỶ NGUYÊN (DATA SPECIFICATION)

### 3.1 Bảng Ánh Xạ 5 Kỷ Nguyên Cốt Lõi (Master Eras)

```typescript
interface MasterEra {
  id: string;               // Mã định danh kỷ nguyên (VD: 'era-resistance')
  order: number;            // Thứ tự hiển thị (1 -> 5)
  name: string;             // Tên kỷ nguyên tiếng Việt
  nameEn: string;           // Tên tiếng Anh
  timeRange: string;        // Niên đại tóm tắt hiển thị
  startYearNumeric: number; // Mốc năm số để sort (VD: -500000, 1000, 1945)
  endYearNumeric: number;   // Mốc năm kết thúc
  badgeColor: string;       // Mã màu đại diện kỷ nguyên (Tailwind / Hex)
  summary: string;          // Mô tả bối cảnh lịch sử ngắn gọn
  keywords: string[];       // Từ khóa để thuật toán tự động nhận diện hiện vật
}
```

Chi tiết 5 Kỷ nguyên:

| ID Kỷ nguyên | Tên Kỷ nguyên | Niên đại | Từ khóa nhận diện | Hiện vật đại diện |
| :--- | :--- | :--- | :--- | :--- |
| `era-prehistoric` | **Khởi Nguyên & Văn Minh Cổ** | 500.000 TCN – TK X | `đông sơn`, `tiền sử`, `cách ngày nay`, `tcn`, `kim khí`, `sa huỳnh`, `đồ đá`, `óc eo` | Trống đồng Đông Sơn, rìu đá tiền sử, hiện vật Óc Eo - Phù Nam (3 hiện vật) |
| `era-feudal` | **Nghìn Năm Phong Kiến Đại Việt** | Thế kỷ XI – Thế kỷ XVIII | `thế kỷ iv`, `thế kỷ viii`, `thế kỷ ix`, `thế kỷ xi`, `thế kỷ 17`, `thế kỷ xvii`, `thế kỷ xviii`, `1656`, `lý`, `trần`, `lê`, `mạc` | Phật Quan Âm nghìn mắt nghìn tay (1656), gốm hoa nâu thời Trần, điêu khắc chùa chiền (12 hiện vật) |
| `era-colonial` | **Đô Thị Sài Gòn & Giao Thoa Văn Hóa** | Đầu TK XIX – 1945 | `thế kỷ xix`, `thế kỷ 19`, `đầu thế kỷ xx`, `cuối thế kỷ xix`, `1940`, `1943`, `1944`, `đông dương`, `nguyễn` | Cổ vật triều Nguyễn, thương cảng Sài Gòn - Gia Định, tranh *Em Thúy* (1943), *Hai thiếu nữ* (1944) (5 hiện vật) |
| `era-resistance` | **Bão Táp Kháng Chiến & Thống Nhất** | 1945 – 1975 | `1945`, `1954`, `1956`, `1959`, `1960`, `1961`, `1965`, `1967`, `1968`, `1969`, `1970`, `1971`, `1972`, `1973`, `1975`, `kháng chiến` | Xe tăng M48, máy bay A-37, Bom CBU-55, Ảnh Mậu Thân 1968, Em bé Napalm 1972, Đội quân tóc dài (25 hiện vật) |
| `era-contemporary` | **Tái Thiết Đất Nước & Hội Nhập** | 1975 – Nay | `1975`, `1980`, `1990`, `2020`, `đương đại`, `hội nhập`, `sau 1975` | Tái thiết sau chiến tranh, vươn mình của TP.HCM, phụ nữ thời kỳ đổi mới, mỹ thuật hiện đại (5 hiện vật) |

---

### 3.2 Schema Hiện Vật Trên Trục Thời Gian (Timeline Artifact Item)

Mỗi hiện vật khi được tải vào Timeline Module sẽ được đóng gói thêm các trường thông tin chuẩn hóa:

```typescript
interface TimelineArtifactItem {
  // Dữ liệu gốc từ mockdata
  id: string;                      // VD: 'art-wrm-001'
  museumId: string;                // VD: 'chung-tich-chien-tranh'
  exhibitionId: string;            // VD: 'wrm-perm-khi-tai-quan-su-ngoai-troi'
  name: string;                    // Tên hiện vật
  nameEn?: string;                 // Tên tiếng Anh
  period: string;                  // Niên đại gốc dạng chuỗi (VD: '1965 - 1975')
  category: string;                // Phân loại (vũ khí, hội họa, điêu khắc...)
  thumbnailImage: string;          // Ảnh đại diện
  audioGuideUrl?: string;          // Tệp âm thanh thuyết minh
  isNationalTreasure?: boolean;    // Cờ bảo vật quốc gia
  shortDescription?: string;       // Mô tả ngắn

  // Dữ liệu mở rộng tính toán cho Timeline (Computed Fields)
  eraId: string;                   // Thuộc 1 trong 5 kỷ nguyên trên
  eraName: string;                 // Tên kỷ nguyên
  approxYear: number;              // Mốc năm số học ước tính dùng để sắp xếp (sorting key)
  museumName: string;              // Tên bảo tàng lưu giữ
  museumBadgeColor: string;        // Màu nhận diện thương hiệu bảo tàng
  exhibitionName: string;          // Tên phòng trưng bày
}
```

---

## 4. KIẾN TRÚC GIAO DIỆN & TRẢI NGHIỆM NGƯỜI DÙNG (UI/UX ARCHITECTURE)

Module Timeline được tổ chức trong cấu trúc component linh hoạt:

```
src/pages/TimelinePage.jsx
  ├── Header & Stats Banner (Tiêu đề, số liệu bảo tàng & tổng hiện vật)
  ├── EraNavigationRail (Thanh ray chuyển mốc 5 kỷ nguyên - Horizontal Scroll / Tick Buttons)
  ├── EraSpotlightCard (Thẻ tiêu điểm: Giới thiệu bối cảnh lịch sử của kỷ nguyên)
  ├── TimelineFilterToolbar (Bộ lọc theo từng Bảo tàng & Sắp xếp thời gian)
  └── VerticalTimelineStream (Dòng thời gian dọc trực quan)
        └── TimelineArtifactCard (Thẻ hiện vật niên đại)
              ├── Timeline Node & Connector Line (Cột mốc thời gian nối kết)
              ├── Thumbnail & Zoom Preview
              ├── Period Badge & Museum Tag
              ├── Inline Audio Guide Player Button (🎧)
              └── Quick Action: "Xem tại phòng trưng bày" / "Mở chi tiết"
```

### 4.1 Quy Tắc Màu Sắc Nhận Diện Bảo Tàng Trên Trục Thời Gian
Để người dùng dễ dàng phân biệt hiện vật thuộc bảo tàng nào:
- 🔵 **Bảo tàng Chứng tích Chiến tranh**: Xanh dương đậm (`bg-[#034A7F]`, `text-[#034A7F]`, viền xanh)
- 🟠 **Bảo tàng Mỹ thuật Việt Nam**: Cam đất nghệ thuật (`bg-amber-600`, `text-amber-700`)
- 🔴 **Bảo tàng Lịch sử / Hồ Chí Minh**: Đỏ thẫm di sản (`bg-red-700`, `text-red-800`)
- 🌸 **Bảo tàng Phụ nữ Nam Bộ**: Hồng tím hoa sen (`bg-[#A50064]`, `text-[#A50064]`)

---

## 5. KẾ HOẠCH TRIỂN KHAI CHI TIẾT (IMPLEMENTATION PLAN)

### Giai đoạn 1: Chuẩn Bị & Chuẩn Hóa Dữ Liệu
- [x] Khảo sát toàn bộ 50 hiện vật và 25 phòng trưng bày trong dataset.
- [x] Tạo tài liệu đặc tả kỹ thuật `docs/timeline_module_specification.md`.
- [ ] Xây dựng bộ hàm tiện ích chuẩn hóa niên đại trong `src/utils/timelineUtils.js`:
  - `classifyEra(artifact)`: Xác định kỷ nguyên.
  - `parseApproxYear(periodStr)`: Chuyển chuỗi niên đại thành số năm sắp xếp được.
  - `enrichTimelineArtifacts(artifacts, museums, exhibitions)`: Đóng gói dữ liệu hiển thị.

### Giai đoạn 2: Nâng Cấp Giao Diện `TimelinePage.jsx`
- [ ] Thiết kế thanh điều khiển kỷ nguyên (Era Navigation Scrubber) với 5 mốc lớn có animation chuyển tab mượt mà.
- [ ] Xây dựng thẻ Spotlight Kỷ Nguyên tóm lược bối cảnh lịch sử.
- [ ] Xây dựng bộ lọc theo bảo tàng (Tất cả 4 bảo tàng / Lọc riêng từng bảo tàng).
- [ ] Thiết kế dòng chảy hiện vật dọc (Vertical Timeline Stream) với trục thời gian kết nối thẩm mỹ cao.
- [ ] Tích hợp nút phát âm thanh Audio Guide trực tiếp (`playAudio` từ `MuseumContext`).

### Giai đoạn 3: Kiểm Thử & Tối Ưu Hóa
- [ ] Kiểm tra hiển thị đầy đủ 50/50 hiện vật trên cả 5 kỷ nguyên.
- [ ] Kiểm tra hoạt động mượt mà trên cả máy tính (Desktop) và điện thoại di động (Responsive).
- [ ] Chạy lệnh `npm run build` xác thực không có lỗi cú pháp hoặc xung đột dependencies.

### Giai đoạn 4: Hướng Phát Triển Tương Lai (Backlog / Future Enhancements)
- **Time-Travel Mode**: Cho phép nhập trực tiếp 1 năm cụ thể (VD: `1968`) để lọc đồng thời các sự kiện qua cả 4 bảo tàng.
- **Audio Tour xuyên suốt**: Tính năng tự động phát audio guide lần lượt theo thứ tự thời gian như một hướng dẫn viên ảo.
- **Bản đồ tương tác kèm niên đại**: Kết hợp bản đồ vị trí phòng trưng bày tương ứng với từng mốc thời gian.

---

## 6. HƯỚNG DẪN BẢO TRÌ & THÊM HIỆN VẬT MỚI (MAINTENANCE GUIDE)

Khi bổ sung thêm hiện vật mới vào `mockdata.json`:
1. **Trường `period`**: Nhập niên đại rõ ràng (VD: `"1968"`, `"Thế kỷ XVII"`, `"1945 - 1954"`).
2. **Quy tắc phân loại**:
   - Nếu hiện vật thuộc thời Tiền sử / Đông Sơn: Chứa từ khóa `đông sơn`, `tiền sử`, `tcn`, `sa huỳnh`, `óc eo`.
   - Nếu thuộc thời Phong kiến: Chứa thế kỷ từ `IV` đến `XVIII` hoặc tên triều đại (`Lý`, `Trần`, `Lê`, `Mạc`, `Nguyễn`).
   - Nếu thuộc giai đoạn kháng chiến: Chứa năm từ `1945` đến `1975`.
   - Nếu thuộc thời kỳ xây dựng đất nước sau hòa bình: Chứa năm từ `1976` đến nay.
3. Hàm `classifyEra` sẽ tự động phân bổ hiện vật mới vào đúng kỷ nguyên mà không cần sửa đổi mã nguồn trang giao diện.
