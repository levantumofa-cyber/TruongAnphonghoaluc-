# Hồ Sơ Review Dự Án: Trường An Phong Hoa Lục (HSK 1–6)

> **Mục đích tài liệu:** Tổng hợp đầy đủ kiến trúc sư phạm, luồng UX/UI, nội dung học thuật, tính năng kỹ thuật, điểm mạnh và các giới hạn hiện tại của ứng dụng web **Trường An Phong Hoa Lục** để gửi cho các chuyên gia hoặc mô hình AI khác phản biện, đánh giá và đề xuất nâng cấp.

---

## 1. Tổng Quan Sản Phẩm

- **Tên ứng dụng:** Trường An Phong Hoa Lục (HSK 1–6)
- **Thể loại:** Web App học tiếng Trung (Mandarin Chinese) dành cho người Việt, kết hợp **Visual Novel cổ phong Đại Đường**, **Truyện tranh tương tác bấm khung (Interactive Comic)** và **RPG thăng phẩm hàm**.
- **Đối tượng mục tiêu:** Người Việt mới bắt đầu (HSK 1–2) đến trung-cao cấp (lộ trình HSK 3–6), thích học qua cốt truyện xuyên không, hình ảnh cổ phong ấm áp, học nhẹ nhàng 20 phút/ngày.
- **Triết lý thiết kế:**
  - Học từ vựng & ngữ pháp gắn trực tiếp vào bối cảnh phá án – quan trường – thương hội – dược quán tại Trường An.
  - Không "bật đáp án ngay" khi làm sai: áp dụng **Socratic 2-Step Hint** (gợi ý từng bước) và tự động lưu câu sai vào **Sổ Lỗi Sai**.
  - Tránh quá tải thị giác trên màn hình chính bằng **Lộ trình 4 bước hướng dẫn theo từng Hồi**.

---

## 2. Lộ Trình Học 4 Bước & Kiến Trúc UX/UI

### 2.1. Thanh Điều Hướng 2 Tầng Gọn Gàng
1. **Hàng 1 (Header chính):** Thương hiệu *Trường An Phong Hoa Lục* · 4 mục điều hướng (*Học Chính*, *Học Chữ Hán*, *Bối Cảnh & Vật Tín*, *HSK 1–2 & Lộ Trình*) · Nút CTA đỏ son **Hội Thoại 1:1**.
2. **Hàng 2 (Thanh cấp độ & Nhịp học):** Chuyển nhanh `HSK 1: Tiềm Long Tại Dã` | `HSK 2: Phủ Doãn Kỳ Án` | `HSK 3`..`HSK 6` (lộ trình) · Đồng hồ **Bếp Trà 20 phút/ngày** (`20:00` + thanh tiến độ) · Nút **Tập trung (Focus Mode)** ẩn/hiện cột phụ.

### 2.2. Lộ Trình 4 Bước Cho Mỗi Hồi Học (Guided Tab Flow)
Thay vì xếp chồng 4 khối lớn theo chiều dọc, màn hình *Học Chính* tách thành 4 bước tuần tự rõ ràng, có nút dẫn bước ở cuối mỗi tab:

| Bước | Tên Tab | Mục tiêu sư phạm | Thành phần chính |
| :--- | :--- | :--- | :--- |
| **Bước 1** | **Bài Học & Từ Mới** *(mặc định)* | Nắm từ vựng, phát âm, thanh điệu, ngữ pháp và làm thử thách của Hồi | Giao diện chia 60/40: Tranh động 4 cảnh (kèm thanh tua & nút cuốn thẻ tre mép phải) + Thẻ *Khám Phá Từ Mới* (Học Cụm Từ / Thoại Hồi / Thử Thách Socratic) + *Tủ Vật Tín 3 Món* + nút *Nghe lại / Học chữ & Viết / Khám phá*. |
| **Bước 2** | **Truyện 5 Trang & Thẻ Tre** | Đọc hiểu & nghe tiếng Trung trong ngữ cảnh truyện tranh | Gồm 2 tab con: **(a) Truyện 5 Trang Bấm Khung** (17 vùng bấm tọa độ chính xác, hiệu ứng cuốn/giở thẻ tre ngang, hạt khí quyển, spotlight chân dung, chuyển **Sơ cấp HSK 1–2** ↔ **Cổ phong HSK 3–6**) và **(b) Thẻ Tre Thoại Hồi & Soi 3 Vật Tín** (chế độ đọc iPad). |
| **Bước 3** | **Luyện Tập & Sổ Lỗi** | Củng cố chủ động (Active Recall) & sửa lỗi sai | 3 cột gọn trong 1 màn hình: **Thẻ Lật 3D Vật Tín**, **Ghép Câu Thoại** (xếp thẻ chữ Hán có gợi ý 2 bước), **Nhập Vai 6 Nhân Vật & Sổ Lỗi Sai**. |
| **Bước 4** | **Hội Thoại 1:1** | Thực hành giao tiếp nhập vai trong sân khấu Visual Novel | Sân khấu 8 bối cảnh Đại Đường (4 cảnh ngày + 4 biến thể đêm/hoàng hôn/tuyết), hạt khí quyển (đèn lồng, lá thu, tuyết), spotlight nhân vật, chọn câu đáp Socratic cộng điểm *Danh vọng* & *Tâm Ý*. |

