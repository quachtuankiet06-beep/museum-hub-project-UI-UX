# 📋 Tài Liệu Schema Mock Data — Museum Hub Vietnam

> **Mục đích**: Mô tả chi tiết từng trường dữ liệu trong `mockdata.json` để các thành viên nhóm có thể phân chia công việc thu thập/tạo dữ liệu mock.
>
> **Định hướng cốt lõi ([idea_core.txt](file:///d:/project_tkgd/idea_core.txt))**: Mỗi bảo tàng luôn có các chủ đề **Trưng bày Thường xuyên** (`permanent`) và **Trưng bày Chuyên đề / Không thường xuyên** (`temporary`) được phân chia theo các nhánh riêng biệt tùy theo đặc thù của bảo tàng đó:
> - **Bảo tàng Lịch sử TP.HCM**: Nhánh phân chia theo *Thời kỳ lịch sử Việt Nam từ thời nguyên thủy đến nhà Nguyễn*.
> - **Bảo tàng Chứng tích Chiến tranh**: Nhánh phân chia theo *Các Chiến dịch lịch sử & Chứng tích chiến tranh*.
> - **Bảo tàng Mỹ thuật Việt Nam**: Nhánh phân chia theo *Các chủ đề & Dòng chảy mỹ thuật* (Tiền sử - sơ sử, Thế kỷ 11-19, Thế kỷ 20 - nay, Mỹ thuật dân gian).
>
> **Chuẩn hóa Dữ liệu Vé (`tickets`)**: Các loại vé và biểu giá được **tách riêng thành một bảng độc lập (`tickets`)**, mỗi bảo tàng phát hành nhiều loại vé riêng biệt (vé người lớn, vé HSSV, vé trẻ em, vé combo, miễn phí chính sách). Đơn đặt vé (`bookings`) chỉ tham chiếu qua `ticketId`.

---

## Mục Lục

1. [museums — Bảo tàng](#1-museums--bảo-tàng)
2. [exhibitions — Không gian & Chủ đề trưng bày](#2-exhibitions--không-gian--chủ-đề-trưng-bày)
3. [artifacts — Hiện vật](#3-artifacts--hiện-vật)
4. [tours — Lộ trình tham quan theo chủ đề](#4-tours--lộ-trình-tham-quan-theo-chủ-đề)
5. [tickets — Vé & Biểu giá bảo tàng](#5-tickets--vé--biểu-giá-bảo-tàng)
6. [events — Sự kiện & Hoạt động](#6-events--sự-kiện--hoạt-động)
7. [bookings — Đặt vé](#7-bookings--đặt-vé)
8. [reviews — Đánh giá](#8-reviews--đánh-giá)
9. [news — Tin tức](#9-news--tin-tức)
10. [team_members — Thành viên nhóm](#10-team_members--thành-viên-nhóm)
11. [faq — Câu hỏi thường gặp](#11-faq--câu-hỏi-thường-gặp)
12. [education — Hoạt động giáo dục di sản & học đường](#12-education--hoạt-động-giáo-dục-di-sản--học-đường)
13. [Quan hệ giữa các bảng](#13-quan-hệ-giữa-các-bảng--sơ-đồ-erd)
14. [Quy mô dữ liệu cần tạo](#14-quy-mô-dữ-liệu-cần-tạo)

---

## 1. `museums` — Bảo tàng

> **Số lượng**: 3–8 records (Trọng tâm 3 bảo tàng đại diện theo `idea_core.txt`)
> **Ý nghĩa**: Thông tin chi tiết của các bảo tàng trong hệ thống. Biểu giá các loại vé của từng bảo tàng được quản lý độc lập tại bảng `tickets` (Mục 5).

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID/slug) | ✅ | Mã định danh duy nhất của bảo tàng | `"lich-su-tphcm"` |
| 2 | `slug` | `string` | ✅ | Đường dẫn URL thân thiện | `"lich-su-tphcm"` |
| 3 | `name` | `string` | ✅ | Tên đầy đủ bảo tàng bằng tiếng Việt | `"Bảo tàng Lịch sử TP. Hồ Chí Minh"` |
| 4 | `nameEn` | `string` | ✅ | Tên bảo tàng bằng tiếng Anh | `"Ho Chi Minh City Museum of History"` |
| 5 | `category` | `string` (enum) | ✅ | Mã phân loại chủ đề: `'history'`, `'war'`, `'art'`, `'science'` | `"history"` |
| 6 | `categoryLabel` | `string` | ✅ | Nhãn tiếng Việt tương ứng | `"Lịch sử & Khảo cổ"` |
| 7 | `city` | `string` | ✅ | Thành phố nơi bảo tàng tọa lạc | `"TP. Hồ Chí Minh"` |
| 8 | `address` | `string` | ✅ | Địa chỉ chi tiết đầy đủ | `"Số 2 Nguyễn Bỉnh Khiêm, Bến Nghé, Quận 1, TP.HCM"` |
| 9 | `phone` | `string` | ✅ | Số điện thoại liên hệ | `"028 3829 8146"` |
| 10 | `email` | `string` | ✅ | Email liên hệ | `"baotanglichsutphcm@gmail.com"` |
| 11 | `website` | `string` | ✅ | URL website chính thức | `"https://baotanglichsutphcm.com.vn"` |
| 12 | `description` | `string` (rich text) | ✅ | Mô tả chi tiết về bảo tàng (200-500 từ) | _Đoạn văn dài mô tả_ |
| 13 | `shortDescription` | `string` (≤150 ký tự) | ✅ | Mô tả ngắn gọn dùng cho card preview | `"Lưu giữ cổ vật phương Nam, Văn hóa Óc Eo - Phù Nam, Champa..."` |
| 14 | `coverImage` | `string` (URL) | ✅ | URL ảnh bìa đại diện bảo tàng | `"/images/museums/lich-su-tphcm/cover.jpg"` |
| 15 | `galleryImages` | `array` of `string` (URL) | ✅ | Danh sách URL các ảnh gallery (5-10 ảnh) | `["/images/museums/lich-su-tphcm/1.jpg"]` |
| 16 | `openingHours` | `object` | ✅ | Giờ mở cửa | _(xem bảng con bên dưới)_ |
| 17 | `rating` | `number` (1.0 – 5.0) | ✅ | Điểm đánh giá trung bình | `4.7` |
| 18 | `totalReviews` | `number` | ✅ | Tổng số lượt đánh giá | `312` |
| 19 | `coordinates` | `object` | ✅ | Tọa độ GPS | _(xem bảng con bên dưới)_ |
| 20 | `highlights` | `array` of `string` | ✅ | Điểm nổi bật của bảo tàng (3-5 mục) | `["Bộ sưu tập Óc Eo", "Tượng Phật đá nghìn năm"]` |
| 21 | `totalArtifacts` | `number` | ✅ | Tổng số hiện vật trưng bày | `120` |
| 22 | `floorMapSvg` | `string` hoặc `null` | ❌ | Đường dẫn đến file sơ đồ tầng | `"/images/maps/lich-su-tphcm.svg"` |
| 23 | `featured` | `boolean` | ✅ | Đánh dấu bảo tàng nổi bật hiển thị trên trang chủ | `true` |

#### 📎 Bảng con: `openingHours`

| Tên Trường | Kiểu Dữ Liệu | Mô Tả | Ví Dụ |
|---|---|---|---|
| `weekday` | `string` | Giờ mở cửa ngày thường (Thứ 2 - Thứ 6) | `"08:00 - 17:00"` |
| `weekend` | `string` | Giờ mở cửa cuối tuần (Thứ 7 - Chủ nhật) | `"08:00 - 18:00"` |
| `closed` | `string` | Ngày đóng cửa trong tuần | `"Không đóng cửa"` hoặc `"Thứ Hai"` |

#### 📎 Bảng con: `coordinates`

| Tên Trường | Kiểu Dữ Liệu | Mô Tả | Ví Dụ |
|---|---|---|---|
| `lat` | `number` | Vĩ độ (latitude) | `10.7876` |
| `lng` | `number` | Kinh độ (longitude) | `106.7048` |

---

## 2. `exhibitions` — Không gian & Chủ đề trưng bày

> **Số lượng**: 15–20 records (~4–6 chủ đề cho mỗi bảo tàng)
> **Ý nghĩa**: Đại diện cho các không gian trưng bày **Thường xuyên (`permanent`)** và **Chuyên đề / Không thường xuyên (`temporary`)**. Mỗi bảo tàng được phân chia theo các nhánh riêng biệt:
> - **Bảo tàng Lịch sử TP.HCM**: Nhánh phân chia theo **Thời kỳ Lịch sử** (`historical_period`).
> - **Bảo tàng Chứng tích Chiến tranh**: Nhánh phân chia theo **Chiến dịch Quân sự & Chứng tích** (`campaign`).
> - **Bảo tàng Mỹ thuật Việt Nam**: Nhánh phân chia theo **Dòng chảy & Giai đoạn Mỹ thuật** (`art_theme`).

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` | ✅ | Mã định danh nhánh chủ đề | `"wrm-perm-dien-bien-phu"`, `"btls-perm-dong-son"`, `"art-perm-dan-gian"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Thuộc bảo tàng nào | `"chung-tich-chien-tranh"` |
| 3 | `type` | `string` (enum) | ✅ | Loại hình: `'permanent'` (thường xuyên) hoặc `'temporary'` (chuyên đề/không thường xuyên) | `"permanent"` |
| 4 | `typeLabel` | `string` | ✅ | Nhãn tiếng Việt loại hình | `"Trưng bày Thường xuyên"`, `"Trưng bày Chuyên đề"` |
| 5 | `topicBranch` | `string` (enum) | ✅ | Nhánh phân loại: `'historical_period'`, `'campaign'`, `'art_theme'` | `"campaign"` |
| 6 | `topicBranchLabel` | `string` | ✅ | Nhãn tiếng Việt cho nhánh phân loại | `"Chiến dịch Quân sự"`, `"Thời kỳ Lịch sử"`, `"Dòng chảy Mỹ thuật"` |
| 7 | `name` | `string` | ✅ | Tên không gian / chủ đề trưng bày | `"Chiến dịch Điện Biên Phủ"`, `"Thời kỳ Đông Sơn & Dựng nước"`, `"Mỹ thuật Dân gian Việt Nam"` |
| 8 | `nameEn` | `string` | ✅ | Tên tiếng Anh | `"Dien Bien Phu Campaign"` |
| 9 | `timeScope` | `string` | ✅ | Phạm vi thời gian / niên đại / khoảng ngày | `"13/03/1954 – 07/05/1954"` hoặc `"Thế kỷ VII TCN – Thế kỷ I"` |
| 10 | `startDate` | `string` (YYYY-MM-DD) hoặc `null` | ❌ | Ngày bắt đầu (dành cho chiến dịch hoặc triển lãm chuyên đề) | `"1954-03-13"` |
| 11 | `endDate` | `string` (YYYY-MM-DD) hoặc `null` | ❌ | Ngày kết thúc | `"1954-05-07"` |
| 12 | `locationRoom` | `string` | ✅ | Tên phòng hoặc tầng trưng bày | `"Phòng Trưng bày số 3 - Tầng 1"` |
| 13 | `description` | `string` (rich text) | ✅ | Giới thiệu bối cảnh, ý nghĩa không gian trưng bày (100–250 từ) | _Đoạn văn giới thiệu_ |
| 14 | `coverImage` | `string` (URL) | ✅ | Ảnh bìa đại diện cho chủ đề | `"/images/exhibitions/dien-bien-phu.jpg"` |
| 15 | `totalArtifacts` | `number` | ✅ | Số lượng hiện vật có trong nhánh này | `12` |
| 16 | `order` | `number` | ✅ | Thứ tự sắp xếp hiển thị / lộ trình tham quan | `1` |
| 17 | `featured` | `boolean` | ✅ | Đánh dấu chủ đề nổi bật trên trang chủ / timeline | `true` |

---

## 3. `artifacts` — Hiện vật

> **Số lượng**: 40–60 records (~15–20 hiện vật/bảo tàng)
> **Ý nghĩa**: Thông tin chi tiết từng hiện vật trưng bày. Mỗi hiện vật được gắn trực tiếp vào một chủ đề trưng bày (`exhibitionId`) cụ thể.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID) | ✅ | Mã định danh duy nhất của hiện vật | `"artifact-001"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Thuộc bảo tàng nào | `"chung-tich-chien-tranh"` |
| 3 | `exhibitionId` | `string` (FK → `exhibitions.id`) | ✅ | Thuộc chủ đề trưng bày nào | `"wrm-perm-dien-bien-phu"` |
| 4 | `exhibitionType` | `string` (enum) | ✅ | Loại trưng bày: `'permanent'` hoặc `'temporary'` | `"permanent"` |
| 5 | `topicBranch` | `string` (enum) | ✅ | Thuộc nhánh: `'historical_period'`, `'campaign'`, `'art_theme'` | `"campaign"` |
| 6 | `name` | `string` | ✅ | Tên hiện vật bằng tiếng Việt | `"Khẩu pháo cao xạ 37mm số hiệu 395"` |
| 7 | `nameEn` | `string` | ✅ | Tên hiện vật bằng tiếng Anh | `"37mm Anti-aircraft Gun No. 395"` |
| 8 | `period` | `string` | ✅ | Niên đại hoặc thời kỳ | `"1954"` hoặc `"Thế kỷ X"` |
| 9 | `category` | `string` (enum) | ✅ | Phân loại hiện vật: `'weapon'`, `'vehicle'`, `'sculpture'`, `'painting'`, `'document'`, `'ceramic'`, `'relic'` | `"weapon"` |
| 10 | `categoryLabel` | `string` | ✅ | Nhãn tiếng Việt cho phân loại | `"Vũ khí & Khí tài"` |
| 11 | `material` | `string` | ✅ | Chất liệu chính | `"Thép, Hợp kim"` |
| 12 | `dimensions` | `string` | ✅ | Kích thước hiện vật | `"Dài 5.2m x Rộng 1.8m x Cao 2.1m"` |
| 13 | `origin` | `string` | ✅ | Nơi phát hiện hoặc xuất xứ | `"Mặt trận Điện Biên Phủ"` |
| 14 | `description` | `string` (rich text) | ✅ | Câu chuyện lịch sử / nghệ thuật chi tiết (150–350 từ) | _Đoạn văn chi tiết_ |
| 15 | `shortDescription` | `string` (≤100 ký tự) | ✅ | Mô tả ngắn cho card preview | `"Pháo cao xạ anh hùng Tô Vĩnh Diện lấy thân chèn pháo"` |
| 16 | `images` | `array` of `string` (URL) | ✅ | Danh sách URL ảnh hiện vật nhiều góc độ (2–4 ảnh) | `["/images/artifacts/phao-37mm/1.jpg"]` |
| 17 | `thumbnailImage` | `string` (URL) | ✅ | Ảnh đại diện nhỏ cho grid | `"/images/artifacts/phao-37mm/thumb.jpg"` |
| 18 | `audioGuideUrl` | `string` (URL) hoặc `null` | ❌ | URL file audio thuyết minh | `"/audio/artifact-001.mp3"` |
| 19 | `isNationalTreasure` | `boolean` | ✅ | Có phải **Bảo vật Quốc gia** hay không | `true` |
| 20 | `tags` | `array` of `string` | ✅ | Thẻ tìm kiếm | `["Điện Biên Phủ", "pháo", "bảo vật"]` |
| 21 | `viewCount` | `number` | ✅ | Lượt xem (mock) | `1540` |
| 22 | `featured` | `boolean` | ✅ | Đánh dấu hiện vật tiêu biểu hiển thị trang chủ | `true` |

---

## 4. `tours` — Lộ trình tham quan theo chủ đề (Curated Themed Tours)

> **Số lượng**: 6–9 records (~2–3 tour gợi ý mỗi bảo tàng)
> **Ý nghĩa**: Gợi ý lộ trình tham quan được tuyển chọn theo thời lượng (45p / 60p / 90p) và câu chuyện lịch sử. Giúp người dùng trải nghiệm bảo tàng theo từng trạm dừng (stops) có định hướng rõ ràng.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID/slug) | ✅ | Mã định danh lộ trình | `"tour-wrm-5-chien-dich"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Thuộc bảo tàng nào | `"chung-tich-chien-tranh"` |
| 3 | `title` | `string` | ✅ | Tên lộ trình tham quan | `"Lộ trình 60 phút: Dấu ấn 5 Chiến dịch Lịch sử"` |
| 4 | `titleEn` | `string` | ✅ | Tên tiếng Anh | `"60-Minute Tour: Imprints of 5 Historic Campaigns"` |
| 5 | `slug` | `string` | ✅ | Đường dẫn thân thiện | `"dau-an-5-chien-dich-lich-su"` |
| 6 | `durationMinutes` | `number` | ✅ | Thời lượng tham quan dự kiến (phút) | `60` |
| 7 | `durationLabel` | `string` | ✅ | Nhãn hiển thị thời lượng | `"Khoảng 60 phút"` |
| 8 | `targetAudience` | `string` | ✅ | Nhóm đối tượng phù hợp | `"Học sinh, sinh viên, người yêu lịch sử quân sự"` |
| 9 | `description` | `string` (rich text) | ✅ | Giới thiệu nội dung và thông điệp của lộ trình (100–200 từ) | _Đoạn giới thiệu lộ trình_ |
| 10 | `coverImage` | `string` (URL) | ✅ | Ảnh bìa đại diện cho tour | `"/images/tours/5-chien-dich-cover.jpg"` |
| 11 | `totalStops` | `number` | ✅ | Tổng số trạm dừng trong tour | `5` |
| 12 | `highlights` | `array` of `string` | ✅ | Danh sách các điểm nhấn trong tour | `["Xác máy bay B-52", "Pháo cao xạ 37mm", "Xe tăng 390"]` |
| 13 | `stops` | `array` of `object` | ✅ | Danh sách các trạm dừng chi tiết theo thứ tự | _(xem bảng con bên dưới)_ |
| 14 | `featured` | `boolean` | ✅ | Đánh dấu tour nổi bật | `true` |
| 15 | `order` | `number` | ✅ | Thứ tự hiển thị | `1` |

#### 📎 Bảng con: `stops[]` (Các trạm dừng trong tour)

| Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả | Ví Dụ |
|---|---|---|---|---|
| `stopNumber` | `number` | ✅ | Thứ tự trạm dừng (1, 2, 3...) | `1` |
| `name` | `string` | ✅ | Tên trạm dừng | `"Trạm 1: Khởi đầu Điện Biên Phủ"` |
| `exhibitionId` | `string` (FK → `exhibitions.id`) | ✅ | Thuộc không gian/phòng trưng bày nào | `"wrm-perm-dien-bien-phu"` |
| `artifactId` | `string` (FK → `artifacts.id`) | ✅ | Hiện vật tâm điểm tại trạm này | `"artifact-001"` |
| `timeSpent` | `string` | ✅ | Thời gian dừng chân ước tính | `"10 - 12 phút"` |
| `story` | `string` (rich text) | ✅ | Lời thuyết minh dẫn chuyện tại trạm dừng này | `"Tại trạm dừng đầu tiên, bạn sẽ được tận mắt chứng kiến khẩu pháo cao xạ..."` |
| `tip` | `string` | ❌ | Mẹo hoặc lưu ý nhỏ khi tham quan trạm | `"Hãy quan sát kỹ vết đạn trên nòng pháo"` |

---

## 5. `tickets` — Vé & Biểu giá bảo tàng (Master Ticket Catalog)

> **Số lượng**: 15–20 records (~4–5 loại vé mỗi bảo tàng)
> **Ý nghĩa**: Bảng quản lý danh mục toàn bộ các loại vé và biểu giá riêng biệt của từng bảo tàng. Tách riêng thành schema độc lập giúp chuẩn hóa dữ liệu, dễ dàng cập nhật giá vé và cho phép đơn đặt vé (`bookings`) tham chiếu gọn gàng qua `ticketId`.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` | ✅ | Mã định danh loại vé duy nhất | `"tkt-wrm-adult"`, `"tkt-wrm-student"`, `"tkt-wrm-combo"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Thuộc bảo tàng nào | `"chung-tich-chien-tranh"` |
| 3 | `name` | `string` | ✅ | Tên hiển thị tiếng Việt | `"Vé Người lớn"`, `"Vé Combo Cổng + Audio Guide"` |
| 4 | `nameEn` | `string` | ✅ | Tên tiếng Anh | `"Adult Ticket"`, `"Combo Entry + Audio Guide"` |
| 5 | `type` | `string` (enum) | ✅ | Phân loại: `'adult'`, `'student'`, `'child'`, `'senior'`, `'combo'`, `'free'` | `"student"` |
| 6 | `price` | `number` | ✅ | Giá vé tính bằng VNĐ (`0` = miễn phí) | `20000` |
| 7 | `description` | `string` | ✅ | Mô tả quyền lợi của vé | `"Tham quan toàn bộ khu trưng bày thường xuyên"` |
| 8 | `condition` | `string` hoặc `null` | ❌ | Điều kiện áp dụng vé | `"Xuất trình thẻ HSSV còn hạn khi vào cổng"` |
| 9 | `isAvailable` | `boolean` | ✅ | Vé còn mở bán trực tuyến hay không | `true` |
| 10 | `order` | `number` | ✅ | Thứ tự hiển thị trên bảng giá | `1` |

---

## 6. `events` — Sự kiện & Hoạt động

> **Số lượng**: 9–12 records (~3–4 sự kiện mỗi bảo tàng)
> **Ý nghĩa**: Các sự kiện workshop, tọa đàm, giao lưu nhân chứng lịch sử diễn ra tại bảo tàng.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID) | ✅ | Mã định danh sự kiện | `"event-001"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Bảo tàng tổ chức | `"chung-tich-chien-tranh"` |
| 3 | `title` | `string` | ✅ | Tên sự kiện | `"Gặp gỡ Nhân chứng Lịch sử: Ký ức Chiến dịch Hồ Chí Minh"` |
| 4 | `category` | `string` (enum) | ✅ | Mã phân loại sự kiện: `'exhibition'`, `'workshop'`, `'talk'`, `'tour'` | `"exhibition"` |
| 5 | `categoryLabel` | `string` | ✅ | Tên hiển thị loại sự kiện | `"Triển Lãm Chuyên Đề"` |
| 6 | `description` | `string` | ✅ | Mô tả chi tiết sự kiện | _Đoạn mô tả_ |
| 7 | `shortDescription` | `string` | ✅ | Mô tả ngắn cho card | `"Tọa đàm giao lưu cùng các cựu chiến binh xe tăng 390"` |
| 8 | `coverImage` | `string` (URL) | ✅ | Ảnh bìa sự kiện | `"/images/events/event-001.jpg"` |
| 9 | `startDate` | `string` (ISO 8601) | ✅ | Ngày bắt đầu | `"2026-10-20T09:00:00Z"` |
| 10 | `endDate` | `string` (ISO 8601) | ✅ | Ngày kết thúc | `"2026-10-20T11:30:00Z"` |
| 11 | `status` | `string` (enum) | ✅ | `'upcoming'`, `'ongoing'`, `'ended'` | `"upcoming"` |
| 12 | `location` | `string` | ✅ | Vị trí tổ chức | `"Hội trường A, Tầng 2"` |
| 13 | `ticketRequired` | `boolean` | ✅ | Có yêu cầu vé riêng hay không | `false` |
| 14 | `ticketPrice` | `number` (VNĐ) | ✅ | Giá vé sự kiện (0 = miễn phí) | `0` |
| 15 | `capacity` | `number` | ✅ | Số người tối đa | `150` |
| 16 | `registeredCount` | `number` | ✅ | Số người đã đăng ký (mock) | `112` |
| 17 | `featured` | `boolean` | ✅ | Sự kiện nổi bật hiển thị trang chủ | `true` |

---

## 7. `bookings` — Đặt vé

> **Số lượng**: 5–10 records
> **Ý nghĩa**: Dữ liệu đơn đặt vé mẫu, dùng demo trang xác nhận đặt vé.
>
> > [!WARNING]
> > **Bảo mật**: Không lưu thông tin cá nhân khách hàng (họ tên, email, SĐT) trong mock data. Thông tin khách hàng chỉ được xử lý tạm thời tại state component React lúc đặt vé.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID) | ✅ | Mã định danh đơn đặt vé | `"booking-001"` |
| 2 | `bookingCode` | `string` | ✅ | Mã đặt vé hiển thị cho khách: `MH-YYYYMMDD-XXXX` | `"MH-20261001-0042"` |
| 3 | `museumId` | `string` (FK → `museums.id`) | ✅ | Bảo tàng được đặt vé | `"chung-tich-chien-tranh"` |
| 4 | `visitDate` | `string` (YYYY-MM-DD) | ✅ | Ngày tham quan dự kiến | `"2026-10-15"` |
| 5 | `visitTime` | `string` | ✅ | Giờ tham quan dự kiến | `"09:00"` |
| 6 | `items` | `array` of `object` | ✅ | Danh sách các loại vé được đặt | _(xem bảng con)_ |
| 7 | `totalAmount` | `number` (VNĐ) | ✅ | Tổng tiền thanh toán | `100000` |
| 8 | `paymentMethod` | `string` (enum) | ✅ | `'card'`, `'ewallet'`, `'transfer'` | `"ewallet"` |
| 9 | `status` | `string` (enum) | ✅ | `'confirmed'`, `'pending'`, `'cancelled'` | `"confirmed"` |
| 10 | `createdAt` | `string` (ISO 8601) | ✅ | Thời điểm đặt vé | `"2026-10-01T14:30:00Z"` |

#### 📎 Bảng con: `items[]` (Chi tiết các vé trong đơn đặt)

| Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả | Ví Dụ |
|---|---|---|---|---|
| `ticketId` | `string` (FK → `tickets.id`) | ✅ | Mã loại vé được đặt | `"tkt-wrm-adult"` |
| `quantity` | `number` | ✅ | Số lượng vé mua | `2` |
| `unitPrice` | `number` | ✅ | Đơn giá tại thời điểm đặt (VNĐ) | `40000` |
| `subtotal` | `number` | ✅ | Thành tiền = `quantity × unitPrice` | `80000` |

---

## 8. `reviews` — Đánh giá

> **Số lượng**: 18–24 records (~6 reviews mỗi bảo tàng)
> **Ý nghĩa**: Đánh giá/nhận xét của khách tham quan (mock data).

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID) | ✅ | Mã định danh đánh giá | `"review-001"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Bảo tàng được đánh giá | `"chung-tich-chien-tranh"` |
| 3 | `authorName` | `string` | ✅ | Tên người đánh giá (mock) | `"Trần Minh Tú"` |
| 4 | `authorAvatar` | `string` (URL) | ✅ | URL ảnh đại diện | `"/images/avatars/user-01.jpg"` |
| 5 | `rating` | `number` (1–5) | ✅ | Điểm đánh giá (1-5 sao) | `5` |
| 6 | `title` | `string` | ✅ | Tiêu đề nhận xét | `"Cực kỳ xúc động và tự hào!"` |
| 7 | `content` | `string` | ✅ | Nội dung chi tiết | `"Khu trưng bày ngoài trời và phòng chuyên đề Da cam khiến tôi không cầm được nước mắt..."` |
| 8 | `visitDate` | `string` (YYYY-MM-DD) | ✅ | Ngày tham quan | `"2026-09-20"` |
| 9 | `createdAt` | `string` (ISO 8601) | ✅ | Thời điểm đánh giá | `"2026-09-22T10:15:00Z"` |
| 10 | `helpful` | `number` | ✅ | Số lượt hữu ích | `28` |

---

## 9. `news` — Tin tức & Bài viết

> **Số lượng**: 8–10 records
> **Ý nghĩa**: Tin tức di sản, bài viết chuyên sâu về hiện vật và hoạt động bảo tàng.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (UUID) | ✅ | Mã định danh tin tức | `"news-001"` |
| 2 | `title` | `string` | ✅ | Tiêu đề bài viết | `"Khai mạc triển lãm chuyên đề: Kỷ vật thời hoa lửa"` |
| 3 | `slug` | `string` | ✅ | Đường dẫn thân thiện | `"khai-mac-trien-lam-ky-vat-thoi-hoa-lua"` |
| 4 | `excerpt` | `string` (≤200 ký tự) | ✅ | Tóm tắt bài viết | `"Hơn 100 hiện vật quý được giới thiệu nhân dịp kỷ niệm ngày giải phóng..."` |
| 5 | `content` | `string` (rich HTML) | ✅ | Nội dung bài viết đầy đủ | _HTML content_ |
| 6 | `coverImage` | `string` (URL) | ✅ | Ảnh bìa tin tức | `"/images/news/news-001.jpg"` |
| 7 | `author` | `string` | ✅ | Tác giả | `"Ban Truyền thông Bảo tàng"` |
| 8 | `publishedAt` | `string` (ISO 8601) | ✅ | Ngày xuất bản | `"2026-10-01T08:00:00Z"` |
| 9 | `categoryLabel` | `string` | ✅ | Nhãn chuyên mục: `"Tin bảo tàng"`, `"Khám phá di sản"` | `"Tin bảo tàng"` |
| 10 | `relatedMuseumIds` | `array` of `string` | ✅ | Danh sách ID bảo tàng liên quan | `["chung-tich-chien-tranh"]` |
| 11 | `viewCount` | `number` | ✅ | Lượt đọc | `840` |

---

## 10. `team_members` — Thành viên nhóm đồ án

> **Số lượng**: 4–6 records
> **Ý nghĩa**: Thông tin thành viên nhóm phát triển, hiển thị trên trang Giới thiệu (`About`).

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` | ✅ | Mã thành viên | `"member-01"` |
| 2 | `name` | `string` | ✅ | Họ và tên | `"Nguyễn Văn A"` |
| 3 | `role` | `string` | ✅ | Vai trò trong đồ án | `"Team Leader & Frontend Dev"` |
| 4 | `avatar` | `string` (URL) | ✅ | Ảnh chân dung thành viên | `"/images/team/member-01.jpg"` |
| 5 | `bio` | `string` | ✅ | Giới thiệu ngắn (1-2 câu) | `"Phụ trách kiến trúc giao diện và luồng đặt vé"` |
| 6 | `socialLinks` | `object` | ✅ | Liên kết cá nhân | `{"github": "...", "email": "..."}` |

---

## 11. `faq` — Câu hỏi thường gặp

> **Số lượng**: 10–12 records
> **Ý nghĩa**: Câu hỏi thường gặp hiển thị dạng Accordion trên trang Giới thiệu.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` | ✅ | Mã câu hỏi | `"faq-001"` |
| 2 | `question` | `string` | ✅ | Nội dung câu hỏi | `"Tôi có thể đặt vé trực tuyến trước bao nhiêu ngày?"` |
| 3 | `answer` | `string` | ✅ | Nội dung câu trả lời | `"Bạn có thể đặt vé trước tối đa 30 ngày qua hệ thống Museum Hub."` |
| 4 | `category` | `string` (enum) | ✅ | `'general'`, `'booking'`, `'visit'` | `"booking"` |
| 5 | `order` | `number` | ✅ | Thứ tự hiển thị | `1` |

---

## 12. `education` — Hoạt động giáo dục di sản & học đường

> **Số lượng**: 16–20 records (~4–5 chương trình cho mỗi bảo tàng)  
> **Ý nghĩa**: Quản lý các chương trình học tập di sản, tiết học ngoại khóa, workshop trải nghiệm và hoạt động tương tác văn hóa dành cho học sinh, sinh viên và gia đình.

| # | Tên Trường | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả / Ý Nghĩa | Ví Dụ |
|---|---|---|---|---|---|
| 1 | `id` | `string` (PK) | ✅ | Mã định danh chương trình giáo dục | `"edu-hcmc-001"`, `"edu-wrm-001"` |
| 2 | `museumId` | `string` (FK → `museums.id`) | ✅ | Thuộc bảo tàng nào | `"thanh-pho-ho-chi-minh"`, `"chung-tich-chien-tranh"` |
| 3 | `title` | `string` | ✅ | Tên đầy đủ chương trình / tiết học | `"Hành trình Di sản — Em yêu Lịch sử Thành phố"` |
| 4 | `titleEn` | `string` | ❌ | Tên tiếng Anh | `"Heritage Journey — Loving City History"` |
| 5 | `category` | `string` (enum) | ✅ | Phân loại: `'school_tour'`, `'workshop'`, `'historical_talk'`, `'heritage_game'` | `"school_tour"` |
| 6 | `categoryLabel` | `string` | ✅ | Nhãn tiếng Việt tương ứng | `"Tiết học di sản ngoại khóa"` |
| 7 | `targetAudience` | `string` | ✅ | Đối tượng tham gia phù hợp | `"Học sinh Tiểu học & THCS"` |
| 8 | `gradeLevel` | `string` (enum) | ✅ | Cấp học: `'primary'`, `'secondary'`, `'highschool'`, `'university'`, `'all'` | `"primary"` |
| 9 | `date` | `string` (YYYY-MM-DD) | ✅ | Ngày tổ chức hoặc khung ngày triển khai hoạt động | `"2026-10-25"` |
| 10 | `duration` | `string` | ✅ | Thời lượng hiển thị trên thẻ | `"90 phút"` hoặc `"Nửa ngày (buổi sáng)"` |
| 11 | `durationMinutes` | `number` | ✅ | Thời lượng quy đổi ra phút | `90` |
| 12 | `shortDescription` | `string` | ✅ | Tóm tắt ngắn 1-2 câu hiển thị trên Card | `"Hành trình trải nghiệm thực tế khám phá cổ vật kết hợp trò chơi giải mã lịch sử."` |
| 13 | `description` | `string` (text) | ✅ | Mô tả chi tiết mục tiêu, nội dung chương trình | _Đoạn văn chi tiết về giáo án hoạt động_ |
| 14 | `objectives` | `array` of `string` | ✅ | Danh sách mục tiêu & kỹ năng học sinh đạt được | `["Hiểu về nguồn gốc Sài Gòn", "Kỹ năng quan sát hiện vật"]` |
| 15 | `activities` | `array` of `object` | ✅ | Lịch trình các hoạt động chi tiết trong buổi | `[{"step": 1, "name": "Nghe thuyết minh", "time": "30p"}]` |
| 16 | `coverImage` | `string` (URL) | ✅ | Ảnh chụp hoạt động thực tế chất lượng cao | `"/images/education/edu-hcmc-001.jpg"` |
| 17 | `galleryImages` | `array` of `string` | ❌ | Danh sách ảnh tư liệu buổi học | `["/images/education/1.jpg", "/images/education/2.jpg"]` |
| 18 | `fee` | `number` (VNĐ) | ✅ | Lệ phí tham gia (0 = Miễn phí theo chính sách trường học) | `0` |
| 19 | `feeDescription` | `string` | ✅ | Mô tả biểu phí & chính sách ưu đãi | `"Miễn phí 100% cho các đoàn trường học đăng ký trước"` |
| 20 | `maxParticipants` | `number` | ✅ | Số lượng học sinh tối đa mỗi đoàn | `80` |
| 21 | `minParticipants` | `number` | ✅ | Số lượng tối thiểu để mở đoàn | `15` |
| 22 | `bookingAdvanceDays` | `number` | ✅ | Số ngày cần liên hệ đăng ký trước | `3` |
| 23 | `contactPhone` | `string` | ✅ | Số điện thoại bộ phận giáo dục tiếp nhận | `"(028) 3829 9741"` |
| 24 | `isAvailable` | `boolean` | ✅ | Đang mở nhận đăng ký trong năm học | `true` |
| 25 | `featured` | `boolean` | ✅ | Chương trình tiêu biểu hiển thị nổi bật | `true` |

---

## 13. Quan Hệ Giữa Các Bảng & Sơ Đồ ERD

> 📘 **Tài liệu đặc tả chi tiết và hoàn chỉnh**: Xem toàn bộ cấu trúc trường, kiểu dữ liệu, ràng buộc khóa chính/khóa ngoại và mã DDL PostgreSQL tại [docs/database_erd.md](file:///d:/project_tkgd/docs/database_erd.md).

```mermaid
erDiagram
    MUSEUMS ||--o{ EXHIBITIONS : "có nhiều chủ đề trưng bày (thường xuyên & chuyên đề)"
    EXHIBITIONS ||--o{ ARTIFACTS : "chứa các hiện vật thuộc chủ đề"
    MUSEUMS ||--o{ ARTIFACTS : "lưu giữ hiện vật"
    MUSEUMS ||--o{ TOURS : "gợi ý nhiều lộ trình"
    TOURS ||--|{ TOUR_STOPS : "bao gồm danh sách trạm dừng"
    TOUR_STOPS }o--|| ARTIFACTS : "thuyết minh hiện vật trọng tâm"
    TOUR_STOPS }o--|| EXHIBITIONS : "thuộc không gian trưng bày"
    MUSEUMS ||--o{ TICKETS : "phát hành nhiều loại vé"
    TICKETS ||--o{ BOOKING_ITEMS : "được chọn mua trong vé"
    BOOKINGS ||--|{ BOOKING_ITEMS : "chứa chi tiết các loại vé"
    MUSEUMS ||--o{ EVENTS : "tổ chức sự kiện"
    MUSEUMS ||--o{ EDUCATION : "tổ chức hoạt động giáo dục di sản"
    MUSEUMS ||--o{ REVIEWS : "nhận đánh giá"
    MUSEUMS ||--o{ BOOKINGS : "tiếp nhận đơn đặt vé"
    MUSEUMS }o--o{ NEWS : "được nhắc đến"
    ARTIFACTS }o--|| MASTER_ERAS : "thuộc kỷ nguyên lịch sử (Timeline Module)"
```

> **Giải thích liên kết:**
> - `museumId` trong `exhibitions`, `artifacts`, `tours`, `tickets`, `events`, `reviews`, `bookings` $\rightarrow$ trỏ về `museums.id`
> - `exhibitionId` trong `artifacts` $\rightarrow$ trỏ về `exhibitions.id` (xác định hiện vật thuộc phòng/chủ đề nào của bảo tàng)
> - `stops[].artifactId` trong `tours` $\rightarrow$ trỏ về `artifacts.id` (hiện vật tâm điểm của trạm dừng)
> - `stops[].exhibitionId` trong `tours` $\rightarrow$ trỏ về `exhibitions.id` (không gian tại trạm dừng)
> - `items[].ticketId` trong `bookings` $\rightarrow$ trỏ về `tickets.id` (loại vé được khách chọn mua)
> - `relatedMuseumIds` trong `news` $\rightarrow$ mảng ID trỏ về `museums.id`
> - `masterEraId` trong `artifacts` $\rightarrow$ trỏ về `eras.id` trong Module Trục Thời Gian Lịch Sử (`era-prehistoric`, `era-feudal`, `era-colonial`, `era-resistance`, `era-contemporary`)


---

## 13. Quy Mô Dữ Liệu Cần Tạo

| Schema | Số Records | Ghi Chú | Ưu Tiên |
|---|---|---|---|
| `museums` | **3–8** | Trọng tâm 3 bảo tàng theo `idea_core.txt` | 🔴 Cao |
| `exhibitions` | **15–20** | ~4–6 chủ đề/bảo tàng (gồm Thường xuyên & Chuyên đề riêng biệt) | 🔴 Cao |
| `artifacts` | **45–60** | ~15–20 hiện vật/bảo tàng, gắn với `exhibitionId` | 🔴 Cao |
| `tours` | **6–9** | ~2–3 lộ trình theo chủ đề mỗi bảo tàng (45p / 60p / 90p) | 🔴 Cao |
| `tickets` | **15–20** | ~4–5 loại vé mỗi bảo tàng (người lớn, HSSV, trẻ em, combo) | 🔴 Cao |
| `events` | **9–12** | ~3–4 sự kiện/bảo tàng | 🟡 Trung bình |
| `reviews` | **18–24** | ~6 reviews/bảo tàng | 🟡 Trung bình |
| `bookings` | **5–10** | Dữ liệu demo cho trang xác nhận (tham chiếu `items[].ticketId`) | 🟢 Thấp |
| `news` | **8–10** | Tin tức di sản | 🟢 Thấp |
| `team_members` | **4–6** | Thành viên nhóm đồ án | 🟢 Thấp |
| `faq` | **10–12** | Câu hỏi thường gặp | 🟢 Thấp |

---

## 📌 Gợi Ý Phân Chia Công Việc Cho Nhóm

> [!TIP]
> - **Thành viên A (Trưởng nhóm)**: Setup kiến trúc `mockdata.json`, làm dữ liệu `museums` + `exhibitions` + `tours` + `tickets` (các loại vé và biểu giá riêng cho từng bảo tàng).
> - **Thành viên B**: Tạo dữ liệu `artifacts` (gắn chính xác từng hiện vật vào `exhibitionId` tương ứng, tìm ảnh chất lượng cao).
> - **Thành viên C**: Tạo dữ liệu `events`, `news` và `reviews`.
> - **Thành viên D**: Tạo dữ liệu `faq`, `team_members` và `bookings`.
