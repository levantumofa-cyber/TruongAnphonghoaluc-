# Kế Hoạch Tích Hợp Khu Vực "Nhân Vật & Gia Phả Tuyến Phụ" (HSK 1 – HSK 6)

Bổ sung hoàn chỉnh **11 nhân vật tuyến phụ** cùng **11 chân dung cổ trang Đại Đường** vào hệ sinh thái *Trường An Phong Hoa Lục*, hiển thị trong ngăn kéo cổ phong mở rộng/thu gọn để người học tra cứu vai trò từ HSK 1 đến HSK 6, lọc theo Hồi đang học và bấm nghe câu thoại mẫu tiếng Trung (`zh-CN`) mà **không làm thay đổi hay che khuất khung truyện tranh và bảng từ vựng hiện có**.

---

## Xác Nhận Quyết Định & Ảnh Hưởng Khung App

> [!IMPORTANT]
> **Khung app chính giữ nguyên 100% — không đổi bố cục, không vỡ layout iPad/Desktop:**
> - Thanh tiêu đề 3 vùng trên cùng (*Trường An Phong Hoa Lục*, 4 mục điều hướng, nút *Hội Thoại 1:1*), dải chuyển HSK 1–6, trình phát nhạc cổ trang dịu êm, khung truyện 6 cảnh, nút *Ẩn/Hiện bong bóng chữ* và bảng 12–15 từ vựng bên phải **hoàn toàn giữ nguyên**.
> - Điểm thay đổi duy nhất ngoài màn hình chính là **1 nút gọn `Tuyến Nhân Vật (11)`** nằm ngay cạnh nút `Hồng Nhan: ...` trên thanh tiện ích, giúp mở thẳng tab **Nhân Vật & Gia Phả Tuyến Phụ** trong cửa sổ *Thư Các Trường An*.

- **Quyết định 1 (Đã chốt — Vị trí mở):** Thêm 1 nút gọn cạnh nút `Hồng Nhan` trên thanh tiện ích + 1 tab riêng `Tuyến Nhân Vật (11)` bên trong cửa sổ *Thư Các Trường An* (dạng modal/drawer có nút đóng và phần giới thiệu tổng quan có thể mở rộng/thu gọn).
- **Quyết định 2 (Đã chốt — Kiểu hiển thị thẻ):** Hiển thị đủ 11 ảnh chân dung cổ trang đã tải lên ngay trên lưới thẻ 4 tuyến, kèm thông tin chi tiết HSK 1–2 vs HSK 3–6, Hán tự/Pinyin gợi ý, nút phóng to chân dung và nút bấm nghe câu thoại mẫu `zh-CN` đồng bộ tốc độ `0.75x / 1.0x`.
- **Quyết định 3 (Đã chốt — Liên kết theo Hồi):** Gắn nhãn hồi xuất hiện nổi bật trên từng thẻ (như Hồi 6 có **Trình Nhật Linh**, Hồi 7 / mở đầu HSK 2 có **Trương Phương Hà** và **Lâm Tú Anh**) và thêm nút lọc nhanh **"Chỉ xem nhân vật Hồi đang học"** ngay đầu danh sách.

---

## 1. Tổng Quan & Giá Trị Sư Phạm

- **Tuyến nội dung cốt lõi:** Mở rộng thế giới Trường An từ dàn nhân vật trung tâm (Lý Triêu Tu & Ngũ Mỹ Nhân) sang mạng lưới đời sống phủ nha – phố thị – y quán – kho công văn gồm **11 nhân vật cố định 3 chữ Hán-Việt**, đồng hành xuyên suốt 6 Thiên từ **HSK 1** (giao tiếp sơ cấp, hỏi thăm, chỉ vật, số lượng, thời gian) đến **HSK 6** (công vụ triều đường, điển cố, giám định dược tính, thương lượng và đấu trí).
- **Đối tượng & ngữ cảnh dùng:** Người học tiếng Trung theo cốt truyện trên Desktop và iPad, muốn tra cứu nhanh nhân vật vừa gặp trong hồi truyện, phân biệt sắc thái xưng hô theo độ tuổi – địa vị (từ thư đồng 7 tuổi tới lão quan 70 tuổi), và luyện nghe phát âm chuẩn qua câu thoại đặc trưng nghề nghiệp.
- **Bảo toàn dữ liệu cũ:** Toàn bộ dữ liệu Hồi 1–5 (6 cảnh mở rộng), Hồi 6–12 HSK 1, Hồi 13–18 HSK 2, Hồng Nhan Các (5), 3 Khảo Hạch, Truyện 5 Trang & Sổ Lỗi được giữ nguyên vẹn.

---

## 2. Trải Nghiệm Người Dùng & Thiết Kế Thị Giác

### So Sánh Khung App (Trước & Sau Cập Nhật)