---

## 3. Hệ Thống Nội Dung & Giáo Trình

### 3.1. Lộ Trình 6 Thiên (HSK 1–6)
- **HSK 1 — Thiên 1: Tiềm Long Tại Dã** *(Đã xây dựng hoàn chỉnh 12 Hồi + Khảo hạch Giữa kỳ sau Hồi 6 + Đại khảo Cuối kỳ sau Hồi 12)*:
  1. Hồi 1: Tỉnh Giấc Nơi Chu Tước Nhai
  2. Hồi 2: Mật Lệnh Trong Kho Công Văn
  3. Hồi 3: Dấu Vết Vật Tín & Thân Phận
  4. Hồi 4: Tiếng Chuông Canh Ba & Ngày Tháng
  5. Hồi 5: Phiên Chợ Tây Thị Cùng Tô Minh Nguyệt
  6. Hồi 6: Lối Rẽ Trong Phủ Nha *(+ Khảo hạch Giữa kỳ → Danh hiệu Lục Sự Thạo Việc)*
  7. Hồi 7: Di Chuyển & Nhịp Sống Nha Môn
  8. Hồi 8: Tâm Ý Trong Yến Tiệc Vườn Trà
  9. Hồi 9: Gió Tuyết Đêm Trường & Sắc Thái Cảm Xúc
  10. Hồi 10: Phép Biến Điệu & Câu Hỏi Mở Rộng
  11. Hồi 11: Mật Hội Dưới Ánh Đèn Lồng
  12. Hồi 12: Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2 *(+ Đại khảo Cuối kỳ → Thất phẩm Phán quan)*
- **HSK 2 — Thiên 2: Phủ Doãn Kỳ Án** *(Đã xây dựng hoàn chỉnh 6 Hồi + Khảo hạch Phủ Doãn)*:
  13. Hồi 13: Mật Chiếu Ngân Khố
  14. Hồi 14: Sổ Sách Thương Hội Tây Thị
  15. Hồi 15: Thỏi Bạc Đánh Tráo & So Sánh (`比`, `了`)
  16. Hồi 16: Y Quán Dược Phòng & Kỳ Độc
  17. Hồi 17: Đêm Tuyết Truy Hung & Nhân Quả
  18. Hồi 18: Phá Án Phủ Doãn & Sắc Phong Khâm Sai
- **HSK 3–6 (Định hướng mở rộng trên thanh lộ trình & ngăn Khám phá):**
  - Thiên 3 (HSK 3): *Khâm Sai Tây Hành*
  - Thiên 4 (HSK 4): *Triều Đường Phong Vân*
  - Thiên 5 (HSK 5): *Cửu Ngũ Chí Tôn*
  - Thiên 6 (HSK 6): *Thịnh Thế Trường An*

### 3.2. Dàn 6 Nhân Vật & Hệ Thống Thanh Tâm Ý (Bond System)
- **Nam chính:** **Lý Triêu Tu (李昭岫 · Tự: Vô Trần)** — Tứ Hoàng tử Đại Đường ẩn danh làm Cửu phẩm Lục sự, nắm giữ nửa mảnh Ngọc Bội Mây Rồng.
- **Ngũ Mỹ Nhân (Hồng Nhan Các — mở khóa đồng hành từ HSK 1, có thanh Tâm Ý 0–100: Sơ kiến → Tri âm → Tâm đầu ý hợp → Sinh tử tương tùy):**
  1. **Thẩm Thanh Loan:** Nữ quan phủ nha lanh lợi, nắm sổ sách hồ sơ.
  2. **Bùi Chiêu Ly:** Danh gia tiểu thư đài các, tinh anh thư tịch cổ.
  3. **Tô Minh Nguyệt:** Chưởng quầy thương hội Tây Thị, giỏi tính toán & thương lộ.
  4. **Diệp Thanh Dao:** Dược sư y quán thanh nhã, tinh thông trà đạo & dược thảo.
  5. **Mộ Dung Sương:** Nữ tướng biên cương giáp bạc tuyết sơn, chính trực quả cảm.

