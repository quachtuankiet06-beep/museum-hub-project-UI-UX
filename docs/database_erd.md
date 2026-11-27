# 🏛️ SƠ ĐỒ THỰC THỂ LIÊN KẾT (ERD) & CẤU TRÚC DATABASE MOCK DATA
## MUSEUM HUB VIETNAM — NỀN TẢNG SỐ HÓA BẢO TÀNG DI SẢN & HÒA BÌNH

> **Vị trí lưu:** `docs/database_erd.md`  
> **Phiên bản:** 2.0 (Cập nhật chuẩn hóa theo kiến trúc Mock JSON phân tán & Module Timeline)  
> **Hệ thống áp dụng:** Kiến trúc Mock JSON đa bảo tàng (`src/data/museums/*.json`) & Trung tâm tổng hợp (`src/data/index.js`)

---

## 1. SƠ ĐỒ ERD TỔNG THỂ (MERMAID ER DIAGRAM)

```mermaid
erDiagram
    MUSEUMS ||--o{ EXHIBITIONS : "tổ chức / sở hữu"
    MUSEUMS ||--o{ ARTIFACTS : "lưu trữ hiện vật"
    MUSEUMS ||--o{ TICKETS : "phát hành biểu giá vé"
    MUSEUMS ||--o{ TOURS : "cung cấp lộ trình tham quan"
    MUSEUMS ||--o{ EVENTS : "tổ chức sự kiện & tọa đàm"
    MUSEUMS ||--o{ EDUCATION_PROGRAMS : "tổ chức chương trình giáo dục & học đường"
    MUSEUMS ||--o{ REVIEWS : "nhận phản hồi du khách"
    MUSEUMS ||--o{ BOOKINGS : "tiếp nhận đơn đặt vé"
    MUSEUMS }o--o{ NEWS : "được liên kết / nhắc đến"

    EXHIBITIONS ||--o{ ARTIFACTS : "trưng bày hiện vật"
    EXHIBITIONS ||--o{ TOUR_STOPS : "nằm trong trạm dừng tour"

    ARTIFACTS ||--o{ TOUR_STOPS : "là tâm điểm thuyết minh trạm"
    ARTIFACTS }o--|| MASTER_ERAS : "thuộc kỷ nguyên lịch sử"

    TOURS ||--|{ TOUR_STOPS : "bao gồm danh sách trạm"

    TICKETS ||--o{ BOOKING_ITEMS : "được chọn mua trong vé"
    BOOKINGS ||--|{ BOOKING_ITEMS : "chứa chi tiết các loại vé"

    NEWS ||--|{ NEWS_MUSEUMS : "phân loại theo bảo tàng"
    MUSEUMS ||--|{ NEWS_MUSEUMS : "có các bài viết"

    %% ==========================================
    %% ĐỊNH NGHĨA CÁC THỰC THỂ (ENTITIES)
    %% ==========================================

    MUSEUMS {
        string id PK "Mã định danh bảo tàng (slug)"
        string slug "URL slug thân thiện"
        string name "Tên tiếng Việt bảo tàng"
        string nameEn "Tên tiếng Anh"
        string category "Phân loại (war, art, history...)"
        string categoryLabel "Nhãn phân loại tiếng Việt"
        string city "Thành phố (TP.HCM, Hà Nội...)"
        string address "Địa chỉ cụ thể"
        string phone "Số điện thoại liên hệ"
        string email "Email chính thức"
        string website "Website gốc của bảo tàng"
        text description "Mô tả chi tiết lịch sử & sứ mệnh"
        string shortDescription "Mô tả ngắn gọn"
        string coverImage "Ảnh bìa đại diện URL"
        json galleryImages "Danh sách ảnh khuôn viên"
        json openingHours "Khung giờ mở cửa (ngày thường, cuối tuần)"
        float rating "Điểm đánh giá trung bình"
        int totalReviews "Tổng số lượt đánh giá"
        json coordinates "Tọa độ GPS (lat, lng)"
        json highlights "Mảng điểm nhấn nổi bật"
        int totalArtifacts "Số lượng hiện vật số hóa"
        string floorMapSvg "Sơ đồ mặt bằng bảo tàng"
        boolean featured "Cờ bảo tàng trọng tâm"
        json stats "Thống kê lượt khách & năm thành lập"
    }

    EXHIBITIONS {
        string id PK "Mã chủ đề trưng bày"
        string museumId FK "Mã bảo tàng sở hữu"
        string type "Loại hình: permanent | temporary"
        string typeLabel "Nhãn: Trưng bày Thường xuyên | Chuyên đề"
        string topicBranch "Nhánh: campaign | historical_period | art_theme..."
        string topicBranchLabel "Tên tiếng Việt của nhánh phân loại"
        string name "Tên không gian / chuyên đề trưng bày"
        string nameEn "Tên chuyên đề tiếng Anh"
        string timeScope "Phạm vi thời gian / niên đại"
        date startDate "Ngày khai mạc (hoặc bắt đầu chiến dịch)"
        date endDate "Ngày kết thúc triển lãm chuyên đề"
        string locationRoom "Vị trí tầng / phòng trưng bày"
        text description "Nội dung thuyết minh chủ đề"
        string coverImage "Ảnh đại diện chuyên đề"
        int totalArtifacts "Số hiện vật trong chuyên đề"
        int order "Thứ tự sắp xếp hiển thị"
        boolean featured "Cờ chuyên đề nổi bật"
    }

    ARTIFACTS {
        string id PK "Mã hiện vật / bảo vật"
        string museumId FK "Bảo tàng lưu giữ hiện vật"
        string exhibitionId FK "Chuyên đề / phòng trưng bày"
        string exhibitionType "Loại chuyên đề (permanent | temporary)"
        string topicBranch "Nhánh phân loại tương ứng"
        string name "Tên hiện vật"
        string nameEn "Tên tiếng Anh"
        string period "Niên đại lịch sử tự nhiên"
        string category "Phân loại hiện vật (vehicle, pottery, sculpture...)"
        string categoryLabel "Tên nhãn phân loại"
        string material "Chất liệu chế tác"
        string dimensions "Kích thước & trọng lượng"
        string origin "Xuất xứ / địa điểm khai quật / thu giữ"
        text description "Câu chuyện & bối cảnh lịch sử của hiện vật"
        string shortDescription "Mô tả tóm tắt"
        json images "Mảng hình ảnh chi tiết hiện vật"
        string thumbnailImage "Ảnh đại diện thu nhỏ"
        string audioGuideUrl "Đường dẫn file Audio Guide thuyết minh"
        boolean isNationalTreasure "Cờ Bảo vật Quốc gia vô giá"
        json tags "Thẻ từ khóa tìm kiếm"
        int viewCount "Số lượt tương tác / xem"
        boolean featured "Hiện vật tiêu biểu trang chủ"
        string masterEraId FK "Mã kỷ nguyên lịch sử (Computed/Timeline)"
    }

    TICKETS {
        string id PK "Mã biểu giá vé"
        string museumId FK "Bảo tàng phát hành vé"
        string name "Tên loại vé (Người lớn, Sinh viên...)"
        string nameEn "Tên tiếng Anh của vé"
        string type "Phân loại: adult | student | child | senior | combo | free"
        int price "Đơn giá vé (VNĐ)"
        text description "Quyền lợi tham quan đi kèm"
        string condition "Điều kiện áp dụng & giấy tờ cần xuất trình"
        boolean isAvailable "Trạng thái còn hiệu lực bán vé"
        int order "Thứ tự hiển thị trên bảng giá"
    }

    TOURS {
        string id PK "Mã lộ trình tour tham quan"
        string museumId FK "Bảo tàng tổ chức lộ trình"
        string title "Tiêu đề lộ trình tham quan"
        string titleEn "Tiêu đề tiếng Anh"
        string slug "Đường dẫn slug thân thiện"
        int durationMinutes "Thời lượng ước tính (phút)"
        string durationLabel "Nhãn thời lượng (45 phút, 60 phút, 90 phút...)"
        string targetAudience "Đối tượng du khách phù hợp"
        text description "Mô tả tổng quan lộ trình"
        string coverImage "Ảnh bìa lộ trình"
        int totalStops "Tổng số trạm dừng chân"
        json highlights "Mảng điểm nhấn của tour"
        boolean featured "Tour gợi ý hàng đầu"
        int order "Thứ tự hiển thị"
    }

    TOUR_STOPS {
        string id PK "Mã trạm dừng"
        string tourId FK "Mã tour chứa trạm dừng này"
        int stopNumber "Thứ tự trạm dừng (1, 2, 3...)"
        string name "Tên trạm dừng chân"
        string exhibitionId FK "Chuyên đề / phòng tại trạm"
        string artifactId FK "Hiện vật trọng tâm thuyết minh"
        string timeSpent "Thời gian dừng chân khuyến nghị"
        text story "Nội dung câu chuyện thuyết minh"
        string tip "Lời khuyên / lưu ý khi trải nghiệm"
    }

    EVENTS {
        string id PK "Mã sự kiện / tọa đàm"
        string museumId FK "Bảo tàng tổ chức sự kiện"
        string title "Tên sự kiện"
        string titleEn "Tên tiếng Anh"
        string category "Loại sự kiện: exhibition | workshop | talk | tour"
        string categoryLabel "Tên hiển thị loại sự kiện"
        string slug "URL slug"
        text description "Nội dung chương trình sự kiện"
        string shortDescription "Tóm tắt sự kiện"
        date startDate "Ngày bắt đầu"
        date endDate "Ngày kết thúc"
        string time "Khung giờ diễn ra"
        string location "Hội trường / địa điểm cụ thể"
        string speaker "Diễn giả / nhân chứng lịch sử"
        int capacity "Số lượng khách tối đa"
        int ticketPrice "Phí tham dự (0 nếu miễn phí)"
        string coverImage "Ảnh poster sự kiện"
        json tags "Thẻ phân loại"
        string status "Trạng thái: upcoming | ongoing | past"
    }

    EDUCATION_PROGRAMS {
        string id PK "Mã chương trình giáo dục (edu-hcmc-001...)"
        string museumId FK "Bảo tàng tổ chức"
        string title "Tên chương trình / tiết học di sản"
        string titleEn "Tên tiếng Anh"
        string category "Phân loại: school_tour | workshop | historical_talk | heritage_game"
        string categoryLabel "Nhãn: Tiết học di sản | Workshop | Giao lưu nhân chứng"
        string targetAudience "Đối tượng: Học sinh Tiểu học | THCS & THPT | Sinh viên"
        string gradeLevel "Cấp học: primary | secondary | highschool | university | all"
        date date "Ngày tổ chức / Lịch hoạt động cụ thể (YYYY-MM-DD)"
        string duration "Thời lượng hiển thị (VD: 90 phút, Nửa ngày)"
        int durationMinutes "Thời lượng số (phút)"
        string shortDescription "Tóm tắt ngắn gọn hiển thị trên card"
        text description "Nội dung chi tiết chương trình giáo dục"
        json objectives "Mảng mục tiêu & kỹ năng đạt được"
        json activities "Lộ trình các hoạt động trải nghiệm trong buổi"
        string coverImage "Ảnh hoạt động thực tế"
        json galleryImages "Danh sách ảnh trải nghiệm"
        int fee "Lệ phí tham gia VNĐ (0 = Miễn phí)"
        string feeDescription "Mô tả biểu phí / chính sách ưu đãi trường học"
        int maxParticipants "Số lượng học sinh tối đa / đoàn"
        int minParticipants "Số lượng học sinh tối thiểu / đoàn"
        int bookingAdvanceDays "Số ngày cần đăng ký trước"
        string contactPhone "Số điện thoại tiếp nhận đăng ký"
        boolean isAvailable "Đang mở nhận đăng ký"
        boolean featured "Chương trình tiêu biểu trang chủ"
    }

    REVIEWS {
        string id PK "Mã đánh giá du khách"
        string museumId FK "Bảo tàng được đánh giá"
        string authorName "Họ tên người đánh giá"
        string authorAvatar "Ảnh đại diện người dùng"
        int rating "Số sao đánh giá (1 - 5 sao)"
        string title "Tiêu đề cảm nhận"
        text content "Nội dung chia sẻ trải nghiệm"
        date visitDate "Ngày thực tế đến bảo tàng"
        datetime createdAt "Thời điểm đăng nhận xét"
        int helpful "Số lượt bấm hữu ích"
        json images "Ảnh thực tế do du khách chụp"
    }

    NEWS {
        string id PK "Mã bài viết tin tức"
        string title "Tiêu đề tin tức / bài báo"
        string slug "URL slug bài viết"
        text excerpt "Đoạn trích dẫn ngắn mở đầu"
        text content "Nội dung bài viết chi tiết (HTML/RichText)"
        string coverImage "Ảnh bài viết chính"
        string author "Tác giả / Ban truyền thông"
        datetime publishedAt "Ngày giờ xuất bản"
        string categoryLabel "Chuyên mục tin tức"
        int viewCount "Lượt đọc bài viết"
    }

    NEWS_MUSEUMS {
        string newsId PK,FK "Mã tin tức"
        string museumId PK,FK "Mã bảo tàng liên quan"
    }

    BOOKINGS {
        string id PK "Mã giao dịch đặt vé"
        string bookingCode "Mã vé điện tử hiển thị cho khách"
        string museumId FK "Bảo tàng khách chọn tham quan"
        date visitDate "Ngày khách chọn đến tham quan"
        string visitTimeSlot "Khung giờ dự kiến (Sáng / Chiều)"
        string fullName "Họ và tên người mua vé"
        string email "Email nhận mã QR vé"
        string phone "Số điện thoại liên hệ"
        int totalAmount "Tổng số tiền thanh toán (VNĐ)"
        string paymentMethod "Phương thức: momo | banking | card | free"
        string paymentStatus "Trạng thái: paid | pending | cancelled"
        string qrCodeUrl "Dữ liệu mã QR vé điện tử"
        datetime createdAt "Thời điểm tạo đơn đặt"
    }

    BOOKING_ITEMS {
        string id PK "Mã chi tiết dòng vé"
        string bookingId FK "Mã đơn đặt vé"
        string ticketId FK "Loại vé được chọn"
        int quantity "Số lượng vé mua"
        int unitPrice "Đơn giá tại thời điểm đặt"
        int subtotal "Thành tiền của loại vé này"
    }

    MASTER_ERAS {
        string id PK "Mã kỷ nguyên lịch sử (era-prehistoric, era-resistance...)"
        string name "Tên kỷ nguyên lịch sử"
        string nameEn "Tên tiếng Anh"
        string timeRange "Niên đại tóm tắt (VD: 1945 - 1975)"
        int startYearNumeric "Mốc năm số bắt đầu để sắp xếp"
        int endYearNumeric "Mốc năm số kết thúc"
        int order "Thứ tự dòng thời gian (1 đến 5)"
        string badgeColor "Mã màu nhận diện giao diện"
        text summary "Bối cảnh lịch sử ngắn gọn"
        json keywords "Bộ từ khóa phân loại niên đại hiện vật"
    }
```