```text
KHUNG APP CHÍNH (GIỮ NGUYÊN 100% BỐ CỤC):
┌────────────────────────────────────────────────────────────────────────────┐
│ Header 3 vùng: [Trường An Phong Hoa Lục]  [4 mục chính]   [Hội Thoại 1:1] │
├────────────────────────────────────────────────────────────────────────────┤
│ Dải HSK 1–6   ·   [Nhạc Cổ Trang]   [Bếp Trà 20:00]   [Tập trung]         │
├────────────────────────────────────────────────────────────────────────────┤
│ Lý Triêu Tu · Phẩm hàm · [< Chọn Hồi >]     [Hồng Nhan] [+Tuyến Nhân Vật] │
│                                                           ▲ CHỈ THÊM 1 NÚT│
├────────────────────────────────────────┬───────────────────────────────────┤
│  KHUNG TRUYỆN TRANH (6 CẢNH / 4 Ô)     │  BẢNG HỌC BÊN PHẢI (TỪ / NGỮ PHÁP│
│  + Nút Ẩn/Hiện bong bóng chữ           │  / THỬ THÁCH / TỦ VẬT TÍN)       │
│  (KHÔNG BỊ CHE KHUẤT, KHÔNG ĐỔI TỶ LỆ) │  (GIỮ NGUYÊN 100%)               │
└────────────────────────────────────────┴───────────────────────────────────┘

KHI BẤM [+ Tuyến Nhân Vật (11)] → MỞ DRAWER "THƯ CÁC TRƯỜNG AN":
┌────────────────────────────────────────────────────────────────────────────┐
│ Tab: [Hồng Nhan (5)] [★ Tuyến Nhân Vật (11)] [Cảnh & Vật Tín] [HSK 1–2]...│
├────────────────────────────────────────────────────────────────────────────┤
│ [Đoạn giới thiệu cổ phong tổng quan — có nút Thu gọn / Mở rộng gọn gàng]  │
├────────────────────────────────────────────────────────────────────────────┤
│ Bộ lọc: [Tất cả (11)] [★ Hồi hiện tại] | [Thư Đồng & Tì Nữ] [Trưởng Bối]  │
│         [Đồng Nghiệp & Phố Thị] [Chuyên Môn & Đối Trọng]                   │
├──────────────────────────────┬─────────────────────────────────────────────┤
│ Lưới thẻ 4 tuyến (cuộn mượt) │ Khung Chi Tiết Nhân Vật Đang Chọn           │
│ ┌──────────┐  ┌──────────┐   │ ┌────────────┐ Tên Việt · 汉字 · Pinyin     │
│ │ Chân dung│  │ Chân dung│   │ │ Chân dung  │ Tuổi · Chức danh · Nhãn Hồi  │
│ │ Tên·Tuổi │  │ Tên·Tuổi │   │ │ (phóng to) │                              │
│ │ Chức danh│  │ Chức danh│   │ └────────────┘ Vai trò HSK 1–2 vs HSK 3–6   │
│ │ Nhãn Hồi │  │ Nhãn Hồi │   │ ┌─────────────────────────────────────────┐ │
│ └──────────┘  └──────────┘   │ │ Thoại mẫu (汉字 · Pinyin · Nghĩa Việt)  │ │
│                              │ │ [▶ Nghe phát âm zh-CN]                  │ │
│                              │ └─────────────────────────────────────────┘ │
└──────────────────────────────┴─────────────────────────────────────────────┘
```

### Luồng Tương Tác Chính
1. **Mở nhanh từ màn hình học:** Người học đang xem bất kỳ Hồi nào (ví dụ Hồi 6 hoặc Hồi 7 / HSK 2) bấm nút `Tuyến Nhân Vật (11)` ngay cạnh `Hồng Nhan` → cửa sổ *Thư Các Trường An* mở thẳng vào tab **Nhân Vật & Gia Phả Tuyến Phụ**.
2. **Đọc đoạn dẫn tổng quan (có nút Thu gọn/Mở rộng):** Đoạn văn ngắn gọn, giàu chất cổ phong Đại Đường giới thiệu toàn cảnh 4 tuyến nhân vật từ thư đồng 7 tuổi, tì nữ 9–15 tuổi, trưởng bối 66–70 tuổi, quan thượng cấp – chưởng quỹ phố thị đến các vai chuyên môn (thủ thư, tiểu nhị cao lớn vạm vỡ, lang y và nữ đối trọng). Người học có thể bấm nút thu gọn để dành tối đa không gian lướt thẻ trên iPad.
3. **Lọc theo Hồi hiện tại hoặc theo 4 tuyến:**
   - Bấm **"★ Nổi bật ở Hồi này"** để thấy ngay nhân vật liên quan trực tiếp đến hồi đang học (kèm nhãn nhận diện rõ ràng; nếu hồi hiện tại chỉ có dàn nhân vật chính thì hiển thị trạng thái gợi ý các nhân vật liên kết gần nhất và nút xem đủ 11 người).
   - Bấm từng nhóm trong 4 tuyến (*Thư Đồng & Tì Nữ*, *Trưởng Bối & Lão Quan*, *Đồng Nghiệp & Phố Thị*, *Chuyên Môn & Đối Trọng*) để thu hẹp nhanh.