### 3.3. Truyện Tranh Xuyên Không 5 Trang Tương Tác (Dual-Level Dialogue)
Gồm 5 trang truyện tranh phân khung đa dạng (bố cục giật cấp, khung nghiêng, khung quạt, khung vòm, khung tròn mề đay) với **17 khung bấm tọa độ chính xác**:
1. **Trang 1: Hồ Sơ & Ngọc Bội** (4 khung)
2. **Trang 2: Tây Thị & Đêm Điều Tra** (3 khung)
3. **Trang 3: Dược Trà & Biên Cương** (3 khung)
4. **Trang 4: Đêm Đèn Lồng & Manh Mối** (4 khung)
5. **Trang 5: Tuyết Sơn & Khải Hoàn** (3 khung)

**Điểm nổi bật về sư phạm ở Truyện 5 Trang:**
- **2 chế độ độ khó chuyển đổi 1 chạm:**
  - `Sơ cấp HSK 1–2` *(mặc định)*: Câu thoại ngắn 5–10 chữ Hán, ngữ pháp HSK 1–2 quen thuộc (ví dụ: *"这块玉佩很特别，它是谁的？"*) + 2 thẻ từ vựng cốt lõi kèm mẹo nhớ.
  - `Cổ phong HSK 3–6`: Câu thoại nguyên bản giàu thành ngữ & văn phong cổ trang (ví dụ: *"这块龙纹玉佩上的刻痕，似乎与旧档里的记载有关。"*) cho người học khá hơn muốn nâng trình.
- **Cơ chế lật trang cuốn thẻ tre ngang (`cuốn vào rồi giở ra`):** Khi đổi trang hoặc bấm trục tre mép phải, toàn bộ cuộn tranh cuốn gọn lại vào trục gỗ lăn ngang rồi giở ra trang mới kèm hiệu ứng âm thanh lật thẻ tre tổng hợp bằng Web Audio API.

### 3.4. Học Chữ Hán, Thanh Điệu & Xuất Tiến Độ
- **Modal Học Chữ & Tập Viết (`WritingModal`):** Hiển thị chiết tự bộ thủ, mẹo nhớ bằng hình ảnh, tiến hóa chữ Hán 3 giai đoạn (Giáp cốt/Kim văn → Tiểu triện → Khải thư), nét bút SVG từng bước và khung tập viết canvas trực tiếp.
- **Bảng 4 Thanh Điệu:** Biểu đồ cao độ SVG 4 thanh điệu + ví dụ phát âm.
- **Xuất tiến độ Markdown:** Nút *Xuất Tóm Tắt (.md)* ở footer tự động xuất file tiến độ học cá nhân (phẩm hàm, danh vọng, số hồi hoàn thành, thanh Tâm Ý, cụm từ đã ôn).

---

## 4. Kiến Trúc Kỹ Thuật

- **Tech Stack:** React 19 + TypeScript + Tailwind CSS v4 + Vite SPA + Lucide Icons.
- **Tách lớp Logic & UI:**
  - `src/utils/learningEngine.ts`: Logic tính phẩm hàm, thanh Tâm Ý, Socratic hint, chấm điểm khảo hạch, tiến trình cảnh, xuất Markdown.
  - `src/utils/studioEngine.ts`: Tách token câu tiếng Trung, xáo thẻ ghép câu, kiểm tra trật tự câu có gợi ý 2 bước, quản lý Sổ Lỗi Sai.
  - `src/utils/speech.ts` & `src/utils/ancientSound.ts`: Phát âm tiếng Trung (`zh-CN`) qua Web Speech API với 2 tốc độ (`0.75x` / `1.0x`) + hiệu ứng âm thanh cổ phong (lật thẻ tre, chuông ngọc) tạo trực tiếp qua Web Audio API (không phụ thuộc file audio nặng).
  - `src/utils/storage.ts`: Lưu tự động toàn bộ tiến độ & sổ lỗi sai vào `localStorage`.
- **Kiểm thử tự động:** `src/utils/learningEngine.test.ts` (14 bộ unit test chạy qua `node:test` / `tsx`, đạt 14/14 pass) kiểm tra toàn bộ dữ liệu 18 Hồi, 17 khung truyện (cả bản Sơ cấp & Cổ phong), Socratic engine, ghép câu, sổ lỗi sai và tính điểm.
- **Tương thích thiết bị:** Thiết kế responsive cho Desktop (`1440×900`) và iPad (`820×1180`, không tràn ngang `overflow-x: clip`, có chế độ *Khung iPad* phóng to truyện).