---

## 2. MA TRẬN MỐI QUAN HỆ & RÀNG BUỘC TOÀN VẸN (CARDINALITY & CONSTRAINTS)

| Bảng Gốc (Parent Entity) | Bảng Liên Kết (Child Entity) | Mối Quan Hệ | Khóa Ngoại (Foreign Key) | Ý Nghĩa Nghiệp Vụ & Hành Vi |
| :--- | :--- | :---: | :--- | :--- |
| `MUSEUMS` | `EXHIBITIONS` | **1 : N** | `exhibitions.museumId` $\rightarrow$ `museums.id` | Mỗi bảo tàng có nhiều chủ đề trưng bày (Thường xuyên & Chuyên đề). Một chủ đề chỉ thuộc về đúng 1 bảo tàng. |
| `MUSEUMS` | `ARTIFACTS` | **1 : N** | `artifacts.museumId` $\rightarrow$ `museums.id` | Bảo tàng quản lý và lưu trữ hàng nghìn hiện vật/chứng tích. |
| `EXHIBITIONS` | `ARTIFACTS` | **1 : N** | `artifacts.exhibitionId` $\rightarrow$ `exhibitions.id` | Mỗi hiện vật được trưng bày tại một không gian chuyên đề cụ thể của bảo tàng. |
| `MUSEUMS` | `TICKETS` | **1 : N** | `tickets.museumId` $\rightarrow$ `museums.id` | Mỗi bảo tàng có biểu giá vé riêng biệt (vé người lớn, vé HSSV miễn phí, vé ưu đãi...). |
| `MUSEUMS` | `TOURS` | **1 : N** | `tours.museumId` $\rightarrow$ `museums.id` | Mỗi bảo tàng gợi ý các lộ trình theo thời gian (45 phút, 60 phút, 90 phút). |
| `TOURS` | `TOUR_STOPS` | **1 : N** | `stops.tourId` $\rightarrow$ `tours.id` | Một tour bao gồm 3 đến 6 trạm dừng chân theo thứ tự `stopNumber`. |
| `ARTIFACTS` | `TOUR_STOPS` | **1 : N** | `stops.artifactId` $\rightarrow$ `artifacts.id` | Mỗi trạm dừng chọn 1 hiện vật làm tâm điểm câu chuyện thuyết minh. |
| `EXHIBITIONS` | `TOUR_STOPS` | **1 : N** | `stops.exhibitionId` $\rightarrow$ `exhibitions.id` | Xác định trạm dừng thuộc phòng/khu trưng bày nào. |
| `MUSEUMS` | `EVENTS` | **1 : N** | `events.museumId` $\rightarrow$ `museums.id` | Sự kiện, tọa đàm, triển lãm lưu động do bảo tàng tổ chức. |
| `MUSEUMS` | `EDUCATION_PROGRAMS` | **1 : N** | `education.museumId` $\rightarrow$ `museums.id` | Chương trình giáo dục di sản, tiết học ngoại khóa, workshop học đường. |
| `MUSEUMS` | `REVIEWS` | **1 : N** | `reviews.museumId` $\rightarrow$ `museums.id` | Du khách gửi nhận xét, đánh giá số sao cho bảo tàng. |
| `MUSEUMS` | `BOOKINGS` | **1 : N** | `bookings.museumId` $\rightarrow$ `museums.id` | Đơn đặt vé trực tuyến thuộc về bảo tàng mà du khách dự định đến. |
| `BOOKINGS` | `BOOKING_ITEMS` | **1 : N** | `booking_items.bookingId` $\rightarrow$ `bookings.id` | Một đơn đặt vé có thể mua đồng thời nhiều loại vé (VD: 2 vé người lớn + 1 vé HSSV). |
| `TICKETS` | `BOOKING_ITEMS` | **1 : N** | `booking_items.ticketId` $\rightarrow$ `tickets.id` | Dòng chi tiết đơn hàng trỏ tới mã loại vé được chọn. |
| `NEWS` | `MUSEUMS` | **N : N** | Bảng trung gian `NEWS_MUSEUMS` (`relatedMuseumIds`) | Một bản tin có thể đề cập đến 1 hoặc nhiều bảo tàng trong hệ thống. |
| `MASTER_ERAS` | `ARTIFACTS` | **1 : N** | `artifacts.masterEraId` $\rightarrow$ `eras.id` | Toàn bộ hiện vật của cả 4 bảo tàng được phân loại vào 5 kỷ nguyên trên Trục thời gian lịch sử. |

