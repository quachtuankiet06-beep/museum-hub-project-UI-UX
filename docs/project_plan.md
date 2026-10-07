# 🏛️ Museum Hub Vietnam — Kế Hoạch Đồ Án Frontend

> **Mục tiêu**: Xây dựng giao diện website **Museum Hub** — nền tảng tổng hợp trải nghiệm bảo tàng trực tuyến cho 4 bảo tàng trọng tâm của Việt Nam. Chỉ tập trung **Frontend**, sử dụng **mock dataset**.
>
> 📌 **Tài liệu Kiến Trúc & Data Mapping Chi Tiết**: Xem tại [website_architecture.md](file:///d:/project_tkgd/docs/website_architecture.md).

---

## 1. Tổng Quan Kiến Trúc Trang (Sitemap)

```mermaid
graph TD
    A["🏠 Trang Chủ<br/>(Home)"] --> B["📋 Danh Sách Bảo Tàng<br/>(Museums Listing)"]
    A --> C["🎟️ Đặt Vé<br/>(Booking)"]
    A --> D["🔍 Khám Phá Hiện Vật<br/>(Explore Artifacts)"]
    A --> E["🗺️ Lộ Trình Tham Quan<br/>(Themed Tours)"]
    A --> F["📰 Tin Tức & Sự Kiện<br/>(News & Events)"]
    A --> G["ℹ️ Giới Thiệu<br/>(About)"]

    B --> B1["🏛️ Chi Tiết Bảo Tàng<br/>(Museum Detail)"]
    B1 --> B1a["📅 Sự Kiện Bảo Tàng<br/>(Museum Events)"]
    B1 --> B1b["🖼️ Trưng Bày Thường Xuyên & Chuyên Đề<br/>(Exhibitions)"]
    B1 --> B1c["🗺️ Sơ Đồ Tham Quan<br/>(Floor Map)"]
    B1 --> B1d["🚶 Lộ Trình Tour Gợi Ý<br/>(Curated Tours)"]

    D --> D1["🏺 Chi Tiết Hiện Vật<br/>(Artifact Detail)"]
    D --> D2["⏳ Trục Thời Gian Chiến Dịch<br/>(Campaign Timeline)"]

    C --> C1["🧾 Xác Nhận Đặt Vé<br/>(Booking Confirmation)"]
```

---

## 2. Danh Sách Bảo Tàng (Trọng tâm 3 Bảo Tàng Mẫu theo [idea_core.txt](file:///d:/project_tkgd/idea_core.txt))

| # | Tên Bảo Tàng | Chủ Đề Trọng Tâm | Phân Nhánh Trưng Bày Đặc Thù | Thành Phố | Slug |
|---|---|---|---|---|---|
| 1 | **Bảo tàng Lịch sử TP.HCM** | Lịch sử & Khảo cổ | Chia theo **Thời kỳ lịch sử VN từ nguyên thủy đến nhà Nguyễn** (Tiền sử, Đông Sơn, Óc Eo - Champa, Phong kiến, Triều Nguyễn) | TP.HCM | `lich-su-tphcm` |
| 2 | **Bảo tàng Chứng tích Chiến tranh** | Chiến tranh & Quân sự | Chia theo **Chiến dịch lịch sử & Chứng tích** (Điện Biên Phủ, Mậu Thân 1968, ĐBP trên không, Chiến dịch Hồ Chí Minh, Da cam) | TP.HCM | `chung-tich-chien-tranh` |
| 3 | **Bảo tàng Mỹ thuật Việt Nam** | Mỹ thuật & Điêu khắc | Chia theo **Dòng chảy & Giai đoạn mỹ thuật** (Tiền sử/sơ sử, Thế kỷ 11-19, Thế kỷ 20 - nay, Mỹ thuật dân gian) | Hà Nội | `my-thuat-vn` |
| 4 | Bảo tàng Lịch sử Quốc gia | Lịch sử & Khảo cổ | Mở rộng hệ thống | Hà Nội | `lich-su-quoc-gia` |
| 5 | Bảo tàng Lịch sử Quân sự VN | Chiến tranh & Quân sự | Mở rộng hệ thống | Hà Nội | `lich-su-quan-su` |
| 6 | Bảo tàng Mỹ thuật TP.HCM | Mỹ thuật & Điêu khắc | Mở rộng hệ thống | TP.HCM | `my-thuat-tphcm` |
| 7 | Bảo tàng Thiên nhiên Việt Nam | Khoa học & Tự nhiên | Mở rộng hệ thống | Hà Nội | `thien-nhien-vn` |
| 8 | Bảo tàng Hải dương học | Khoa học & Tự nhiên | Mở rộng hệ thống | Nha Trang | `hai-duong-hoc` |

---

## 3. Chi Tiết Từng Trang & Tính Năng

### 3.1 🏠 Trang Chủ (Home) — `/`

| Thành phần | Mô tả |
|---|---|
| **Hero Section** | Video/ảnh full-width với tagline "Khám Phá Di Sản Việt Nam", nút CTA "Bắt đầu Khám Phá" và "Đặt Vé Ngay" |
| **Bảo Tàng Nổi Bật** | Carousel/grid hiển thị 4 bảo tàng nổi bật với ảnh, tên, mô tả ngắn |
| **Hiện Vật Tiêu Biểu** | Showcase 6 hiện vật nổi bật nhất dạng card với hiệu ứng hover |
| **Sự Kiện Sắp Diễn Ra** | Timeline ngang hiển thị 4-6 sự kiện gần nhất |
| **Thống Kê Ấn Tượng** | Counter animation: "8 Bảo tàng • 500+ Hiện vật • 50+ Sự kiện • 4 Chủ đề" |
| **Chủ Đề Khám Phá** | 4 card lớn cho 4 nhóm chủ đề, mỗi card dẫn tới danh sách bảo tàng đã lọc |
| **Testimonials** | Đánh giá nổi bật từ khách tham quan (mock) |
| **Newsletter** | Form đăng ký nhận tin (chỉ UI) |

---

### 3.2 📋 Danh Sách Bảo Tàng (Museums Listing) — `/museums`

| Thành phần | Mô tả |
|---|---|
| **Filter Bar** | Lọc theo: Chủ đề (4 nhóm), Thành phố (Hà Nội / TP.HCM / Nha Trang), Đánh giá |
| **Search** | Thanh tìm kiếm theo tên bảo tàng |
| **View Toggle** | Chuyển đổi Grid View / List View / Map View |
| **Museum Cards** | Card gồm: ảnh bìa, tên, chủ đề badge, rating, giờ mở cửa, giá vé, nút "Xem chi tiết" & "Đặt vé" |
| **Map View** | Bản đồ Việt Nam đánh dấu vị trí 8 bảo tàng (SVG hoặc Leaflet) |

---

### 3.3 🏛️ Chi Tiết Bảo Tàng (Museum Detail) — `/museums/:slug`

| Thành phần | Mô tả |
|---|---|
| **Hero Banner** | Ảnh panorama bảo tàng + overlay gradient + tên + badge chủ đề |
| **Tab Navigation** | Tổng Quan / **Trưng Bày Thường Xuyên** / **Triển Lãm Chuyên Đề** / Sự Kiện / Sơ Đồ / Đánh Giá |
| **Tổng Quan** | Mô tả lịch sử, ý nghĩa; Thông tin: địa chỉ, giờ mở cửa, giá vé, hotline; Gallery ảnh |
| **Trưng Bày Thường Xuyên (Permanent)** | Hiển thị các nhánh phòng trưng bày cố định theo đặc thù bảo tàng (theo Thời kỳ lịch sử / Chiến dịch / Dòng mỹ thuật). Mỗi nhánh có danh sách hiện vật tương ứng |
| **Triển Lãm Chuyên Đề (Temporary)** | Các chuyên đề triển lãm có ngày khai mạc – bế mạc, giới thiệu hiện vật hiếm và lưu động |
| **Sự Kiện** | Danh sách sự kiện tọa đàm, giao lưu nhân chứng của riêng bảo tàng |
| **Sơ Đồ Tham Quan** | Sơ đồ tầng/khu vực tương tác (SVG interactive) |
| **Đánh Giá** | Mock reviews + rating stars + biểu đồ phân bổ rating |
| **Sidebar CTA** | Nút Đặt Vé nổi bật, thông tin nhanh |

---

### 3.4 🔍 Khám Phá Hiện Vật (Explore Artifacts) — `/explore`

| Thành phần | Mô tả |
|---|---|
| **Hero** | "Khám Phá Kho Báu Di Sản" với search bar nổi bật |
| **Advanced Filter** | Lọc: Bảo tàng, Chủ đề, Thời kỳ lịch sử, Chất liệu, Loại hiện vật |
| **Artifact Grid** | Masonry layout cards: ảnh, tên, thời kỳ, bảo tàng, badge "Bảo vật QG" nếu có |
| **Timeline View** | Chuyển sang xem theo trục thời gian tương tác |
| **Sort** | Sắp xếp: Mới nhất, Phổ biến nhất, Theo thời kỳ |

---

### 3.5 🏺 Chi Tiết Hiện Vật (Artifact Detail) — `/explore/:artifactId`

| Thành phần | Mô tả |
|---|---|
| **Image Viewer** | Ảnh lớn với zoom, xoay (giả lập 360°), gallery nhiều góc |
| **Thông Tin Chi Tiết** | Tên, niên đại, chất liệu, kích thước, xuất xứ, bảo tàng lưu giữ |
| **Mô Tả** | Bài viết chi tiết về lịch sử, ý nghĩa hiện vật |
| **Audio Guide** | Nút phát audio thuyết minh (mock audio player UI) |
| **Vị Trí Trên Timeline** | Đánh dấu vị trí hiện vật trên trục thời gian chung |
| **Hiện Vật Liên Quan** | Carousel hiện vật cùng thời kỳ hoặc cùng bảo tàng |
| **Share & Save** | Nút chia sẻ MXH, lưu vào bộ sưu tập cá nhân (UI only) |

---

### 3.6 ⏳ Trục Thời Gian Chiến Dịch Lịch Sử (Campaign Timeline) — `/explore/timeline`

| Thành phần | Mô tả |
|---|---|
| **Timeline Navigation** | Trục thời gian trực quan sắp xếp theo tiến trình ngày tháng của các chiến dịch lịch sử tiêu biểu (Điện Biên Phủ, Khe Sanh, Tết Mậu Thân 1968, Điện Biên Phủ trên không 1972, Chiến dịch Hồ Chí Minh 1975...) |
| **Campaign Cards** | Thẻ chiến dịch hiển thị: Tên chiến dịch, Khoảng thời gian cụ thể (`startDate` – `endDate`), Địa bàn, và Tóm tắt ý nghĩa bước ngoặt |
| **Artifacts on Click** | Khi bấm vào chiến dịch: Mở Drawer / Modal hiển thị toàn bộ hiện vật lịch sử gắn liền với chiến dịch đó |
| **Filter by War Era** | Bộ lọc theo giai đoạn: Kháng chiến chống Pháp, Kháng chiến chống Mỹ, Bảo vệ biên giới |
| **Direct Artifact Link** | Bấm vào từng hiện vật trong danh sách chiến dịch để chuyển sang trang Chi tiết hiện vật |

---

### 3.7 🗺️ Lộ Trình Tham Quan Theo Chủ Đề (Themed Tours) — `/tours`

| Thành phần | Mô tả |
|---|---|
| **Bộ Lọc Lộ Trình** | Lọc theo: Bảo tàng, Thời lượng (45 phút / 60 phút / 90 phút), Chủ đề (Chiến dịch, Báu vật, Kiệt tác mỹ thuật) |
| **Tour Cards** | Card hiển thị: ảnh bìa, tên lộ trình, thời lượng, số trạm dừng, đối tượng phù hợp, các hiện vật điểm nhấn |
| **Chế Độ Hướng Dẫn Trạm Dừng (Guided Tour Mode)** | Giao diện tương tác từng trạm (Trạm 1 → Trạm 2 → Trạm 3...): hiển thị ảnh hiện vật lớn, thời gian dừng chân, câu chuyện dẫn dắt và mẹo quan sát tại trạm |

---

### 3.8 🎟️ Đặt Vé (Booking) — `/booking`

| Thành phần | Mô tả |
|---|---|
| **Chọn Bảo Tàng** | Dropdown hoặc card selection chọn bảo tàng |
| **Chọn Ngày & Giờ** | Calendar picker + slot giờ khả dụng |
| **Loại Vé** | Người lớn / Trẻ em / Sinh viên / Người cao tuổi — hiển thị giá |
| **Số Lượng** | Counter +/- cho từng loại vé |
| **Tóm Tắt Đơn** | Sidebar tóm tắt: bảo tàng, ngày, loại vé, số lượng, tổng tiền |
| **Thông Tin Khách** | Form: Họ tên, Email, SĐT (validation UI) |
| **Thanh Toán** | Giả lập UI chọn phương thức: Thẻ ngân hàng / Ví điện tử / Chuyển khoản |
| **Stepper** | Progress indicator 4 bước: Chọn vé → Thông tin → Thanh toán → Xác nhận |

---

### 3.9 🧾 Xác Nhận Đặt Vé (Booking Confirmation) — `/booking/confirmation`

| Thành phần | Mô tả |
|---|---|
| **Success Animation** | Checkmark animation + "Đặt vé thành công!" |
| **Booking Summary** | Mã đặt vé, bảo tàng, ngày, loại vé, tổng tiền |
| **QR Code** | QR code giả lập cho vé điện tử |
| **Actions** | Tải PDF (mock), Thêm vào Calendar, Chia sẻ |

---

### 3.10 📰 Tin Tức & Sự Kiện (News & Events) — `/events`

| Thành phần | Mô tả |
|---|---|
| **Featured Event** | Banner sự kiện nổi bật nhất |
| **Event Cards** | Grid: ảnh, tên, bảo tàng, ngày, trạng thái (Đang diễn ra / Sắp tới / Đã kết thúc) |
| **Calendar View** | Lịch tháng đánh dấu các sự kiện |
| **Filter** | Lọc: Bảo tàng, Chủ đề, Trạng thái, Tháng |
| **Tin Tức** | Blog-style cards: tiêu đề, tóm tắt, ngày đăng, ảnh |

---

### 3.11 ℹ️ Giới Thiệu (About) — `/about`

| Thành phần | Mô tả |
|---|---|
| **Giới Thiệu Dự Án** | Mission statement, tầm nhìn Museum Hub |
| **Đội Ngũ** | Card thành viên nhóm đồ án (ảnh, tên, vai trò) |
| **Đối Tác** | Logo 8 bảo tàng đối tác |
| **Liên Hệ** | Form liên hệ + bản đồ (UI mockup) |
| **FAQ** | Accordion câu hỏi thường gặp |

---

## 4. Schema Mock Data

### 4.1 `museums` — Bảo tàng

```json
{
  "id": "string (UUID)",
  "slug": "string",
  "name": "string",
  "nameEn": "string",
  "category": "string (enum: 'history', 'war', 'art', 'science')",
  "categoryLabel": "string (VN display name)",
  "city": "string",
  "address": "string",
  "phone": "string",
  "email": "string",
  "website": "string",
  "description": "string (rich text)",
  "shortDescription": "string (150 chars)",
  "coverImage": "string (URL)",
  "galleryImages": ["string (URL)"],
  "openingHours": {
    "weekday": "string (e.g. '08:00 - 17:00')",
    "weekend": "string",
    "closed": "string (e.g. 'Thứ Hai')"
  },
  "rating": "number (1-5, 1 decimal)",
  "totalReviews": "number",
  "coordinates": {
    "lat": "number",
    "lng": "number"
  },
  "highlights": ["string"],
  "totalArtifacts": "number",
  "floorMapSvg": "string (SVG path or URL)",
  "featured": "boolean"
}
```

---

### 4.2 `exhibitions` — Không gian & Chủ đề trưng bày (Thường xuyên & Chuyên đề)

```json
{
  "id": "string (e.g. 'wrm-perm-dien-bien-phu', 'btls-perm-dong-son', 'art-perm-dan-gian')",
  "museumId": "string (FK → museums.id)",
  "type": "string (enum: 'permanent', 'temporary')",
  "typeLabel": "string ('Trưng bày Thường xuyên' | 'Trưng bày Chuyên đề')",
  "topicBranch": "string (enum: 'historical_period', 'campaign', 'art_theme')",
  "topicBranchLabel": "string",
  "name": "string",
  "nameEn": "string",
  "timeScope": "string (e.g. '13/03/1954 - 07/05/1954', 'Thế kỷ VII TCN')",
  "startDate": "string (YYYY-MM-DD, nullable)",
  "endDate": "string (YYYY-MM-DD, nullable)",
  "locationRoom": "string (e.g. 'Phòng 3 - Tầng 1')",
  "description": "string (rich text)",
  "coverImage": "string (URL)",
  "totalArtifacts": "number",
  "order": "number",
  "featured": "boolean"
}
```

---

### 4.3 `artifacts` — Hiện vật

```json
{
  "id": "string (UUID)",
  "museumId": "string (FK → museums.id)",
  "exhibitionId": "string (FK → exhibitions.id)",
  "exhibitionType": "string (enum: 'permanent', 'temporary')",
  "topicBranch": "string (enum: 'historical_period', 'campaign', 'art_theme')",
  "name": "string",
  "nameEn": "string",
  "period": "string (e.g. '1954', 'Thế kỷ X')",
  "category": "string (enum: 'weapon', 'vehicle', 'sculpture', 'painting', 'document', 'ceramic', 'relic')",
  "categoryLabel": "string",
  "material": "string",
  "dimensions": "string",
  "origin": "string",
  "description": "string (rich text)",
  "shortDescription": "string (100 chars)",
  "images": ["string (URL)"],
  "thumbnailImage": "string (URL)",
  "audioGuideUrl": "string (URL, nullable)",
  "isNationalTreasure": "boolean",
  "tags": ["string"],
  "viewCount": "number",
  "featured": "boolean"
}
```

---

### 4.4 `tours` — Lộ trình tham quan theo chủ đề (Curated Themed Tours)

```json
{
  "id": "string (UUID/slug)",
  "museumId": "string (FK → museums.id)",
  "title": "string",
  "titleEn": "string",
  "slug": "string",
  "durationMinutes": "number (e.g. 60)",
  "durationLabel": "string (e.g. 'Khoảng 60 phút')",
  "targetAudience": "string",
  "description": "string (rich text)",
  "coverImage": "string (URL)",
  "totalStops": "number",
  "highlights": ["string"],
  "stops": [
    {
      "stopNumber": "number",
      "name": "string",
      "exhibitionId": "string (FK → exhibitions.id)",
      "artifactId": "string (FK → artifacts.id)",
      "timeSpent": "string",
      "story": "string (rich text)",
      "tip": "string (nullable)"
    }
  ],
  "featured": "boolean",
  "order": "number"
}
```

---

### 4.5 `tickets` — Loại vé & Biểu giá bảo tàng (Master Ticket Catalog)

```json
{
  "id": "string (e.g. 'tkt-wrm-adult', 'tkt-wrm-student')",
  "museumId": "string (FK → museums.id)",
  "name": "string (e.g. 'Vé Người lớn')",
  "nameEn": "string (e.g. 'Adult Ticket')",
  "type": "string (enum: 'adult', 'student', 'child', 'senior', 'combo', 'free')",
  "price": "number (VND, 0 = miễn phí)",
  "description": "string (mô tả quyền lợi vé)",
  "condition": "string (nullable, e.g. 'Xuất trình thẻ HSSV còn hạn')",
  "isAvailable": "boolean",
  "order": "number"
}
```

---

### 4.6 `events` — Sự kiện

```json
{
  "id": "string (UUID)",
  "museumId": "string (FK → museums.id)",
  "title": "string",
  "description": "string",
  "shortDescription": "string",
  "coverImage": "string (URL)",
  "startDate": "string (ISO 8601)",
  "endDate": "string (ISO 8601)",
  "status": "string (enum: 'upcoming', 'ongoing', 'ended')",
  "location": "string (khu vực trong bảo tàng)",
  "ticketRequired": "boolean",
  "ticketPrice": "number (VND, 0 = miễn phí)",
  "category": "string (enum: 'exhibition', 'workshop', 'talk', 'performance', 'tour')",
  "categoryLabel": "string",
  "capacity": "number",
  "registeredCount": "number",
  "tags": ["string"],
  "featured": "boolean"
}
```

---

### 4.7 `bookings` — Đặt vé

> ⚠️ **Lưu ý bảo mật**: Không lưu thông tin cá nhân khách hàng (họ tên, email, SĐT) trong mock data. Thông tin khách hàng chỉ được xử lý tại form UI (state cục bộ), không đưa vào dataset công khai.

```json
{
  "id": "string (UUID)",
  "bookingCode": "string (e.g. 'MH-20261001-0042')",
  "museumId": "string (FK → museums.id)",
  "visitDate": "string (ISO 8601 date)",
  "visitTime": "string (e.g. '09:00')",
  "items": [
    {
      "ticketId": "string (FK → tickets.id)",
      "quantity": "number",
      "unitPrice": "number (VND)",
      "subtotal": "number (VND)"
    }
  ],
  "totalAmount": "number (VND)",
  "paymentMethod": "string (enum: 'card', 'ewallet', 'transfer')",
  "status": "string (enum: 'confirmed', 'pending', 'cancelled')",
  "createdAt": "string (ISO 8601)"
}
```

---

### 4.8 `reviews` — Đánh giá

```json
{
  "id": "string (UUID)",
  "museumId": "string (FK → museums.id)",
  "authorName": "string",
  "authorAvatar": "string (URL)",
  "rating": "number (1-5)",
  "title": "string",
  "content": "string",
  "visitDate": "string (ISO 8601 date)",
  "createdAt": "string (ISO 8601)",
  "helpful": "number (count)",
  "images": ["string (URL, nullable)"]
}
```

---

### 4.9 `news` — Tin tức

```json
{
  "id": "string (UUID)",
  "title": "string",
  "slug": "string",
  "excerpt": "string (200 chars)",
  "content": "string (rich HTML)",
  "coverImage": "string (URL)",
  "author": "string",
  "publishedAt": "string (ISO 8601)",
  "category": "string (enum: 'announcement', 'feature', 'interview', 'review')",
  "categoryLabel": "string",
  "relatedMuseumIds": ["string"],
  "tags": ["string"],
  "viewCount": "number"
}
```

---

### 4.10 `team_members` — Thành viên nhóm

```json
{
  "id": "string",
  "name": "string",
  "role": "string",
  "avatar": "string (URL)",
  "bio": "string",
  "socialLinks": {
    "github": "string (nullable)",
    "linkedin": "string (nullable)",
    "email": "string"
  }
}
```

---

### 4.11 `faq` — Câu hỏi thường gặp

```json
{
  "id": "string",
  "question": "string",
  "answer": "string",
  "category": "string (enum: 'general', 'booking', 'visit', 'education')",
  "order": "number"
}
```

---

## 5. Quan Hệ Giữa Các Schema

```mermaid
erDiagram
    MUSEUMS ||--o{ EXHIBITIONS : "có nhiều chủ đề trưng bày (thường xuyên & chuyên đề)"
    EXHIBITIONS ||--o{ ARTIFACTS : "chứa các hiện vật thuộc chủ đề"
    MUSEUMS ||--o{ ARTIFACTS : "sở hữu"
    MUSEUMS ||--o{ TOURS : "gợi ý nhiều lộ trình"
    TOURS }o--o{ ARTIFACTS : "dẫn qua các hiện vật trọng tâm"
    MUSEUMS ||--o{ TICKETS : "phát hành các loại vé"
    TICKETS ||--o{ BOOKINGS : "được đặt trong đơn"
    MUSEUMS ||--o{ EVENTS : "tổ chức sự kiện"
    MUSEUMS ||--o{ REVIEWS : "nhận đánh giá"
    MUSEUMS ||--o{ BOOKINGS : "nhận đặt vé"
    MUSEUMS }o--o{ NEWS : "được nhắc đến"
```

---

## 6. Quy Mô Mock Data Đề Xuất

| Schema | Số lượng records | Ghi chú |
|---|---|---|
| `museums` | 3–8 | Trọng tâm 3 bảo tàng theo `idea_core.txt` |
| `exhibitions` | 15–20 | ~4–6 chủ đề/bảo tàng (gồm Thường xuyên & Chuyên đề riêng biệt) |
| `artifacts` | 45–60 | ~15–20 hiện vật/bảo tàng (gắn trực tiếp vào `exhibitionId`) |
| `tours` | 6–9 | ~2–3 lộ trình theo chủ đề mỗi bảo tàng (45p / 60p / 90p) |
| `tickets` | 15–20 | ~4–5 loại vé mỗi bảo tàng (người lớn, HSSV, trẻ em, combo) |
| `events` | 9–12 | ~3–4 sự kiện/bảo tàng |
| `reviews` | 18–24 | ~6 reviews/bảo tàng |
| `bookings` | 5–10 | Demo cho trang confirmation (tham chiếu qua `items[].ticketId`) |
| `news` | 8–10 | Tin tức chung |
| `team_members` | 4–6 | Thành viên nhóm đồ án |
| `faq` | 10–12 | Câu hỏi thường gặp |

---

## 7. Tech Stack Đề Xuất

| Layer | Công nghệ |
|---|---|
| **Framework** | Vite + Vanilla JS (hoặc React nếu cần SPA routing) |
| **Styling** | Vanilla CSS (CSS Variables, Flexbox, Grid) |
| **Fonts** | Google Fonts: Inter (body), Playfair Display (headings) |
| **Icons** | Lucide Icons hoặc Phosphor Icons |
| **Charts** | Chart.js (cho thống kê) |
| **Maps** | Leaflet.js (cho Map View bảo tàng) |
| **Animations** | GSAP hoặc CSS Animations |
| **Mock Data** | JSON files import trực tiếp |
| **Image Viewer** | Vanilla JS zoom/pan hoặc thư viện nhẹ |

---

## 8. Phân Pha Phát Triển

### Phase 1 — Nền Tảng & Trang Chủ
- [ ] Setup Vite project + cấu trúc thư mục
- [ ] Design System: CSS Variables, Typography, Color Palette
- [ ] Layout chung: Header, Footer, Navigation
- [ ] Trang Chủ hoàn chỉnh

### Phase 2 — Bảo Tàng & Hiện Vật
- [ ] Trang Danh Sách Bảo Tàng (filter, search, grid/list/map)
- [ ] Trang Chi Tiết Bảo Tàng (tabs, gallery, info)
- [ ] Trang Khám Phá Hiện Vật (masonry grid, filters)
- [ ] Trang Chi Tiết Hiện Vật (image viewer, audio guide)
- [ ] Interactive Timeline

### Phase 3 — Đặt Vé & Sự Kiện
- [ ] Trang Đặt Vé (multi-step form)
- [ ] Trang Xác Nhận (QR code, summary)
- [ ] Trang Tin Tức & Sự Kiện (calendar, cards)

### Phase 4 — Hoàn Thiện
- [ ] Trang Giới Thiệu
- [ ] Responsive Design cho mobile/tablet
- [ ] Polish: animations, transitions, micro-interactions

---

> [!IMPORTANT]
> Đây là kế hoạch **chỉ Frontend**. Tất cả data được mock bằng JSON files. Không có backend, database, hay authentication thực.

> [!TIP]
> Khi triển khai, ưu tiên **visual impact** — giao diện phải WOW người xem ngay từ lần đầu. Sử dụng dark mode mặc định, glassmorphism, gradient, và micro-animations.
