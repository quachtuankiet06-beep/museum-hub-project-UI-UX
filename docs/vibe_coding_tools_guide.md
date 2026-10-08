# 🚀 HƯỚNG DẪN CÔNG CỤ VIBE CODING & KHO SKILLS UI/UX
## DÀNH CHO CÁC THÀNH VIÊN NHÓM — MUSEUM HUB VIETNAM

> **Vị trí lưu:** `docs/vibe_coding_tools_guide.md`  
> **Mục đích:** Hướng dẫn các thành viên trong nhóm thiết lập và sử dụng các công cụ AI Pair Programming, hệ thống **MCP Server** và các **Skills UI/UX chuyên sâu** để "vibe code" thiết kế giao diện nhanh chóng, đồng nhất và đạt chuẩn thẩm mỹ cao nhất.

---

## 1. TỔNG QUAN VỀ "VIBE CODING" TRONG DỰ ÁN

**Vibe Coding** là phương pháp phát triển giao diện hiện đại kết hợp giữa trực giác thẩm mỹ của con người và sức mạnh sinh mã của AI Agent (Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot). Thay vì gõ từng dòng CSS thủ công từ đầu:
1. Bạn mô tả ý tưởng, phong cách thị giác và yêu cầu chức năng (**Prompting có định hướng**).
2. Tận dụng **Skill UI/UX** để AI tự động chọn bảng màu chuẩn bảo tàng, tỷ lệ khoảng cách (spacing) và micro-interactions tinh tế.
3. Sử dụng **MCP Server (Puppeteer)** để AI tự động lướt web thực tế tham khảo và chụp ảnh giao diện localhost kiểm tra ngay lập tức.
4. Tinh chỉnh (Refine) để đạt trải nghiệm người dùng hoàn hảo.

---

## 2. CÁC MCP SERVER ĐANG SỬ DỤNG TRONG DỰ ÁN

**MCP (Model Context Protocol)** là chuẩn giao tiếp mở của Anthropic cho phép AI Agent kết nối trực tiếp với công cụ bên ngoài (trình duyệt, terminal, cơ sở dữ liệu...).