---

## 3. KIẾN TRÚC MOCK DATA PHÂN TÁN HIỆN TẠI (FILE-BASED DATASET ARCHITECTURE)

Hệ thống frontend hiện tại sử dụng kiến trúc dữ liệu **Hybrid Decoupled**:
1. **Dữ liệu phân tán theo bảo tàng (`src/data/museums/`)**:
   - `war_remnants.json`: Bảo tàng Chứng tích Chiến tranh (Bộ dữ liệu chuyên sâu về chứng tích chiến tranh, khí tài hạng nặng, chế độ lao tù).
   - `fine_arts.json`: Bảo tàng Mỹ thuật Việt Nam (Bộ dữ liệu về mỹ thuật cổ, điêu khắc, hội họa Đông Dương, bảo vật quốc gia).
   - `history_hcm.json`: Bảo tàng Lịch sử TP. Hồ Chí Minh (Bộ dữ liệu khảo cổ Óc Eo - Phù Nam, Champa, lịch sử phong kiến).
   - `city_hcm.json`: Bảo tàng TP. Hồ Chí Minh (Bộ dữ liệu quá trình khai hoang, thương cảng Sài Gòn, đấu tranh đô thị).
2. **Lớp tổng hợp & truy vấn (`src/data/index.js`)**:
   - Cung cấp các hàm selector: `getAllMuseums()`, `getMuseumByIdOrSlug()`, `getExhibitionsByMuseum()`, `getArtifactsByMuseum()`, `getTicketsByMuseum()`, `getToursByMuseum()`, `getEventsByMuseum()`.
   - Cung cấp các hàm tổng hợp toàn cục: `getAllArtifacts()`, `getAllExhibitions()`, `getAllTickets()`, `getAllEvents()`, `getAllNews()`.
