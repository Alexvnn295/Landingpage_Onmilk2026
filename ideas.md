# Ý Tưởng Thiết Kế Website OnMilk Q&A Portal

## Phân Tích Yêu Cầu
- **Mục đích:** Website tra cứu Q&A hỗ trợ bán hàng giải pháp OnMilk
- **Đối tượng:** Chủ trang trại, quản lý nhà máy, kỹ thuật viên, đối tác kinh doanh
- **Tính năng chính:** Tìm kiếm nhanh, phân loại theo nhóm, hiển thị chi tiết câu trả lời
- **Giá trị:** Minh bạch, chuyên nghiệp, dễ sử dụng

---

## Ý Tưởng 1: "Modern Enterprise Dashboard"
**Phong cách:** Hiện đại, chuyên nghiệp, tập trung vào dữ liệu

### Design Movement
Thiết kế doanh nghiệp B2B hiện đại, lấy cảm hứng từ các nền tảng SaaS cao cấp (Stripe, Notion, Figma).

### Core Principles
1. **Clarity First:** Thông tin được tổ chức rõ ràng, dễ quét mắt
2. **Efficiency:** Tìm kiếm nhanh, truy cập thông tin trong 2-3 click
3. **Professional Tone:** Màu sắc trung tính, typography mạnh mẽ
4. **Scalability:** Hỗ trợ hàng trăm câu hỏi mà không bị lộn xộn

### Color Philosophy
- **Primary:** Xanh dương chuyên nghiệp (Navy/Slate Blue) - tín cậy, ổn định
- **Accent:** Xanh lá tươi (Emerald Green) - sự sống, tăng trưởng (phù hợp với ngành nông nghiệp)
- **Background:** Trắng sạch hoặc xám nhạt (Off-white)
- **Text:** Xám đậm (Charcoal) cho dễ đọc

### Layout Paradigm
- **Header:** Logo + Search bar nổi bật, breadcrumb
- **Sidebar:** Phân loại theo 4 nhóm đối tượng (Kinh doanh, Kỹ thuật, Vận hành, Triển khai)
- **Main Content:** Grid 2-3 cột hiển thị Q&A cards
- **Search Results:** Highlight từ khóa, hiển thị nhóm liên quan

### Signature Elements
1. **Search Bar Tập Trung:** Lớn, nổi bật, có gợi ý thông minh
2. **Category Pills:** Các nút phân loại có thể click, thay đổi động
3. **Q&A Cards:** Thiết kế card sạch sẽ, hover effect nhẹ

### Interaction Philosophy
- Tìm kiếm real-time với gợi ý
- Lọc động theo nhóm
- Expand/collapse câu trả lời mượt mà
- Breadcrumb giúp định vị

### Animation
- Fade-in khi tải nội dung
- Slide-down khi expand câu trả lời
- Highlight từ khóa tìm kiếm bằng fade-in vàng nhạt
- Transition mượt mà khi chuyển nhóm

### Typography System
- **Display:** Poppins Bold (24-32px) cho tiêu đề chính
- **Heading:** Poppins SemiBold (18-20px) cho tiêu đề Q&A
- **Body:** Inter Regular (14-16px) cho nội dung
- **Label:** Inter Medium (12px) cho category pills

**Probability:** 0.08

---

## Ý Tưởng 2: "Minimalist Knowledge Base"
**Phong cách:** Tối giản, thanh lịch, tập trung vào nội dung

### Design Movement
Tối giản Scandinavian kết hợp với Knowledge Base hiện đại (Notion, Intercom).

### Core Principles
1. **Content-Centric:** Nội dung là tâm điểm, thiết kế phục vụ nội dung
2. **Negative Space:** Sử dụng khoảng trắng rộng rãi để giảm tải nhận thức
3. **Subtle Elegance:** Không có decoration thừa, mọi phần tử đều có mục đích
4. **Progressive Disclosure:** Hiển thị thông tin từng bước, không quá tải

### Color Philosophy
- **Primary:** Xám sâu (Charcoal/Slate) - trung lập, tập trung
- **Accent:** Cam nhạt (Warm Peach/Apricot) - ấm áp, thân thiện
- **Background:** Trắng tinh khôi hoặc kem nhạt
- **Text:** Xám đậm (90% black) cho dễ đọc

### Layout Paradigm
- **Full-width Hero:** Tiêu đề lớn + search bar
- **Horizontal Tabs:** Phân loại theo nhóm (không sidebar)
- **Single Column:** Câu hỏi xếp chồng lên nhau, mỗi cái chiếm full width
- **Whitespace:** Padding lớn giữa các phần tử