4. **Xem chi tiết & nghe thoại mẫu:** Bấm bất kỳ thẻ nhân vật nào (hoặc bấm trực tiếp nút loa trên thẻ) để xem đầy đủ: Tên tiếng Việt + Hán tự/Pinyin gợi ý, Tuổi, Giới tính, Chức danh, Tính cách/Điểm nhấn tạo hình, so sánh **Vai trò HSK 1–2** vs **Vai trò HSK 3–6**, danh sách Hồi xuất hiện và **1 câu thoại mẫu tiếng Trung** (Hán tự – Pinyin – Nghĩa Việt) kèm nút phát âm `zh-CN` tự động hạ nhỏ nhạc nền. Bấm vào ảnh chân dung để phóng to toàn khung tương tự Hồng Nhan Các.

### Ngôn Ngữ Thị Giác Cổ Phong
- **Bảng màu đồng nhất hệ thống:** Nền giấy tuyên chỉ ấm (`#FAF3E3` / `#FFFDF8`), khung viền gấm vàng hổ phách (`#C88A2E` / `#D7A348`), điểm nhấn chu sa (`#992425` / `#A33325`) cho nút hành động chính và nhãn hồi nổi bật, ngọc bích (`#28664B` / `#2F5233`) cho Pinyin và trạng thái vai trò HSK 1–2, chữ mực đậm (`#1F120A`) bảo đảm độ tương phản cao (WCAG AA).
- **Kỷ luật thẻ & không gian (iPad & Desktop):** Phân tách thông tin bằng khoảng trắng và đường kẻ mảnh (`hairline`), không lạm dụng viền dày bên trái hay chồng chéo nhiều nhãn trang trí; toàn bộ nút lọc và tab hiển thị một dòng gọn gàng (`whitespace-nowrap`), lưới thẻ tự co giãn `1 cột (mobile) → 2 cột (iPad/desktop)` song song với bảng chi tiết dính (`sticky`) bên phải trên màn hình rộng.

---

## 3. Phân Vai Cố Định 11 Nhân Vật & Liên Kết Hồi

| Tuyến Nhân Vật | Nhân Vật (Tuổi · Giới) | Chức Danh & Hán Tự Gợi Ý | Dấu Ấn Hồi Nổi Bật |
| :--- | :--- | :--- | :--- |
| **1. Thư Đồng & Tì Nữ** | **Lâm An Nhược** (15 · Nữ) | Thư lại tập sự / Tì nữ thân cận (`林安若 · Lín Ānruò`) | Hồi 2, 4, 5, 6 (sổ mục, đối chiếu chứng từ) |
| **1. Thư Đồng & Tì Nữ** | **Lâm Tú Anh** (9 · Nữ) | Tì nữ lanh lợi / Người đưa tin (`林秀英 · Lín Xiùyīng`) | **Hồi 7 (mở đầu HSK 2)**, Hồi 5, 11 (chạy tin ngõ chợ) |
| **1. Thư Đồng & Tì Nữ** | **Lâm Tuấn Minh** (7 · Nam) | Thư đồng hiếu kỳ (`林俊明 · Lín Jùnmíng`) | Hồi 1, 3, 4 (hỏi đồ vật, số lượng, chạm điểm mấu chốt) |
| **2. Trưởng Bối & Lão Quan** | **Lâm Văn Tuân** (70 · Nam) | Lão quan trí sĩ / Tiền bối điển cố (`林文荀 · Lín Wénxún`) | Hồi 4, 8, 12 & HSK 3–6 (quy chế, niên lịch, điển tích) |
| **2. Trưởng Bối & Lão Quan** | **Trình Minh Hà** (66 · Nữ) | Lão phu nhân / Am tường nếp nhà (`程明霞 · Chéng Míngxiá`) | Hồi 3, 8, 10 (gia phong, ẩm thực, lễ nghi tiếp khách) |
| **3. Đồng Nghiệp & Phố Thị** | **Ngụy Đồng Trọng** (46 · Nam) | Quan thượng cấp / Tán sự (`魏同仲 · Wèi Tóngzhòng`) | Hồi 2, 6, 12 & HSK 2 (giao công vụ, thử thách thăng phẩm) |
| **3. Đồng Nghiệp & Phố Thị** | **Trình Vân Lăng** (46 · Nữ) | Chị đại phố thị / Chưởng quỹ (`程云凌 · Chéng Yúnlíng`) | Hồi 5, 11 & HSK 2 (tin tức ngầm, tửu điếm Tây Thị) |
| **4. Chuyên Môn & Đối Trọng** | **Trình Nhật Linh** (41 · Nam) | Thủ thư / Quản khố (`程日灵 · Chéng Rìlíng`) | **Hồi 6**, Hồi 5, HSK 2 (chìa khóa & hồ sơ kho lưu trữ) |
| **4. Chuyên Môn & Đối Trọng** | **Trương Phương Hà** (38 · Nam) | Tiểu nhị cao lớn, to béo vạm vỡ (`张芳河 · Zhāng Fānghé`) | **Hồi 7 (mở đầu HSK 2)**, Hồi 8, 13 (đón khách, bưng trà) |
| **4. Chuyên Môn & Đối Trọng** | **Ngụy Hồng Linh** (40 · Nam) | Lang y / Thầy thuốc (`魏鸿灵 · Wèi Hónglíng`) | Hồi 9, 10 & HSK 2–6 (bắt mạch, giám định dược tính/vết mực) |
| **4. Chuyên Môn & Đối Trọng** | **Hồ Hồng Nhung** (38 · Nữ) | Nhân vật đối trọng (`胡红绒 · Hú Hóngróng`) | Hồi 11, 12 & HSK 2–6 (nghi vấn, mưu kế, đấu trí) |