---

## 5. Tự Đánh Giá: Điểm Mạnh & Hạn Chế Hiện Tại

### Điểm mạnh
1. **Động lực học cao:** Cốt truyện cổ trang xuyên không mạch lạc, mỹ thuật nhất quán 6 nhân vật, tạo cảm giác "chơi game đọc truyện" thay vì học vẹt.
2. **Giảm tải nhận thức tốt hơn sau tái cấu trúc 4 bước:** Người mới mở app biết ngay cần làm Bước 1 → 2 → 3 → 4 mà không bị choáng bởi 4 màn hình xếp chồng.
3. **Phân tầng độ khó linh hoạt:** Việc có sẵn *Sơ cấp HSK 1–2* (mặc định) và *Cổ phong HSK 3–6* giải quyết mâu thuẫn giữa "người mới cần câu ngắn dễ hiểu" và "cốt truyện cổ trang cần lời thoại giàu sắc thái".
4. **Socratic Feedback + Sổ Lỗi Sai:** Người học tự suy nghĩ sửa lỗi thay vì bấm bừa.

### Hạn chế / Khoảng trống cần phản biện & nâng cấp
1. **Chưa có Spaced Repetition (SRS / Đường cong quên lãng):** Thẻ lật và Sổ Lỗi Sai hiện mới ở mức đánh dấu "Đã nhớ / Đã ôn", chưa có thuật toán nhắc ôn theo chu kỳ (1 ngày – 3 ngày – 7 ngày – 14 ngày).
2. **Phát âm phụ thuộc Web Speech API của trình duyệt:** Chất lượng giọng `zh-CN` khác nhau giữa macOS/iPadOS/Windows/Chrome và chưa có tính năng thu âm chấm điểm phát âm & thanh điệu của người học (Shadowing / Speech Recognition).
3. **Chưa có tính năng ẩn/hiện Pinyin linh hoạt toàn cục:** Hiện Pinyin luôn hiển thị sẵn; người học lên cuối HSK 1–2 có thể muốn tắt Pinyin để luyện đọc mặt chữ Hán thuần túy.
4. **Học viết chữ Hán (Canvas):** Đã có nét mẫu SVG và canvas vẽ tay nhưng chưa chấm đúng/sai thứ tự nét (Stroke Order Validation).
5. **Dữ liệu HSK 3–6 mới ở dạng Lộ trình (Roadmap):** Hiện có nội dung tương tác đầy đủ cho HSK 1 (12 Hồi) và HSK 2 (6 Hồi); HSK 3–6 mới ở mức khung cốt truyện.
6. **Lưu trữ cục bộ (`localStorage`):** Chưa có tài khoản đăng nhập / đồng bộ đám mây giữa máy tính và iPad.

---

## 6. Gợi Ý Câu Lệnh (Prompt) Gửi AI Khác Review

Bạn có thể đính kèm file này cho một AI khác cùng câu hỏi gợi ý sau:

> *"Hãy đóng vai Chuyên gia Sư phạm Tiếng Trung (HSK) kết hợp Senior Product Designer EdTech. Dựa trên hồ sơ ứng dụng **Trường An Phong Hoa Lục** đính kèm, hãy đánh giá thẳng thắn theo 5 tiêu chí:*
> *1. Lộ trình 4 bước (Bài Học → Truyện 5 Trang → Luyện Tập → Hội Thoại 1:1) đã tối ưu cho người Việt mới học tiếng Trung chưa? Có bước nào bị trùng lặp hoặc thiếu mắt xích không?*
> *2. Cách kết hợp bối cảnh cổ trang Đại Đường với giáo trình HSK 1–2 hiện đại có rủi ro gây lệch từ vựng giao tiếp thực tế không? Cách cân bằng tốt nhất?*
> *3. Với nhóm tính năng còn thiếu (SRS nhắc ôn, ẩn/hiện Pinyin, luyện nói/chấm thanh điệu, chấm nét viết chữ Hán, đồng bộ đa thiết bị), nên ưu tiên 3 hạng mục nào trước để tăng hiệu quả ghi nhớ thực sự?*
> *4. Đề xuất cấu trúc 1 buổi học chuẩn 20 phút (Bếp Trà) tối ưu nhất trên ứng dụng này.*
> *5. Chỉ ra 3 điểm dễ khiến người dùng bỏ cuộc sau 3 ngày đầu và giải pháp khắc phục cụ thể."*