### Signature Elements
1. **Large Search Input:** Minimal border, ample padding
2. **Horizontal Category Tabs:** Underline animation khi active
3. **Q&A Accordion:** Mở rộng mượt mà, không có border cứng

### Interaction Philosophy
- Smooth scroll, không jump
- Hover effect nhẹ (subtle shadow lift)
- Keyboard navigation hỗ trợ đầy đủ
- Responsive design tự nhiên

### Animation
- Fade-in từ từ khi scroll vào view
- Slide-down mượt mà khi expand
- Underline animation cho active tab
- Subtle blur effect khi focus vào search

### Typography System
- **Display:** Playfair Display Regular (28-36px) cho tiêu đề chính
- **Heading:** Playfair Display SemiBold (20-24px) cho Q
- **Body:** Lato Regular (15-16px) cho nội dung
- **Meta:** Lato Light (13px) cho nhóm/tag

**Probability:** 0.07

---

## Ý Tưởng 3: "Tech-Forward Interactive Hub"
**Phong cách:** Hiện đại, năng động, tập trung vào tương tác

### Design Movement
Design hệ thống hiện đại, lấy cảm hứng từ các nền tảng tech (GitHub, Vercel, Supabase).

### Core Principles
1. **Interactive-First:** Mọi phần tử có tương tác, phản hồi ngay lập tức
2. **Visual Feedback:** Người dùng luôn biết hệ thống đang làm gì
3. **Modern Tech Aesthetic:** Gradient, glass morphism, animation mượt mà
4. **Accessibility:** Contrast cao, focus state rõ ràng

### Color Philosophy
- **Primary:** Tím sâu (Deep Purple/Indigo) - hiện đại, công nghệ
- **Secondary:** Xanh neon (Cyan/Electric Blue) - năng lượng, tương tác
- **Accent:** Hồng nhạt (Rose/Pink) - điểm nhấn, cảnh báo
- **Background:** Xám rất đậm (Almost black) hoặc Gradient subtle

### Layout Paradigm
- **Asymmetric Hero:** Logo + tagline bên trái, search bên phải
- **Grid Layout:** 3 cột card, responsive xuống 1 cột
- **Floating Elements:** Một số card có shadow/float effect
- **Dynamic Sections:** Mỗi nhóm là một section riêng biệt

### Signature Elements
1. **Glassmorphism Cards:** Semi-transparent background, blur effect
2. **Animated Search:** Icon animation, placeholder text thay đổi
3. **Gradient Accents:** Subtle gradient trên tiêu đề, button

### Interaction Philosophy
- Click-to-expand với animation
- Hover state rõ ràng (scale, shadow, glow)
- Real-time search highlight
- Keyboard shortcuts (Cmd+K để search)

### Animation
- Stagger animation khi load cards
- Micro-interaction trên hover (scale 1.02, shadow increase)
- Smooth transition khi filter
- Pulse effect trên search input khi active

### Typography System
- **Display:** Space Mono Bold (26-32px) cho tiêu đề chính
- **Heading:** Space Mono SemiBold (18-20px) cho Q
- **Body:** Fira Code Regular (14-15px) cho nội dung (tech feel)
- **Label:** Fira Code Medium (11-12px) cho tags

**Probability:** 0.06

---

## Quyết Định Thiết Kế

**Chọn: Ý Tưởng 1 - "Modern Enterprise Dashboard"**

### Lý Do Lựa Chọn
1. **Phù hợp với đối tượng:** Khách hàng B2B (chủ trang trại, quản lý nhà máy) cần giao diện chuyên nghiệp, đáng tin cậy
2. **Tối ưu cho tìm kiếm:** Sidebar phân loại + search bar nổi bật giúp người dùng tìm thông tin nhanh chóng
3. **Scalability:** Dễ mở rộng khi thêm câu hỏi mới mà không bị lộn xộn
4. **Conversion-Friendly:** Thiết kế chuyên nghiệp tạo ấn tượng tốt, hỗ trợ bán hàng

### Thực Hiện Chi Tiết
- **Color Palette:** Navy (#1e3a8a) + Emerald (#10b981) + Charcoal (#1f2937)
- **Typography:** Poppins + Inter
- **Components:** Search bar, category sidebar, Q&A cards, breadcrumb
- **Interactions:** Real-time search, smooth expand/collapse, category filter