*(Ghi chú: 100% ảnh chân dung sử dụng trực tiếp 11 tệp ảnh cổ trang chất lượng cao bạn vừa tải lên — bao gồm tạo hình cổ trang thuần Đường không đeo kính cho Trình Nhật Linh và Ngụy Hồng Linh, tạo hình vạm vỡ thân thiện cho Trương Phương Hà, và tạo hình sắc sảo quyến rũ cho Hồ Hồng Nhung.)*

---

## 4. Kiến Trúc Dữ Liệu & Tương Tác *(Tham Chiếu Kỹ Thuật)*

### Sơ Đồ Luồng Dữ Liệu & Thành Phần

```text
┌──────────────────────────────────────────────────────────┐
│  Kho Dữ Liệu Tuyến Nhân Vật Phụ (11 nhân vật, 4 tuyến)   │
│  • Metadata cố định (tên, tuổi, chức danh, ảnh cục bộ)   │
│  • Vai trò HSK 1–2 & HSK 3–6 + Thoại mẫu zh-CN           │
│  • Hàm lọc thuần: theo Tuyến, theo Hồi đang học          │
└──────────────────────────┬───────────────────────────────┘
                           │
         ┌─────────────────┴──────────────────┐
         ▼                                    ▼
┌──────────────────────┐           ┌────────────────────────────────┐
│ Thanh Tiện Ích Màn   │  onClick  │ Ngăn Kéo Thư Các Trường An     │
│ Chính (1 nút gọn     ├──────────►│ Tab mới: "Tuyến Nhân Vật (11)" │
│ cạnh nút Hồng Nhan)  │           │ • Khối giới thiệu (Thu gọn/Mở) │
└──────────────────────┘           │ • Bộ lọc Hồi hiện tại & 4 tuyến│
                                   │ • Lưới 11 thẻ + Bảng chi tiết  │
                                   │ • Lightbox phóng to chân dung  │
                                   │ • Phát âm zh-CN (ducking BGM)  │
                                   └────────────────────────────────┘
```

### Quản Lý Trạng Thái & Kiểm Chứng
- **Trạng thái tương tác trong tab nhân vật phụ:**
  - `introExpanded` (mở rộng/thu gọn đoạn văn giới thiệu tổng quan).
  - `selectedGroup` (`'all'` hoặc 1 trong 4 tuyến nhân vật).
  - `onlyCurrentEpisode` (bật/tắt lọc nhanh chỉ hiện các nhân vật gắn với Hồi đang mở trên màn hình học chính).
  - `selectedCharacterId` (đồng bộ thẻ đang chọn với bảng chi tiết; tự động ưu tiên chọn nhân vật nổi bật của Hồi hiện tại khi mở tab).
  - `speakingCharacterId` (phản hồi nút loa ngay lập tức khi phát câu thoại mẫu `zh-CN` với đúng tốc độ `0.75x / 1.0x` hiện tại).
- **Kiểm chứng tự động:** Bổ sung unit test xác nhận đủ 11 nhân vật, đúng tên 3 chữ, đúng tuổi, đủ 4 tuyến, đủ ảnh cục bộ, câu thoại mẫu và logic lọc chính xác cho Hồi 6 (**Trình Nhật Linh**) và Hồi 7 / HSK 2 (**Trương Phương Hà**, **Lâm Tú Anh**).
