# 🏛️ Kiến Trúc Hệ Thống & Đặc Tả Giao Diện Website — Museum Hub Vietnam

> **Phiên bản**: 2.0 (Cập nhật Kiến trúc Phân nhánh 4 Bảo tàng Trọng tâm & Data Mapping)  
> **Phạm vi dự án**: Frontend Web Application (React + Tailwind CSS + Vite)  
> **Tài liệu tham chiếu**: [data_schema.md](file:///d:/project_tkgd/docs/data_schema.md), [erd_diagram.drawio](file:///d:/project_tkgd/erd_diagram.drawio), [idea_core.txt](file:///d:/project_tkgd/idea_core.txt)

---

## I. TỔNG QUAN ĐỊNH HƯỚNG KIẾN TRÚC

### 1. Triết lý Thiết kế: Mô hình "Hub & Spoke" (Cổng Tổng Hợp $\rightarrow$ Nhánh Bảo Tàng)
Hệ thống **Museum Hub Vietnam** đóng vai trò là một cổng thông tin và trải nghiệm di sản trực tuyến. Thay vì xây dựng một website dàn trải, kiến trúc được cấu trúc thành:
- **Cổng Trung tâm (The Hub Portal)**: Giới thiệu bức tranh toàn cảnh di sản, tôn vinh 4 bảo tàng trọng tâm, định hướng người dùng tìm kiếm và tiếp cận di sản nhanh chóng.
- **Không gian Riêng của từng Bảo tàng (Museum Spoke Hubs)**: Khi người dùng chọn một bảo tàng, họ bước vào một "tiểu cổng thông tin" (mini-portal) độc lập của bảo tàng đó với đầy đủ 4 module hạt nhân: **Trưng bày**, **Tour tham quan**, **Hoạt động sự kiện**, và **Biểu giá vé / Đặt vé**.

### 2. Danh Mục 4 Bảo Tàng Trọng Tâm & Dữ Liệu Nguồn

| STT | Tên Bảo Tàng | Mã Định Danh (`id` / `slug`) | Thể Loại (`category`) | Dataset Nguồn trong `data/` | Đặc Thù Phân Nhánh Trưng Bày |
|:---:|---|---|---|---|---|
| **1** | **Bảo tàng Chứng tích Chiến tranh** | `chung-tich-chien-tranh` | `war` (Chiến tranh & Quân sự) | `bao_tang_chien_Tranh.json` | Phân nhánh theo **Chiến dịch lịch sử, Tội ác chiến tranh & Vũ khí ngoài trời** |
| **2** | **Bảo tàng Mỹ thuật Việt Nam** | `my-thuat-viet-nam` | `art` (Mỹ thuật & Điêu khắc) | `bao_tang_my_thuat.json` | Phân nhánh theo **Dòng chảy & Giai đoạn mỹ thuật** (Tiền sử, TK 11-19, TK 20 - nay, Dân gian) |
| **3** | **Bảo tàng Hồ Chí Minh** *(Cụm Di sản Lịch sử TP.HCM)* | `bao-tang-ho-chi-minh` | `history` (Lịch sử & Khảo cổ) | Hợp nhất 2 file:<br/>- `bao_tang_hcm.json`<br/>- `bao_tang_hcm_2.json` | Phân nhánh kép đồ sộ:<br/>• **Khối Khảo cổ & Cổ vật:** Tiền sử, Óc Eo - Champa, Phong kiến<br/>• **Khối Đô thị & Kháng chiến:** Sài Gòn xưa, Cách mạng |
| **4** | **Bảo tàng Phụ nữ Nam Bộ** | `phu-nu-nam-bo` | `history` (Lịch sử & Văn hóa) | `bao_tang_phu_nu_nam_bo_full_dataset.json` | Phân nhánh theo **Phong trào cách mạng, Đội quân tóc dài & Trang phục văn hóa** |

---

## II. SƠ ĐỒ ĐIỀU HƯỚNG TOÀN DIỆN (SITEMAP & ROUTING)

```mermaid
graph TD
    %% Trang chính
    Home["🏠 TRANG CHỦ (#/home)<br/>Portal tổng quan 4 bảo tàng"]
    Museums["🏛️ DANH BẠ BẢO TÀNG (#/museums)<br/>Lọc theo thể loại, thành phố"]
    Booking["🎟️ CỔNG ĐẶT VÉ (#/booking)<br/>Chọn bảo tàng & loại vé"]
    Explore["🔍 KHO HIỆN VẬT (#/explore)<br/>Bảo vật quốc gia, bộ lọc hiện vật"]
    About["ℹ️ GIỚI THIỆU (#/about)<br/>Thành viên nhóm & FAQ"]

    Home --> Museums
    Home --> Booking
    Home --> Explore
    Home --> About

    %% Trang nhánh bảo tàng
    MuseumDetail["🏛️ TRANG NHÁNH BẢO TÀNG (#/museum-detail?slug=:id)<br/>Tiểu cổng thông tin độc lập của từng bảo tàng"]
    Museums --> MuseumDetail
    Home -.->|Click thẻ bảo tàng| MuseumDetail

    %% Các Tab phân hệ trong trang bảo tàng
    subgraph "CẤU TRÚC 5 PHÂN HỆ CỦA TỪNG BẢO TÀNG"
        MuseumDetail --> TabExhibitions["🏺 Tab 1: Không Gian Trưng Bày<br/>(Thường xuyên & Chuyên đề)"]
        MuseumDetail --> TabTours["🧭 Tab 2: Lộ Trình Tham Quan<br/>(45p / 60p / 90p - Interactive Stops)"]
        MuseumDetail --> TabEvents["📅 Tab 3: Hoạt Động & Sự Kiện<br/>(Workshop, Tọa đàm lịch sử)"]
        MuseumDetail --> TabTickets["🎟️ Tab 4: Biểu Giá Vé & Đặt Vé<br/>(Bảng vé độc lập, Quick booking)"]
        MuseumDetail --> TabReviews["💬 Tab 5: Đánh Giá & Cảm Nhận<br/>(Review thực tế của du khách)"]
    end

    %% Tương tác sâu
    TabExhibitions --> ArtifactModal["🔍 Modal Chi Tiết Hiện Vật<br/>(3D/Ảnh HD + Thuyết minh Audio Guide)"]
    Explore -.-> ArtifactModal
    TabTours --> StopDetail["📍 Chi tiết Trạm Dừng Tour<br/>(Hiện vật trọng tâm + Story + Mẹo xem)"]
    TabTickets --> Booking
```

---

## III. MA TRẬN ÁNH XẠ DỮ LIỆU (DATA MAPPING MATRIX)

Bảng dưới đây quy định chính xác **Trang / Component nào sẽ tiêu thụ những dữ liệu (Collections & Fields) nào** từ hệ sinh thái mock data:

| STT | Trang / Component | Collection Dữ Liệu Tiêu Thụ | Các Trường Cụ Thể Được Sử Dụng | Mục Đích Hiển Thị & Logic Nghiệp Vụ |
|:---:|---|---|---|---|
| **1** | **Trang Chủ**<br/>`HomePage.jsx` | • `museums`<br/>• `artifacts`<br/>• `events`<br/>• `exhibitions` | - `museums`: `name`, `slug`, `categoryLabel`, `coverImage`, `rating`, `totalArtifacts`, `highlights`<br/>- `artifacts`: `name`, `thumbnailImage`, `isNationalTreasure`, `audioGuideUrl`<br/>- `events`: `title`, `coverImage`, `startDate`, `status`<br/>- `exhibitions`: `name`, `coverImage`, `typeLabel`, `topicBranchLabel` | • Hero Banner giới thiệu thương hiệu.<br/>• Showcase 4 bảo tàng trọng tâm.<br/>• Slider "Bảo vật Quốc gia" tiêu biểu.<br/>• 3 chuyên đề trưng bày nổi bật nhất.<br/>• Danh sách sự kiện sắp diễn ra. |
| **2** | **Danh Sách Bảo Tàng**<br/>`MuseumsPage.jsx` | • `museums`<br/>• `tickets` | - `museums`: Toàn bộ trường thẻ thông tin (`id`, `name`, `nameEn`, `category`, `city`, `address`, `rating`, `totalReviews`, `coverImage`, `totalArtifacts`)<br/>- `tickets`: Lấy giá vé thấp nhất (`minPrice`) để hiển thị nhãn "Từ 20.000đ" | • Lọc bảo tàng theo Thể loại (`war`, `art`, `history`).<br/>• Tìm kiếm theo tên hoặc thành phố.<br/>• Thẻ bảo tàng kèm CTA "Khám phá không gian". |
| **3** | **Trang Nhánh Bảo Tàng**<br/>`MuseumDetailPage.jsx`<br/>*(Hub chính)* | • `museums`<br/>• `exhibitions`<br/>• `artifacts`<br/>• `tours`<br/>• `tickets`<br/>• `events`<br/>• `reviews` | - `museums`: `name`, `nameEn`, `description`, `coverImage`, `galleryImages`, `openingHours`, `coordinates`, `phone`, `email`, `website`, `floorMapSvg` | • Render Header toàn cảnh, badge xếp hạng, vị trí, giờ mở cửa.<br/>• Sticky Sub-navigation chuyển đổi 5 Tabs.<br/>• Sidebar thông tin liên hệ và widget đặt vé nhanh. |
| **4** | **Tab 1: Không Gian Trưng Bày**<br/>*(Bên trong MuseumDetailPage)* | • `exhibitions`<br/>• `artifacts` | - `exhibitions`: `id`, `name`, `nameEn`, `type`, `typeLabel`, `topicBranch`, `topicBranchLabel`, `timeScope`, `locationRoom`, `description`, `coverImage`, `totalArtifacts`<br/>- `artifacts`: `id`, `name`, `period`, `material`, `thumbnailImage`, `isNationalTreasure`, `categoryLabel` | • Bộ lọc loại trưng bày: *Tất cả / Thường xuyên / Chuyên đề*.<br/>• Accordion hoặc Cards hiển thị các chủ đề phân nhánh đặc thù.<br/>• Khi bấm vào chủ đề: lọc danh sách hiện vật tương ứng theo `exhibitionId`. |
| **5** | **Tab 2: Lộ Trình Tham Quan**<br/>*(Bên trong MuseumDetailPage)* | • `tours`<br/>• `artifacts`<br/>• `exhibitions` | - `tours`: `id`, `title`, `titleEn`, `durationMinutes`, `durationLabel`, `targetAudience`, `description`, `coverImage`, `totalStops`, `highlights`, `stops[]`<br/>- `stops[]`: `stopNumber`, `name`, `exhibitionId`, `artifactId`, `timeSpent`, `story`, `tip` | • Selector chọn thời lượng: Tour 45p, 60p, 90p.<br/>• Timeline các trạm dừng chân tương tác.<br/>• Bấm vào trạm dừng: hiển thị hiện vật tâm điểm, thời gian dừng chân, câu chuyện và mẹo quan sát. |
| **6** | **Tab 3: Hoạt Động & Sự Kiện**<br/>*(Bên trong MuseumDetailPage)* | • `events` | - `events`: `id`, `title`, `shortDescription`, `description`, `coverImage`, `startDate`, `endDate`, `status`, `location`, `ticketRequired`, `ticketPrice`, `capacity`, `registeredCount` | • Danh sách sự kiện tổ chức tại bảo tàng.<br/>• Badge trạng thái (*Sắp diễn ra, Đang diễn ra*).<br/>• Thông tin số chỗ còn lại và giá vé sự kiện. |
| **7** | **Tab 4: Biểu Giá Vé & Đặt Vé**<br/>*(Bên trong MuseumDetailPage)* | • `tickets`<br/>• `museums` | - `tickets`: `id`, `name`, `nameEn`, `type`, `price`, `description`, `condition`, `isAvailable`, `order` | • Hiển thị bảng giá vé độc lập, rõ ràng theo từng đối tượng.<br/>• Bộ tính tiền tự động khi chọn số lượng vé.<br/>• Nút CTA dẫn sang form xác nhận đặt vé. |
| **8** | **Tab 5: Đánh Giá & Nhận Xét**<br/>*(Bên trong MuseumDetailPage)* | • `reviews` | - `reviews`: `id`, `authorName`, `authorAvatar`, `rating`, `title`, `content`, `visitDate`, `createdAt`, `helpful`, `images[]` | • Điểm trung bình và biểu đồ sao.<br/>• Danh sách nhận xét có gắn kèm ảnh du khách check-in.<br/>• Nút tương tác "Hữu ích". |
| **9** | **Modal Chi Tiết Hiện Vật**<br/>`ArtifactModal.jsx` | • `artifacts`<br/>• `museums`<br/>• `exhibitions` | - `artifacts`: Đầy đủ 22 trường (ảnh lớn đa góc độ, kích thước 3 chiều, niên đại, xuất xứ, câu chuyện chi tiết, `audioGuideUrl`, tag) | • Phóng to ảnh hiện vật độ phân giải cao.<br/>• Phát file thuyết minh âm thanh (`playAudio`).<br/>• Nút lưu vào danh sách bảo vật yêu thích. |
| **10** | **Trang Đặt Vé Hoàn Chỉnh**<br/>`BookingPage.jsx` | • `museums`<br/>• `tickets`<br/>• `bookings` | - `museums`: Danh sách chọn bảo tàng<br/>- `tickets`: Danh sách vé của bảo tàng được chọn<br/>- `bookings`: Schema sinh đơn hàng mới (`bookingCode`, `items[]`, `totalAmount`) | • Bước 1: Chọn bảo tàng và ngày tham quan.<br/>• Bước 2: Chọn số lượng từng loại vé.<br/>• Bước 3: Nhập thông tin liên hệ và phương thức thanh toán.<br/>• Bước 4: Màn hình vé điện tử (E-ticket preview). |
| **11** | **Kho Hiện Vật Toàn Diện**<br/>`ExplorePage.jsx` | • `artifacts`<br/>• `museums`<br/>• `historical_periods` | - `artifacts`: Tìm kiếm theo từ khóa, lọc theo `isNationalTreasure`, lọc theo `category`<br/>- `historical_periods`: Phân loại niên đại thời kỳ | • Lưới hiện vật đa năng của cả 4 bảo tàng.<br/>• Bộ lọc kết hợp: Thể loại, Bảo tàng, Bảo vật quốc gia. |
| **12** | **Trang Giới Thiệu & FAQ**<br/>`AboutPage.jsx` | • `team_members`<br/>• `faq` | - `team_members`: Họ tên, ảnh, vai trò sinh viên trong đồ án<br/>- `faq`: Câu hỏi thường gặp chia theo danh mục | • Giới thiệu đề tài môn học Thiết kế Giao diện.<br/>• Accordion câu hỏi giải đáp chính sách tham quan. |

---

## IV. CHI TIẾT ĐẶC THÙ CỦA 4 BẢO TÀNG TRỌNG TÂM

### 1. Bảo tàng Chứng tích Chiến tranh (`chung-tich-chien-tranh`)
- **Định vị & Màu sắc chủ đạo:** Xanh lục quân đội & Đỏ gạch hào hùng (`#1E3A2B`, `#8B2500`).
- **6 Không gian Trưng bày:**
  1. *Những sự thật lịch sử* (Phòng 1 - Tầng 1)
  2. *Khu trưng bày Vũ khí & Khí tài chiến tranh ngoài trời* (Sân trước & Khuôn viên)
  3. *Chế độ lao tù trong chiến tranh xâm lược Việt Nam* (Chuồng Cọp Côn Đảo)
  4. *Tội ác chiến tranh xâm lược* (Phòng 2 - Tầng 2)
  5. *Hậu quả chất độc da cam trong chiến tranh ở Việt Nam* (Phòng 3 - Tầng 2)
  6. *Hồi niệm – Bộ sưu tập ảnh của các phóng viên chiến trường* (Phòng 4 - Tầng 2)
- **Điểm nhấn Tour:** Lộ trình 60 phút *"Hào khí Chiến dịch & Khát vọng Hòa bình"* (4 trạm dừng dẫn qua Xe tăng M48, Máy bay A-37B, Phòng tranh thiếu nhi).

---

### 2. Bảo tàng Mỹ thuật Việt Nam (`my-thuat-viet-nam`)
- **Định vị & Màu sắc chủ đạo:** Nâu đồng di sản & Vàng đất Đông Dương (`#B87333`, `#8C6239`).
- **4 Không gian Trưng bày theo Dòng chảy Mỹ thuật:**
  1. *Mỹ thuật Tiền sử và Sơ sử* (Tầng 1 - Tòa nhà B)
  2. *Mỹ thuật từ thế kỷ 11 đến thế kỷ 19* (Tầng 1 - Tòa nhà chính)
  3. *Mỹ thuật Việt Nam thế kỷ 20 đến nay* (Tầng 2 - Tòa nhà chính)
  4. *Mỹ thuật Ứng dụng & Mỹ thuật Dân gian* (Tầng 3 - Tòa nhà chính)
- **Điểm nhấn Hiện vật:** Kho báu Bảo vật Quốc gia gồm tượng Phật bà Quan Âm nghìn mắt nghìn tay, kiệt tác sơn mài *Kết nạp Đảng ở Điện Biên Phủ*, danh họa *Em Thúy*.

---

### 3. Bảo tàng Hồ Chí Minh (`bao-tang-ho-chi-minh`) — Hợp nhất 2 Dataset
- **Định vị & Màu sắc chủ đạo:** Xanh Navy hoàng gia & Vàng son lịch sử (`#1B365D`, `#D97706`).
- **Chiến lược Hợp nhất dữ liệu:**
  - Hợp nhất `bao_tang_hcm.json` (Lịch sử Đô thị Sài Gòn) và `bao_tang_hcm_2.json` (Lịch sử Cổ vật Phương Nam) dưới 1 thực thể đại diện:
    * **Tên hiển thị:** *Bảo tàng Hồ Chí Minh (Cụm Di sản Lịch sử TP. Hồ Chí Minh)*
    * **Khóa chính thống nhất:** `id = "bao-tang-ho-chi-minh"`, `slug = "bao-tang-ho-chi-minh"`
    * **Cơ sở 1:** Bến Nhà Rồng / Dinh Gia Long (65 Lý Tự Trọng, Q.1)
    * **Cơ sở 2:** Khuôn viên Lịch sử Thảo Cầm Viên (Số 2 Nguyễn Bỉnh Khiêm, Q.1)
- **9 Không gian Trưng bày liên hoàn:**
  - *Nhánh Cổ vật & Văn hóa phương Nam:* Thời kỳ Tiền sử & Kim khí, Văn hóa Óc Eo - Champa, Phong kiến VN (TK X-XIX), Văn hóa dân tộc Nam Bộ, Không gian Bảo vật Quốc gia.
  - *Nhánh Đô thị & Cách mạng:* Quá trình hình thành Sài Gòn, Kiến trúc đô thị xưa, Sài Gòn trong 2 cuộc kháng chiến, TP.HCM thời đại mới.
- **Tài nguyên:** 16 Hiện vật chất lượng cao, 4 Lộ trình tour từ 60 - 90 phút.

---

### 4. Bảo tàng Phụ nữ Nam Bộ (`phu-nu-nam-bo`)
- **Định vị & Màu sắc chủ đạo:** Tím sen & Vàng hồng ấm áp (`#7E22CE`, `#BE185D`).
- **5 Không gian Trưng bày:**
  1. *Phụ nữ miền Nam trong hai cuộc kháng chiến*
  2. *Huyền thoại Đội quân tóc dài*
  3. *Bà Mẹ Việt Nam Anh hùng*
  4. *Trang phục, trang sức và nghề thủ công phụ nữ Nam Bộ*
  5. *Phụ nữ miền Nam trong xây dựng đất nước sau 1975*
- **Điểm nhấn:** Bộ sưu tập Áo bà ba, Áo dài ngũ thân, hiện vật hoạt động bí mật của các nữ biệt động thành phố.

---

## V. ĐẶC TẢ CHI TIẾT CÁC MODULE CỐT LÕI

### 1. Module Không Gian Trưng Bày & Kho Hiện Vật (`Exhibitions & Artifacts Explorer`)
- **Giao diện phân cấp 2 tầng:**
  - **Tầng 1 (Chủ đề):** Thẻ lớn thể hiện tên chủ đề, niên đại, phòng trưng bày, số hiện vật.
  - **Tầng 2 (Hiện vật trong chủ đề):** Lưới hiện vật tương tác (Thumbnail card). Thẻ hiện vật gồm:
    * Ảnh đại diện vuông hoặc tỷ lệ 4:3.
    * Nhãn *Bảo vật Quốc gia* (nếu `isNationalTreasure === true`).
    * Tên hiện vật tiếng Việt & tiếng Anh.
    * Niên đại & Phân loại (`categoryLabel`).
    * Nút nghe nhanh âm thanh thuyết minh (icon loa phát thanh).

### 2. Module Lộ Trình Tham Quan Tương Tác (`Interactive Tour Viewer`)
- **Thanh chọn thời lượng (Tabs):** [45 Phút] — [60 Phút] — [90 Phút].
- **Thẻ tổng quan Tour:** Tên tour, đối tượng phù hợp (`targetAudience`), thông điệp ngắn, số trạm dừng.
- **Dòng thời gian các trạm dừng (`stops[]` Vertical Timeline):**
  - Số thứ tự trạm (1, 2, 3...).
  - Vị trí phòng & Không gian trưng bày tương ứng.
  - Tên hiện vật tâm điểm tại trạm đó (kèm thumbnail).
  - Thời gian dừng khuyến nghị (`timeSpent`, ví dụ: *10 - 12 phút*).
  - Lời thuyết minh dẫn dắt cảm xúc (`story`).
  - Mẹo quan sát dành cho du khách (`tip`).

### 3. Module Biểu Giá Vé & Cổng Đặt Vé Nhanh (`Standalone Ticketing Portal`)
- **Bảng Danh mục vé độc lập:**
  - Danh sách vé theo từng thẻ: Tên loại vé, Giá tiền rõ ràng (VNĐ), mô tả quyền lợi, điều kiện áp dụng thẻ sinh viên / người cao tuổi.
- **Widget Đặt Vé Nhanh:**
  - Bộ cộng/trừ số lượng vé realtime (`+ / -`).
  - Tự động nhân đơn giá và tính tổng tiền thanh toán ngay lập tức.
  - Nút chuyển nhanh vào quy trình thanh toán với thông tin đã chọn sẵn.

---

## VI. KẾ HOẠCH HỢP NHẤT DỮ LIỆU & LỘ TRÌNH THỰC THI

### Bước 1: Hợp nhất Dữ liệu thành `mockdata.json` Tổng Thể
Viết script tự động đọc cả 5 file trong thư mục `data/`:
1. Giữ nguyên dữ liệu của `bao_tang_chien_Tranh.json`, `bao_tang_my_thuat.json`, `bao_tang_phu_nu_nam_bo_full_dataset.json`.
2. Hợp nhất `bao_tang_hcm.json` và `bao_tang_hcm_2.json`:
   - Gộp thông tin bảo tàng chung (tên, mô tả, ảnh, địa chỉ 2 cơ sở).
   - Gộp toàn bộ danh mục vé `tickets` (đảm bảo `museumId` trỏ về `bao-tang-ho-chi-minh`).
   - Gộp 9 chủ đề `exhibitions` (cập nhật lại `museumId`).
   - Gộp 16 hiện vật `artifacts` (cập nhật lại `museumId` và `exhibitionId`).
   - Gộp 4 lộ trình `tours` và các sự kiện `events`.
3. Ghi đè vào `mockdata.json` và `src/data/mockdata.json`.

### Bước 2: Nâng cấp Context & Routing
- Cập nhật `src/context/MuseumContext.jsx` để xuất ra các mảng: `museums`, `exhibitions`, `artifacts`, `tours`, `tickets`, `events`, `reviews`.
- Bổ sung helper functions:
  - `getExhibitionsByMuseum(museumId)`
  - `getArtifactsByExhibition(exhibitionId)`
  - `getToursByMuseum(museumId)`
  - `getTicketsByMuseum(museumId)`

### Bước 3: Nâng cấp UI Trang Chủ (`HomePage.jsx`)
- Tái cấu trúc thành cổng Museum Hub 4 bảo tàng chuẩn mực.
- Thẻ 4 bảo tàng lớn với visual cao cấp.
- Showcase chuyên đề và bảo vật quốc gia.

### Bước 4: Tái cấu trúc Trang Chi Tiết Bảo Tàng (`MuseumDetailPage.jsx`)
- Thay thế mockup cũ bằng hệ thống 5 tabs thực tế bám sát các module đã đặc tả.
- Hoàn thiện Tab Trưng Bày, Tab Tour Tham Quan, Tab Biểu Giá Vé.

---

> [!TIP]
> Tài liệu này là kim chỉ nam kiến trúc cho toàn bộ giai đoạn xây dựng UI/UX. Khi hoàn thành các bước trên, website sẽ đạt chất lượng đồ án cao cấp, cấu trúc dữ liệu chuẩn mực và trải nghiệm người dùng ấn tượng.