3. **Module Trục thời gian (`TimelinePage.jsx` & `timeline_module_specification.md`)**:
   - Sử dụng thuật toán `classifyEra()` để phân tích niên đại tự nhiên từ các trường `period`, `name` của hiện vật để ánh xạ vào 5 Kỷ nguyên lịch sử cốt lõi.

---

## 4. HƯỚNG DẪN CHUYỂN ĐỔI SANG CƠ SỞ DỮ LIỆU THỰC TẾ (PRODUCTION MIGRATION GUIDE)

Khi chuyển dịch từ Mock JSON sang hệ cơ sở dữ liệu quan hệ (PostgreSQL / MySQL) trong giai đoạn backend:

### 4.1 Tạo bảng PostgreSQL (DDL Snippets minh họa)

```sql
-- 1. Bảng Bảo Tàng
CREATE TABLE museums (
    id VARCHAR(100) PRIMARY KEY,
    slug VARCHAR(120) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    category VARCHAR(50) NOT NULL,
    category_label VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(100),
    email VARCHAR(150),
    website VARCHAR(255),
    description TEXT,
    short_description VARCHAR(500),
    cover_image VARCHAR(500),
    gallery_images JSONB DEFAULT '[]'::jsonb,
    opening_hours JSONB NOT NULL,
    rating NUMERIC(2, 1) DEFAULT 5.0,
    total_reviews INT DEFAULT 0,
    coordinates JSONB,
    highlights JSONB DEFAULT '[]'::jsonb,
    total_artifacts INT DEFAULT 0,
    floor_map_svg VARCHAR(255),
    featured BOOLEAN DEFAULT false,
    stats JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Bảng Không gian & Chuyên đề trưng bày
CREATE TABLE exhibitions (
    id VARCHAR(100) PRIMARY KEY,
    museum_id VARCHAR(100) NOT NULL REFERENCES museums(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL, -- permanent | temporary
    type_label VARCHAR(100),
    topic_branch VARCHAR(100),
    topic_branch_label VARCHAR(150),
    name VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    time_scope VARCHAR(150),
    start_date DATE,
    end_date DATE,
    location_room VARCHAR(255),
    description TEXT,
    cover_image VARCHAR(500),
    total_artifacts INT DEFAULT 0,
    display_order INT DEFAULT 0,
    featured BOOLEAN DEFAULT false
);

-- 3. Bảng Hiện Vật
CREATE TABLE artifacts (
    id VARCHAR(100) PRIMARY KEY,
    museum_id VARCHAR(100) NOT NULL REFERENCES museums(id) ON DELETE CASCADE,
    exhibition_id VARCHAR(100) NOT NULL REFERENCES exhibitions(id) ON DELETE RESTRICT,
    name VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    period VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    category_label VARCHAR(150),
    material VARCHAR(200),
    dimensions VARCHAR(200),
    origin VARCHAR(255),
    description TEXT,
    short_description VARCHAR(500),
    images JSONB DEFAULT '[]'::jsonb,
    thumbnail_image VARCHAR(500),
    audio_guide_url VARCHAR(500),
    is_national_treasure BOOLEAN DEFAULT false,
    tags JSONB DEFAULT '[]'::jsonb,
    view_count INT DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    master_era_id VARCHAR(50)
);

-- 4. Bảng Biểu Giá Vé
CREATE TABLE tickets (
    id VARCHAR(100) PRIMARY KEY,
    museum_id VARCHAR(100) NOT NULL REFERENCES museums(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    name_en VARCHAR(255),
    ticket_type VARCHAR(50) NOT NULL,
    price INT NOT NULL DEFAULT 0,
    description TEXT,
    condition TEXT,
    is_available BOOLEAN DEFAULT true,
    display_order INT DEFAULT 0
);

-- 5. Bảng Đơn Đặt Vé & Chi Tiết Vé
CREATE TABLE bookings (
    id VARCHAR(100) PRIMARY KEY,
    booking_code VARCHAR(50) UNIQUE NOT NULL,
    museum_id VARCHAR(100) NOT NULL REFERENCES museums(id),
    visit_date DATE NOT NULL,
    visit_time_slot VARCHAR(50) NOT NULL,
    customer_full_name VARCHAR(200) NOT NULL,
    customer_email VARCHAR(150) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    total_amount INT NOT NULL DEFAULT 0,
    payment_method VARCHAR(50) NOT NULL,
    payment_status VARCHAR(50) NOT NULL DEFAULT 'pending',
    qr_code_data TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE booking_items (
    id SERIAL PRIMARY KEY,
    booking_id VARCHAR(100) NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    ticket_id VARCHAR(100) NOT NULL REFERENCES tickets(id),
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price INT NOT NULL,
    subtotal INT NOT NULL
);

-- 6. Bảng Hoạt Động Giáo Dục & Trải Nghiệm Học Đường
CREATE TABLE education_programs (
    id VARCHAR(100) PRIMARY KEY,
    museum_id VARCHAR(100) NOT NULL REFERENCES museums(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    title_en VARCHAR(255),
    category VARCHAR(50) NOT NULL, -- school_tour | workshop | historical_talk | heritage_game
    category_label VARCHAR(100),
    target_audience VARCHAR(150) NOT NULL, -- Học sinh Tiểu học | THCS & THPT | Sinh viên
    grade_level VARCHAR(50), -- primary | secondary | highschool | university | all
    event_date DATE, -- Ngày diễn ra hoạt động
    duration VARCHAR(50) NOT NULL, -- 90 phút | Nửa ngày
    duration_minutes INT DEFAULT 90,
    short_description VARCHAR(500),
    description TEXT,
    objectives JSONB DEFAULT '[]'::jsonb,
    activities JSONB DEFAULT '[]'::jsonb,
    cover_image VARCHAR(500),
    gallery_images JSONB DEFAULT '[]'::jsonb,
    fee INT DEFAULT 0, -- 0 = Miễn phí
    fee_description VARCHAR(255),
    max_participants INT DEFAULT 80,
    min_participants INT DEFAULT 15,
    booking_advance_days INT DEFAULT 3,
    contact_phone VARCHAR(50),
    is_available BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. TỔNG KẾT
Sơ đồ ERD trên phản ánh chính xác 100% cấu trúc của các collection đang chạy trong mã nguồn Frontend Prototype hiện tại. Mọi quan hệ giữa **Bảo tàng $\rightarrow$ Chuyên đề $\rightarrow$ Hiện vật $\rightarrow$ Biểu giá vé $\rightarrow$ Lộ trình tour $\rightarrow$ Đặt vé trực tuyến $\rightarrow$ Trục thời gian lịch sử** đều được mô hình hóa chặt chẽ, đảm bảo tính toàn vẹn dữ liệu và sẵn sàng cho việc kết nối API backend trong các bước phát triển tiếp theo.