### 2.1 Puppeteer MCP Server (Tự động hóa trình duyệt & Kiểm tra trực quan)
- **Kho lưu trữ chính thức (GitHub):**  
  👉 [https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer](https://github.com/modelcontextprotocol/servers/tree/main/src/puppeteer)
- **Công dụng trong dự án:**
  - **Thu thập dữ liệu thực tế:** AI tự động truy cập vào website [Bảo tàng Chứng tích Chiến tranh](https://www.baotangchungtichchientranh.vn/vi) để trích xuất cấu trúc triển lãm, giá vé, FAQ và thông tin tư liệu lịch sử chính xác.
  - **Kiểm thử giao diện trực quan (Visual Verification):** Sau khi code xong một component, AI tự điều khiển trình duyệt truy cập `http://localhost:3000/` và chụp ảnh màn hình (screenshot) để kiểm tra xem màu sắc, font chữ và độ responsive đã đẹp chưa mà không cần người dùng phải bấm F5 thủ công.
- **Cách cài đặt & Cấu hình:**
  Trong file cấu hình MCP của bạn (`mcp_config.json` hoặc cấu hình Claude/Cursor):
  ```json
  {
    "mcpServers": {
      "puppeteer": {
        "command": "npx",
        "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
      }
    }
  }
  ```

### 2.2 Google Stitch MCP Server (Quản lý Design System & Screen Generation)
- **Công dụng:** Tự động đồng bộ token thiết kế, phân tích bản thiết kế từ file markdown (`DESIGN.md`) và sinh các biến thể màn hình giao diện.

---

## 3. KHO SKILLS UI/UX CHUYÊN SÂU (HƯỚNG DẪN CÀI ĐẶT SKILL)

Để tránh làm nặng mã nguồn khi đẩy lên Git, thư mục `.agents/skills/` sẽ được quản lý ở môi trường local của mỗi người. Mỗi thành viên sẽ tự clone skill thiết kế về máy của mình theo hướng dẫn dưới đây.

### 3.1 Skill Trọng Tâm: `ui-ux-pro-max` (Trí tuệ thiết kế UI/UX)
- **Kho lưu trữ GitHub chính thức:**  
  👉 [https://github.com/nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- **Hướng dẫn thành viên tự Clone về Agent của mình:**
  Mở terminal tại thư mục gốc của dự án (`project_tkgd`) và chạy lệnh sau:
  ```bash
  # 1. Tạo thư mục skills nếu chưa có
  mkdir -p .agents/skills

  # 2. Clone trực tiếp skill ui-ux-pro-max về thư mục .agents/skills/
  git clone https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git .agents/skills/ui-ux-pro-max
  ```
  *(Lưu ý: Nếu sử dụng Windows PowerShell, bạn có thể chạy: `git clone https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git .agents/skills/ui-ux-pro-max`)*

- **Tài nguyên tích hợp trong Skill:**
  - **79 Styles thiết kế** (Editorial, Minimalist, Classic Museum, Glassmorphism, Dark Elegance...).
  - **192 Bảng màu sản phẩm** (Product Palettes) kèm lý luận phối màu theo từng ngành hàng di sản/văn hóa.
  - **74 Bộ ghép font (Font Pairings)** chuẩn typography quốc tế từ [Google Fonts](https://github.com/google/fonts).
  - **119 Hướng dẫn UX & Accessibility (WCAG 2.2)**.
  - **105 Bộ Icon vector** chuẩn hóa từ [Phosphor Icons](https://github.com/phosphor-icons/core).

- **Cách các thành viên tra cứu bằng Python CLI (Local Offline):**
  Sau khi clone về, các bạn có thể mở terminal và tra cứu nhanh bằng Python:
  ```bash
  # 1. Tìm bảng màu chuẩn phong cách bảo tàng / lịch sử / văn hóa:
  python .agents/skills/ui-ux-pro-max/scripts/search.py "museum heritage culture history" --domain color

  # 2. Tìm bộ font chữ Serif trang trọng kết hợp Sans-serif hiện đại:
  python .agents/skills/ui-ux-pro-max/scripts/search.py "serif classical elegance display" --domain typography

  # 3. Tra cứu quy tắc UX cho bộ lọc hoặc thẻ hiện vật:
  python .agents/skills/ui-ux-pro-max/scripts/search.py "filter bar tag badge card grid" --domain ux

  # 4. Tra cứu quy tắc giao diện thân thiện di động (Mobile Touch Targets):
  python .agents/skills/ui-ux-pro-max/scripts/search.py "touch targets mobile responsive" --domain ux
  ```


### 3.2 Các Skill Thiết Kế Bổ Trợ Khác Trong `.agents/skills/`:
- **`taste-design`**: Quy chuẩn thiết kế giao diện "chống đại trà" (Anti-Generic), ưu tiên bố cục bất đối xứng, nhịp điệu typography chặt chẽ và chuyển động mượt mà.
- **`design-system`**: Cung cấp kiến trúc Design Tokens 3 lớp (Primitive $\rightarrow$ Semantic $\rightarrow$ Component).
- **`shadcn-ui` & `ui-styling`**: Hướng dẫn xây dựng các components có tính tương tác cao (Dialog, Drawer, Tooltip, Dropdown, Accordion).
- **`banner-design`**: Tạo ý tưởng và bố cục đồ họa cho Hero Banner các trang.

---

## 4. HƯỚNG DẪN PROMPT MẪU CHO TỪNG THÀNH VIÊN KHI "VIBE CODE"

Các bạn hãy copy hoặc dựa theo các prompt mẫu dưới đây khi chat với AI để đạt hiệu quả cao nhất:

### 📌 Dành cho LÂM (Decor Trang Chủ `HomePage`):
> *"Hãy áp dụng skill `ui-ux-pro-max` phong cách 'Editorial Heritage' để tinh chỉnh lại Trang Chủ (`src/pages/HomePage.jsx`). Yêu cầu:
> 1. Hero Header: Sử dụng ảnh/video nền chất lượng cao với lớp phủ gradient mềm mại ở đáy ảnh, tiêu đề 'BẢO TÀNG VÌ HÒA BÌNH' dùng font Serif trang trọng nổi bật.
> 2. Khối Giới Thiệu: Căn chỉnh lại khoảng cách, bo góc và hiệu ứng đổ bóng cho 4 con số bảo chứng và 4 thẻ trụ cột hoạt động.
> 3. Thẻ Bảo Tàng: Thêm hiệu ứng hover zoom ảnh nhẹ nhàng và viền sáng tinh tế.
> 4. Dùng MCP Puppeteer kiểm tra lại giao diện tại localhost:3000 để đảm bảo responsive mượt mà trên mobile và desktop."*

### 📌 Dành cho VŨ (Decor Trang Khám Phá `ExplorePage`):
> *"Dựa vào skill `ui-ux-pro-max` và phong cách của bảo tàng, hãy decor lại Trang Khám Phá (`src/pages/ExplorePage.jsx`):
> 1. Thiết kế lại thanh công cụ tìm kiếm và bộ lọc (Filter Bar) theo bảo tàng và chủ đề (Chiến tranh, Mỹ thuật, Lịch sử) sao cho nút active hiển thị rõ nét, tự nhiên.
> 2. Bổ sung ảnh chất lượng cao cho các hiện vật còn thiếu, gắn huy hiệu 'Bảo vật Quốc gia' trang trọng ở góc thẻ.
> 3. Tối ưu Modal chi tiết hiện vật: Bố trí dải ảnh thumbnail bên dưới ảnh lớn và thanh Audio Guide Player hiện đại với nút Play/Pause nổi bật."*

### 📌 Dành cho MẪN DUY (Decor Trang Trục Thời Gian `TimelinePage`):
> *"Hãy nâng cấp giao diện Trục Thời Gian (`src/pages/TimelinePage.jsx`) theo đặc tả tại `docs/timeline_module_specification.md`:
> 1. Decor thanh chuyển nhanh 5 Kỷ nguyên lịch sử dạng sticky bar với badge màu riêng biệt cho từng thời kỳ.
> 2. Tạo đường trục thời gian có các mốc năm (nodes) phát sáng khi cuộn tới, thẻ hiện vật bố trí so le thông thoáng.
> 3. Rà soát và bổ sung ảnh hiện vật thực tế của bảo tàng cho những mốc năm còn trống ảnh.
> 4. Thêm hiệu ứng chuyển cảnh mượt mà khi lọc theo bảo tàng."*

### 📌 Dành cho MINH (Phát Triển & Decor Module Giáo Dục `EducationPage`):
> *"Hãy phát triển trang Giao diện Hoạt động Giáo dục mới (`src/pages/EducationPage.jsx`) dựa trên cấu trúc các trang giáo dục của Bảo tàng Chứng tích Chiến tranh và Bảo tàng TP.HCM:
> 1. Banner đầu trang trang trọng, truyền cảm hứng học tập di sản.
> 2. Bộ lọc chương trình theo cấp học (Tiểu học, THCS/THPT, Sinh viên, Gia đình) hoặc theo bảo tàng.
> 3. Danh sách thẻ chương trình giáo dục (Education Cards): Ảnh hoạt động thực tế, tên chuyên đề, thời lượng, độ tuổi, học phí (hoặc Miễn phí), tag bảo tàng tổ chức.
> 4. Modal chi tiết & Form đăng ký tham quan theo đoàn cho học sinh/sinh viên.
> 5. Thêm route vào menu điều hướng để người dùng có thể bấm vào xem trang."*

---

## 5. CÁC NGUỒN TÀI NGUYÊN & LINK THAM KHẢO HỮU ÍCH

1. **Bộ Icon hiển thị**:  
   - Thư viện: [Lucide React](https://lucide.dev/icons) *(Đã cài đặt sẵn trong dự án: `import { Landmark, Compass... } from 'lucide-react'`)*.
2. **Website Bảo tàng tham khảo thực tế**:
   - [Bảo tàng Chứng tích Chiến tranh](https://www.baotangchungtichchientranh.vn/vi)
   - [Bảo tàng Mỹ thuật TP.HCM](http://baotangmythuattphcm.com.vn/)
   - [Bảo tàng Lịch sử TP.HCM](https://baotanglichsutphcm.com.vn/)
   - [Bảo tàng TP. Hồ Chí Minh](https://hcmc-museum.edu.vn/)
3. **Nguồn ảnh chất lượng cao & Miễn phí bản quyền**:
   - [Wikimedia Commons — Vietnam Museums](https://commons.wikimedia.org/) *(Kho ảnh tư liệu hiện vật lịch sử Việt Nam lớn nhất)*.
   - [Unsplash](https://unsplash.com/) *(Từ khóa: `museum`, `vietnam history`, `ancient art`)*.
4. **Mã nguồn GitHub của dự án:**  
   - [quachtuankiet06-beep/museum-hub-project-UI-UX](https://github.com/quachtuankiet06-beep/museum-hub-project-UI-UX)
