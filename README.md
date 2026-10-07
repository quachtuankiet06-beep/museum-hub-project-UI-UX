# 🏛️ Museum Hub Vietnam — Nền Tảng Di Sản & Bảo Tàng Số

> **Dự án UI/UX:** Nền tảng số hóa trải nghiệm tham quan, khám phá di sản lịch sử và đặt vé thông minh cho các bảo tàng hàng đầu tại Việt Nam.  
> **Repository:** [https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX](https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX)

---

## 📖 1. Giới Thiệu Dự Án

**Museum Hub Vietnam** là ứng dụng web tương tác hiện đại kết nối 4 bảo tàng văn hóa - lịch sử - nghệ thuật tiêu biểu:
1. **Bảo tàng Chứng tích Chiến tranh** (*TP. Hồ Chí Minh*)
2. **Bảo tàng Mỹ thuật Việt Nam** (*Hà Nội*)
3. **Bảo tàng Hồ Chí Minh & Lịch sử TP. Hồ Chí Minh** (*TP. Hồ Chí Minh*)
4. **Bảo tàng Phụ nữ Nam Bộ** (*TP. Hồ Chí Minh*)

Dự án cung cấp một hệ sinh thái trải nghiệm số toàn diện: từ bản đồ tham quan, sơ đồ phòng trưng bày, hồ sơ hiện vật số hóa độ nét cao, hệ thống thuyết minh tự động (Audio Guide), dòng thời gian di sản ngàn năm (Timeline), đến quy trình đặt vé trực tuyến tích hợp mô phỏng thanh toán quét mã QR (VietQR / MoMo / Visa & Mastercard) và cấp vé điện tử tức thì.

---

## 🚀 2. Công Nghệ Sử Dụng (Tech Stack)

