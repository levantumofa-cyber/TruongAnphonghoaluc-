/**
 * TRƯỜNG AN PHONG HOA LỤC — BỘ PHỦ KÍN 100% HSK 2 (150 TỪ CHUẨN + 4 KỸ NĂNG)
 * Kiến trúc thống nhất 12 Hồi × 6 Cảnh (72 cảnh · 150 từ HSK 2 chuẩn, 0 trùng lặp với 150 từ HSK 1):
 * - Quyển Thượng (Hồi 1–6): 13 từ × 6 Hồi = 78 từ HSK 2
 * - Quyển Hạ (Hồi 7–12): 12 từ × 6 Hồi = 72 từ HSK 2
 * Tổng cộng: Đúng 150/150 từ HSK 2 độc nhất.
 */

import type { Hsk1FourSkillPack, Hsk1MasterWord } from './hsk1Complete150Data';

export const HSK2_HOI_WORD_GROUPS: Record<number, Hsk1MasterWord[]> = {
  // HỒI 1 (13 từ — Quyển Thượng): Mật Chiếu Ngân Khố · Trợ từ động thái 着 / 过 & Điều tra
  1: [
    { hanzi: '已经', pinyin: 'yǐjīng', meaning: 'Đã, rồi', tip: 'Phó từ đứng trước động từ, thường phối hợp 了 cuối câu: 我已经看了密诏。', tier: 'story', topic: 'Mật chiếu & Trợ từ động thái', hoi: 1 },
    { hanzi: '正在', pinyin: 'zhèngzài', meaning: 'Đang (tiếp diễn)', tip: '正在 + V (+ 呢) diễn tả hành động đang xảy ra ngay lúc nói.', tier: 'story', topic: 'Mật chiếu & Trợ từ động thái', hoi: 1 },
    { hanzi: '着', pinyin: 'zhe', meaning: 'Đang (duy trì trạng thái)', tip: 'V + 着 mô tả trạng thái kéo dài: 门开着 (cửa đang mở), 桌上放着印。', tier: 'story', topic: 'Mật chiếu & Trợ từ động thái', hoi: 1 },
    { hanzi: '过', pinyin: 'guo', meaning: 'Từng, đã qua (kinh nghiệm)', tip: 'V + 过 chỉ trải nghiệm quá khứ; phủ định dùng 没 + V + 过 (giữ 过!).', tier: 'story', topic: 'Mật chiếu & Trợ từ động thái', hoi: 1 },
    { hanzi: '门', pinyin: 'mén', meaning: 'Cánh cửa, cổng', tip: '银库的门开着 (Cửa ngân khố đang để mở).', tier: 'story', topic: 'Hiện trường Ngân khố', hoi: 1 },
    { hanzi: '房间', pinyin: 'fángjiān', meaning: 'Căn phòng', tip: '这个房间里少了一箱银子 (Trong căn phòng này thiếu một rương bạc).', tier: 'story', topic: 'Hiện trường Ngân khố', hoi: 1 },
    { hanzi: '找', pinyin: 'zhǎo', meaning: 'Tìm kiếm', tip: 'Bộ thủ tay (扌) + qua (戈): 我们去找线索！', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '知道', pinyin: 'zhīdào', meaning: 'Biết, nắm rõ', tip: 'Khác 会 (biết kỹ năng), 知道 chỉ biết thông tin/sự việc.', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '告诉', pinyin: 'gàosu', meaning: 'Nói cho biết, báo lại', tip: '告诉 + Người + Sự việc: 请告诉我实话！', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '事情', pinyin: 'shìqing', meaning: 'Sự việc, công chuyện', tip: '这件事情很重要 (Sự việc này rất quan trọng).', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '问题', pinyin: 'wèntí', meaning: 'Vấn đề, câu hỏi, nghi vấn', tip: '账本上有问题！(Trên sổ sách có vấn đề!).', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '意思', pinyin: 'yìsi', meaning: 'Ý nghĩa, ý tứ', tip: '这个印章是什么意思？(Dấu ấn này có ý nghĩa gì?).', tier: 'story', topic: 'Điều tra & Đối thoại', hoi: 1 },
    { hanzi: '问', pinyin: 'wèn', meaning: 'Hỏi, tra hỏi', tip: 'Bộ môn (门) + khẩu (口): miệng ghé cửa hỏi thăm.', tier: 'coverage', topic: 'Điều tra & Đối thoại', hoi: 1 },
  ],

  // HỒI 2 (13 từ — Quyển Thượng): Thương Hội Tây Thị · Giờ xuất bạc 就 / 才 & Nhịp công vụ
  2: [
    { hanzi: '就', pinyin: 'jiù', meaning: 'Đã, liền (sớm/nhanh)', tip: 'Thời gian + 就 + V + 了 biểu thị sự việc xảy ra sớm hoặc nhanh hơn dự kiến.', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '才', pinyin: 'cái', meaning: 'Mới (muộn/chậm)', tip: 'Thời gian + 才 + V biểu thị muộn/khó — KHÔNG dùng 了 ở cuối câu!', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '早上', pinyin: 'zǎoshang', meaning: 'Buổi sáng sớm', tip: '早上七点就出发了 (Sáng sớm 7 giờ đã xuất phát rồi).', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '晚上', pinyin: 'wǎnshang', meaning: 'Buổi tối', tip: '晚上西市灯火通明 (Buổi tối Tây Thị đèn hoa rực sáng).', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '时间', pinyin: 'shíjiān', meaning: 'Thời gian', tip: '时间不够了 (Thời gian không còn đủ nữa).', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '小时', pinyin: 'xiǎoshí', meaning: 'Tiếng đồng hồ, giờ', tip: 'Dùng đo khoảng thời gian (khác 点 chỉ mốc giờ): 三个小时 (3 tiếng).', tier: 'story', topic: 'Thời gian & Sắc thái 就/才', hoi: 1 },
    { hanzi: '慢', pinyin: 'màn', meaning: 'Chậm, chậm rãi', tip: 'Trái nghĩa với 快: 这辆银车走得很慢.', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '快', pinyin: 'kuài', meaning: 'Nhanh, mau', tip: '快去看看！(Mau đi xem thử!).', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '忙', pinyin: 'máng', meaning: 'Bận rộn', tip: '西市商会今天很忙 (Thương hội Tây Thị hôm nay rất bận).', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '累', pinyin: 'lèi', meaning: 'Mệt mỏi', tip: '账房先生看起来很累 (Thư lại kho bạc trông rất mệt).', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '准备', pinyin: 'zhǔnbèi', meaning: 'Chuẩn bị', tip: '我们准备好了！(Chúng ta đã chuẩn bị sẵn sàng!).', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '开始', pinyin: 'kāishǐ', meaning: 'Bắt đầu', tip: '现在开始查账！(Bây giờ bắt đầu kiểm sổ!).', tier: 'story', topic: 'Trạng thái công vụ', hoi: 1 },
    { hanzi: '完', pinyin: 'wán', meaning: 'Xong, hết (bổ ngữ kết quả)', tip: 'Đặt sau động từ: 查完账 (kiểm xong sổ), 看完 (xem xong).', tier: 'coverage', topic: 'Trạng thái công vụ', hoi: 1 },
  ],

  // HỒI 3 (13 từ — Quyển Thượng): Thỏi Bạc Đánh Tráo · So sánh 比/更/最/一样
  3: [
    { hanzi: '比', pinyin: 'bǐ', meaning: 'So với (so sánh hơn)', tip: 'A 比 B + Adj (cấm dùng 很 trước Adj trong câu chữ 比!).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '更', pinyin: 'gèng', meaning: 'Càng, hơn nữa', tip: 'Đặt trước tính từ trong câu 比: 这块银子更重.', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '最', pinyin: 'zuì', meaning: 'Nhất (bậc cao nhất)', tip: '最 + Adj: 最重要 (quan trọng nhất), 最清楚 (rõ nhất).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '一样', pinyin: 'yíyàng', meaning: 'Giống nhau, như nhau', tip: 'A 跟 B 一样: 外面跟真的一样 (Bên ngoài giống hệt đồ thật).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '贵', pinyin: 'guì', meaning: 'Đắt, quý giá', tip: '真银比铅贵得多 (Bạc thật đắt hơn chì rất nhiều).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '便宜', pinyin: 'piányi', meaning: 'Rẻ', tip: 'Đọc là piányi (không đọc biànyí trong nghĩa rẻ).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '卖', pinyin: 'mài', meaning: 'Bán', tip: 'Chữ 卖 (bán) có chữ 十 (mười) trên đầu chữ 买 (mua).', tier: 'story', topic: 'Giao thương Tây Thị', hoi: 1 },
    { hanzi: '新', pinyin: 'xīn', meaning: 'Mới', tip: 'Trái nghĩa 旧: 这批新银子有问题.', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '真', pinyin: 'zhēn', meaning: 'Thật, chân thật', tip: '真银 (bạc thật), 真奇怪 (thật kỳ lạ).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '错', pinyin: 'cuò', meaning: 'Sai, nhầm lẫn', tip: '账本上的数字错了 (Con số trên sổ sách bị sai rồi).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '对', pinyin: 'duì', meaning: 'Đúng / đối với', tip: '你说得对！(Ngài nói đúng lắm!).', tier: 'story', topic: 'So sánh & Thẩm định', hoi: 1 },
    { hanzi: '觉得', pinyin: 'juéde', meaning: 'Cảm thấy, cho rằng', tip: '我觉得这事不简单 (Ta cảm thấy chuyện này không đơn giản).', tier: 'story', topic: 'Nhận định phá án', hoi: 1 },
    { hanzi: '还', pinyin: 'hái', meaning: 'Vẫn, còn', tip: '这里还有别的线索 (Ở đây vẫn còn manh mối khác).', tier: 'coverage', topic: 'Nhận định phá án', hoi: 1 },
  ],

  // HỒI 4 (13 từ — Quyển Thượng): Y Quán Dược Phòng · Sức khỏe & Bổ ngữ trạng thái 得
  4: [
    { hanzi: '得', pinyin: 'de', meaning: 'Trợ từ bổ ngữ trạng thái', tip: 'V + 得 + 很 + Adj: 查得很清楚 (tra rất rõ ràng).', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '药', pinyin: 'yào', meaning: 'Thuốc, dược phẩm', tip: 'Tiếng Trung nói 吃药 (uống thuốc), không nói 喝药.', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '生病', pinyin: 'shēngbìng', meaning: 'Bị ốm, mắc bệnh', tip: 'Động từ ly hợp: 他生病了 (Huynh ấy bị ốm rồi).', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '身体', pinyin: 'shēntǐ', meaning: 'Sức khỏe, thân thể', tip: '身体最重要 (Sức khỏe là quan trọng nhất).', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '休息', pinyin: 'xiūxi', meaning: 'Nghỉ ngơi', tip: 'Bộ nhân (亻) tựa gốc cây (木) là 休 (nghỉ).', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '眼睛', pinyin: 'yǎnjing', meaning: 'Đôi mắt', tip: 'Hai chữ đều có bộ mục (目): 眼睛很亮.', tier: 'story', topic: 'Bổ ngữ 得 & Y quán', hoi: 1 },
    { hanzi: '笑', pinyin: 'xiào', meaning: 'Cười, mỉm cười', tip: '叶姑娘微微一笑 (Diệp cô nương khẽ mỉm cười).', tier: 'story', topic: 'Cảm xúc & Quan tâm', hoi: 1 },
    { hanzi: '希望', pinyin: 'xīwàng', meaning: 'Hy vọng, mong ước', tip: '我希望你平安 (Thiếp hy vọng ngài bình an).', tier: 'story', topic: 'Cảm xúc & Quan tâm', hoi: 1 },
    { hanzi: '帮助', pinyin: 'bāngzhù', meaning: 'Giúp đỡ, tương trợ', tip: '谢谢你的帮助！(Cảm ơn sự giúp đỡ của nàng!).', tier: 'story', topic: 'Cảm xúc & Quan tâm', hoi: 1 },
    { hanzi: '可能', pinyin: 'kěnéng', meaning: 'Có thể, có lẽ', tip: '这可能是宫里的奇毒 (Đây có lẽ là kỳ độc trong cung).', tier: 'story', topic: 'Suy luận & Yêu cầu', hoi: 1 },
    { hanzi: '要', pinyin: 'yào', meaning: 'Cần, phải, muốn', tip: '你要按时吃药 (Ngài phải uống thuốc đúng giờ).', tier: 'story', topic: 'Suy luận & Yêu cầu', hoi: 1 },
    { hanzi: '让', pinyin: 'ràng', meaning: 'Để, khiến, bảo', tip: 'Câu kiêm ngữ: 让我看看这块玉佩 (Để thiếp xem miếng ngọc bội này).', tier: 'story', topic: 'Suy luận & Yêu cầu', hoi: 1 },
    { hanzi: '给', pinyin: 'gěi', meaning: 'Cho, đưa cho', tip: '给我一杯热茶 (Đưa cho ta một chén trà nóng).', tier: 'coverage', topic: 'Suy luận & Yêu cầu', hoi: 1 },
  ],

  // HỒI 5 (13 từ — Quyển Thượng): Gia Tộc & Phục Sức · Thân tộc & Ngũ sắc
  5: [
    { hanzi: '丈夫', pinyin: 'zhàngfu', meaning: 'Chồng, phu quân', tip: '夫 đọc thanh nhẹ trong giao tiếp hiện đại.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '妻子', pinyin: 'qīzi', meaning: 'Vợ, phu nhân', tip: 'Cặp đối ứng trang trọng với 丈夫.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '哥哥', pinyin: 'gēge', meaning: 'Anh trai', tip: 'Âm thứ hai thanh nhẹ.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '姐姐', pinyin: 'jiějie', meaning: 'Chị gái', tip: 'Bộ nữ (女) bên trái.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '弟弟', pinyin: 'dìdi', meaning: 'Em trai', tip: 'Thanh 4 + thanh nhẹ.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '妹妹', pinyin: 'mèimei', meaning: 'Em gái', tip: 'Bộ nữ (女) + 未.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '孩子', pinyin: 'háizi', meaning: 'Trẻ con, con cái', tip: 'Dùng chung cho bé trai và bé gái.', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '姓', pinyin: 'xìng', meaning: 'Họ (tên họ)', tip: '您贵姓？我姓李。(Ngài quý danh họ gì? Ta họ Lý).', tier: 'story', topic: 'Gia tộc & Thân nhân', hoi: 1 },
    { hanzi: '穿', pinyin: 'chuān', meaning: 'Mặc (quần áo), đi (giày)', tip: '他穿着绿色官服 (Ngài ấy đang mặc quan phục xanh lục).', tier: 'story', topic: 'Phục sức & Màu sắc', hoi: 1 },
    { hanzi: '红', pinyin: 'hóng', meaning: 'Màu đỏ', tip: '红色的朱砂印 (Con dấu chu sa màu đỏ).', tier: 'story', topic: 'Phục sức & Màu sắc', hoi: 1 },
    { hanzi: '白', pinyin: 'bái', meaning: 'Màu trắng', tip: '白色的毒粉 (Lớp bột độc màu trắng).', tier: 'story', topic: 'Phục sức & Màu sắc', hoi: 1 },
    { hanzi: '黑', pinyin: 'hēi', meaning: 'Màu đen', tip: '黑衣人 (Hắc y nhân / kẻ mặc đồ đen).', tier: 'story', topic: 'Phục sức & Màu sắc', hoi: 1 },
    { hanzi: '颜色', pinyin: 'yánsè', meaning: 'Màu sắc', tip: '你喜欢什么颜色？(Cô nương thích màu sắc gì?).', tier: 'coverage', topic: 'Phục sức & Màu sắc', hoi: 1 },
  ],

  // HỒI 6 (13 từ — Quyển Thượng): Khảo Hạch Giữa Kỳ HSK 2 · Số lớn, Lượng từ & Đại từ
  6: [
    { hanzi: '两', pinyin: 'liǎng', meaning: 'Hai (trước lượng từ)', tip: 'Trước lượng từ luôn dùng 两 (không dùng 二): 两个小时, 两箱银子.', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '百', pinyin: 'bǎi', meaning: 'Một trăm (100)', tip: '三百两银子 (300 lượng bạc).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '千', pinyin: 'qiān', meaning: 'Một nghìn (1000)', tip: '两千两官银 (2000 lượng bạc công).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '第一', pinyin: 'dì-yī', meaning: 'Thứ nhất, hạng nhất', tip: '第 + Số tạo số thứ tự: 第一回 (Hồi thứ nhất).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '次', pinyin: 'cì', meaning: 'Lần, lượt (động lượng từ)', tip: '我去过两次西市 (Ta từng tới Tây Thị hai lần).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '件', pinyin: 'jiàn', meaning: 'Chiếc (áo), vụ (việc)', tip: '一件事 (một vụ việc), 一件衣服 (một chiếc áo).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '张', pinyin: 'zhāng', meaning: 'Tờ (giấy), chiếc (bàn)', tip: '一张地图 (một tấm bản đồ), 一张桌子 (một cái bàn).', tier: 'story', topic: 'Số lớn & Lượng từ', hoi: 1 },
    { hanzi: '每', pinyin: 'měi', meaning: 'Mỗi, mọi', tip: '每天 (mỗi ngày), 每个人 (mỗi người — thường đi với 都).', tier: 'story', topic: 'Đại từ & Mức độ', hoi: 1 },
    { hanzi: '大家', pinyin: 'dàjiā', meaning: 'Mọi người, cả nhà', tip: '大家辛苦了！(Mọi người vất vả rồi!).', tier: 'story', topic: 'Đại từ & Mức độ', hoi: 1 },
    { hanzi: '自己', pinyin: 'zìjǐ', meaning: 'Tự mình, bản thân', tip: '我自己去查 (Tự ta đi điều tra).', tier: 'story', topic: 'Đại từ & Mức độ', hoi: 1 },
    { hanzi: '别的', pinyin: 'biéde', meaning: 'Khác, cái khác', tip: '还有别的问题吗？(Còn vấn đề nào khác không?).', tier: 'story', topic: 'Đại từ & Mức độ', hoi: 1 },
    { hanzi: '非常', pinyin: 'fēicháng', meaning: 'Vô cùng, cực kỳ', tip: 'Mức độ cao hơn 很: 非常重要 (vô cùng quan trọng).', tier: 'story', topic: 'Đại từ & Mức độ', hoi: 1 },
    { hanzi: '考试', pinyin: 'kǎoshì', meaning: 'Kỳ thi, khảo hạch', tip: '期中考试 (Khảo hạch giữa kỳ HSK 2).', tier: 'coverage', topic: 'Khảo hạch Trường An', hoi: 1 },
  ],

  // HỒI 7 (12 từ — Quyển Hạ): Yến Tiệc Khúc Giang · Ẩm thực, Quà tặng & Lễ nghi
  7: [
    { hanzi: '好吃', pinyin: 'hǎochī', meaning: 'Ngon miệng', tip: '长安的点心真好吃！(Điểm tâm Trường An thật ngon!).', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '西瓜', pinyin: 'xīguā', meaning: 'Dưa hấu', tip: 'Tây qua — trái dưa từ Tây Vực tiến cống vào Trường An.', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '鸡蛋', pinyin: 'jīdàn', meaning: 'Trứng gà', tip: '鸡 (gà) + 蛋 (trứng).', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '牛奶', pinyin: 'niúnǎi', meaning: 'Sữa bò', tip: 'Thức uống quý từ thảo nguyên phương Bắc thời Đường.', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '咖啡', pinyin: 'kāfēi', meaning: 'Cà phê', tip: 'Từ phiên âm chuẩn HSK 2: 一杯咖啡.', tier: 'coverage', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '面条', pinyin: 'miàntiáo', meaning: 'Mì sợi', tip: '一碗长安汤面条 (Một bát mì nước Trường An).', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '鱼', pinyin: 'yú', meaning: 'Con cá', tip: 'Chữ tượng hình chú cá — món ngon bên hồ Khúc Giang.', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '羊肉', pinyin: 'yángròu', meaning: 'Thịt cừu', tip: 'Đặc sản Tây Thị: 羊肉泡馍 (Canh thịt cừu Trường An).', tier: 'story', topic: 'Ẩm thực & Yến tiệc', hoi: 2 },
    { hanzi: '服务员', pinyin: 'fúwùyuán', meaning: 'Người phục vụ, tiểu nhị', tip: 'Cách gọi lịch sự nhân viên quán ăn / tửu lầu.', tier: 'story', topic: 'Lễ nghi & Quà tặng', hoi: 2 },
    { hanzi: '送', pinyin: 'sòng', meaning: 'Tặng, tiễn, đưa đi', tip: '送你一块玉佩 (Tặng nàng một miếng ngọc bội).', tier: 'story', topic: 'Lễ nghi & Quà tặng', hoi: 2 },
    { hanzi: '欢迎', pinyin: 'huānyíng', meaning: 'Hoan nghênh, chào đón', tip: '欢迎光临！(Hoan nghênh quang lâm!).', tier: 'story', topic: 'Lễ nghi & Quà tặng', hoi: 2 },
    { hanzi: '您', pinyin: 'nín', meaning: 'Ngài, ông/bà (kính ngữ)', tip: 'Chữ 你 đặt trên bộ tâm (心): đặt đối phương trong lòng.', tier: 'story', topic: 'Lễ nghi & Quà tặng', hoi: 2 },
  ],

  // HỒI 8 (12 từ — Quyển Hạ): Ngõ Đêm Trường An · Thời tiết, Phương hướng & Khoảng cách 离
  8: [
    { hanzi: '下雪', pinyin: 'xiàxuě', meaning: 'Tuyết rơi', tip: '今晚下雪了 (Đêm nay tuyết rơi rồi).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '晴', pinyin: 'qíng', meaning: 'Nắng đẹp, quang đãng', tip: 'Bộ nhật (日) + 青: 晴天 (ngày nắng đẹp).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '阴', pinyin: 'yīn', meaning: 'Âm u, nhiều mây', tip: '阴天 (trời râm mát/âm u).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '离', pinyin: 'lí', meaning: 'Cách (khoảng cách)', tip: 'A 离 B 很近/很远: 密仓离这儿很近.', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '远', pinyin: 'yuǎn', meaning: 'Xa', tip: 'Trái nghĩa 近: 西市离府衙不远.', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '近', pinyin: 'jìn', meaning: 'Gần', tip: 'Bộ xước (辶) chỉ bước chân + 斤.', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '路', pinyin: 'lù', meaning: 'Con đường, lộ trình', tip: 'Bộ túc (足) chỉ bàn chân bước trên đường.', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '旁边', pinyin: 'pángbiān', meaning: 'Bên cạnh', tip: '银库旁边有一条小路 (Bên cạnh ngân khố có một con ngõ nhỏ).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '左边', pinyin: 'zuǒbiān', meaning: 'Bên trái', tip: '往左边走 (Đi về phía bên trái).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '右边', pinyin: 'yòubiān', meaning: 'Bên phải', tip: '右边是西市码头 (Bên phải là bến thuyền Tây Thị).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '外', pinyin: 'wài', meaning: 'Bên ngoài', tip: '城外 (ngoài thành), 门外 (ngoài cửa).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
    { hanzi: '进', pinyin: 'jìn', meaning: 'Bước vào, tiến vào', tip: '请进！(Mời vào!).', tier: 'story', topic: 'Thời tiết & Phương hướng', hoi: 2 },
  ],

  // HỒI 9 (12 từ — Quyển Hạ): Truy Tung Đường Bạc · Giao thông & Chuyển động
  9: [
    { hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', meaning: 'Xe buýt công cộng', tip: 'Phương tiện công cộng chuẩn HSK 2 (tương ứng xe dịch trạm cổ đại).', tier: 'coverage', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '船', pinyin: 'chuán', meaning: 'Thuyền, tàu thủy', tip: 'Bộ chu (舟): 坐船查运河银路 (Đi thuyền tra đường bạc kênh đào).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '机场', pinyin: 'jīchǎng', meaning: 'Sân bay', tip: '去机场接朋友 (Ra sân bay đón bạn).', tier: 'coverage', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '旅游', pinyin: 'lǚyóu', meaning: 'Du lịch, du ngoạn', tip: '来长安旅游 (Đến Trường An du ngoạn).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '出', pinyin: 'chū', meaning: 'Đi ra, xuất ra', tip: '出城 (ra khỏi thành), 出去 (đi ra ngoài).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '走', pinyin: 'zǒu', meaning: 'Đi bộ, rời đi', tip: '银车已经走了 (Xe bạc đã đi rồi).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '到', pinyin: 'dào', meaning: 'Đến, tới nơi', tip: '我们到了！(Chúng ta tới nơi rồi!).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '往', pinyin: 'wǎng', meaning: 'Hướng về phía', tip: '往 + Phương hướng + V: 往前走 (Đi về phía trước).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '长', pinyin: 'cháng', meaning: 'Dài', tip: '这条运河很长 (Con kênh này rất dài).', tier: 'story', topic: 'Mô tả & Khả năng', hoi: 2 },
    { hanzi: '高', pinyin: 'gāo', meaning: 'Cao', tip: '城墙很高 (Tường thành rất cao).', tier: 'story', topic: 'Mô tả & Khả năng', hoi: 2 },
    { hanzi: '从', pinyin: 'cóng', meaning: 'Từ (xuất phát điểm)', tip: '从 + A + 到 + B: 从府衙到西市 (Từ phủ nha đến Tây Thị).', tier: 'story', topic: 'Giao thông & Lộ trình', hoi: 2 },
    { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'Có thể (được phép)', tip: '我可以进去看看吗？(Ta có thể vào xem không?).', tier: 'story', topic: 'Mô tả & Khả năng', hoi: 2 },
  ],

  // HỒI 10 (12 từ — Quyển Hạ): Thao Trường Cấm Vệ · Rèn luyện & Sinh hoạt
  10: [
    { hanzi: '运动', pinyin: 'yùndòng', meaning: 'Vận động, thể thao', tip: '每天运动身体好 (Mỗi ngày vận động thân thể khỏe).', tier: 'story', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '跑步', pinyin: 'pǎobù', meaning: 'Chạy bộ', tip: '早上跑步 (Buổi sáng chạy bộ rèn thể lực).', tier: 'story', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '游泳', pinyin: 'yóuyǒng', meaning: 'Bơi lội', tip: 'Cả hai chữ đều có bộ thủy 3 chấm (氵).', tier: 'coverage', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '踢足球', pinyin: 'tī zúqiú', meaning: 'Đá bóng (xúc cúc Đại Đường)', tip: 'Xúc cúc (蹴鞠) cực thịnh thời Đường — đá bóng hiện đại là 踢足球!', tier: 'story', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '打篮球', pinyin: 'dǎ lánqiú', meaning: 'Chơi bóng rổ', tip: 'Dùng tay chơi bóng dùng 打 (đánh), dùng chân dùng 踢 (đá).', tier: 'coverage', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '跳舞', pinyin: 'tiàowǔ', meaning: 'Nhảy múa, khiêu vũ', tip: 'Động từ ly hợp: 跳一支舞 (múa một điệu).', tier: 'story', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '唱歌', pinyin: 'chànggē', meaning: 'Ca hát', tip: 'Động từ ly hợp: 唱一首歌 (hát một khúc ca).', tier: 'story', topic: 'Rèn luyện & Nghệ thuật', hoi: 2 },
    { hanzi: '起床', pinyin: 'qǐchuáng', meaning: 'Thức dậy, rời giường', tip: '早上六点起床 (Sáng 6 giờ thức dậy).', tier: 'story', topic: 'Sinh hoạt hằng ngày', hoi: 2 },
    { hanzi: '上班', pinyin: 'shàngbān', meaning: 'Đi làm, lên trực công vụ', tip: '去府衙上班 (Đến phủ nha làm việc).', tier: 'story', topic: 'Sinh hoạt hằng ngày', hoi: 2 },
    { hanzi: '洗', pinyin: 'xǐ', meaning: 'Rửa, giặt', tip: '洗手 (rửa tay), 洗衣服 (giặt quần áo).', tier: 'story', topic: 'Sinh hoạt hằng ngày', hoi: 2 },
    { hanzi: '玩', pinyin: 'wán', meaning: 'Chơi, thưởng ngoạn', tip: '玩得很快乐 (Chơi rất vui vẻ).', tier: 'story', topic: 'Sinh hoạt hằng ngày', hoi: 2 },
    { hanzi: '快乐', pinyin: 'kuàilè', meaning: 'Vui vẻ, hạnh phúc', tip: '生日快乐！(Chúc mừng sinh nhật!).', tier: 'story', topic: 'Sinh hoạt hằng ngày', hoi: 2 },
  ],

  // HỒI 11 (12 từ — Quyển Hạ): Đêm Tuyết Phục Kích · Câu phức 因为...所以 / 虽然...但是
  11: [
    { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'Bởi vì', tip: 'Luôn đi cặp 因为...，所以... (Vì... nên...).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'Cho nên, vì vậy', tip: 'Mệnh đề kết quả sau 因为.', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '虽然', pinyin: 'suīrán', meaning: 'Tuy rằng, mặc dù', tip: 'Luôn đi cặp 虽然...，但是... (Tuy... nhưng...).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '但是', pinyin: 'dànshì', meaning: 'Nhưng, nhưng mà', tip: 'Mệnh đề chuyển ngoặt sau 虽然.', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '别', pinyin: 'bié', meaning: 'Đừng (câu mệnh lệnh)', tip: '别动！(Đừng nhúc nhích!), 别担心 (Đừng lo lắng).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '再', pinyin: 'zài', meaning: 'Lại, thêm lần nữa (tương lai)', tip: '明天再去查 (Ngày mai lại đi tra tiếp).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '懂', pinyin: 'dǒng', meaning: 'Hiểu rõ, thông suốt', tip: '我听懂了！(Ta nghe hiểu rồi!).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '回答', pinyin: 'huídá', meaning: 'Trả lời, hồi đáp', tip: '请回答我的问题！(Hãy trả lời câu hỏi của ta!).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '介绍', pinyin: 'jièshào', meaning: 'Giới thiệu', tip: '我来介绍一下 (Để ta giới thiệu một chút).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '等', pinyin: 'děng', meaning: 'Đợi, chờ đợi', tip: '等一下！(Chờ một chút!).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '站', pinyin: 'zhàn', meaning: 'Đứng / trạm dừng', tip: '站住！(Đứng lại!).', tier: 'story', topic: 'Câu phức & Đấu trí', hoi: 2 },
    { hanzi: '教室', pinyin: 'jiàoshì', meaning: 'Phòng học, giảng đường', tip: '学生在教室里学习 (Học sinh học trong phòng học).', tier: 'coverage', topic: 'Học tập & Công vụ', hoi: 2 },
  ],

  // HỒI 12 (12 từ — Quyển Hạ): Phá Án Phủ Doãn & Sắc Phong Khâm Sai
  12: [
    { hanzi: '为什么', pinyin: 'wèishénme', meaning: 'Tại sao, vì sao', tip: 'Hỏi nguyên nhân, đáp bằng 因为...!', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '一起', pinyin: 'yìqǐ', meaning: 'Cùng nhau', tip: '我们一起去西行！(Chúng ta cùng nhau Tây hành!).', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '一下', pinyin: 'yíxià', meaning: 'Một chút, một lát', tip: 'V + 一下 làm ngữ khí nhẹ nhàng: 看一下 (xem một chút).', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '也', pinyin: 'yě', meaning: 'Cũng', tip: 'Phó từ đứng trước động từ: 我也想去.', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '吧', pinyin: 'ba', meaning: 'Nhé, đi, nào (trợ từ ngữ khí)', tip: 'Cuối câu gợi ý hoặc suy đoán: 我们出发吧！', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '它', pinyin: 'tā', meaning: 'Nó (chỉ vật/động vật)', tip: 'Đại từ ngôi 3 chỉ đồ vật: 它是假银 (Nó là bạc giả).', tier: 'story', topic: 'Kết án & Sắc phong', hoi: 2 },
    { hanzi: '男', pinyin: 'nán', meaning: 'Nam, đàn ông', tip: 'Ruộng (田) + Sức lực (力) = Nam nhi.', tier: 'story', topic: 'Hồ sơ Nhân khẩu', hoi: 2 },
    { hanzi: '女', pinyin: 'nǚ', meaning: 'Nữ, phụ nữ', tip: '女将军 (Nữ tướng quân Mộ Dung Sương).', tier: 'story', topic: 'Hồ sơ Nhân khẩu', hoi: 2 },
    { hanzi: '日', pinyin: 'rì', meaning: 'Ngày (văn viết) / Mặt trời', tip: 'Văn viết công văn dùng 日 thay 号: 十月十五日.', tier: 'story', topic: 'Hồ sơ Nhân khẩu', hoi: 2 },
    { hanzi: '去年', pinyin: 'qùnián', meaning: 'Năm ngoái', tip: '去年冬天 (Mùa đông năm ngoái).', tier: 'story', topic: 'Hồ sơ Nhân khẩu', hoi: 2 },
    { hanzi: '生日', pinyin: 'shēngrì', meaning: 'Sinh nhật', tip: '祝你生日快乐！(Chúc sinh nhật vui vẻ!).', tier: 'story', topic: 'Tiệc mừng Khâm sai', hoi: 2 },
    { hanzi: '公司', pinyin: 'gōngsī', meaning: 'Công ty, thương hành', tip: 'Từ vựng giao thương hiện đại chuẩn HSK 2.', tier: 'coverage', topic: 'Giao thương hiện đại', hoi: 2 },
  ],
};

export const HSK2_ALL_150_WORDS: Hsk1MasterWord[] = [
  ...HSK2_HOI_WORD_GROUPS[1],
  ...HSK2_HOI_WORD_GROUPS[2],
  ...HSK2_HOI_WORD_GROUPS[3],
  ...HSK2_HOI_WORD_GROUPS[4],
  ...HSK2_HOI_WORD_GROUPS[5],
  ...HSK2_HOI_WORD_GROUPS[6],
  ...HSK2_HOI_WORD_GROUPS[7],
  ...HSK2_HOI_WORD_GROUPS[8],
  ...HSK2_HOI_WORD_GROUPS[9],
  ...HSK2_HOI_WORD_GROUPS[10],
  ...HSK2_HOI_WORD_GROUPS[11],
  ...HSK2_HOI_WORD_GROUPS[12],
];

export function getHsk2WordsForHoi12(hoi: number): Hsk1MasterWord[] {
  return HSK2_HOI_WORD_GROUPS[hoi] ?? HSK2_HOI_WORD_GROUPS[1];
}

export function getHsk2CoverageStats() {
  const unique = new Set(HSK2_ALL_150_WORDS.map((w) => w.hanzi));
  const half1 = [1, 2, 3, 4, 5, 6].reduce((acc, h) => acc + HSK2_HOI_WORD_GROUPS[h].length, 0);
  const half2 = [7, 8, 9, 10, 11, 12].reduce((acc, h) => acc + HSK2_HOI_WORD_GROUPS[h].length, 0);
  return {
    totalWords: HSK2_ALL_150_WORDS.length,
    uniqueWords: unique.size,
    half1Words: half1,
    half2Words: half2,
  };
}

export const HSK2_12HOI_FOUR_SKILL_PACKS: Record<number, Hsk1FourSkillPack> = {
  1: {
    hoi: 1,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 1/12 (Mật Chiếu Ngân Khố · Trợ từ 了 · 着 · 过)',
    coverageSummary:
      'Luyện trọn bộ 13 từ HSK 2 Hồi 1 cùng 3 trợ từ động thái cốt lõi 了 (hoàn thành), 着 (duy trì trạng thái), 过 (trải nghiệm quá khứ) qua hiện trường Ngân khố Trường An.',
    listening: [
      {
        id: 'hsk2-h1-l1',
        audioHanzi: '银库的门开着，桌子上放着一个红色的印章。',
        pinyin: 'Yínkù de mén kāi zhe, zhuōzi shàng fàng zhe yí gè hóngsè de yìnzhāng.',
        question: 'Nghe hiện trường Thẩm Thanh Loan báo cáo: trạng thái cửa ngân khố và trên bàn ra sao?',
        options: [
          'Cửa đang đóng kín, trên bàn không có gì',
          'Cửa đang để mở, trên bàn đang đặt một con dấu màu đỏ',
          'Cửa từng mở hôm qua nhưng đã khóa lại rồi',
        ],
        correctIndex: 1,
        explanation: '开着 (đang để mở) và 放着 (đang đặt) dùng trợ từ 着 mô tả trạng thái hiện tại đang duy trì.',
      },
      {
        id: 'hsk2-h1-l2',
        audioHanzi: '这种波浪莲花印，我以前从来没见过。',
        pinyin: 'Zhè zhǒng bōlàng liánhuā yìn, wǒ yǐqián cónglái méi jiàn guo.',
        question: 'Bùi Chiêu Ly nói gì về con dấu hoa sen sóng nước?',
        options: [
          'Nàng đã từng thấy con dấu này ở phủ nha',
          'Trước đây nàng chưa từng nhìn thấy loại dấu này bao giờ',
          'Con dấu này đang được đặt ở Tây Thị',
        ],
        correctIndex: 1,
        explanation: '没 + V + 过 (没见过) diễn tả "chưa từng trải nghiệm/nhìn thấy" trong quá khứ.',
      },
      {
        id: 'hsk2-h1-l3',
        audioHanzi: '我已经看过密诏了，今天我们去西市找苏明月。',
        pinyin: 'Wǒ yǐjīng kàn guo mìzhào le, jīntiān wǒmen qù Xīshì zhǎo Sū Míngyuè.',
        question: 'Lý Triêu Tu đã làm gì và dự định đi đâu hôm nay?',
        options: [
          'Chưa xem mật chiếu và ở lại phủ nha',
          'Đã xem mật chiếu rồi, hôm nay tới Tây Thị tìm Tô Minh Nguyệt',
          'Đang viết mật chiếu gửi ra biên ải',
        ],
        correctIndex: 1,
        explanation: '已经……了 biểu thị việc đã hoàn tất; 去西市找苏明月 là đi Tây Thị tìm Tô Minh Nguyệt.',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h1-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Báo cáo đã đọc xong mật chiếu Phủ Doãn với 已经……了',
        hanzi: '魏大人，我已经看了密诏，这件事情我马上就查！',
        pinyin: 'Wèi dàrén, wǒ yǐjīng kàn le mìzhào, zhè jiàn shìqing wǒ mǎshàng jiù chá!',
        vi: 'Ngụy đại nhân, ta đã đọc mật chiếu rồi, sự việc này ta lập tức điều tra ngay!',
        toneFocus: 'Đọc thanh nhẹ dứt khoát ở 了 (le) và thanh nhẹ ở 情 (shìqing).',
      },
      {
        id: 'hsk2-h1-s2',
        speaker: 'Thẩm Thanh Loan',
        context: 'Mô tả hiện trường bằng trợ từ trạng thái 着',
        hanzi: '门开着，房间里少了一箱银子，桌上放着假印！',
        pinyin: 'Mén kāi zhe, fángjiān lǐ shǎo le yì xiāng yínzi, zhuōshàng fàng zhe jiǎyìn!',
        vi: 'Cửa đang để mở, trong phòng thiếu một rương bạc, trên bàn đang đặt ấn giả!',
        toneFocus: 'Nhấn nhẹ trợ từ 着 (zhe) sát ngay sau 开 và 放.',
      },
      {
        id: 'hsk2-h1-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Hỏi & phủ định kinh nghiệm với 过 / 没……过',
        hanzi: '你去过西市银号吗？这种朱砂印我以前没见过。',
        pinyin: 'Nǐ qù guo Xīshì yínhào ma? Zhè zhǒng zhūshā yìn wǒ yǐqián méi jiàn guo.',
        vi: 'Huynh từng tới ngân hiệu Tây Thị chưa? Loại ấn chu sa này trước đây thiếp chưa từng thấy.',
        toneFocus: 'Giữ nguyên thanh nhẹ 过 (guo) trong cả câu hỏi 去过 và phủ định 没见过.',
      },
    ],
    reading: {
      title: 'Hồ Sơ Mật Chiếu Ngân Khố Trường An (Đọc hiểu HSK 2 · Hồi 1)',
      hanziPassage:
        '新年刚过，七品判官李兆修收到了府尹魏同仲的金色密诏。银库房间里的门开着，蜡封已经破了，箱子里少了一箱官银，桌子上只放着一个奇怪的红色印章。裴昭离仔细看了看，告诉大家：“这种波浪莲花印，我在府衙从来没见过，它是什么意思呢？”沈清鸾想起西市商会的铜牌，大家马上知道问题出在西市！傍晚，李兆修告诉慕容霜帮忙守城，然后一起去西市找苏明月查明真相。',
      pinyinPassage:
        'Xīnnián gāng guò, qīpǐn pànguān Lǐ Zhàoxiū shōudào le fǔyǐn Wèi Tóngzhòng de jīnsè mìzhào. Yínkù fángjiān lǐ de mén kāi zhe, làfēng yǐjīng pò le, xiāngzi lǐ shǎo le yì xiāng guānyín, zhuōzi shàng zhǐ fàng zhe yí gè qíguài de hóngsè yìnzhāng. Péi Zhāolí zǐxì kàn le kàn, gàosu dàjiā: "Zhè zhǒng bōlàng liánhuā yìn, wǒ zài fǔyá cónglái méi jiàn guo, tā shì shénme yìsi ne?" Shěn Qīngluán xiǎngqǐ Xīshì shānghuì de tóngpái, dàjiā mǎshàng zhīdào wèntí chū zài Xīshì! Bàngwǎn, Lǐ Zhàoxiū gàosu Mùróng Shuāng bāngmáng shǒuchéng, ránhòu yìqǐ qù Xīshì zhǎo Sū Míngyuè chámíng zhēnxiàng.',
      viTranslation:
        'Năm mới vừa qua, Thất phẩm Phán quan Lý Triêu Tu nhận được mật chiếu hoàng kim của Phủ Doãn Ngụy Đồng Trọng. Cửa gian phòng ngân khố đang để mở, dấu niêm phong sáp đã bị vỡ, trong rương thiếu mất một rương bạc công, trên bàn chỉ đang đặt một con dấu màu đỏ kỳ lạ. Bùi Chiêu Ly xem xét kỹ lưỡng rồi nói với mọi người: "Loại dấu hoa sen sóng nước này, ta chưa từng thấy bao giờ ở phủ nha, nó có ý nghĩa gì nhỉ?" Thẩm Thanh Loan nhớ tới đồng bài thương hội Tây Thị, cả nhóm lập tức biết vấn đề xuất phát từ Tây Thị! Chập tối, Lý Triêu Tu báo cho Mộ Dung Sương hỗ trợ tuần thành, rồi cùng nhau tới Tây Thị tìm Tô Minh Nguyệt làm rõ chân tướng.',
      questions: [
        {
          id: 'hsk2-h1-r1',
          prompt: 'Khi Lý Triêu Tu vào phòng ngân khố, trên bàn đang đặt thứ gì?',
          options: [
            'Một rương đầy bạc thật',
            'Một con dấu màu đỏ kỳ lạ (红色的印章)',
            'Một chiếc đồng bài của Tây Thị',
          ],
          correctIndex: 1,
          explanation: '桌子上只放着一个奇怪的红色印章 (Trên bàn chỉ đang đặt một con dấu màu đỏ kỳ lạ).',
        },
        {
          id: 'hsk2-h1-r2',
          prompt: 'Vì sao cả nhóm biết vấn đề liên quan đến Tây Thị?',
          options: [
            'Vì Thẩm Thanh Loan nhớ hoa văn giống đồng bài thương hội Tây Thị',
            'Vì lính gác thú nhận đã bán bạc ở Tây Thị',
            'Vì mật chiếu ghi rõ tên Tô Minh Nguyệt',
          ],
          correctIndex: 0,
          explanation: '沈清鸾想起西市商会的铜牌，大家马上知道问题出在西市！',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h1-w1',
        promptVi: 'Ghép câu: "Cửa căn phòng này đang để mở."',
        targetHanzi: '这个房间的门开着。',
        pinyin: 'Zhège fángjiān de mén kāi zhe.',
        tokens: ['这个', '房间的', '门', '开着。'],
        focusChars: ['房', '门', '着'],
      },
      {
        id: 'hsk2-h1-w2',
        promptVi: 'Ghép câu: "Ta chưa từng thấy qua con dấu này."',
        targetHanzi: '我没见过这个印章。',
        pinyin: 'Wǒ méi jiàn guo zhège yìnzhāng.',
        tokens: ['我', '没见过', '这个', '印章。'],
        focusChars: ['过', '找', '问'],
      },
    ],
  },
  2: {
    hoi: 2,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 2/12 (Thương Hội Tây Thị · 就 vs 才 & 正在...呢)',
    coverageSummary:
      'Làm chủ 13 từ HSK 2 Hồi 2 cùng điểm ngữ pháp bẫy thi số 1 của HSK 2: phân biệt 就 (sớm/nhanh, có 了) ↔ 才 (muộn/chậm, KHÔNG 了) và thì tiếp diễn 正在……呢.',
    listening: [
      {
        id: 'hsk2-h2-l1',
        audioHanzi: '运银车早上七点就出发了，但是十点才到西市。',
        pinyin: 'Yùnyínchē zǎoshang qī diǎn jiù chūfā le, dànshì shí diǎn cái dào Xīshì.',
        question: 'Theo lời khai trên sổ sách, xe chở bạc xuất phát và tới Tây Thị lúc mấy giờ?',
        options: [
          'Xuất phát 10 giờ, 7 giờ tới',
          'Sáng sớm 7 giờ đã xuất phát (rất sớm), tận 10 giờ mới tới (rất muộn)',
          'Buổi tối 7 giờ xuất phát và 8 giờ tới',
        ],
        correctIndex: 1,
        explanation: '七点就出发了 (7 giờ đã xuất phát — sớm) đối lập hoàn toàn với 十点才到 (tận 10 giờ mới tới — muộn, không 了!).',
      },
      {
        id: 'hsk2-h2-l2',
        audioHanzi: '商会今天非常忙，工人们正在准备明天的银箱呢。',
        pinyin: 'Shānghuì jīntiān fēicháng máng, gōngrénmen zhèngzài zhǔnbèi míngtiān de yínxiāng ne.',
        question: 'Các nhân công tại thương hội hiện đang làm gì?',
        options: [
          'Đang nghỉ ngơi vì đã làm xong',
          'Đang chuẩn bị rương bạc cho ngày mai',
          'Đã về nhà ngủ từ sớm',
        ],
        correctIndex: 1,
        explanation: '正在 + 准备 + …… + 呢 diễn tả hành động đang diễn ra ngay tại thời điểm nói.',
      },
      {
        id: 'hsk2-h2-l3',
        audioHanzi: '平时走这条路只要一个小时，今天怎么走了三个小时？',
        pinyin: 'Píngshí zǒu zhè tiáo lù zhǐ yào yí gè xiǎoshí, jīntiān zěnme zǒu le sān gè xiǎoshí?',
        question: 'Thời gian vận chuyển hôm nay chênh lệch thế nào so với ngày thường?',
        options: [
          'Bình thường mất 1 tiếng, hôm nay mất tận 3 tiếng (lệch 2 tiếng khả nghi)',
          'Hôm nay đi nhanh hơn bình thường 2 tiếng',
          'Thời gian giống hệt ngày thường',
        ],
        correctIndex: 0,
        explanation: '平时一个小时 ↔ 今天三个小时 — khoảng thời gian trống 2 tiếng chính là lúc bạc bị đánh tráo!',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h2-s1',
        speaker: 'Tô Minh Nguyệt',
        context: 'Giới thiệu công việc đang làm bằng 正在……呢',
        hanzi: '李大人，我正在查西市的银两账本呢，今天商会特别忙！',
        pinyin: 'Lǐ dàrén, wǒ zhèngzài chá Xīshì de yínliǎng zhàngběn ne, jīntiān shānghuì tèbié máng!',
        vi: 'Lý đại nhân, thiếp đang kiểm sổ ngân lượng Tây Thị đây, hôm nay thương hội bận đặc biệt!',
        toneFocus: 'Giữ nhịp mượt mà cho 正在 (zhèngzài) và hạ giọng nhẹ nhàng ở trợ từ 呢 (ne).',
      },
      {
        id: 'hsk2-h2-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Chất vấn chênh lệch giờ xuất bạc bằng cặp 就……了 ↔ 才',
        hanzi: '银车早上七点就走了，怎么十点才到？中间三个小时去哪儿了？',
        pinyin: 'Yínchē zǎoshang qī diǎn jiù zǒu le, zěnme shí diǎn cái dào? Zhōngjiān sān gè xiǎoshí qù nǎr le?',
        vi: 'Xe bạc sáng sớm 7 giờ đã đi rồi, sao tận 10 giờ mới tới? Ba tiếng ở giữa đã đi đâu?',
        toneFocus: 'Nhấn mạnh đối lập 就 (jiù thanh 4) và 才 (cái thanh 2), tuyệt đối không thêm 了 sau 才到!',
      },
      {
        id: 'hsk2-h2-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Chốt hướng truy tra tiếp theo với 开始 & 准备',
        hanzi: '时间不多了，我们现在就开始去平准署查银锭吧！',
        pinyin: 'Shíjiān bù duō le, wǒmen xiànzài jiù kāishǐ qù Píngzhǔnshǔ chá yíndìng ba!',
        vi: 'Thời gian không còn nhiều nữa, bây giờ chúng ta bắt đầu sang Bình Chuẩn Thự kiểm tra thỏi bạc ngay thôi!',
        toneFocus: 'Phát âm tròn chữ 时间 (shíjiān) và 开始 (kāishǐ thanh 1 + thanh 3).',
      },
    ],
    reading: {
      title: 'Ba Canh Giờ Mất Tích Trên Đường Tây Thị (Đọc hiểu HSK 2 · Hồi 2)',
      hanziPassage:
        '西市商会每天都很忙。苏明月请李兆修和裴昭离进账房查账，书吏程云凌看起来很累。李兆修看完账本，马上发现时间不对：官银车早上七点就从府衙出发了，平时一个小时就能到，可今天十点才到西市，整整慢了两个小时！与此同时，沈清鸾在仓库看见工人们正在准备新箱子呢，她在车轮上发现了荷花渠的淤泥和碎红蜡。晚上，程云凌终于交出了一块铜牌——所有线索都指向平准署的大银秤！',
      pinyinPassage:
        'Xīshì shānghuì měitiān dōu hěn máng. Sū Míngyuè qǐng Lǐ Zhàoxiū hé Péi Zhāolí jìn zhàngfáng cházhàng, shūlì Chéng Yúnlíng kàn qǐlái hěn lèi. Lǐ Zhàoxiū kànwán zhàngběn, mǎshàng fāxiàn shíjiān bú duì: guānyínchē zǎoshang qī diǎn jiù cóng fǔyá chūfā le, píngshí yí gè xiǎoshí jiù néng dào, kě jīntiān shí diǎn cái dào Xīshì, zhěngzhěng màn le liǎng gè xiǎoshí! Yǔcǐ tóngshí, Shěn Qīngluán zài cāngkù kànjiàn gōngrénmen zhèngzài zhǔnbèi xīn xiāngzi ne, tā zài chēlún shàng fāxiàn le héhuāqú de yūní hé suì hónglà. Wǎnshang, Chéng Yúnlíng zhōngyú jiāochū le yí kuài tóngpái — suǒyǒu xiànsuǒ dōu zhǐxiàng Píngzhǔnshǔ de dàyínchèng!',
      viTranslation:
        'Thương hội Tây Thị mỗi ngày đều rất bận rộn. Tô Minh Nguyệt mời Lý Triêu Tu và Bùi Chiêu Ly vào phòng kế toán kiểm sổ, thư lại kho bạc Trình Vân Lăng trông rất mệt mỏi. Lý Triêu Tu xem xong sổ lập tức phát hiện thời gian không đúng: xe bạc công sáng sớm 7 giờ đã xuất phát từ phủ nha, bình thường 1 tiếng là tới được, thế nhưng hôm nay tận 10 giờ mới tới Tây Thị, chậm trọn hai tiếng đồng hồ! Cùng lúc đó, Thẩm Thanh Loan ở nhà kho thấy các nhân công đang chuẩn bị rương mới, nàng phát hiện trên vành bánh xe dính bùn kênh hoa sen và mảnh sáp đỏ vỡ. Buổi tối, Trình Vân Lăng cuối cùng giao ra một tấm đồng bài thông hành — mọi manh mối đều chỉ thẳng về chiếc cân bạc lớn tại Bình Chuẩn Thự!',
      questions: [
        {
          id: 'hsk2-h2-r1',
          prompt: 'Thẩm Thanh Loan phát hiện vật chứng nào trên vành bánh xe chở bạc?',
          options: [
            'Mảnh ngọc bội bị gãy',
            'Bùn kênh hoa sen và mảnh sáp niêm phong màu đỏ bị vỡ',
            'Một quyển sổ sách cũ',
          ],
          correctIndex: 1,
          explanation: '她在车轮上发现了荷花渠的淤泥和碎红蜡 (Bùn kênh hoa sen và mảnh sáp đỏ vỡ).',
        },
        {
          id: 'hsk2-h2-r2',
          prompt: 'Mọi manh mối cuối Hồi 2 dẫn cả nhóm tới địa điểm nào ở Hồi 3?',
          options: [
            'Thái Y Viện',
            'Bình Chuẩn Thự (平准署) — nơi cân giám định thỏi bạc',
            'Cổng Đông thành Trường An',
          ],
          correctIndex: 1,
          explanation: '所有线索都指向平准署的大银秤！(Bình Chuẩn Thự — mở màn Hồi 3 về cân so sánh 比!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h2-w1',
        promptVi: 'Ghép câu: "Xe bạc sáng sớm 7 giờ đã xuất phát rồi."',
        targetHanzi: '银车早上七点就出发了。',
        pinyin: 'Yínchē zǎoshang qī diǎn jiù chūfā le.',
        tokens: ['银车', '早上七点', '就', '出发了。'],
        focusChars: ['早', '就', '快'],
      },
      {
        id: 'hsk2-h2-w2',
        promptVi: 'Ghép câu: "Hôm nay tận 10 giờ mới tới Tây Thị." (nhớ: KHÔNG dùng 了!)',
        targetHanzi: '今天十点才到西市。',
        pinyin: 'Jīntiān shí diǎn cái dào Xīshì.',
        tokens: ['今天', '十点', '才', '到西市。'],
        focusChars: ['才', '慢', '时'],
      },
    ],
  },
  3: {
    hoi: 3,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 3/12 (Bình Chuẩn Thự · So Sánh 比 · 更 · 最 · 跟…一样)',
    coverageSummary:
      'Luyện trọn bộ 13 từ HSK 2 Hồi 3 (比, 更, 最, 一样, 贵, 便宜, 卖, 新, 真, 错, 对, 觉得, 还) cùng điểm ngữ pháp so sánh cốt lõi HSK 2: cấm dùng 很 trong câu chữ 比, tăng tiến với 更 và bậc nhất với 最.',
    listening: [
      {
        id: 'hsk2-h3-l1',
        audioHanzi: '这些新银子看起来跟真的一样，但是比真银轻一点儿。',
        pinyin: 'Zhèxiē xīn yínzi kàn qǐlái gēn zhēn de yíyàng, dànshì bǐ zhēnyín qīng yìdiǎnr.',
        question: 'Khi đặt thỏi bạc mới lên đại cân Bình Chuẩn Thự, kết quả giám định ra sao?',
        options: [
          'Nhìn khác hẳn bạc thật và nặng hơn rất nhiều',
          'Nhìn bề ngoài giống hệt bạc thật, nhưng nhẹ hơn bạc thật một chút',
          'Nặng bằng hệt bạc thật không có sai lệch',
        ],
        correctIndex: 1,
        explanation: '跟真的一样 (giống hệt đồ thật) + 比真银轻一点儿 (nhẹ hơn bạc thật một chút — không dùng 很!).',
      },
      {
        id: 'hsk2-h3-l2',
        audioHanzi: '真银比铅贵得多，有人用便宜的铅调包官银，再高价卖到西域！',
        pinyin: 'Zhēnyín bǐ qiān guì de duō, yǒu rén yòng piányi de qiān diàobāo guānyín, zài gāojià màidào Xīyù!',
        question: 'Kẻ gian đã trục lợi từ lô bạc giả bằng thủ đoạn nào?',
        options: [
          'Dùng chì rẻ tiền đánh tráo bạc thật rồi bán giá cao sang Tây Vực',
          'Mua bạc thật giá cao rồi đem tặng miễn phí cho dân',
          'Đổi thỏi bạc mới lấy đồ gốm sứ cũ',
        ],
        correctIndex: 0,
        explanation: '贵得多 (đắt hơn rất nhiều) ↔ 便宜 (rẻ) + 卖到西域 (bán sang Tây Vực).',
      },
      {
        id: 'hsk2-h3-l3',
        audioHanzi: '我觉得查清幕后主使比追回银子更重要，这包白粉叶青瑶最清楚。',
        pinyin: 'Wǒ juéde cháqīng mùhòu zhǔshǐ bǐ zhuīhuí yínzi gèng zhòngyào, zhè bāo báifěn Yè Qīngyáo zuì qīngchu.',
        question: 'Theo nhận định của cả nhóm, việc gì quan trọng hơn và ai rõ về gói bột trắng nhất?',
        options: [
          'Thu hồi bạc quan trọng hơn; Tào Mạnh Linh rõ về bột trắng nhất',
          'Tra rõ chủ mưu quan trọng hơn; thần y Diệp Thanh Dao rõ về bột trắng nhất',
          'Đóng cửa Bình Chuẩn Thự quan trọng hơn; Hồ Hồng Nhung rõ nhất',
        ],
        correctIndex: 1,
        explanation: '比……更重要 (càng quan trọng hơn) và 叶青瑶最清楚 (Diệp Thanh Dao rõ nhất).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h3-s1',
        speaker: 'Tô Minh Nguyệt',
        context: 'Dùng so sánh ngang bằng 跟……一样 mô tả bề ngoài thỏi bạc giả',
        hanzi: '这些新银子外面看起来跟真的一样，其实里面是便宜的铅！',
        pinyin: 'Zhèxiē xīn yínzi wàimiàn kàn qǐlái gēn zhēn de yíyàng, qíshí lǐmiàn shì piányi de qiān!',
        vi: 'Mấy thỏi bạc mới này bên ngoài nhìn giống hệt đồ thật, thực chất bên trong là chì rẻ tiền!',
        toneFocus: 'Đọc biến điệu 一样 thành yíyàng và chú ý 便宜 đọc là piányi (rẻ).',
      },
      {
        id: 'hsk2-h3-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Dùng câu chữ 比 (+ 一点儿 / 更) — tránh lỗi dùng 很',
        hanzi: '这块假银子比真银轻一点儿，查清主使比找银子更重要！',
        pinyin: 'Zhè kuài jiǎ yínzi bǐ zhēnyín qīng yìdiǎnr, cháqīng zhǔshǐ bǐ zhǎo yínzi gèng zhòngyào!',
        vi: 'Thỏi bạc giả này nhẹ hơn bạc thật một chút, tra rõ chủ mưu còn quan trọng hơn tìm bạc!',
        toneFocus: 'Nhấn rõ 比 (bǐ thanh 3) và 更 (gèng thanh 4), tuyệt đối không chèn 很.',
      },
      {
        id: 'hsk2-h3-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Dùng bậc nhất 最 + Tính từ và phó từ 还 dẫn sang Hồi 4',
        hanzi: '夹缝里还有奇怪的白粉，这种奇毒太医院的叶青瑶最清楚！',
        pinyin: 'Jiāfèng lǐ hái yǒu qíguài de báifěn, zhè zhǒng qídú Tàiyīyuàn de Yè Qīngyáo zuì qīngchu!',
        vi: 'Trong khe còn có thứ bột trắng kỳ lạ, loại kỳ độc này Diệp Thanh Dao ở Thái y viện rõ nhất!',
        toneFocus: 'Nhấn rõ 最 (zuì thanh 4) và thanh nhẹ ở 楚 (qīngchu).',
      },
    ],
    reading: {
      title: 'Đại Cân Bình Chuẩn Thự & Màn Đối Đầu Hồ Hồng Nhung (Đọc hiểu HSK 2 · Hồi 3)',
      hanziPassage:
        '来到平准署，库官打开了一箱新官银。苏明月拿起一块仔细看，觉得外面跟真的一样，但手感不对。放到大银秤上一比，这块新银果然比真银轻一点儿！李兆修把假银劈开，里面竟然是便宜的铅芯，夹缝里还藏着一层带着冷香的白粉。裴昭离查出账本也改错了，说查清幕后主使比追回银子更重要。这时，手持黑玉烟管的胡红绒从屏风后走出来，笑着反问谁对谁错。李兆修收好白粉，决定立刻去水榭药坊找最清楚奇毒的叶青瑶！',
      pinyinPassage:
        'Láidào Píngzhǔnshǔ, kùguān dǎkāi le yì xiāng xīn guānyín. Sū Míngyuè náqǐ yí kuài zǐxì kàn, juéde wàimiàn gēn zhēn de yíyàng, dàn shǒugǎn búduì. Fàngdào dàyínchèng shàng yì bǐ, zhè kuài xīnyín guǒrán bǐ zhēnyín qīng yìdiǎnr! Lǐ Zhàoxiū bǎ jiǎyín pīkāi, lǐmiàn jìngrán shì piányi de qiānxīn, jiāfèng lǐ hái cáng zhe yì céng dài zhe lěngxiāng de báifěn. Péi Zhāolí cháchū zhàngběn yě gǎicuò le, shuō cháqīng mùhòu zhǔshǐ bǐ zhuīhuí yínzi gèng zhòngyào. Zhè shí, shǒuchí hēiyù yānguǎn de Hú Hóngróng cóng píngfēng hòu zǒu chūlái, xiào zhe fǎnwèn shéi duì shéi cuò. Lǐ Zhàoxiū shōuhǎo báifěn, juédìng lìkè qù Shuǐxiè yàofáng zhǎo zuì qīngchu qídú de Yè Qīngyáo!',
      viTranslation:
        'Tới Bình Chuẩn Thự, quan kho mở ra một rương bạc công mới. Tô Minh Nguyệt nhấc một thỏi lên xem kỹ, cảm thấy bên ngoài giống hệt đồ thật nhưng cảm giác cầm tay không ổn. Đặt lên đại cân đồng so thử, thỏi bạc mới này quả nhiên nhẹ hơn bạc thật một chút! Lý Triêu Tu bổ đôi thỏi bạc giả, bên trong lại là lõi chì rẻ tiền, giữa khe đúc còn giấu một lớp bột trắng tỏa hương lạnh. Bùi Chiêu Ly tra ra sổ sách cũng bị sửa sai, nói rằng tra rõ kẻ chủ mưu đứng sau còn quan trọng hơn thu hồi bạc. Đúng lúc ấy, Hồ Hồng Nhung tay cầm tẩu ngọc đen bước ra từ sau bình phong, mỉm cười vặn hỏi ai đúng ai sai. Lý Triêu Tu gói kỹ mẫu bột trắng, quyết định lập tức tới Y quán Thủy Tạ tìm Diệp Thanh Dao — người rõ về kỳ độc nhất!',
      questions: [
        {
          id: 'hsk2-h3-r1',
          prompt: 'Khi bổ đôi thỏi bạc giả tại Bình Chuẩn Thự, bên trong lộ ra hai thứ gì?',
          options: [
            'Vàng ròng và tờ mật chiếu',
            'Lõi chì rẻ tiền (便宜的铅芯) và một lớp bột trắng tỏa hương lạnh (白粉)',
            'Đồng bài Tây Thị và mảnh sáp đỏ',
          ],
          correctIndex: 1,
          explanation: '里面竟然是便宜的铅芯，夹缝里还藏着一层带着冷香的白粉。',
        },
        {
          id: 'hsk2-h3-r2',
          prompt: 'Cuối Hồi 3, cả nhóm lập tức đi đâu và tìm ai để giám định lớp bột trắng?',
          options: [
            'Tới Y quán Thủy Tạ (水榭药坊) tìm thần y Diệp Thanh Dao (叶青瑶)',
            'Về lại Thương hội Tây Thị gặp Trình Vân Lăng',
            'Ra thao trường Cấm vệ tìm Mộ Dung Sương',
          ],
          correctIndex: 0,
          explanation: '决定立刻去水榭药坊找最清楚奇毒的叶青瑶！(Mở thẳng sang Hồi 4!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h3-w1',
        promptVi: 'Ghép câu: "Thỏi bạc giả này nhẹ hơn bạc thật một chút." (nhớ: KHÔNG dùng 很!)',
        targetHanzi: '这块假银比真银轻一点儿。',
        pinyin: 'Zhè kuài jiǎyín bǐ zhēnyín qīng yìdiǎnr.',
        tokens: ['这块假银', '比', '真银', '轻一点儿。'],
        focusChars: ['比', '真', '新'],
      },
      {
        id: 'hsk2-h3-w2',
        promptVi: 'Ghép câu: "Loại bột trắng này Diệp Thanh Dao là rõ nhất."',
        targetHanzi: '这种白粉叶青瑶最清楚。',
        pinyin: 'Zhè zhǒng báifěn Yè Qīngyáo zuì qīngchu.',
        tokens: ['这种白粉', '叶青瑶', '最', '清楚。'],
        focusChars: ['最', '更', '对'],
      },
    ],
  },

  4: {
    hoi: 4,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 4/12 (Y Quán Thủy Tạ · Bổ Ngữ 得, Lặp Động Từ & Y Tế 吃药)',
    coverageSummary:
      'Luyện trọn bộ 13 từ HSK 2 Hồi 4: bổ ngữ trạng thái 得, lặp động từ V + O + V + 得 + Adj, nhóm từ y tế & chăm sóc (药 · 生病 · 身体 · 休息 · 眼睛 · 笑) và động từ kiêm ngữ/tình thái (希望 · 帮助 · 可能 · 要 · 让 · 给).',
    listening: [
      {
        id: 'hsk2-h4-l1',
        audioHanzi: '公子最近太累了，要注意身体，好好休息。',
        pinyin: 'Gōngzǐ zuìjìn tài lèi le, yào zhùyì shēntǐ, hǎohāo xiūxi.',
        question: 'Diệp Thanh Dao dặn dò Lý Triêu Tu điều gì khi thấy chàng mệt mỏi?',
        options: [
          'Lập tức đi Tây Thị cân bạc ngay trong đêm',
          'Chú ý giữ gìn sức khỏe và nghỉ ngơi tử tế',
          'Không cần uống thuốc mà chỉ cần viết chữ',
        ],
        correctIndex: 1,
        explanation: '注意身体 (chú ý sức khỏe) và 好好休息 (nghỉ ngơi tử tế).',
      },
      {
        id: 'hsk2-h4-l2',
        audioHanzi: '你眼睛都红了，快把这碗药吃了，别生病！',
        pinyin: 'Nǐ yǎnjing dōu hóng le, kuài bǎ zhè wǎn yào chī le, bié shēngbìng!',
        question: 'Thấy mắt Lý Triêu Tu đỏ lên vì mệt, Diệp Thanh Dao giục chàng làm gì?',
        options: [
          'Mau uống hết bát thuốc này đi kẻo đổ bệnh',
          'Đi ra sân tập võ với Mộ Dung Sương',
          'Đóng cửa Y quán Thủy Tạ để tránh gió',
        ],
        correctIndex: 0,
        explanation: '吃药 (uống thuốc) · 眼睛都红了 (mắt đỏ cả lên rồi) · 别生病 (đừng để đổ bệnh).',
      },
      {
        id: 'hsk2-h4-l3',
        audioHanzi: '公子写字写得很好，这张解毒方子记得真快！',
        pinyin: 'Gōngzǐ xiězì xiě de hěn hǎo, zhè zhāng jiědú fāngzi jì de zhēn kuài!',
        question: 'Diệp Thanh Dao khen Lý Triêu Tu hai điểm nào khi chép đơn thuốc giải độc?',
        options: [
          'Pha trà rất ngon và đi rất nhanh',
          'Viết chữ rất đẹp và ghi nhớ đơn thuốc rất nhanh',
          'Tính bàn tính rất giỏi và nói rất to',
        ],
        correctIndex: 1,
        explanation: '写字写得很好 (lặp động từ 写 trước 得: viết chữ rất đẹp) · 记得真快 (nhớ thật nhanh).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h4-s1',
        speaker: 'Diệp Thanh Dao',
        context: 'Dùng bổ ngữ trạng thái V + 得 + 很 + Adj khẳng định kết quả nghiệm độc',
        hanzi: '这味宫廷奇毒，我和魏大夫查得很清楚！',
        pinyin: 'Zhè wèi gōngtíng qídú, wǒ hé Wèi dàifu chá de hěn qīngchu!',
        vi: 'Loại kỳ độc cung đình này, thiếp và Ngụy đại phu đã kiểm tra rất rõ rồi!',
        toneFocus: 'Đọc thanh nhẹ ở 得 (de) và 楚 (qīngchu).',
      },
      {
        id: 'hsk2-h4-s2',
        speaker: 'Diệp Thanh Dao',
        context: 'Thực hành lặp động từ V + O + V + 得 + Adj chuẩn HSK 2',
        hanzi: '公子写字写得很好，这张解毒方子记得真快！',
        pinyin: 'Gōngzǐ xiězì xiě de hěn hǎo, zhè zhāng jiědú fāngzi jì de zhēn kuài!',
        vi: 'Công tử viết chữ rất đẹp, đơn thuốc giải độc này ghi nhớ nhanh thật!',
        toneFocus: 'Lặp rõ 写字写得 (xiězì xiě de), biến điệu 很好 (hén hǎo).',
      },
      {
        id: 'hsk2-h4-s3',
        speaker: 'Diệp Thanh Dao',
        context: 'Gửi lời chúc bằng 希望 + 帮助 khi trao túi hương giải độc',
        hanzi: '我希望这个解毒药囊能帮助你，一路平安！',
        pinyin: 'Wǒ xīwàng zhège jiědú yàonáng néng bāngzhù nǐ, yílù píng\'ān!',
        vi: 'Thiếp hy vọng túi thuốc giải độc này có thể giúp ích cho công tử, thượng lộ bình an!',
        toneFocus: 'Đọc chuẩn 希望 (xīwàng) và 帮助 (bāngzhù).',
      },
    ],
    reading: {
      title: 'Ngân Châm Hóa Tím & Chiếc Túi Hương Của Thần Y (Đọc hiểu HSK 2 · Hồi 4)',
      hanziPassage:
        '李兆修和裴昭离来到水榭药坊，叶青瑶微笑着给他们倒热茶，劝公子要注意身体、好好休息。随后，叶青瑶和魏红绫一起把白粉磨开试毒，银针瞬间变紫——他们查得很清楚，这是宫廷奇毒“寒莲散”，而且和李兆修碎玉上的紫痕一样！见公子眼睛红了，叶青瑶立刻端来热药让他按时吃药，别生病。休息片刻后，李兆修认真抄下解毒方子，叶青瑶夸他写字写得很好。沈青鸾在旧医案里发现了五色花印，裴昭离觉得这可能跟裴家旧账有关，便主动提出带大家去裴府查案。临行前，叶青瑶亲手系上药囊，希望能帮助公子一路平安！',
      pinyinPassage:
        'Lǐ Zhàoxiū hé Péi Zhāolí láidào Shuǐxiè yàofáng, Yè Qīngyáo wēixiào zhe gěi tāmen dào rèchá, quàn gōngzǐ yào zhùyì shēntǐ, hǎohāo xiūxi. Suíhòu, Yè Qīngyáo hé Wèi Hónglíng yìqǐ bǎ báifěn mókāi shìdú, yínzhēn shùnjiān biàn zǐ — tāmen chá de hěn qīngchu, zhè shì gōngtíng qídú "Hánliánsǎn", érqiě hé Lǐ Zhàoxiū suìyù shàng de zǐhén yíyàng! Jiàn gōngzǐ yǎnjing hóng le, Yè Qīngyáo lìkè duānlái rèyào ràng tā ànshí chīyào, bié shēngbìng. Xiūxi piànkè hòu, Lǐ Zhàoxiū rènzhēn chāoxià jiědú fāngzi, Yè Qīngyáo kuā tā xiězì xiě de hěn hǎo. Shěn Qīngluán zài jiù yī\'àn lǐ fāxiàn le wǔsè huāyìn, Péi Zhāolí juéde zhè kěnéng gēn Péijiā jiùzhàng yǒuguān, biàn zhǔdòng tíchū dài dàjiā qù Péifǔ chá\'àn. Línxíng qián, Yè Qīngyáo qīnshǒu jìshàng yàonáng, xīwàng néng bāngzhù gōngzǐ yílù píng\'ān!',
      viTranslation:
        'Lý Triêu Tu và Bùi Chiêu Ly tới Y quán Thủy Tạ, Diệp Thanh Dao mỉm cười rót trà nóng cho họ, khuyên công tử chú ý sức khỏe, nghỉ ngơi tử tế. Sau đó, Diệp Thanh Dao cùng Ngụy Hồng Linh giã bột trắng thử độc, ngân châm lập tức biến tím — họ kiểm tra rất rõ đây là kỳ độc cung đình "Hàn Liên Tán", hơn nữa còn giống hệt vết tím trên mảnh ngọc vỡ của Lý Triêu Tu! Thấy mắt công tử đỏ lên, Diệp Thanh Dao lập tức bưng bát thuốc nóng bảo chàng uống thuốc đúng giờ kẻo đổ bệnh. Nghỉ một lát, Lý Triêu Tu chăm chú chép lại đơn giải độc, Diệp Thanh Dao khen chàng viết chữ rất đẹp. Thẩm Thanh Loan phát hiện dấu hoa ngũ sắc trong sổ y án cũ, Bùi Chiêu Ly cảm thấy có lẽ liên quan tới sổ cũ nhà họ Bùi nên chủ động đề nghị dẫn mọi người về phủ họ Bùi tra án. Trước lúc lên đường, Diệp Thanh Dao tự tay buộc túi hương thuốc, hy vọng có thể giúp công tử thượng lộ bình an!',
      questions: [
        {
          id: 'hsk2-h4-r1',
          prompt: 'Khi thử ngân châm vào bột trắng, Diệp Thanh Dao và Ngụy Hồng Linh phát hiện điều gì?',
          options: [
            'Bột trắng chỉ là bột gạo vô hại',
            'Ngân châm biến tím — đó là kỳ độc "Hàn Liên Tán" trùng khớp vết ố trên mảnh ngọc vỡ của Lý Triêu Tu',
            'Bột trắng là thuốc bổ giúp dễ ngủ',
          ],
          correctIndex: 1,
          explanation: '银针瞬间变紫 — 是宫廷奇毒“寒莲散”，而且和李兆修碎玉上的紫痕一样！',
        },
        {
          id: 'hsk2-h4-r2',
          prompt: 'Dấu hoa ngũ sắc trong sổ y án cũ dẫn cả nhóm đi đâu tiếp theo ở Hồi 5?',
          options: [
            'Tới Phủ thế gia họ Bùi (裴府) vì dấu ấn có khả năng liên quan đến sổ cũ nhà họ Bùi',
            'Quay lại Bình Chuẩn Thự cân lại bạc',
            'Đi ra bến thuyền Khúc Giang dự tiệc ngay',
          ],
          correctIndex: 0,
          explanation: '裴昭离觉得这可能跟裴家旧账有关，便主动提出带大家去裴府查案 (Nối thẳng sang Hồi 5!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h4-w1',
        promptVi: 'Ghép câu: "Công tử viết chữ rất đẹp." (nhớ quy tắc lặp động từ trước 得!)',
        targetHanzi: '公子写字写得很好。',
        pinyin: 'Gōngzǐ xiězì xiě de hěn hǎo.',
        tokens: ['公子', '写字', '写得', '很好。'],
        focusChars: ['得', '写', '好'],
      },
      {
        id: 'hsk2-h4-w2',
        promptVi: 'Ghép câu: "Tôi hy vọng túi thuốc này có thể giúp đỡ bạn."',
        targetHanzi: '我希望这个药囊能帮助你。',
        pinyin: 'Wǒ xīwàng zhège yàonáng néng bāngzhù nǐ.',
        tokens: ['我希望', '这个药囊', '能', '帮助你。'],
        focusChars: ['药', '希', '帮'],
      },
    ],
  },

  5: {
    hoi: 5,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 5/12 (Gia Tộc Họ Bùi · Thân Tộc & Màu Sắc Y Phục 穿着)',
    coverageSummary:
      'Luyện trọn bộ 13 từ HSK 2 Hồi 5: đại gia đình thân tộc (丈夫 · 妻子 · 哥哥 · 姐姐 · 弟弟 · 妹妹 · 孩子 · 姓) và miêu tả màu sắc trang phục (穿 · 红 · 白 · 黑 · 颜色) qua vụ án gấm tam sắc tại Phủ họ Bùi.',
    listening: [
      {
        id: 'hsk2-h5-l1',
        audioHanzi: '这是我家老夫人，旁边是我弟弟和妹妹。',
        pinyin: 'Zhè shì wǒ jiā lǎofūrén, pángbiān shì wǒ dìdi hé mèimei.',
        question: 'Bùi Chiêu Ly giới thiệu những ai đang đứng cạnh lão phu nhân?',
        options: [
          'Anh trai và chị gái của nàng',
          'Em trai và em gái của nàng',
          'Phu quân và hài tử của lão quản sự',
        ],
        correctIndex: 1,
        explanation: '弟弟 (em trai) và 妹妹 (em gái) — chú ý phân biệt với 哥哥 (anh trai) & 姐姐 (chị gái).',
      },
      {
        id: 'hsk2-h5-l2',
        audioHanzi: '这种红、白、黑三种颜色的锦缎，外头根本买不到。',
        pinyin: 'Zhè zhǒng hóng, bái, hēi sān zhǒng yánsè de jǐnduàn, wàitou gēnběn mǎibudào.',
        question: 'Mảnh gấm tiến cống độc quyền của xưởng họ Bùi có ba màu sắc nào?',
        options: [
          'Đỏ, trắng và đen (红、白、黑)',
          'Xanh lá, vàng và đỏ',
          'Chỉ có một màu trắng thuần',
        ],
        correctIndex: 0,
        explanation: '红 (đỏ), 白 (trắng), 黑 (đen) là ba từ chỉ 颜色 (màu sắc) trọng tâm HSK 2 Hồi 5.',
      },
      {
        id: 'hsk2-h5-l3',
        audioHanzi: '我看见那个客人穿着一件黑红色的衣服，拿着黑玉烟管。',
        pinyin: 'Wǒ kànjiàn nàge kèrén chuān zhe yí jiàn hēihóngsè de yīfu, ná zhe hēiyù yānguǎn.',
        question: 'Bé Lâm Tuấn Minh mô tả vị khách bí ẩn tối qua ăn mặc thế nào?',
        options: [
          'Mặc quan phục xanh cầm thẻ tre',
          'Mặc một bộ y phục màu đen đỏ, tay cầm tẩu ngọc đen',
          'Mặc áo trắng mang rương thuốc',
        ],
        correctIndex: 1,
        explanation: '穿着一件黑红色的衣服 (đang mặc một bộ áo màu đen đỏ) — cấu trúc 穿着 + Màu + 的 + Y phục.',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h5-s1',
        speaker: 'Trình Minh Hà',
        context: 'Khẳng định nguồn gốc mảnh gấm tam sắc đỏ – trắng – đen',
        hanzi: '这种红、白、黑三种颜色的锦缎，外头根本买不到！',
        pinyin: 'Zhè zhǒng hóng, bái, hēi sān zhǒng yánsè de jǐnduàn, wàitou gēnběn mǎibudào!',
        vi: 'Loại gấm phối ba sắc đỏ, trắng, đen này bên ngoài căn bản không mua được!',
        toneFocus: 'Đọc rõ ba thanh điệu màu sắc: hóng (thanh 2), bái (thanh 2), hēi (thanh 1) và yánsè.',
      },
      {
        id: 'hsk2-h5-s2',
        speaker: 'Lâm Tuấn Minh',
        context: 'Dùng 穿着 + Màu sắc miêu tả nhân vật khả nghi',
        hanzi: '我看见那个客人穿着一件黑红色的衣服，拿着黑玉烟管！',
        pinyin: 'Wǒ kànjiàn nàge kèrén chuān zhe yí jiàn hēihóngsè de yīfu, ná zhe hēiyù yānguǎn!',
        vi: 'Đệ thấy vị khách đó mặc một bộ y phục đen đỏ, tay cầm ống tẩu ngọc đen!',
        toneFocus: 'Thanh nhẹ dứt khoát ở 着 (zhe) sau 穿 và 拿.',
      },
      {
        id: 'hsk2-h5-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Chốt danh tính bằng định ngữ 姓 + Họ',
        hanzi: '那位姓胡的夫人，就是平准署里的胡红绒！',
        pinyin: 'Nà wèi xìng Hú de fūrén, jiùshì Píngzhǔnshǔ lǐ de Hú Hóngróng!',
        vi: 'Vị phu nhân họ Hồ đó chính là Hồ Hồng Nhung ở Bình Chuẩn Thự!',
        toneFocus: 'Nhấn mạnh 姓胡 (xìng Hú: thanh 4 + thanh 2).',
      },
    ],
    reading: {
      title: 'Phủ Họ Bùi & Bí Ẩn Mảnh Gấm Tam Sắc (Đọc hiểu HSK 2 · Hồi 5)',
      hanziPassage:
        '李兆修跟着裴昭离来到裴府，见到了慈祥的老夫人和她的弟弟、妹妹。大家看到银库旁找到的残布，老夫人非常吃惊，说这种红、白、黑三种颜色的锦缎是裴家织坊专织的，外头根本买不到！这时，府里的孩子林俊明跑来说，昨晚他看见一个客人穿着黑红色的衣服、拿着黑玉烟管偷偷来到织坊。在林文荀的见证下，织坊管事承认为了给妻子凑药钱，把三色锦缎卖给了一位姓胡的夫人。李兆修立刻明白，那正是胡红绒！临走前，老夫人送给李兆修一身新青袍，林文荀也叮嘱他准备明天的中期考试。',
      pinyinPassage:
        'Lǐ Zhàoxiū gēn zhe Péi Zhāolí láidào Péifǔ, jiàndào le cíxiáng de lǎofūrén hé tā de dìdi, mèimei. Dàjiā kàndào yínkù páng zhǎodào de cánbù, lǎofūrén fēicháng chījīng, shuō zhè zhǒng hóng, bái, hēi sān zhǒng yánsè de jǐnduàn shì Péijiā zhīfáng zhuānzhī de, wàitou gēnběn mǎibudào! Zhè shí, fǔlǐ de háizi Lín Jùnmíng pǎo lái shuō, zuówǎn tā kànjiàn yí gè kèrén chuān zhe hēihóngsè de yīfu, ná zhe hēiyù yānguǎn tōutōu láidào zhīfáng. Zài Lín Wénxún de jiànzhèng xià, zhīfáng guǎnshì chéngrèn wèile gěi qīzi còu yàoqián, bǎ sānsè jǐnduàn mài gěi le yí wèi xìng Hú de fūrén. Lǐ Zhàoxiū lìkè míngbai, nà zhèng shì Hú Hóngróng! Línzǒu qián, lǎofūrén sòng gěi Lǐ Zhàoxiū yì shēn xīn qīngpáo, Lín Wénxún yě dīngzhǔ tā zhǔnbèi míngtiān de zhōngqī kǎoshì.',
      viTranslation:
        'Lý Triêu Tu theo Bùi Chiêu Ly tới phủ họ Bùi, gặp lão phu nhân hiền hậu cùng em trai và em gái nàng. Mọi người xem mảnh vải tìm thấy bên ngân khố, lão phu nhân vô cùng kinh ngạc, nói loại gấm phối ba sắc đỏ, trắng, đen này là xưởng họ Bùi chuyên dệt, bên ngoài căn bản không mua được! Lúc ấy, đứa trẻ trong phủ là Lâm Tuấn Minh chạy tới nói tối qua thấy một vị khách mặc áo màu đen đỏ, cầm tẩu ngọc đen lén tới xưởng dệt. Dưới sự chứng kiến của Lâm Văn Tuân, quản sự xưởng dệt thừa nhận vì gom tiền thuốc cho vợ nên đã bán gấm tam sắc cho một vị phu nhân họ Hồ. Lý Triêu Tu lập tức hiểu ra đó chính là Hồ Hồng Nhung! Trước lúc về, lão phu nhân tặng Lý Triêu Tu một bộ thanh bào mới, Lâm Văn Tuân cũng dặn chàng chuẩn bị cho kỳ thi giữa kỳ ngày mai.',
      questions: [
        {
          id: 'hsk2-h5-r1',
          prompt: 'Vì sao quản sự xưởng dệt khai nhận đã lén bán gấm tam sắc, và bán cho ai?',
          options: [
            'Bán cho thương nhân Tây Vực để mua trà',
            'Lấy cớ gom tiền thuốc cho vợ (给妻子凑药钱), bán cho một vị phu nhân họ Hồ (姓胡的夫人 — Hồ Hồng Nhung)',
            'Tặng miễn phí cho anh trai ở Bình Chuẩn Thự',
          ],
          correctIndex: 1,
          explanation: '承认为了给妻子凑药钱，把三色锦缎卖给了一位姓胡的夫人 — chính là Hồ Hồng Nhung.',
        },
        {
          id: 'hsk2-h5-r2',
          prompt: 'Trước khi rời phủ họ Bùi, lão phu nhân Trình Minh Hà và lão quan Lâm Văn Tuân lần lượt làm gì?',
          options: [
            'Tặng Lý Triêu Tu bộ thanh bào mới và trao sổ cổ dặn chuẩn bị kỳ Khảo hạch Giữa kỳ ngày mai',
            'Mời cả nhóm đi du thuyền Hồ Khúc Giang ngay trong đêm',
            'Đóng cửa xưởng dệt vĩnh viễn và không tra án nữa',
          ],
          correctIndex: 0,
          explanation: '老夫人送给李兆修一身新青袍，林文荀也叮嘱他准备明天的中期考试 (Nối thẳng sang Hồi 6!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h5-w1',
        promptVi: 'Ghép câu: "Vị khách kia đang mặc một bộ áo màu đen đỏ."',
        targetHanzi: '那个客人穿着一件黑红色的衣服。',
        pinyin: 'Nàge kèrén chuān zhe yí jiàn hēihóngsè de yīfu.',
        tokens: ['那个客人', '穿着一件', '黑红色的', '衣服。'],
        focusChars: ['穿', '黑', '红'],
      },
      {
        id: 'hsk2-h5-w2',
        promptVi: 'Ghép câu: "Vị phu nhân họ Hồ đó chính là Hồ Hồng Nhung!"',
        targetHanzi: '那位姓胡的夫人就是胡红绒！',
        pinyin: 'Nà wèi xìng Hú de fūrén jiùshì Hú Hóngróng!',
        tokens: ['那位', '姓胡的夫人', '就是', '胡红绒！'],
        focusChars: ['姓', '白', '色'],
      },
    ],
  },

  6: {
    hoi: 6,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 6/12 (Khảo Hạch Giữa Kỳ · Số Lớn 两/百/千 · Lượng Từ 次/件/张 · 每…都)',
    coverageSummary:
      'Luyện trọn bộ 13 từ HSK 2 Hồi 6 kết thúc Quyển Thượng (78/150 từ): số lớn 两/百/千, số thứ tự 第一, lượng từ 次/件/张, đại từ 每…都 / 大家 / 自己 / 别的 và phó từ 非常 qua kỳ Khảo Hạch Giữa Kỳ Phủ Doãn.',
    listening: [
      {
        id: 'hsk2-h6-l1',
        audioHanzi: '这是今年第一次大考试，大家都要自己核对账目。',
        pinyin: 'Zhè shì jīnnián dì-yī cì dà kǎoshì, dàjiā dōu yào zìjǐ héduì zhàngmù.',
        question: 'Phủ Doãn Ngụy Đồng Trọng yêu cầu mọi người làm gì trong kỳ khảo hạch lần thứ nhất năm nay?',
        options: [
          'Hỏi ý kiến thương hội Tây Thị trước khi chấm bài',
          'Mọi người đều phải tự mình đối chiếu sổ sách',
          'Chỉ cần kiểm tra một trang đầu tiên rồi nộp',
        ],
        correctIndex: 1,
        explanation: '第一次大考试 (kỳ thi lớn lần đầu) · 大家都要自己核对账目 (mọi người đều phải tự mình đối chiếu sổ sách).',
      },
      {
        id: 'hsk2-h6-l2',
        audioHanzi: '每一张单据我都看了，银库一共少了两千三百两银子。',
        pinyin: 'Měi yì zhāng dānjù wǒ dōu kàn le, yínkù yígòng shǎo le liǎngqiān sānbǎi liǎng yínzi.',
        question: 'Theo kết quả Lý Triêu Tu kiểm đếm từng tờ chứng từ, ngân khố thiếu bao nhiêu lượng bạc?',
        options: [
          '320 lượng bạc (三百二十两)',
          '2.300 lượng bạc (两千三百两)',
          '1.200 lượng bạc (一千二百两)',
        ],
        correctIndex: 1,
        explanation: '两千三百两 = 2.300 lượng (chú ý trước 千 dùng 两).',
      },
      {
        id: 'hsk2-h6-l3',
        audioHanzi: '我来过三次平准署，每次记录都跟李大人算的一样。',
        pinyin: 'Wǒ lái guo sān cì Píngzhǔnshǔ, měi cì jìlù dōu gēn Lǐ dàrén suàn de yíyàng.',
        question: 'Tô Minh Nguyệt từng tới Bình Chuẩn Thự mấy lần và kết quả đối chiếu ra sao?',
        options: [
          'Tới 3 lần, mỗi lần ghi chép đều khớp hệt con số Lý Triêu Tu tính',
          'Tới 2 lần, nhưng số liệu hoàn toàn khác nhau',
          'Chưa từng tới Bình Chuẩn Thự lần nào',
        ],
        correctIndex: 0,
        explanation: '三次 (3 lần) · 每次记录都跟……一样 (mỗi lần ghi chép đều giống hệt...).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h6-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Báo cáo tổng số bạc thiếu bằng cấu trúc 每……都 và số lớn 两千三百两',
        hanzi: '每一张单据我都看了，银库一共少了两千三百两银子！',
        pinyin: 'Měi yì zhāng dānjù wǒ dōu kàn le, yínkù yígòng shǎo le liǎngqiān sānbǎi liǎng yínzi!',
        vi: 'Mỗi một tờ chứng từ ta đều đã xem, ngân khố tổng cộng thiếu hai nghìn ba trăm lượng bạc!',
        toneFocus: 'Nhấn rõ 每 (měi thanh 3), 都 (dōu thanh 1) và 两千 (liǎngqiān).',
      },
      {
        id: 'hsk2-h6-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Dùng lượng từ 件 và đại từ 别的 khóa chặt lập luận trên công đường',
        hanzi: '这两件证物互相关联，没有别的解释了！',
        pinyin: 'Zhè liǎng jiàn zhèngwù hùxiāng guānlián, méiyǒu biéde jiěshì le!',
        vi: 'Hai món vật chứng này liên kết chặt chẽ với nhau, không còn lời giải thích nào khác nữa!',
        toneFocus: 'Đọc chuẩn 两件 (liǎng jiàn) và 别的 (biéde thanh 2 + thanh nhẹ).',
      },
      {
        id: 'hsk2-h6-s3',
        speaker: 'Ngụy Đồng Trọng',
        context: 'Công bố hạng Nhất 第一 cùng phó từ mức độ 非常',
        hanzi: '李昭修此次考核得第一，非常出色！',
        pinyin: 'Lǐ Zhàoxiū cǐcì kǎohé dé dì-yī, fēicháng chūsè!',
        vi: 'Lý Triêu Tu kỳ khảo hạch lần này đạt hạng Nhất, vô cùng xuất sắc!',
        toneFocus: 'Đọc rõ 第一 (dì-yī: thanh 4 + thanh 1) và 非常 (fēicháng: thanh 1 + thanh 2).',
      },
    ],
    reading: {
      title: 'Khảo Hạch Giữa Kỳ Công Đường & Tấm Thiệp Mời Khúc Giang (Đọc hiểu HSK 2 · Hồi 6)',
      hanziPassage:
        '今天是府衙今年第一次大考试，魏府尹要求大家都要自己核对账目。李兆修一边打算盘，一边仔细看每一张单据，很快查出银库一共少了两千三百两银子！裴昭离和沈青鸾把破印、假银和五色单据摆上公堂，说明这两件证物互相关联，没有别的解释。随后，苏明月带着西市商会的底账进来作证，说自己来过三次平准署，每次记录都跟李大人算的一样。最后，魏府尹盖下红印，宣布李兆修得第一，非常出色！傍晚，他们又收到一张金边红帖，准备一起去曲江夜宴继续查案。',
      pinyinPassage:
        'Jīntiān shì fǔyá jīnnián dì-yī cì dà kǎoshì, Wèi Fǔyǐn yāoqiú dàjiā dōu yào zìjǐ héduì zhàngmù. Lǐ Zhàoxiū yìbiān dǎ suànpán, yìbiān zǐxì kàn měi yì zhāng dānjù, hěn kuài cháchū yínkù yígòng shǎo le liǎngqiān sānbǎi liǎng yínzi! Péi Zhāolí hé Shěn Qīngluán bǎ pòyìn, jiǎyín hé wǔsè dānjù bǎishàng gōngtáng, shuōmíng zhè liǎng jiàn zhèngwù hùxiāng guānlián, méiyǒu biéde jiěshì. Suíhòu, Sū Míngyuè dài zhe Xīshì shānghuì de dǐzhàng jìnlái zuòzhèng, shuō zìjǐ lái guo sān cì Píngzhǔnshǔ, měi cì jìlù dōu gēn Lǐ dàrén suàn de yíyàng. Zuìhòu, Wèi Fǔyǐn gàixià hóngyìn, xuānbù Lǐ Zhàoxiū dé dì-yī, fēicháng chūsè! Bàngwǎn, tāmen yòu shōudào yì zhāng jīnbiān hóngtiě, zhǔnbèi yìqǐ qù Qǔjiāng yèyàn jìxù chá\'àn.',
      viTranslation:
        'Hôm nay là kỳ khảo hạch lớn lần thứ nhất trong năm của Phủ nha, Phủ Doãn họ Ngụy yêu cầu mọi người đều phải tự mình đối chiếu sổ sách. Lý Triêu Tu vừa gảy bàn tính vừa xem kỹ mỗi một tờ chứng từ, rất nhanh tra ra ngân khố tổng cộng thiếu 2.300 lượng bạc! Bùi Chiêu Ly và Thẩm Thanh Loan bày mảnh ấn vỡ, bạc giả và tờ chứng từ ngũ sắc lên công đường, giải thích hai món vật chứng này liên kết chặt với nhau, không còn cách giải thích nào khác. Ngay sau đó, Tô Minh Nguyệt mang sổ gốc của Thương hội Tây Thị vào làm chứng, nói bản thân từng tới Bình Chuẩn Thự 3 lần, mỗi lần ghi chép đều khớp hệt với số Lý đại nhân tính. Cuối cùng, Phủ Doãn họ Ngụy đóng ấn son, tuyên bố Lý Triêu Tu đạt hạng Nhất, vô cùng xuất sắc! Chiều tối, họ lại nhận được một tấm thiệp đỏ viền vàng, chuẩn bị cùng nhau dự Yến tiệc đêm Khúc Giang tiếp tục tra án.',
      questions: [
        {
          id: 'hsk2-h6-r1',
          prompt: 'Trong kỳ khảo hạch giữa kỳ, Lý Triêu Tu đứng thứ mấy và tra ra ngân khố thiếu bao nhiêu bạc?',
          options: [
            'Đứng hạng Nhất (第一), tra ra thiếu 2.300 lượng bạc (两千三百两)',
            'Đứng hạng Nhì, tra ra thiếu 300 lượng bạc',
            'Chưa có kết quả vì thiếu sổ gốc Thương hội Tây Thị',
          ],
          correctIndex: 0,
          explanation: '银库一共少了两千三百两银子... 宣布李兆修得第一，非常出色！',
        },
        {
          id: 'hsk2-h6-r2',
          prompt: 'Chiều tối cùng ngày, cả nhóm nhận được vật gì mở màn sang Quyển Hạ (Hồi 7)?',
          options: [
            'Một rương thuốc giải độc từ Thái y viện',
            'Một tấm thiệp đỏ viền vàng (一张金边红帖) mời dự Yến tiệc đêm Khúc Giang',
            'Lệnh điều chuyển ra biên ải ngay trong đêm',
          ],
          correctIndex: 1,
          explanation: '收到一张金边红帖，准备一起去曲江夜宴继续查案 (Mở thẳng sang Hồi 7!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h6-w1',
        promptVi: 'Ghép câu: "Mỗi một tờ chứng từ ta đều đã tự mình xem." (dùng 每……都 + 张)',
        targetHanzi: '每一张单据我都自己看了。',
        pinyin: 'Měi yì zhāng dānjù wǒ dōu zìjǐ kàn le.',
        tokens: ['每一张单据', '我都', '自己', '看了。'],
        focusChars: ['每', '张', '自'],
      },
      {
        id: 'hsk2-h6-w2',
        promptVi: 'Ghép câu: "Lý Triêu Tu kỳ khảo hạch lần này đạt hạng Nhất, vô cùng xuất sắc!"',
        targetHanzi: '李昭修这次考试得第一，非常出色！',
        pinyin: 'Lǐ Zhàoxiū zhè cì kǎoshì dé dì-yī, fēicháng chūsè!',
        tokens: ['李昭修', '这次考试', '得第一，', '非常出色！'],
        focusChars: ['次', '第', '百'],
      },
    ],
  },
  7: {
    hoi: 7,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 7/12 (Yến Tiệc Khúc Giang · Kính ngữ 您 & 送给 · Ẩm thực)',
    coverageSummary:
      'Khai màn Quyển Hạ HSK 2 với trọn bộ 12 từ ẩm thực & lễ nghi (欢迎, 您, 好吃, 羊肉, 鱼, 面条, 鸡蛋, 西瓜, 牛奶, 咖啡, 服务员, 送) cùng cấu trúc V + 给 + Người nhận.',
    listening: [
      {
        id: 'hsk2-h7-l1',
        audioHanzi: '欢迎您来曲江宴！这里的烤羊肉、鲜鱼和西域西瓜都非常好吃！',
        pinyin: 'Huānyíng nín lái Qǔjiāngyàn! Zhèlǐ de kǎo yángròu, xiānyú hé Xīyù xīguā dōu fēicháng hǎochī!',
        question: 'Trong lời mời tại Yến tiệc Khúc Giang, những món nào được khen cực kỳ ngon?',
        options: [
          'Thịt cừu nướng, cá tươi và dưa hấu Tây Vực',
          'Chỉ có cơm trắng và trà nguội',
          'Bánh bao và rượu trắng',
        ],
        correctIndex: 0,
        explanation: '烤羊肉 (thịt cừu nướng), 鲜鱼 (cá tươi) và 西域西瓜 (dưa hấu Tây Vực) đều 非常好吃 (cực kỳ ngon).',
      },
      {
        id: 'hsk2-h7-l2',
        audioHanzi: '服务员刚送给我的茶盘下面，竟然压着一封密信！',
        pinyin: 'Fúwùyuán gāng sòng gěi wǒ de chápán xiàmiàn, jìngrán yā zhe yì fēng mìxìn!',
        question: 'Lý Triêu Tu phát hiện vật gì dưới đáy khay trà tiểu nhị vừa mang tới?',
        options: [
          'Một chiếc đồng bài Thương hội Tây Thị',
          'Một phong mật thư (一封密信)',
          'Một đĩa mì sợi và canh trứng gà',
        ],
        correctIndex: 1,
        explanation: '服务员送给我的茶盘下面压着一封密信 — mẫu V + 给 + Người nhận cực hay gặp trong đề nghe HSK 2!',
      },
      {
        id: 'hsk2-h7-l3',
        audioHanzi: '桌上有面条和鸡蛋汤，还有热牛奶和西域咖啡，请您慢慢品尝！',
        pinyin: 'Zhuōshàng yǒu miàntiáo hé jīdàntāng, hái yǒu rè niúnǎi hé Xīyù kāfēi, qǐng nín mànmàn pǐncháng!',
        question: 'Ngoài mì sợi và canh trứng gà, tiểu nhị còn mời thêm đồ uống gì?',
        options: [
          'Nước suối lạnh và trà xanh',
          'Sữa bò nóng (热牛奶) và cà phê Tây Vực (西域咖啡)',
          'Nước ép dưa hấu lạnh',
        ],
        correctIndex: 1,
        explanation: '热牛奶 (sữa bò nóng) và 西域咖啡 (cà phê Tây Vực) là hai từ vựng đồ uống chuẩn HSK 2.',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h7-s1',
        speaker: 'Tô Minh Nguyệt',
        context: 'Đón tiếp khách quý bằng kính ngữ 您 và 欢迎',
        hanzi: '欢迎您来曲江宴！这里的羊肉和鱼都非常好吃！',
        pinyin: 'Huānyíng nín lái Qǔjiāngyàn! Zhèlǐ de yángròu hé yú dōu fēicháng hǎochī!',
        vi: 'Hoan nghênh ngài tới Yến tiệc Khúc Giang! Thịt cừu và cá ở đây đều cực kỳ ngon!',
        toneFocus: 'Đọc ấm áp thanh 2 ở 您 (nín) và dứt khoát 好吃 (hǎochī: thanh 3 + thanh 1).',
      },
      {
        id: 'hsk2-h7-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Báo phát hiện mật thư bằng cấu trúc 送给我',
        hanzi: '服务员刚送给我的茶盘下面，竟然压着一封密信！',
        pinyin: 'Fúwùyuán gāng sòng gěi wǒ de chápán xiàmiàn, jìngrán yā zhe yì fēng mìxìn!',
        vi: 'Dưới khay trà tiểu nhị vừa mang cho ta lại kẹp một phong mật thư!',
        toneFocus: 'Chú ý biến điệu thanh 3 liền nhau: 给我 (gěi wǒ → géi wǒ).',
      },
      {
        id: 'hsk2-h7-s3',
        speaker: 'Trương Phương Hà',
        context: 'Mời khách thưởng thức đủ món ngon & đồ uống chuẩn HSK 2',
        hanzi: '面条、鸡蛋汤、西瓜、热牛奶和咖啡都上齐了，请您慢用！',
        pinyin: 'Miàntiáo, jīdàntāng, xīguā, rè niúnǎi hé kāfēi dōu shàngqí le, qǐng nín mànyòng!',
        vi: 'Mì sợi, canh trứng gà, dưa hấu, sữa nóng và cà phê đều đã dọn đủ, mời ngài dùng bữa thong thả!',
        toneFocus: 'Giữ rõ thanh 1 sắc nét cho 西瓜 (xīguā) và 咖啡 (kāfēi).',
      },
    ],
    reading: {
      title: 'Đêm Hoa Đăng Khúc Giang & Phong Mật Thư Sáp Đỏ (Đọc hiểu HSK 2 · Hồi 7)',
      hanziPassage:
        '傍晚，曲江水榭挂满了红灯笼。苏明月笑着对李兆修和裴昭离说：“欢迎您来曲江宴！今晚有烤羊肉、鲜鱼、面条、鸡蛋汤、西域西瓜，还有热牛奶和咖啡，都非常好吃！”席间，胡红绒故意举杯敬茶，屏风后却有人悄悄放了一封信。热心的服务员张方河端来茶盘，小声提醒李大人。李兆修一看，服务员刚送给他的茶盘下面，果然压着一封红蜡密信！裴昭离认出这是曹孟灵的笔迹——他为了立功赎罪，送来了西门外密仓的地址。这时天空开始飘雪，三人披上斗篷，趁夜赶往城外！',
      pinyinPassage:
        'Bàngwǎn, Qǔjiāng shuǐxiè guàmǎn le hóng dēnglong. Sū Míngyuè xiào zhe duì Lǐ Zhàoxiū hé Péi Zhāolí shuō: "Huānyíng nín lái Qǔjiāngyàn! Jīnwǎn yǒu kǎo yángròu, xiānyú, miàntiáo, jīdàntāng, Xīyù xīguā, hái yǒu rè niúnǎi hé kāfēi, dōu fēicháng hǎochī!" Xíjiān, Hú Hóngróng gùyì jǔbēi jìngchá, píngfēng hòu què yǒurén qiāoqiāo fàng le yì fēng xìn. Rèxīn de fúwùyuán Zhāng Fānghé duānlái chápán, xiǎoshēng tíxǐng Lǐ dàrén. Lǐ Zhàoxiū yí kàn, fúwùyuán gāng sòng gěi tā de chápán xiàmiàn, guǒrán yā zhe yì fēng hónglà mìxìn! Péi Zhāolí rènchū zhè shì Cáo Mènglíng de bǐjì — tā wèile lìgōng shúzuì, sònglái le Xīmén wài mìcāng de dìzhǐ. Zhèshí tiānkōng kāishǐ piāoxuě, sānrén pīshang dǒupeng, chènyè gǎnwǎng chéngwài!',
      viTranslation:
        'Chập tối, thủy đình Khúc Giang treo kín đèn lồng đỏ. Tô Minh Nguyệt mỉm cười nói với Lý Triêu Tu và Bùi Chiêu Ly: "Hoan nghênh ngài tới Yến tiệc Khúc Giang! Tối nay có thịt cừu nướng, cá tươi, mì sợi, canh trứng gà, dưa hấu Tây Vực, còn có sữa bò nóng và cà phê, đều cực kỳ ngon!" Giữa tiệc, Hồ Hồng Nhung cố ý nâng chén mời trà, nhưng sau bình phong lại có người lặng lẽ đặt một phong thư. Tiểu nhị nhiệt tình Trương Phương Hà bưng khay trà tới, khẽ nhắc Lý đại nhân. Lý Triêu Tu nhìn xuống, dưới khay trà tiểu nhị vừa chuyển cho chàng quả nhiên kẹp một phong mật thư sáp đỏ! Bùi Chiêu Ly nhận ra đây là nét chữ của Tào Mạnh Linh — hắn vì muốn lập công chuộc tội nên gửi tới địa chỉ kho mật ngoài cửa Tây. Lúc ấy trời bắt đầu bay tuyết, ba người khoác áo choàng, thừa dịp đêm tối gấp rút ra ngoài thành!',
      questions: [
        {
          id: 'hsk2-h7-r1',
          prompt: 'Ai đã bí mật viết và gửi địa chỉ kho mật ngoài cửa Tây cho Lý Triêu Tu?',
          options: [
            'Hồ Hồng Nhung cố tình gửi để dụ Lý Triêu Tu',
            'Tào Mạnh Linh (曹孟灵) gửi để lập công chuộc tội',
            'Phủ Doãn Ngụy Đồng Trọng gửi từ công đường',
          ],
          correctIndex: 1,
          explanation: '裴昭离认出这是曹孟灵的笔迹——他为了立功赎罪，送来了西门外密仓的地址。',
        },
        {
          id: 'hsk2-h7-r2',
          prompt: 'Lúc ba người đọc xong mật thư và chuẩn bị ra ngoài thành, thời tiết có biến chuyển gì?',
          options: [
            'Trời hửng nắng sớm rất ấm áp',
            'Trời bắt đầu bay tuyết (开始飘雪), ba người khoác áo choàng đi ngay trong đêm',
            'Mưa rào mùa hạ đổ xuống tầm tã',
          ],
          correctIndex: 1,
          explanation: '这时天空开始飘雪，三人披上斗篷，趁夜赶往城外 (Mở thẳng sang Hồi 8 đêm tuyết rơi!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h7-w1',
        promptVi: 'Ghép câu: "Hoan nghênh ngài tới Yến tiệc Khúc Giang, thịt cừu và cá ở đây rất ngon!"',
        targetHanzi: '欢迎您来曲江宴，这里的羊肉和鱼很好吃！',
        pinyin: 'Huānyíng nín lái Qǔjiāngyàn, zhèlǐ de yángròu hé yú hěn hǎochī!',
        tokens: ['欢迎您来', '曲江宴，', '这里的羊肉和鱼', '很好吃！'],
        focusChars: ['您', '鱼', '吃'],
      },
      {
        id: 'hsk2-h7-w2',
        promptVi: 'Ghép câu: "Tiểu nhị vừa chuyển cho ta một phong mật thư." (dùng 送给)',
        targetHanzi: '服务员刚送给我一封密信。',
        pinyin: 'Fúwùyuán gāng sòng gěi wǒ yì fēng mìxìn.',
        tokens: ['服务员', '刚送给我', '一封', '密信。'],
        focusChars: ['送', '给', '员'],
      },
    ],
  },
  8: {
    hoi: 8,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 8/12 (Ngõ Đêm Trường An · Khoảng cách 离 & Phương vị)',
    coverageSummary:
      'Làm chủ trọn bộ 12 từ thời tiết, khoảng cách và phương hướng HSK 2 (下雪, 晴, 阴, 离, 远, 近, 路, 旁边, 左边, 右边, 外, 进) qua màn đột kích kho mật đêm tuyết.',
    listening: [
      {
        id: 'hsk2-h8-l1',
        audioHanzi: '昨天还是晴天，下午阴了，晚上竟然下雪了！',
        pinyin: 'Zuótiān háishì qíngtiān, xiàwǔ yīn le, wǎnshang jìngrán xiàxuě le!',
        question: 'Thời tiết Trường An thay đổi theo trình tự nào từ hôm qua đến tối nay?',
        options: [
          'Hôm qua tuyết rơi, chiều nắng đẹp, tối âm u',
          'Hôm qua nắng đẹp (晴天), buổi chiều âm u (阴), tối đổ tuyết (下雪)',
          'Cả hai ngày đều mưa rào liên tục',
        ],
        correctIndex: 1,
        explanation: '昨天晴天 (nắng) → 下午阴 (âm u) → 晚上下雪 (tuyết rơi).',
      },
      {
        id: 'hsk2-h8-l2',
        audioHanzi: '密仓离西门不远，离运河非常近！',
        pinyin: 'Mìcāng lí Xīmén bù yuǎn, lí yùnhé fēicháng jìn!',
        question: 'Kho mật nằm ở vị trí nào so với Cửa Tây và kênh đào?',
        options: [
          'Rất xa Cửa Tây và rất xa kênh đào',
          'Cách Cửa Tây không xa và cực kỳ gần kênh đào',
          'Nằm ngay trong đại sảnh phủ nha',
        ],
        correctIndex: 1,
        explanation: 'Mẫu A 离 B: 离西门不远 (cách cửa Tây không xa), 离运河非常近 (cách kênh đào cực gần).',
      },
      {
        id: 'hsk2-h8-l3',
        audioHanzi: '大树旁边有两条路，左边去城外，右边通向密仓！',
        pinyin: 'Dàshù pángbiān yǒu liǎng tiáo lù, zuǒbiān qù chéngwài, yòubiān tōngxiàng mìcāng!',
        question: 'Tại ngã ba bên cạnh cây lớn, muốn tới kho mật thì rẽ bên nào?',
        options: [
          'Rẽ bên trái (左边)',
          'Rẽ bên phải (右边)',
          'Quay lại cổng thành',
        ],
        correctIndex: 1,
        explanation: '左边去城外 (bên trái ra ngoài thành) ↔ 右边通向密仓 (bên phải dẫn vào kho mật).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h8-s1',
        speaker: 'Thẩm Thanh Loan',
        context: 'Mô tả thời tiết thay đổi với 晴 · 阴 · 下雪',
        hanzi: '昨天还是晴天，下午阴了，晚上竟然下雪了！',
        pinyin: 'Zuótiān háishì qíngtiān, xiàwǔ yīn le, wǎnshang jìngrán xiàxuě le!',
        vi: 'Hôm qua vẫn còn nắng đẹp, buổi chiều âm u, tối nay lại đổ tuyết rồi!',
        toneFocus: 'Phân biệt rõ 晴 (qíng thanh 2), 阴 (yīn thanh 1) và 下雪 (xiàxuě thanh 4 + thanh 3).',
      },
      {
        id: 'hsk2-h8-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Báo khoảng cách chuẩn xác bằng mẫu A 离 B',
        hanzi: '密仓离西门不远，离运河非常近！',
        pinyin: 'Mìcāng lí Xīmén bù yuǎn, lí yùnhé fēicháng jìn!',
        vi: 'Kho mật cách cửa Tây không xa, cách kênh đào cực kỳ gần!',
        toneFocus: 'Nhấn chắc giới từ 离 (lí thanh 2) cùng cặp trái nghĩa 远 (yuǎn) ↔ 近 (jìn).',
      },
      {
        id: 'hsk2-h8-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Chỉ đường tại ngã ba với 旁边 · 左边 · 右边',
        hanzi: '大树旁边有两条路，左边去城外，右边通向密仓！',
        pinyin: 'Dàshù pángbiān yǒu liǎng tiáo lù, zuǒbiān qù chéngwài, yòubiān tōngxiàng mìcāng!',
        vi: 'Bên cạnh cây lớn có hai con đường, bên trái ra ngoài thành, bên phải dẫn tới kho mật!',
        toneFocus: 'Giữ nhịp mượt cho 旁边 (pángbiān), 左边 (zuǒbiān) và 右边 (yòubiān).',
      },
    ],
    reading: {
      title: 'Đêm Tuyết Đột Kích Kho Mật Ngoại Thành (Đọc hiểu HSK 2 · Hồi 8)',
      hanziPassage:
        '昨天长安还是晴天，今天下午突然阴了，晚上竟然下雪了！李兆修、裴昭离和沈青鸾离开曲江宴，在西门外见到了骑马赶来的慕容霜。李兆修指着地图说：“密仓离西门不远，离运河非常近！”走到大树旁边，雪地上有两条路：左边去城外，右边通向密仓，雪里的脚印全往右边去了。慕容霜拔剑先进去查看，里面银箱已经搬空，但炉子里的炭火还是热的。这时曹孟灵从门外跑来交出船单，指着新留下的车辙喊道：“他们刚把银箱运到码头！”码头离这里很近，大家顺着雪路立刻快追！',
      pinyinPassage:
        'Zuótiān Cháng\'ān háishì qíngtiān, jīntiān xiàwǔ tūrán yīn le, wǎnshang jìngrán xiàxuě le! Lǐ Zhàoxiū, Péi Zhāolí hé Shěn Qīngluán líkāi Qǔjiāngyàn, zài Xīmén wài jiàndào le qímǎ gǎnlái de Mùróng Shuāng. Lǐ Zhàoxiū zhǐ zhe dìtú shuō: "Mìcāng lí Xīmén bù yuǎn, lí yùnhé fēicháng jìn!" Zǒudào dàshù pángbiān, xuědì shàng yǒu liǎng tiáo lù: zuǒbiān qù chéngwài, yòubiān tōngxiàng mìcāng, xuělǐ de jiǎoyìn quán wǎng yòubiān qù le. Mùróng Shuāng bájiàn xiān jìnqù chákàn, lǐmiàn yínxiāng yǐjīng bānkōng, dàn lúzi lǐ de tànhuǒ háishì rè de. Zhèshí Cáo Mènglíng cóng ménwài pǎolái jiāochū chuándān, zhǐ zhe xīn liúxià de chēzhé hǎndào: "Tāmen gāng bǎ yínxiāng yùndào mǎtóu!" Mǎtóu lí zhèlǐ hěn jìn, dàjiā shùn zhe xuělù lìkè kuài zhuī!',
      viTranslation:
        'Hôm qua Trường An vẫn còn nắng đẹp, chiều nay bỗng chuyển âm u, tối lại đổ tuyết! Lý Triêu Tu, Bùi Chiêu Ly và Thẩm Thanh Loan rời Yến tiệc Khúc Giang, gặp Mộ Dung Sương cưỡi ngựa tới đón ngoài Cửa Tây. Lý Triêu Tu chỉ bản đồ nói: "Kho mật cách cửa Tây không xa, cách kênh đào cực kỳ gần!" Tới bên cạnh cây lớn, trên tuyết có hai con đường: bên trái ra ngoài thành, bên phải dẫn vào kho mật, dấu chân trên tuyết đều hướng về bên phải. Mộ Dung Sương rút kiếm vào trước kiểm tra, rương bạc bên trong đã bị dọn trống nhưng than trong lò vẫn còn nóng. Đúng lúc đó Tào Mạnh Linh từ ngoài cửa chạy tới giao danh sách thuyền, chỉ vào vết bánh xe mới hằn trên tuyết hô lớn: "Chúng vừa chuyển rương bạc ra bến thuyền!" Bến thuyền cách đây rất gần, cả nhóm lập tức men theo đường tuyết đuổi gấp!',
      questions: [
        {
          id: 'hsk2-h8-r1',
          prompt: 'Khi Mộ Dung Sương bước vào kho mật, chi tiết nào chứng tỏ kẻ địch mới rút đi chưa lâu?',
          options: [
            'Rương bạc vẫn xếp đầy ngăn nắp giữa kho',
            'Than lửa trong lò vẫn còn nóng (炭火还是热的) và bên ngoài có vết bánh xe mới tinh',
            'Cửa kho vẫn còn khóa chặt từ hôm qua',
          ],
          correctIndex: 1,
          explanation: '炉子里的炭火还是热的 và 外面的车辙很新 chứng minh bọn chúng vừa mới rời đi.',
        },
        {
          id: 'hsk2-h8-r2',
          prompt: 'Tào Mạnh Linh xuất hiện ngoài cửa kho mật đã giao vật gì và báo tin gì?',
          options: [
            'Giao danh sách thuyền chở bạc (船单) và báo địch vừa chuyển rương bạc ra bến thuyền',
            'Giao một gói thuốc giải độc của Thái y viện',
            'Báo tin Hồ Hồng Nhung đã quay về Tây Thị',
          ],
          correctIndex: 0,
          explanation: '曹孟灵从门外跑来交出船单... 他们刚把银箱运到码头！(Mở thẳng sang Hồi 9 truy kích thủy lộ!).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h8-w1',
        promptVi: 'Ghép câu: "Kho mật cách Cửa Tây không xa, cách kênh đào rất gần." (dùng 离)',
        targetHanzi: '密仓离西门不远，离运河很近。',
        pinyin: 'Mìcāng lí Xīmén bù yuǎn, lí yùnhé hěn jìn.',
        tokens: ['密仓', '离西门不远，', '离运河', '很近。'],
        focusChars: ['离', '远', '近'],
      },
      {
        id: 'hsk2-h8-w2',
        promptVi: 'Ghép câu: "Bên cạnh cây lớn có hai con đường, bên phải vào kho mật."',
        targetHanzi: '大树旁边有两条路，右边进密仓。',
        pinyin: 'Dàshù pángbiān yǒu liǎng tiáo lù, yòubiān jìn mìcāng.',
        tokens: ['大树旁边', '有两条路，', '右边', '进密仓。'],
        focusChars: ['路', '右', '进'],
      },
    ],
  },
  9: {
    hoi: 9,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 9/12 (Đường Bạc Thủy Lộ · 从…到… · 往 · 可以)',
    coverageSummary:
      'Làm chủ trọn bộ 12 từ giao thông, lộ trình và chuyển động HSK 2 (公共汽车, 船, 机场, 旅游, 出, 走, 到, 往, 长, 高, 从, 可以) qua màn truy kích thuyền bạc trên kênh đào Trường An.',
    listening: [
      {
        id: 'hsk2-h9-l1',
        audioHanzi: '从密仓到运河码头，那批货刚换上了一条黑船！',
        pinyin: 'Cóng mìcāng dào yùnhé mǎtóu, nà pī huò gāng huànshàng le yì tiáo hēichuán!',
        question: 'Theo Trình Vân Lăng, lô hàng đi từ kho mật tới bến kênh đào vừa được chuyển lên đâu?',
        options: [
          'Chuyển lên một cỗ xe ngựa trắng',
          'Chuyển lên một chiếc thuyền màu đen (一条黑船)',
          'Cất lại vào trong kho mật',
        ],
        correctIndex: 1,
        explanation: '从密仓到运河码头 (Từ kho mật đến bến kênh đào) — 换上了一条黑船 (đổi sang một chiếc thuyền đen).',
      },
      {
        id: 'hsk2-h9-l2',
        audioHanzi: '快看！那条黑船正往西边走，马上就要出城了！',
        pinyin: 'Kuài kàn! Nà tiáo hēichuán zhèng wǎng xībiān zǒu, mǎshàng jiù yào chūchéng le!',
        question: 'Chiếc thuyền đen đang di chuyển theo hướng nào và sắp làm gì?',
        options: [
          'Đang đi về phía Đông để vào trung tâm phủ nha',
          'Đang đi về phía Tây (往西边走) và sắp ra khỏi thành (出城)',
          'Đang neo đậu yên tại bến để đón khách',
        ],
        correctIndex: 1,
        explanation: '往 + Phương hướng + 走: 往西边走 (đi về phía Tây); 马上就要出城了 (sắp ra khỏi thành rồi).',
      },
      {
        id: 'hsk2-h9-l3',
        audioHanzi: '我是长安判官，我可以上船检查船舱吗？',
        pinyin: 'Wǒ shì Cháng\'ān pànguān, wǒ kěyǐ shàngchuán jiǎnchá chuáncāng ma?',
        question: 'Lý Triêu Tu xuất trình thân phận Phán quan để đề nghị việc gì?',
        options: [
          'Hỏi mua vé đi du ngoạn Trường An',
          'Hỏi đường ra sân bay và trạm xe buýt',
          'Đề nghị được lên thuyền kiểm tra khoang thuyền (上船检查船舱)',
        ],
        correctIndex: 2,
        explanation: 'Mẫu câu xin phép lịch sự HSK 2: 我可以 + Động từ + 吗？(Ta có thể lên thuyền kiểm tra khoang thuyền không?).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h9-s1',
        speaker: 'Trình Vân Lăng',
        context: 'Báo cáo lộ trình bằng cặp giới từ 从……到……',
        hanzi: '从密仓到运河码头，那批货刚换上了一条黑船！',
        pinyin: 'Cóng mìcāng dào yùnhé mǎtóu, nà pī huò gāng huànshàng le yì tiáo hēichuán!',
        vi: 'Từ kho mật đến bến kênh đào, lô hàng đó vừa chuyển lên một chiếc thuyền đen!',
        toneFocus: 'Nhấn rõ 从 (cóng thanh 2) và 到 (dào thanh 4) đánh dấu điểm đầu – điểm cuối hành trình.',
      },
      {
        id: 'hsk2-h9-s2',
        speaker: 'Tô Minh Nguyệt',
        context: 'Chỉ hướng truy đuổi với 往 + Phương hướng + 走',
        hanzi: '快看！那条黑船正往西边走，马上就要出城了！',
        pinyin: 'Kuài kàn! Nà tiáo hēichuán zhèng wǎng xībiān zǒu, mǎshàng jiù yào chūchéng le!',
        vi: 'Mau nhìn! Chiếc thuyền đen kia đang chạy về phía Tây, sắp ra khỏi thành rồi!',
        toneFocus: 'Luyện biến điệu 往 (wǎng thanh 3) nối mượt với 西边 (xībiān thanh 1) và 走 (zǒu thanh 3).',
      },
      {
        id: 'hsk2-h9-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Đề nghị khám khoang thuyền bằng 可以……吗？',
        hanzi: '我是长安判官，我可以上船检查船舱吗？',
        pinyin: 'Wǒ shì Cháng\'ān pànguān, wǒ kěyǐ shàngchuán jiǎnchá chuáncāng ma?',
        vi: 'Ta là Phán quan Trường An, ta có thể lên thuyền kiểm tra khoang thuyền không?',
        toneFocus: 'Đọc chuẩn biến điệu hai thanh 3 ở 可以 (kéyǐ) và giữ ngữ điệu lên nhẹ ở trợ từ 吗.',
      },
    ],
    reading: {
      title: 'Truy Kích Thuyền Đen Trên Kênh Đào Tây Thị (Đọc hiểu HSK 2 · Hồi 9)',
      hanziPassage:
        '清晨的西市运河雾气蒙蒙，掌柜程云凌告诉大家：“从密仓到运河码头，那批银箱刚换上了一条黑船！”这条运河非常长，苏明月立刻借出商会的快船，带着李兆修和裴昭离一起追击。快到高高的城墙水门时，苏明月指着前面大喊：“那条黑船正往西边走，马上就要出城了！”幸好慕容霜早已守在水门边，一钩拦住黑船。李兆修亮出判官牌问道：“我可以上船检查船舱吗？”船夫想假装带客人来长安旅游，却被大家在船舱暗格里找到了四箱官银，裴昭离还从木板缝里捡到了一块禁卫校场的鹰纹铜牌！在石桥上看地图时，李兆修笑想：现代坐公共汽车去机场多方便，大唐却要乘船骑马——明天一早，大家就从运河往校场走！',
      pinyinPassage:
        'Qīngchén de Xīshì yùnhé wùqì méngméng, zhǎngguì Chéng Yúnlíng gàosu dàjiā: "Cóng mìcāng dào yùnhé mǎtóu, nà pī yínxiāng gāng huànshàng le yì tiáo hēichuán!" Zhè tiáo yùnhé fēicháng cháng, Sū Míngyuè lìkè jièchū shānghuì de kuàichuán, dàizhe Lǐ Zhàoxiū hé Péi Zhāolí yìqǐ zhuījī. Kuài dào gāogāo de chéngqiáng shuǐmén shí, Sū Míngyuè zhǐ zhe qiánmiàn dàhǎn: "Nà tiáo hēichuán zhèng wǎng xībiān zǒu, mǎshàng jiù yào chūchéng le!" Xìnghǎo Mùróng Shuāng zǎoyǐ shǒu zài shuǐmén biān, yì gōu lánzhù hēichuán. Lǐ Zhàoxiū liàngchū pànguān pái wèndào: "Wǒ kěyǐ shàngchuán jiǎnchá chuáncāng ma?" Chuánfū xiǎng jiǎzhuāng dài kèrén lái Cháng\'ān lǚyóu, què bèi dàjiā zài chuáncāng àngé lǐ zhǎodào le sì xiāng guānyín, Péi Zhāolí hái cóng mùbǎn fèng lǐ jiǎndào le yí kuài jìnwèi xiàochǎng de yīngwén tóngpái! Zài shíqiáo shàng kàn dìtú shí, Lǐ Zhàoxiū xiào xiǎng: xiàndài zuò gōnggòng qìchē qù jīchǎng duō fāngbiàn, Dàtáng què yào chéngchuán qímǎ — míngtiān yìzǎo, dàjiā jiù cóng yùnhé wǎng xiàochǎng zǒu!',
      viTranslation:
        'Kênh đào Tây Thị sáng sớm mờ sương, chưởng quỹ Trình Vân Lăng báo với mọi người: "Từ kho mật đến bến kênh đào, lô rương bạc đó vừa chuyển lên một chiếc thuyền đen!" Con kênh này vô cùng dài, Tô Minh Nguyệt lập tức điều thuyền nhanh của thương hội chở Lý Triêu Tu và Bùi Chiêu Ly đuổi kích. Khi sắp tới cửa thủy môn dưới tường thành cao vút, Tô Minh Nguyệt chỉ phía trước hô lớn: "Chiếc thuyền đen kia đang chạy về phía Tây, sắp ra khỏi thành rồi!" May mắn Mộ Dung Sương đã phục sẵn bên thủy môn, một cú tung móc giữ chặt thuyền đen. Lý Triêu Tu giơ lệnh bài Phán quan hỏi: "Ta có thể lên thuyền kiểm tra khoang thuyền không?" Tên lái thuyền định giả vờ chở khách tới Trường An du ngoạn nhưng cả nhóm đã tìm ra bốn rương bạc công trong ngăn bí mật dưới sàn thuyền, Bùi Chiêu Ly còn nhặt được một tấm thẻ đồng văn ưng của thao trường Cấm vệ kẹt trong khe ván! Khi xem bản đồ trên cầu đá, Lý Triêu Tu khẽ cười nghĩ: thời hiện đại đi xe buýt ra sân bay tiện biết mấy, ở Đại Đường lại phải đi thuyền cưỡi ngựa — sáng sớm mai, mọi người liền từ kênh đào tiến thẳng tới thao trường!',
      questions: [
        {
          id: 'hsk2-h9-r1',
          prompt: 'Ngoài bốn rương bạc công trong ngăn bí mật, Bùi Chiêu Ly còn tìm thấy vật chứng quan trọng nào dưới khe ván thuyền?',
          options: [
            'Một bức thư của thương hội Tây Thị',
            'Một tấm thẻ đồng khắc văn chim ưng của Thao trường Cấm vệ (禁卫校场的鹰纹铜牌)',
            'Một chiếc chìa khóa cổng thành phía Đông',
          ],
          correctIndex: 1,
          explanation: '裴昭离还从木板缝里捡到了一块禁卫校场的鹰纹铜牌 — mở thẳng đường sang Hồi 10!',
        },
        {
          id: 'hsk2-h9-r2',
          prompt: 'Tên lái thuyền đen ban đầu định viện cớ gì để tránh bị kiểm tra khoang thuyền?',
          options: [
            'Giả vờ chở khách đến Trường An du ngoạn (来长安旅游)',
            'Nói thuyền bị hỏng không thể mở cửa',
            'Nói mình là lính Cấm vệ đang đi tuần',
          ],
          correctIndex: 0,
          explanation: '船夫想假装带客人来长安旅游 (Lái thuyền định giả vờ đưa khách tới Trường An du ngoạn).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h9-w1',
        promptVi: 'Ghép câu: "Từ Tây Thị đến ngoài thành, chiếc thuyền đen đang đi về phía Tây."',
        targetHanzi: '从西市到城外，黑船正往西边走。',
        pinyin: 'Cóng Xīshì dào chéngwài, hēichuán zhèng wǎng xībiān zǒu.',
        tokens: ['从西市', '到城外，', '黑船正', '往西边走。'],
        focusChars: ['从', '到', '往'],
      },
      {
        id: 'hsk2-h9-w2',
        promptVi: 'Ghép câu: "Ta có thể lên thuyền kiểm tra không?" (dùng 可以)',
        targetHanzi: '我可以上船检查吗？',
        pinyin: 'Wǒ kěyǐ shàngchuán jiǎnchá ma?',
        tokens: ['我', '可以', '上船', '检查吗？'],
        focusChars: ['可', '船', '出'],
      },
    ],
  },
  10: {
    hoi: 10,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 10 · Quyển Hạ (6 Cảnh · 126/150 Từ HSK 2)',
    coverageSummary:
      'Luyện trọn bộ Nghe–Nói–Đọc–Viết trên 6 cảnh Hội thao Xúc cúc Thao trường Cấm vệ: động từ ly hợp (起床 · 上班 · 跑步 · 游泳 · 跳舞 · 唱歌), thể thao 踢足球 vs 打篮球 & phá mã mật hiệu đêm tuyết.',
    listening: [
      {
        id: 'hsk2-h10-l1',
        audioHanzi: '禁卫军每天早上六点起床跑步，七点就去上班巡逻！',
        pinyin: 'Jìnwèijūn měitiān zǎoshang liù diǎn qǐchuáng pǎobù, qī diǎn jiù qù shàngbān xúnluó!',
        question: 'Mộ Dung Sương nói lịch sinh hoạt mỗi sáng của Cấm vệ quân là gì?',
        options: [
          '6 giờ thức dậy chạy bộ, 7 giờ đi làm tuần tra',
          '7 giờ thức dậy bơi lội, 8 giờ đá bóng',
          '5 giờ thức dậy ca hát, 6 giờ nghỉ ngơi',
        ],
        correctIndex: 0,
        explanation: '六点起床跑步 (6 giờ thức dậy chạy bộ), 七点就去上班巡逻 (7 giờ đi làm tuần tra).',
      },
      {
        id: 'hsk2-h10-l2',
        audioHanzi: '将士们踢足球玩得真快乐！不过那位乐师唱歌跳舞的节拍不对！',
        pinyin: 'Jiàngshìmen tī zúqiú wán de zhēn kuàilè! Búguò nà wèi yuèshī chànggē tiàowǔ de jiépāi búduì!',
        question: 'Giữa không khí hội Xúc cúc vui vẻ, Bùi Chiêu Ly phát hiện điều bất thường gì?',
        options: [
          'Quả cầu Xúc cúc bị rách giữa trận',
          'Nhịp ca hát nhảy múa của người nhạc công không đúng bình thường',
          'Sân thao trường quá nhỏ không đủ chỗ chơi',
        ],
        correctIndex: 1,
        explanation: '那位乐师唱歌跳舞的节拍不对 (Nhịp ca hát nhảy múa của nhạc công kia không đúng — đang truyền mật hiệu!).',
      },
      {
        id: 'hsk2-h10-l3',
        audioHanzi: '大人！那个人刚想把纸条洗掉，被我抢回来啦！',
        pinyin: 'Dàrén! Nàge rén gāng xiǎng bǎ zhǐtiáo xǐdiào, bèi wǒ qiǎng huílái la!',
        question: 'Bé Lâm Tú Anh vừa làm được chiến công nào sau lều quân?',
        options: [
          'Tìm thấy đôi giày đá bóng bị mất',
          'Giật lại mảnh giấy mật hiệu kẻ gian định giặt trôi trong chậu nước',
          'Đưa trà nóng cho Mộ Dung Sương',
        ],
        correctIndex: 1,
        explanation: '刚想把纸条洗掉，被我抢回来啦 (Vừa định giặt trôi mảnh giấy, bị muội giật lại được rồi!).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h10-s1',
        speaker: 'Mộ Dung Sương',
        context: 'Giới thiệu nếp rèn quân mỗi sáng với 起床 · 跑步 · 上班',
        hanzi: '禁卫军每天六点起床跑步，七点就去上班巡逻！',
        pinyin: 'Jìnwèijūn měitiān liù diǎn qǐchuáng pǎobù, qī diǎn jiù qù shàngbān xúnluó!',
        vi: 'Cấm vệ quân mỗi ngày 6 giờ thức dậy chạy bộ, 7 giờ đã đi làm tuần tra!',
        toneFocus: 'Chú ý thanh 3 ở 起 (qǐ) + thanh 2 ở 床 (chuáng), thanh 3 ở 跑 (pǎo) + thanh 4 ở 步 (bù).',
      },
      {
        id: 'hsk2-h10-s2',
        speaker: 'Thẩm Thanh Loan',
        context: 'Cổ vũ trận Xúc cúc với 踢足球 · 玩 · 快乐',
        hanzi: '将士们踢足球玩得真快乐！我们也顺便看看周围吧！',
        pinyin: 'Jiàngshìmen tī zúqiú wán de zhēn kuàilè! Wǒmen yě shùnbiàn kànkan zhōuwéi ba!',
        vi: 'Các tướng sĩ đá Xúc cúc chơi thật vui vẻ! Chúng ta cũng nhân tiện quan sát xung quanh nhé!',
        toneFocus: 'Đọc chuẩn 踢 (tī thanh 1) + 足球 (zúqiú hai thanh 2) và 快乐 (kuàilè hai thanh 4 dứt khoát).',
      },
      {
        id: 'hsk2-h10-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Vạch trần mật hiệu trong 唱歌 · 跳舞',
        hanzi: '那位乐师唱歌跳舞的节拍不对，他在给暗哨传暗号！',
        pinyin: 'Nà wèi yuèshī chànggē tiàowǔ de jiépāi búduì, tā zài gěi ànshào chuán ànhào!',
        vi: 'Nhịp ca hát nhảy múa của nhạc công kia không đúng, hắn đang truyền mật hiệu cho lính gác ngầm!',
        toneFocus: 'Nhấn rõ 唱歌 (chànggē) · 跳舞 (tiàowǔ) và biến điệu 不对 (búduì, thanh 2 + thanh 4).',
      },
    ],
    reading: {
      title: 'Hội Xúc Cúc Thao Trường Cấm Vệ & Mật Hiệu Trống (Đọc hiểu HSK 2 · Hồi 10)',
      hanziPassage:
        '清晨的禁卫校场旗帜飞扬。慕容霜告诉李兆修：“禁卫军每天早上六点起床跑步，七点就去上班巡逻，每天运动身体才好！”上午校场举行盛大的蹴鞠大会，将士们在红网前踢足球，沈清鸾和小林秀英站在木栏边拍手欢呼，大家玩得非常快乐。李兆修笑着想起现代人除了踢足球，还喜欢游泳和打篮球。可就在乐台唱歌跳舞最热闹的时候，裴昭离突然低声说：“那位鼓手唱歌跳舞的节拍不对，他在给暗哨传暗号！”这时，机灵的林秀英冲进后帐，从奸细水盆里抢回一张差点被洗掉的暗号纸条。三人在军帐里对照鼓点解开密码：今晚下大雪时，敌人就要动手！黄昏将至，慕容霜拔剑整军，准备在雪夜布下天罗地网！',
      pinyinPassage:
        'Qīngchén de jìnwèi xiàochǎng qízhì fēiyáng. Mùróng Shuāng gàosu Lǐ Zhàoxiū: "Jìnwèijūn měitiān zǎoshang liù diǎn qǐchuáng pǎobù, qī diǎn jiù qù shàngbān xúnluó, měitiān yùndòng shēntǐ cái hǎo!" Shàngwǔ xiàochǎng jǔxíng shèngdà de cùjū dàhuì, jiàngshìmen zài hóngwǎng qián tī zúqiú, Shěn Qīngluán hé xiǎo Lín Xiùyīng zhàn zài mùlán biān pāishǒu huānhū, dàjiā wán de fēicháng kuàilè. Lǐ Zhàoxiū xiàozhe xiǎngqǐ xiàndàirén chúle tī zúqiú, hái xǐhuan yóuyǒng hé dǎ lánqiú. Kě jiù zài yuètái chànggē tiàowǔ zuì rènào de shíhou, Péi Zhāolí tūrán dīshēng shuō: "Nà wèi gǔshǒu chànggē tiàowǔ de jiépāi búduì, tā zài gěi ànshào chuán ànhào!" Zhè shí, jīlíng de Lín Xiùyīng chōng jìn hòuzhàng, cóng jiānxì shuǐpén lǐ qiǎng huí yì zhāng chàdiǎn bèi xǐdiào de ànhào zhǐtiáo. Sānrén zài jūnzhàng lǐ duìzhào gǔdiǎn jiěkāi mìmǎ: jīnwǎn xià dàxuě shí, dírén jiù yào dòngshǒu! Huánghūn jiāng zhì, Mùróng Shuāng bájiàn zhěngjūn, zhǔnbèi zài xuěyè bùxià tiānluó-dìwǎng!',
      viTranslation:
        'Thao trường Cấm vệ sáng sớm cờ xí tung bay. Mộ Dung Sương nói với Lý Triêu Tu: "Cấm vệ quân mỗi sáng 6 giờ thức dậy chạy bộ, 7 giờ đi làm tuần tra, mỗi ngày vận động thân thể mới khỏe!" Buổi sáng thao trường mở đại hội Xúc cúc tưng bừng, các tướng sĩ đá bóng trước khung lưới đỏ, Thẩm Thanh Loan và bé Lâm Tú Anh đứng bên lan can gỗ vỗ tay reo hò, mọi người chơi vô cùng vui vẻ. Lý Triêu Tu mỉm cười nhớ người hiện đại ngoài đá bóng còn thích bơi lội và chơi bóng rổ. Nhưng ngay lúc sân khấu ca hát nhảy múa náo nhiệt nhất, Bùi Chiêu Ly chợt hạ giọng nói: "Nhịp ca hát nhảy múa của tay trống kia không đúng, hắn đang truyền mật hiệu cho lính gác ngầm!" Đúng lúc ấy, bé Lâm Tú Anh lanh lợi xông vào hậu trướng, giật lại từ chậu nước của tên nội gián tờ giấy mật hiệu suýt bị giặt trôi chữ. Ba người trong quân trướng đối chiếu nhịp trống giải mã: đêm nay lúc tuyết rơi lớn, kẻ địch sẽ ra tay! Hoàng hôn buông xuống, Mộ Dung Sương rút kiếm chỉnh quân, sẵn sàng giăng thiên la địa võng giữa đêm tuyết!',
      questions: [
        {
          id: 'hsk2-h10-r1',
          prompt: 'Bùi Chiêu Ly phát hiện kẻ nội gián truyền mật hiệu bằng cách nào?',
          options: [
            'Bắn pháo hoa giữa sân Xúc cúc',
            'Giấu mật hiệu trong nhịp trống khi ca hát nhảy múa trên nhạc đài (唱歌跳舞的节拍)',
            'Thả chim bồ câu qua tường thành',
          ],
          correctIndex: 1,
          explanation: '那位鼓手唱歌跳舞的节拍不对，他在给暗哨传暗号！(Nhịp trống khi ca hát nhảy múa của tay trống kia là mật hiệu!).',
        },
        {
          id: 'hsk2-h10-r2',
          prompt: 'Ai đã nhanh tay giật lại mảnh giấy mật hiệu trước khi bị giặt trôi trong chậu nước?',
          options: [
            'Bé Lâm Tú Anh (林秀英)',
            'Chủ thương hội Tô Minh Nguyệt',
            'Lái thuyền kênh đào Tây Thị',
          ],
          correctIndex: 0,
          explanation: '机灵的林秀英冲进后帐，从奸细水盆里抢回一张差点被洗掉的暗号纸条.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h10-w1',
        promptVi: 'Ghép câu: "Cấm vệ quân mỗi ngày 6 giờ thức dậy chạy bộ."',
        targetHanzi: '禁卫军每天六点起床跑步。',
        pinyin: 'Jìnwèijūn měitiān liù diǎn qǐchuáng pǎobù.',
        tokens: ['禁卫军', '每天', '六点', '起床跑步。'],
        focusChars: ['起', '跑', '动'],
      },
      {
        id: 'hsk2-h10-w2',
        promptVi: 'Ghép câu: "Các tướng sĩ đá bóng chơi thật vui vẻ!"',
        targetHanzi: '将士们踢足球玩得真快乐！',
        pinyin: 'Jiàngshìmen tī zúqiú wán de zhēn kuàilè!',
        tokens: ['将士们', '踢足球', '玩得', '真快乐！'],
        focusChars: ['玩', '快', '乐'],
      },
    ],
  },
  11: {
    hoi: 11,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 11/12 (Đêm Tuyết Phục Kích · Câu Phức 因为…所以 / 虽然…但是)',
    coverageSummary:
      'Luyện trọn bộ 12 từ HSK 2 Hồi 11 (因为, 所以, 虽然, 但是, 别, 再, 懂, 回答, 介绍, 等, 站, 教室) với câu phức nhân quả/chuyển ngoặt, mệnh lệnh cấm đoán 别 + V và bổ ngữ kết quả 听懂了.',
    listening: [
      {
        id: 'hsk2-h11-l1',
        audioHanzi: '因为今晚下大雪，所以刺客以为没人巡夜！',
        pinyin: 'Yīnwèi jīnwǎn xià dàxuě, suǒyǐ cìkè yǐwéi méi rén xúnyè!',
        question: 'Nghe Mộ Dung Sương phân tích: vì sao thích khách dám đột nhập kho mật đêm nay?',
        options: [
          'Vì đêm nay có hội đèn lồng ngoài phố',
          'Vì đêm nay tuyết rơi lớn, nên thích khách tưởng không có ai tuần đêm',
          'Vì cửa kho mật bị hỏng từ hôm qua',
        ],
        correctIndex: 1,
        explanation: '因为今晚下大雪，所以刺客以为没人巡夜！(Cặp nhân quả 因为…所以…).',
      },
      {
        id: 'hsk2-h11-l2',
        audioHanzi: '站住！别动！再跑我就不客气了！',
        pinyin: 'Zhànzhù! Bié dòng! Zài pǎo wǒ jiù bú kèqi le!',
        question: 'Mộ Dung Sương đã hạ khẩu lệnh gì khi chặn đường tên thích khách?',
        options: [
          'Đứng lại! Đừng nhúc nhích! Chạy nữa ta sẽ không khách sáo đâu!',
          'Hãy ngồi xuống uống trà rồi nói chuyện!',
          'Mau mở cửa kho ra cho ta xem!',
        ],
        correctIndex: 0,
        explanation: '站住 (đứng lại) · 别动 (đừng nhúc nhích) · 再跑 (chạy nữa).',
      },
      {
        id: 'hsk2-h11-l3',
        audioHanzi: '就在这间教室里老实回答问题，别再说谎了！',
        pinyin: 'Jiù zài zhè jiān jiàoshì lǐ lǎoshi huídá wèntí, bié zài shuōhuǎng le!',
        question: 'Lý Triêu Tu yêu cầu tên thích khách làm gì trong gian giảng đường nhỏ của phủ nha?',
        options: [
          'Viết lại bài thơ về mùa đông Trường An',
          'Thành thật trả lời câu hỏi, đừng nói dối nữa',
          'Đợi đến sáng mai mới mở cửa hỏi cung',
        ],
        correctIndex: 1,
        explanation: '老实回答问题 (thành thật trả lời câu hỏi), 别再说谎了 (đừng nói dối nữa).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h11-s1',
        speaker: 'Mộ Dung Sương',
        context: 'Luyện câu phức nhân quả 因为…，所以… giữa đêm tuyết',
        hanzi: '因为今晚下大雪，所以刺客以为没人巡夜！',
        pinyin: 'Yīnwèi jīnwǎn xià dàxuě, suǒyǐ cìkè yǐwéi méi rén xúnyè!',
        vi: 'Bởi vì đêm nay tuyết rơi lớn, cho nên thích khách tưởng không ai tuần đêm!',
        toneFocus: 'Nhấn chắc cặp 因为 (yīnwèi) — 所以 (suǒyǐ) và ngắt nhịp rõ sau dấu phẩy.',
      },
      {
        id: 'hsk2-h11-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Luyện bổ ngữ kết quả 听懂了 & câu chuyển ngoặt 虽然…，但是…',
        hanzi: '我都听懂了！你的计划虽然很巧妙，但是已经失败了！',
        pinyin: 'Wǒ dōu tīngdǒng le! Nǐ de jìhuà suīrán hěn qiǎomiào, dànshì yǐjīng shībài le!',
        vi: 'Ta đều nghe hiểu rồi! Kế hoạch của ngươi tuy rất tinh vi, nhưng đã thất bại rồi!',
        toneFocus: 'Đọc rõ 听懂了 (tīngdǒng le) và cặp đối lập 虽然 (suīrán) — 但是 (dànshì).',
      },
      {
        id: 'hsk2-h11-s3',
        speaker: 'Hồ Hồng Nhung',
        context: 'Luyện khẩu ngữ cấm đoán 别, chờ đợi 等 & giới thiệu 介绍',
        hanzi: '李大人别急，西域路上我等着再给你介绍大人物！',
        pinyin: 'Lǐ dàrén bié jí, Xīyù lùshàng wǒ děngzhe zài gěi nǐ jièshào dàrénwù!',
        vi: 'Lý đại nhân đừng vội, trên đường Tây Vực ta đợi giới thiệu thêm đại nhân vật cho ngài!',
        toneFocus: 'Chú ý 别急 (bié jí), 等着 (děngzhe) và 介绍 (jièshào hai thanh 4 dứt khoát).',
      },
    ],
    reading: {
      title: 'Đêm Tuyết Phục Kích Phủ Nha & Tấm Ngọc Bài Tây Vực (Đọc hiểu HSK 2 · Hồi 11)',
      hanziPassage:
        '大雪纷飞的夜晚，长安府衙的红灯笼映着白雪。慕容霜低声说：“因为今晚下大雪，所以刺客以为没人巡夜！”李兆修让大家先等一下，等黑衣人摸到密库拿到假印盒再一起行动。果然，刺客刚抱着红木印盒跑出来，慕容霜立刻拔剑大喊：“站住！别动！再跑我就不客气了！”沈清鸾举灯照路，程日灵锁紧库门，人赃并获！就在这时，撑着油纸伞的胡红绒现身雪夜。李兆修毫不退缩地说：“我都听懂了！你的计划虽然很巧妙，但是已经失败了！”随后在府衙的小教室里，刺客老实回答了所有问题，供出假银正准备运往西域。虽然胡红绒借着大雪逃走，但是她留下一块月纹玉牌，笑着说等着在西域再给李大人介绍大人物。天亮时雪停了，虽然这一夜很辛苦，但是证据齐全，今天公堂一定能彻底破案！',
      pinyinPassage:
        'Dàxuě fēnfēi de yèwǎn, Cháng\'ān fǔyá de hóng dēnglong yìngzhe báixuě. Mùróng Shuāng dīshēng shuō: "Yīnwèi jīnwǎn xià dàxuě, suǒyǐ cìkè yǐwéi méi rén xúnyè!" Lǐ Zhàoxiū ràng dàjiā xiān děng yíxià, děng hēiyīrén mōdào mìkù nádào jiǎ yìnhé zài yìqǐ xíngdòng. Guǒrán, cìkè gāng bàozhe hóngmù yìnhé pǎo chūlái, Mùróng Shuāng lìkè bájiàn dàhǎn: "Zhànzhù! Bié dòng! Zài pǎo wǒ jiù bú kèqi le!" Shěn Qīngluán jǔdēng zhàolù, Chéng Rìlíng suǒjǐn kùmén, rénzāngbìnghuò! Jiù zài zhè shí, chēngzhe yóuzhǐsǎn de Hú Hóngróng xiànshēn xuěyè. Lǐ Zhàoxiū háobù tuìsuō de shuō: "Wǒ dōu tīngdǒng le! Nǐ de jìhuà suīrán hěn qiǎomiào, dànshì yǐjīng shībài le!" Suíhòu zài fǔyá de xiǎo jiàoshì lǐ, cìkè lǎoshi huídá le suǒyǒu wèntí, gòngchū jiǎyín zhèng zhǔnbèi yùnwǎng Xīyù. Suīrán Hú Hóngróng jièzhe dàxuě táozǒu, dànshì tā liúxià yí kuài yuèwén yùpái, xiàozhe shuō děngzhe zài Xīyù zài gěi Lǐ dàrén jièshào dàrénwù. Tiānliàng shí xuě tíng le, suīrán zhè yí yè hěn xīnkǔ, dànshì zhèngjù qíquán, jīntiān gōngtáng yídìng néng chèdǐ pò\'àn!',
      viTranslation:
        'Đêm tuyết bay mù mịt, đèn lồng đỏ Phủ nha Trường An rọi sáng nền tuyết trắng. Mộ Dung Sương hạ giọng nói: "Bởi vì đêm nay tuyết rơi lớn, cho nên thích khách tưởng không ai tuần đêm!" Lý Triêu Tu bảo mọi người khoan đợi một chút, chờ kẻ áo đen mò vào kho mật lấy hộp ấn giả rồi mới cùng nhau hành động. Quả nhiên, thích khách vừa ôm hộp ấn gỗ đỏ lao ra, Mộ Dung Sương lập tức rút kiếm quát lớn: "Đứng lại! Đừng nhúc nhích! Chạy nữa ta sẽ không khách sáo đâu!" Thẩm Thanh Loan giơ đèn soi đường, Trình Nhật Linh khóa chặt cửa kho, bắt trọn cả người lẫn tang vật! Đúng lúc đó, Hồ Hồng Nhung che ô giấy dầu hiện thân giữa đêm tuyết. Lý Triêu Tu không hề nao núng đáp: "Ta đều nghe hiểu rồi! Kế hoạch của ngươi tuy rất tinh vi, nhưng đã thất bại rồi!" Sau đó trong gian phòng học nhỏ của phủ nha, tên thích khách thành thật trả lời mọi câu hỏi, khai ra bạc giả đang chuẩn bị tuồn sang Tây Vực. Tuy Hồ Hồng Nhung mượn trận tuyết lớn tẩu thoát, nhưng ả để lại một tấm ngọc bài khắc trăng khuyết, cười nói sẽ đợi ở Tây Vực giới thiệu thêm đại nhân vật cho Lý đại nhân. Trời sáng tuyết tạnh, tuy đêm nay vô cùng vất vả, nhưng chứng cứ đã đầy đủ, công đường hôm nay nhất định phá án triệt để!',
      questions: [
        {
          id: 'hsk2-h11-r1',
          prompt: 'Lý Triêu Tu thẩm vấn tên thích khách ở đâu và hắn đã khai ra điểm đến nào của lô bạc giả?',
          options: [
            'Tại bến thuyền kênh đào; chuyển xuống phương Nam',
            'Tại gian giảng đường nhỏ của phủ nha (小教室); chuẩn bị vận chuyển sang Tây Vực (西域)',
            'Tại thao trường Cấm vệ; cất giấu trong quân trướng',
          ],
          correctIndex: 1,
          explanation: '在府衙的小教室里，刺客老实回答了所有问题，供出假银正准备运往西域.',
        },
        {
          id: 'hsk2-h11-r2',
          prompt: 'Trước khi rút lui vào màn tuyết dày, Hồ Hồng Nhung đã để lại manh mối gì?',
          options: [
            'Một bức thư nặc danh viết bằng mực đỏ',
            'Một chiếc đèn lồng đỏ của Tây Thị',
            'Một tấm ngọc bài khắc hoa văn trăng khuyết (月纹玉牌) kèm lời hẹn gặp trên đường Tây Vực',
          ],
          correctIndex: 2,
          explanation: '她留下一块月纹玉牌，笑着说等着在西域再给李大人介绍大人物.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h11-w1',
        promptVi: 'Ghép câu nhân quả: "Bởi vì đêm nay tuyết rơi lớn, cho nên thích khách tưởng không ai tuần đêm."',
        targetHanzi: '因为今晚下大雪，所以刺客以为没人巡夜。',
        pinyin: 'Yīnwèi jīnwǎn xià dàxuě, suǒyǐ cìkè yǐwéi méi rén xúnyè.',
        tokens: ['因为', '今晚下大雪，', '所以', '刺客以为没人巡夜。'],
        focusChars: ['因', '所', '雪'],
      },
      {
        id: 'hsk2-h11-w2',
        promptVi: 'Ghép câu chuyển ngoặt: "Tuy đêm nay rất vất vả, nhưng chúng ta đã bắt trọn người lẫn tang vật!"',
        targetHanzi: '虽然这一夜很辛苦，但是我们终于人赃并获！',
        pinyin: 'Suīrán zhè yí yè hěn xīnkǔ, dànshì wǒmen zhōngyú rénzāngbìnghuò!',
        tokens: ['虽然', '这一夜很辛苦，', '但是', '我们终于人赃并获！'],
        focusChars: ['虽', '但', '懂'],
      },
    ],
  },
  12: {
    hoi: 12,
    examLabel: '4 Kỹ Năng HSK 2 · Hồi 12/12 (Đại Kết Cục Phủ Doãn · Tổng Ôn 150 Từ HSK 2)',
    coverageSummary:
      'Luyện trọn bộ 12 từ cuối HSK 2 (为什么, 一起, 一下, 也, 吧, 它, 男, 女, 日, 去年, 生日, 公司) cùng mẫu câu hỏi nguyên nhân 为什么, làm dịu động tác V + 一下 và lời rủ rê 一起…吧!',
    listening: [
      {
        id: 'hsk2-h12-l1',
        audioHanzi: '请你解释一下：从去年十月十五日开始，为什么把官银换成它？',
        pinyin: 'Qǐng nǐ jiěshì yíxià: cóng qùnián shíyuè shíwǔ rì kāishǐ, wèishénme bǎ guānyín huànchéng tā?',
        question: 'Trên công đường Phủ nha, Lý Triêu Tu chất vấn kẻ phạm tội về sự việc bắt đầu từ thời điểm nào?',
        options: [
          'Từ ngày 15 tháng 10 năm ngoái (去年十月十五日)',
          'Từ ngày 1 tháng 5 năm nay',
          'Từ đêm giao thừa hai năm trước',
        ],
        correctIndex: 0,
        explanation: '从去年十月十五日开始 (Từ ngày 15 tháng 10 năm ngoái) — văn viết công văn dùng 日 thay 号.',
      },
      {
        id: 'hsk2-h12-l2',
        audioHanzi: '今天也是公子的生日！祝公子生日快乐，一路平安！',
        pinyin: 'Jīntiān yě shì gōngzǐ de shēngrì! Zhù gōngzǐ shēngrì kuàilè, yílù píng\'ān!',
        question: 'Ngoài việc thăng Ngũ phẩm Khâm sai, Diệp Thanh Dao chúc mừng Lý Triêu Tu nhân dịp gì trong vườn hoa mai?',
        options: [
          'Ngày khai trương dược phòng mới',
          'Ngày sinh nhật của Lý Triêu Tu (公子的生日)',
          'Ngày hội đèn lồng đầu xuân',
        ],
        correctIndex: 1,
        explanation: '今天也是公子的生日！(Hôm nay cũng là sinh nhật công tử!).',
      },
      {
        id: 'hsk2-h12-l3',
        audioHanzi: '西域各处商号我都打点好了，大家一起去西边吧！',
        pinyin: 'Xīyù gèchù shānghào wǒ dōu dǎdiǎn hǎo le, dàjiā yìqǐ qù xībiān ba!',
        question: 'Tô Minh Nguyệt thông báo đã hoàn tất công việc hậu cần nào cho chuyến Tây hành?',
        options: [
          'Đã thu xếp chu toàn các thương hiệu dọc tuyến Tây Vực',
          'Đã đóng cửa toàn bộ cửa hàng ở Tây Thị',
          'Đã gửi thư xin hoãn chuyến đi sang năm sau',
        ],
        correctIndex: 0,
        explanation: '西域各处商号我都打点好了 (Các thương hiệu dọc Tây Vực thiếp đều thu xếp xong rồi).',
      },
    ],
    speaking: [
      {
        id: 'hsk2-h12-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Luyện chất vấn chuẩn HSK 2 với 一下 · 去年 · 日 · 为什么 · 它',
        hanzi: '请你解释一下：从去年十月十五日开始，为什么把官银换成它？',
        pinyin: 'Qǐng nǐ jiěshì yíxià: cóng qùnián shíyuè shíwǔ rì kāishǐ, wèishénme bǎ guānyín huànchéng tā?',
        vi: 'Hãy giải thích một chút: từ ngày 15 tháng 10 năm ngoái, tại sao lại đổi bạc công thành thỏi giả này?',
        toneFocus: 'Đọc rõ biến điệu 一下 (yíxià) và nhấn câu hỏi 为什么 (wèishénme).',
      },
      {
        id: 'hsk2-h12-s2',
        speaker: 'Diệp Thanh Dao',
        context: 'Chúc mừng sinh nhật kết hợp phó từ 也 & 生日',
        hanzi: '今天也是公子的生日！祝公子生日快乐，一路平安！',
        pinyin: 'Jīntiān yě shì gōngzǐ de shēngrì! Zhù gōngzǐ shēngrì kuàilè, yílù píng\'ān!',
        vi: 'Hôm nay cũng là sinh nhật công tử! Chúc công tử sinh nhật vui vẻ, thượng lộ bình an!',
        toneFocus: 'Ngắt nhịp mềm mại ở 也是 (yě shì) và đọc trọn 生日快乐 (shēngrì kuàilè).',
      },
      {
        id: 'hsk2-h12-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Hô vang lời xuất hành mở Thiên 3 với 一起 + V + 吧！',
        hanzi: '谢谢大家！我们一起出发，开启第三篇《钦差西行》吧！',
        pinyin: 'Xièxie dàjiā! Wǒmen yìqǐ chūfā, kāiqǐ dì-sān piān "Qīnchāi Xīxíng" ba!',
        vi: 'Cảm ơn mọi người! Chúng ta cùng xuất phát, mở ra Thiên 3 "Khâm Sai Tây Hành" nhé!',
        toneFocus: 'Đọc đầy khí thế cụm 一起出发 (yìqǐ chūfā) và hạ nhẹ trợ từ 吧 (ba) cuối câu.',
      },
    ],
    reading: {
      title: 'Phá Án Phủ Doãn, Sắc Phong Ngũ Phẩm Khâm Sai & Khải Hành Cổng Tây (Đọc hiểu HSK 2 · Hồi 12)',
      hanziPassage:
        '阳光照进长安府衙大堂，假银和铜印整齐摆在红托盘上。李兆修指着证物问主犯：“请你解释一下：从去年十月十五日开始，为什么把官银换成它？”魏府尹拍下惊堂木，依法严判罪犯，同时念曹孟灵及时报信立功，免去重罪，让他随行核对西域账目。曹孟灵感动地说：“多谢大人宽恕！以后西行查账，我也一定尽心尽力！”随后，魏府尹宣读皇诏，升李兆修为五品钦差，特赐云龙金牌！裴昭离笑着祝贺，大案终于水落石出。这天也正好是李兆修的生日，梅花园里飘着细雪，叶青瑶端来长寿面，苏明月、沈清鸾、裴昭离和女将军慕容霜以及长安男女朋友一起举杯祝他生日快乐！出发前，苏明月像打理大公司一样把西域商号后勤安排妥当，慕容霜整顿好战马与护卫军。清晨西门大开，李兆修骑马回望城墙上挥手送行的挚友，高声说：“谢谢大家！我们一起出发，开启第三篇《钦差西行》吧！”',
      pinyinPassage:
        'Yángguāng zhào jìn Cháng\'ān fǔyá dàtáng, jiǎyín hé tóngyìn zhěngqí bǎi zài hóng tuōpán shàng. Lǐ Zhàoxiū zhǐzhe zhèngwù wèn zhǔfàn: "Qǐng nǐ jiěshì yíxià: cóng qùnián shíyuè shíwǔ rì kāishǐ, wèishénme bǎ guānyín huànchéng tā?" Wèi fǔyǐn pāixià jīngtángmù, yīfǎ yánpàn zuìfàn, tóngshí niàn Cáo Mènglíng jíshí bàoxìn lìgōng, miǎnqù zhòngzuì, ràng tā suíxíng héduì Xīyù zhàngmù. Cáo Mènglíng gǎndòng de shuō: "Duōxiè dàrén kuānshù! Yǐhòu xīxíng cházhàng, wǒ yě yídìng jìnxīn jìnlì!" Suíhòu, Wèi fǔyǐn xuāndú huángzhào, shēng Lǐ Zhàoxiū wéi wǔpǐn qīnchāi, tècì yúnlóng jīnpái! Péi Zhāolí xiàozhe zhùhè, dà\'àn zhōngyú shuǐluòshíchū. Zhè tiān yě zhènghǎo shì Lǐ Zhàoxiū de shēngrì, méihuāyuán lǐ piāozhe xìxuě, Yè Qīngyáo duānlái chángshòumiàn, Sū Míngyuè, Shěn Qīngluán, Péi Zhāolí hé nǚ jiāngjūn Mùróng Shuāng yǐjí Cháng\'ān nánnǚ péngyou yìqǐ jǔbēi zhù tā shēngrì kuàilè! Chūfā qián, Sū Míngyuè xiàng dǎlǐ dà gōngsī yíyàng bǎ Xīyù shānghào hòuqín ānpái tuǒdàng, Mùróng Shuāng zhěngdùn hǎo zhànmǎ yǔ hùwèijūn. Qīngchén xīmén dàkāi, Lǐ Zhàoxiū qímǎ huíwàng chéngqiáng shàng huīshǒu sòngxíng de zhìyǒu, gāoshēng shuō: "Xièxie dàjiā! Wǒmen yìqǐ chūfā, kāiqǐ dì-sān piān Qīnchāi Xīxíng ba!"',
      viTranslation:
        'Ánh nắng rọi vào đại đường Phủ nha Trường An, bạc giả và ấn đồng bày ngay ngắn trên khay gấm đỏ. Lý Triêu Tu chỉ vào tang vật hỏi kẻ chủ mưu: "Hãy giải thích một chút: từ ngày 15 tháng 10 năm ngoái, tại sao lại đổi bạc công thành thỏi giả này?" Phủ Doãn Ngụy Đồng Trọng gõ kinh đường mộc, chiếu luật nghiêm trị kẻ có tội, đồng thời xét Tào Mạnh Linh kịp thời báo tin lập công nên miễn trọng tội, cho đi theo đối chiếu sổ sách Tây Vực. Tào Mạnh Linh cảm động nói: "Đa tạ đại nhân khoan thứ! Sau này Tây hành tra sổ, ta cũng nhất định hết lòng tận sức!" Tiếp đó, Phủ Doãn tuyên đọc hoàng chiếu, thăng Lý Triêu Tu làm Ngũ phẩm Khâm sai, đặc ban kim bài Mây Rồng! Bùi Chiêu Ly mỉm cười chúc mừng, đại án cuối cùng đã sáng tỏ. Hôm ấy cũng trùng đúng sinh nhật Lý Triêu Tu, trong vườn hoa mai tuyết bay lất phất, Diệp Thanh Dao bưng tới mì trường thọ, Tô Minh Nguyệt, Thẩm Thanh Loan, Bùi Chiêu Ly cùng nữ tướng quân Mộ Dung Sương và nam nữ bằng hữu Trường An cùng nâng chén chúc chàng sinh nhật vui vẻ! Trước khi xuất phát, Tô Minh Nguyệt thu xếp hậu cần các thương hiệu Tây Vực quy củ như điều hành công ty lớn, Mộ Dung Sương chỉnh đốn chiến mã và quân hộ vệ. Sáng sớm cổng Tây mở rộng, Lý Triêu Tu cưỡi ngựa ngoái nhìn tri kỷ vẫy tay tiễn trên tường thành, hô vang: "Cảm ơn mọi người! Chúng ta cùng xuất phát, mở ra Thiên 3 Khâm Sai Tây Hành nhé!"',
      questions: [
        {
          id: 'hsk2-h12-r1',
          prompt: 'Vì sao Tào Mạnh Linh được Phủ Doãn Ngụy Đồng Trọng miễn trọng tội và cho đi theo đoàn Tây hành?',
          options: [
            'Vì hắn kịp thời gửi mật thư báo tin lập công (及时报信立功) và sẽ giúp đối chiếu sổ sách Tây Vực',
            'Vì hắn là người thân trong gia tộc của Tô Minh Nguyệt',
            'Vì hắn đã bắt giữ được Hồ Hồng Nhung ngoài cổng thành',
          ],
          correctIndex: 0,
          explanation: '念曹孟灵及时报信立功，免去重罪，让他随行核对西域账目.',
        },
        {
          id: 'hsk2-h12-r2',
          prompt: 'Lý Triêu Tu được thăng chức phẩm nào và rời Trường An qua cổng thành nào để mở màn Thiên 3 (HSK 3)?',
          options: [
            'Thăng Bát phẩm Thư lại, rời qua cổng Đông',
            'Thăng Ngũ phẩm Khâm sai (五品钦差), nhận kim bài Mây Rồng và xuất hành qua cổng Tây (西门)',
            'Thăng Thất phẩm Phán quan, ở lại Trường An trông giữ kho bạc',
          ],
          correctIndex: 1,
          explanation: '升李兆修为五品钦差，特赐云龙金牌… 清晨西门大开，开启第三篇《钦差西行》!',
        },
      ],
    },
    writing: [
      {
        id: 'hsk2-h12-w1',
        promptVi: 'Ghép câu: "Hôm nay cũng là sinh nhật công tử! Chúc công tử sinh nhật vui vẻ!"',
        targetHanzi: '今天也是公子的生日！祝公子生日快乐！',
        pinyin: 'Jīntiān yě shì gōngzǐ de shēngrì! Zhù gōngzǐ shēngrì kuàilè!',
        tokens: ['今天也是', '公子的生日！', '祝公子', '生日快乐！'],
        focusChars: ['也', '生', '日'],
      },
      {
        id: 'hsk2-h12-w2',
        promptVi: 'Ghép câu: "Cảm ơn mọi người! Chúng ta cùng nhau xuất phát đi Tây Vực nhé!"',
        targetHanzi: '谢谢大家！我们一起出发去西域吧！',
        pinyin: 'Xièxie dàjiā! Wǒmen yìqǐ chūfā qù Xīyù ba!',
        tokens: ['谢谢大家！', '我们一起', '出发', '去西域吧！'],
        focusChars: ['一', '起', '吧'],
      },
    ],
  },
};