| Lĩnh vực | Công nghệ | Phiên bản | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| **Core Framework** | [React](https://react.dev/) | `^18.3.1` | Xây dựng giao diện người dùng theo component tái sử dụng, quản lý trạng thái với Context API & Hooks. |
| **Build Tool & Server** | [Vite](https://vitejs.dev/) | `^6.2.0` | Công cụ đóng gói mã nguồn siêu tốc, hỗ trợ Hot Module Replacement (HMR) tức thì. |
| **CSS & Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^3.4.17` | Utility-first CSS framework tùy biến linh hoạt, hỗ trợ responsive hoàn hảo trên mọi thiết bị. |
| **CSS Processor** | [PostCSS](https://postcss.org/) & [Autoprefixer](https://github.com/postcss/autoprefixer) | `^8.5.3` | Tối ưu hóa cú pháp CSS và tiền tố trình duyệt tương thích đa nền tảng. |
| **Icons Library** | [Lucide React](https://lucide.dev/) | `^1.16.0` | Thư viện hơn 1000+ vector icon tối giản, hiện đại và chuẩn nét. |
| **Interactive Map** | [Leaflet](https://leafletjs.com/) | `^1.9.4` | Tích hợp bản đồ tọa độ địa lý tương tác cho các bảo tàng. |
| **Hiệu Ứng Chúc Mừng** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) | `^1.9.4` | Hiệu ứng pháo giấy chúc mừng khi hoàn tất đặt vé và thanh toán thành công. |
| **Kiến Trúc Dữ Liệu** | JSON-based Normalized Store | Custom | Tập dữ liệu chuẩn hóa gồm bảo tàng, phòng trưng bày, hiện vật, tour tham quan, vé và sự kiện. |

---

## 📁 3. Cấu Trúc Thư Mục Dự Án (Project Structure)

```
project_tkgd/
├── .gitignore                   # Cấu hình bỏ qua các tệp không cần thiết khi đẩy lên Git
├── package.json                 # Khai báo thư viện phụ thuộc và scripts khởi chạy
├── tailwind.config.js           # Cấu hình chủ đề, bảng màu và font chữ Tailwind
├── vite.config.js               # Cấu hình Vite build tool và React plugin
├── index.html                   # Điểm nhập HTML chính của ứng dụng Single Page (SPA)
│
├── public/                      # Thư mục tài nguyên tĩnh phục vụ trực tiếp cho web
│   ├── maps/                    # Sơ đồ mặt bằng SVG các bảo tàng
│   └── ...                      # Logo và hình ảnh công cộng
│
├── data/                        # Bộ dữ liệu JSON gốc và các asset tư liệu chuyên sâu
│   ├── bao_tang_chien_Tranh.json       # Dữ liệu Chứng tích Chiến tranh
│   ├── art_theme_museum_full_dataset.json # Dữ liệu Mỹ thuật Việt Nam
│   ├── bao_tang_hcm2.json              # Dữ liệu Bảo tàng Lịch sử / Hồ Chí Minh
│   └── qrcode_pay_ticket.png           # Mã QR mẫu cho quy trình thanh toán vé
│
├── docs/                        # Tài liệu đặc tả kỹ thuật và kiến trúc hệ thống
│   ├── data_schema.md                  # Đặc tả chi tiết cơ sở dữ liệu
│   ├── project_plan.md                 # Kế hoạch phát triển dự án
│   ├── website_architecture.md         # Kiến trúc hệ thống website
│   └── timeline_module_specification.md # Đặc tả kỹ thuật Module Trục Thời Gian
│
├── scripts/                     # Các công cụ và script Python hỗ trợ xử lý dữ liệu
│
└── src/                         # MÃ NGUỒN CHÍNH CỦA ỨNG DỤNG (Source Code)
    ├── main.jsx                 # Điểm khởi động ứng dụng React (React DOM render)
    ├── App.jsx                  # Điều hướng Router (Hash-based) và bố cục khung chính
    ├── index.css                # CSS toàn cục, định nghĩa font chữ và hiệu ứng chuyển động
    │
    ├── assets/                  # Hình ảnh, logo tĩnh được bundle qua Vite
    │   ├── MoMo_Logo_App.svg.webp      # Logo Ví MoMo
    │   ├── bank_logo.avif              # Logo mạng lưới ngân hàng VietQR / Napas
    │   ├── visa_mastercard.png         # Logo thẻ quốc tế Visa & Mastercard
    │   ├── qrcode_pay_ticket.png       # Tệp hình ảnh mã QR vé
    │   └── thiet-bi-thuyet-minh-otg-2003.png # Hình ảnh thiết bị Audio Guide OTG-2003
    │
    ├── components/              # Các UI Component dùng chung trong toàn bộ hệ thống
    │   ├── Navbar.jsx                  # Thanh điều hướng đầu trang (Sticky Header)
    │   ├── Footer.jsx                  # Chân trang với thông tin liên hệ và bản quyền
    │   ├── ArtifactCard.jsx            # Thẻ hiển thị tóm tắt hiện vật
    │   ├── ArtifactModal.jsx           # Cửa sổ Pop-up phóng to chi tiết hiện vật & Audio
    │   ├── FloatingAudioBar.jsx        # Thanh phát thuyết minh Audio Guide cố định góc dưới
    │   ├── PaymentQRModal.jsx          # Cửa sổ Quét mã QR thanh toán vé bảo tàng
    │   ├── Toast.jsx                   # Thông báo dạng pop-up nổi
    │   └── ...
    │
    ├── context/                 # Quản lý trạng thái toàn cục (State Management)
    │   └── MuseumContext.jsx           # Context Provider cung cấp dữ liệu, yêu thích, audio, giỏ vé
    │
    ├── data/                    # Nguồn dữ liệu kết hợp của ứng dụng
    │   └── mockdata.json               # Kho dữ liệu tích hợp của 4 bảo tàng
    │
    └── pages/                   # Các trang màn hình chính của ứng dụng
        ├── HomePage.jsx                # Trang chủ: Hero, Bảo tàng nổi bật, Khám phá nhanh
        ├── MuseumsPage.jsx             # Trang danh mục & bộ lọc 4 bảo tàng
        ├── MuseumDetailPage.jsx         # Trang chi tiết bảo tàng: Giới thiệu, bảng giá, phòng trưng bày
        ├── ExhibitionDetailPage.jsx     # Trang chi tiết phòng trưng bày & hiện vật liên quan
        ├── ExplorePage.jsx              # Trang tra cứu & lọc chuyên sâu hiện vật / bộ sưu tập
        ├── TimelinePage.jsx             # Trang Trục Thời Gian Di Sản Lịch Sử
        ├── BookingPage.jsx              # Trang Quy trình Đặt Vé 4 Bước & Thanh Toán Trực Tuyến
        ├── EducationPage.jsx            # Trang tài liệu giáo dục & chuyên đề học tập
        ├── QuizPage.jsx                 # Trang Minigame trắc nghiệm kiến thức lịch sử
        ├── EventsPage.jsx               # Trang lịch sự kiện & triển lãm ngắn hạn
        └── AboutPage.jsx                # Trang giới thiệu đội ngũ phát triển & sứ mệnh
```

---

## ⚙️ 4. Hướng Dẫn Cài Đặt & Khởi Chạy Server (Setup & Run Locally)

### 4.1 Yêu Cầu Môi Trường
- **Node.js**: Phiên bản `18.0.0` trở lên (Khuyến nghị bản LTS `20.x`).
- **Trình quản lý gói**: `npm` (đi kèm Node.js) hoặc `yarn` / `pnpm`.
- **Hệ điều hành**: Windows 10/11, macOS hoặc Linux.

### 4.2 Các Bước Cài Đặt

1. **Clone repository về máy tính:**
   ```bash
   git clone https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX.git
   cd museum-hub-project-UI-UX
   ```

2. **Cài đặt các thư viện phụ thuộc (Dependencies):**
   ```bash
   npm install
   ```

3. **Khởi chạy máy chủ phát triển (Development Server):**
   ```bash
   npm run dev
   ```
   Sau khi chạy thành công, console sẽ hiển thị địa chỉ truy cập cục bộ:
   ```
     VITE v6.2.0  ready in 320 ms

     ➜  Local:   http://localhost:5173/
     ➜  Network: use --host to expose
     ➜  press h + enter to show help
   ```
   Mở trình duyệt web của bạn và truy cập: `http://localhost:5173/`

### 4.3 Các Lệnh Hữu Ích Khác

- **Kiểm tra và đóng gói bản phát hành (Production Build):**
  ```bash
  npm run build
  ```
  *(Các tệp sau tối ưu hóa và nén dung lượng sẽ nằm trong thư mục `dist/`)*

- **Xem thử bản build cục bộ (Preview Build):**
  ```bash
  npm run preview
  ```

---

## 📤 5. Hướng Dẫn Đẩy Mã Nguồn Lên GitHub (Git Push Guide)

Nếu bạn vừa tạo mới repository trên GitHub và muốn đẩy toàn bộ mã nguồn cục bộ lên lần đầu tiên, hãy thực hiện các lệnh sau trong terminal tại thư mục dự án:

```bash
# 1. Khởi tạo Git repository (nếu chưa có)
git init

# 2. Thêm toàn bộ tệp tin vào staging
git add .

# 3. Tạo commit đầu tiên
git commit -m "feat: initial commit museum hub UI/UX project"

# 4. Đổi tên nhánh mặc định thành main
git branch -M main

# 5. Liên kết với remote repository trên GitHub
git remote add origin https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX.git

# 6. Đẩy mã nguồn lên GitHub (nhánh main)
git push -u origin main
```

> **Lưu ý:** Thư mục `node_modules/` và `dist/` đã được cấu hình tự động bỏ qua trong `.gitignore` để đảm bảo dung lượng repository luôn nhẹ và tối ưu.

---

## ✨ 6. Các Tính Năng Nổi Bật (Key Features)

- 🏛️ **Hệ Thống Đa Bảo Tàng**: Tra cứu đồng thời 4 bảo tàng lớn với đầy đủ thông tin địa chỉ, giờ mở cửa, bảng giá vé và hotline.
- 🖼️ **Phòng Trưng Bày & Hiện Vật 360°**: Khám phá các phòng trưng bày thường trực, chuyên đề kèm hình ảnh chất lượng cao và thông số hiện vật.
- 🎧 **Audio Guide Tự Động**: Tích hợp thanh nghe thuyết minh âm thanh nổi đa phương tiện, phát liên tục khi du khách chuyển đổi giữa các trang.
- ⏳ **Trục Thời Gian Lịch Sử (Timeline)**: Trải nghiệm dòng chảy lịch sử xuyên suốt từ thời Tiền sử, văn minh Đông Sơn đến Kháng chiến và Đương đại.
- 🎟️ **Đặt Vé 4 Bước Tích Hợp QR Code**:
  - Chọn ngày, khung giờ và số lượng vé.
  - Tùy chọn thuê thêm thiết bị Thuyết minh tự động (Audio Guide OTG-2003).
  - Tích chọn kênh thanh toán linh hoạt: **Ví MoMo** hoặc **Hệ thống 12 Ngân hàng Việt Nam (VietQR)** hoặc **Thẻ Quốc Tế (Visa / Mastercard)**.
  - Quét mã QR thanh toán chuẩn xác, xác thực giao dịch tự động.
- 🎫 **Vé Điện Tử Thông Minh**: Xuất mã vé điện tử kèm mã QR tại chỗ, hỗ trợ in ấn hoặc lưu tệp PDF tiện lợi.

---

## 👥 Đội Ngũ Phát Triển
- **Repository:** [quachtuankiet06-beep/museum-hub-project-UI-UX](https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX)
- Dự án được xây dựng với mục tiêu đổi mới trải nghiệm bảo tàng số tại Việt Nam. Mọi đóng góp (Pull Request / Issue) đều được hoan nghênh!
