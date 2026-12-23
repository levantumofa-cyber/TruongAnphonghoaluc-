import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 10 / 12 (QUYỂN HẠ HSK 1 — 6 CẢNH): NHẬT KÝ THÁNG NĂM, DỊCH TRẠM TRƯỜNG AN & BÓNG DÁNG HỒ HỒNG NHUNG
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 9 ("去第十回核对日期！"):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1: Ngày tháng 年/月/号/星期/今天/明天/昨天, báo tin 打电话, phương tiện 出租车/火车站/飞机/开.
 * - Quy tụ Lâm Văn Tuân, Lâm An Nhược, Ngụy Đồng Trọng, Trình Vân Lăng, Tô Minh Nguyệt & màn xuất hiện kịch tính của đối trọng Hồ Hồng Nhung!
 */
export const HSK1_HOI10_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-10',
  number: 10,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 10: Nhật Ký Tháng Năm, Dịch Trạm & Ấn Sen Đỏ',
  theme: 'Quyển Hạ (Hồi 10/12) · Ngày tháng 年/月/号/星期, Báo tin 打电话 & Phương tiện 坐……去',
  sceneTheme: 'scene-market',
  sceneLabel: 'Thư Phòng Niên Lịch & Dịch Trạm Trường An · 6 Cảnh',
  setting: 'Thư phòng đối chiếu lịch của Lâm Văn Tuân, đại lộ bến xe ngựa, Dịch Trạm Trường An của Tô Minh Nguyệt & hoàng hôn cổng trạm',
  summary:
    'Tại thư phòng, Lâm Văn Tuân và Lâm An Nhược đối chiếu ngày tháng (五月十号星期三) phát hiện lô hồng hoa cung đình bị chuyển đi ngay hôm qua (昨天)! Lý Triêu Tu lập tức thả bồ câu cấp báo (liên hệ mẫu câu 打电话) cho Ngụy Đồng Trọng và Trình Vân Lăng, rồi cả nhóm bắt xe thuê (坐出租车) chạy gấp tới Dịch Trạm (火车站). Nhờ Tô Minh Nguyệt trợ giúp tìm thấy thùng gỗ mang ấn hoa sen đỏ, nhưng khi hoàng hôn buông xuống, nữ đối trọng bí ẩn Hồ Hồng Nhung bất ngờ vén rèm xe mỉm cười lạnh lùng — mở cao trào Hồi 11–12!',
  npcs: ['Lâm Văn Tuân', 'Lâm An Nhược', 'Ngụy Đồng Trọng', 'Trình Vân Lăng', 'Tô Minh Nguyệt', 'Hồ Hồng Nhung'],

  vocab12: [
    { hanzi: '年', pinyin: 'nián', meaning: 'Năm', tip: '今年 (năm nay), 明年 (năm sau).' },
    { hanzi: '月', pinyin: 'yuè', meaning: 'Tháng', tip: '五月 (tháng 5) — số đếm + 月.' },
    { hanzi: '号', pinyin: 'hào', meaning: 'Ngày (trong tháng)', tip: '五月十号 (ngày 10 tháng 5).' },
    { hanzi: '星期', pinyin: 'xīngqī', meaning: 'Tuần, thứ', tip: '星期三 (Thứ Tư), 星期四 (Thứ Năm).' },
    { hanzi: '今天', pinyin: 'jīntiān', meaning: 'Hôm nay', tip: '今天是五月十一号星期四.' },
    { hanzi: '明天', pinyin: 'míngtiān', meaning: 'Ngày mai', tip: '明天见 (Hẹn gặp ngày mai).' },
    { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'Hôm qua', tip: '昨天五月十号运走的 (Chuyển đi hôm qua ngày 10/5).' },
    { hanzi: '打电话', pinyin: 'dǎ diànhuà', meaning: 'Gọi điện thoại / báo tin', tip: '给朋友打电话 (Gọi điện cho bạn bè).' },
    { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'Xe taxi / xe thuê', tip: '坐出租车去火车站 (Đi xe thuê tới trạm).' },
    { hanzi: '火车站', pinyin: 'huǒchēzhàn', meaning: 'Ga tàu hỏa / dịch trạm', tip: '去火车站查记录 (Tới ga/trạm tra hồ sơ).' },
    { hanzi: '飞机', pinyin: 'fēijī', meaning: 'Máy bay', tip: '坐飞机很快！(Đi máy bay rất nhanh!).' },
    { hanzi: '开', pinyin: 'kāi', meaning: 'Mở, lái (xe)', tip: '开车 (lái xe), 打开木箱 (mở thùng gỗ).' },
  ],

  masterWords: getHsk1WordsForHoi12(10),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[10],

  grammar: [
    {
      title: '1. Trật tự chuẩn Năm – Tháng – Ngày – Thứ (Lớn → Nhỏ)',
      formula: 'Năm (年) + Tháng (月) + Ngày (号) + Thứ (星期几)',
      note: 'Ngược hoàn toàn với tiếng Việt! VD: “Thứ Tư ngày 10 tháng 5” phải nói là 五月十号星期三 (Tháng 5 → Ngày 10 → Thứ Tư).',
    },
    {
      title: '2. Diễn tả phương tiện di chuyển & liên lạc: 坐 + Phương tiện + 去 | 给 + Ai đó + 打电话',
      formula: 'Chủ ngữ + 坐出租车 / 坐飞机 + 去 + Địa điểm  |  给 + Người nhận + 打电话',
      note: 'Phương tiện luôn đặt TRƯỚC động từ 去: 我们坐出租车去火车站 (我们去火车站坐出租车 nghĩa khác: tới ga rồi mới bắt taxi!).',
    },
  ],

  grammarSamples: [
    { hanzi: '今天是五月十一号星期四，昨天是五月十号星期三！', vi: 'Hôm nay là Thứ Năm ngày 11 tháng 5, hôm qua là Thứ Tư ngày 10 tháng 5!' },
    { hanzi: '我先给魏大人和朋友打电话报信！', vi: 'Ta gọi điện / cấp báo cho Ngụy đại nhân và bằng hữu trước!' },
    { hanzi: '时间紧，我们坐出租车去火车站吧！', vi: 'Thời gian gấp lắm, chúng ta đi xe thuê tới dịch trạm / ga tàu hỏa thôi!' },
    { hanzi: '以后去很远的地方，可以坐飞机去！', vi: 'Sau này đi nơi rất xa, có thể đi máy bay tới!' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Hồi 10 · Trật tự Ngày Tháng & 坐出租车去火车站',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi10-canh-1',
      title: 'Cảnh 1 · Đối Chiếu Niên Lịch (年 / 月 / 号 / 星期 / 昨天)',
      image: '/assets/hoi10/canh-1.jpg',
      frameStyle: '3 khung thư phòng nắng sáng mới vẽ: Lâm Văn Tuân trải cuộn niên lịch cổ, Lâm An Nhược chỉ dấu mực đỏ bên bàn tính, Lý Triêu Tu & Bùi Chiêu Ly chạm mắt đầy kịch tính khi ghép khớp ngày tháng',
      narration:
        'Quay lại thư phòng, lão quan trí sĩ Lâm Văn Tuân mở rộng cuộn niên lịch Đại Đường cùng thư lại tập sự Lâm An Nhược đối chiếu tờ xuất dược. Ngón tay Lâm An Nhược dừng ngay tại dấu son đậm: hôm nay là Thứ Năm ngày 11 tháng 5, còn lô hồng hoa đã bị chuyển ra Dịch Trạm ngay hôm qua Thứ Tư ngày 10 tháng 5 (昨天五月十号星期三)!',
      vocabFocus: ['年', '月', '号', '星期', '今天', '昨天'],
      panels: [
        {
          panelId: '10-1-1',
          speaker: 'Lâm Văn Tuân',
          pose: 'Trải rộng cuộn niên lịch cổ trên bàn gỗ · Ánh mắt nghiêm nghị phân tích',
          hanzi: '今年五月的旧历在这里，我们马上核对日期！',
          pinyin: 'Jīnnián wǔ yuè de jiùlì zài zhèlǐ, wǒmen mǎshàng héduì rìqī!',
          vi: 'Niên lịch tháng Năm năm nay ở đây rồi, chúng ta đối chiếu ngày tháng ngay!',
          bubbleAnchor: { left: 30, top: 8, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '10-1-2',
          speaker: 'Lâm An Nhược',
          pose: 'Chỉ tay lên vệt mực son đỏ trong sổ mục cạnh chiếc bàn tính gỗ',
          hanzi: '今天是五月十一号星期四，药材是昨天五月十号星期三运走的！',
          pinyin: 'Jīntiān shì wǔ yuè shíyī hào xīngqīsì, yàocái shì zuótiān wǔ yuè shí hào xīngqīsān yùnzǒu de!',
          vi: 'Hôm nay là Thứ Năm ngày 11/5, dược liệu bị chuyển đi vào hôm qua Thứ Tư ngày 10/5!',
          bubbleAnchor: { left: 55, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '10-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Ngẩng đầu nhìn Bùi Chiêu Ly đầy khẩn trương bên ô cửa nắng',
          hanzi: '昨天刚运走！那批货现在一定还在长安驿站！',
          pinyin: "Zuótiān gāng yùnzǒu! Nà pī huò xiànzài yídìng hái zài Cháng'ān yìzhàn!",
          vi: 'Mới chuyển đi hôm qua! Lô hàng đó lúc này chắc chắn vẫn còn ở Dịch Trạm Trường An!',
          bubbleAnchor: { left: 6, top: 56, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '10-1-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Chạm nhẹ tay lên tờ nhật ký · Quyết đoán đề ra kế hoạch',
          hanzi: '我们马上报信，再赶去驿站拦截！',
          pinyin: 'Wǒmen mǎshàng bàoxìn, zài gǎnqù yìzhàn lánjié!',
          vi: 'Chúng ta lập tức báo tin, rồi chạy gấp tới dịch trạm chặn lại!',
          bubbleAnchor: { left: 41, top: 55, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi10-canh-2',
      title: 'Cảnh 2 · Bồ Câu Cấp Báo (打电话) Tới Ngụy Đồng Trọng & Trình Vân Lăng',
      image: '/assets/hoi10/canh-2.jpg',
      frameStyle: '3 khung truyền tin rực nắng vàng mới vẽ: Thanh Loan buộc ống mật thư lên chân bồ câu trắng, Lý Triêu Tu tung cánh chim lên trời Trường An, Ngụy Đồng Trọng & chưởng quỹ Trình Vân Lăng nhận tin khẩn',
      narration:
        'Để phối hợp hai mũi công vụ và phố thị, Thẩm Thanh Loan nhanh tay buộc ống thư son lên chân bồ câu trắng — hệt như gọi điện thoại báo tin (打电话) thời hiện đại! Lý Triêu Tu tung cánh chim bay vút qua mái ngói vàng, đưa mật tin tới tay thượng cấp Ngụy Đồng Trọng và chị đại Tây Thị Trình Vân Lăng!',
      vocabFocus: ['打电话', '今天', '明天'],
      panels: [
        {
          panelId: '10-2-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Buộc cuộn mật thư đỏ lên chân chú bồ câu trắng trên lan can gỗ',
          hanzi: '快飞鸽传书，就像给朋友打电话报信一样快！',
          pinyin: 'Kuài fēigē chuánshū, jiù xiàng gěi péngyou dǎ diànhuà bàoxìn yíyàng kuài!',
          vi: 'Mau thả bồ câu đưa thư, nhanh y như gọi điện thoại báo tin cho bạn bè vậy!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '10-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Tung chú bồ câu trắng bay vút lên bầu trời vàng rực Trường An',
          hanzi: '我已经给魏大人打电话报信了，我们出发吧！',
          pinyin: 'Wǒ yǐjīng gěi Wèi dàrén dǎ diànhuà bàoxìn le, wǒmen chūfā ba!',
          vi: 'Ta đã gọi điện / cấp báo cho Ngụy đại nhân rồi, chúng ta xuất phát thôi!',
          bubbleAnchor: { left: 76, top: 20, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '10-2-3',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Uy nghiêm mở cuộn mật thư đỏ ngay giữa phố đọc nhanh nội dung',
          hanzi: '好！今天下午我带人去接应李录事！',
          pinyin: 'Hǎo! Jīntiān xiàwǔ wǒ dài rén qù jiēyìng Lǐ lùshì!',
          vi: 'Tốt! Chiều nay ta dẫn người tới tiếp ứng Lý Lục sự!',
          bubbleAnchor: { left: 6, top: 59, maxWidth: 28, tail: 'right' },
        },
        {
          panelId: '10-2-4',
          speaker: 'Trình Vân Lăng',
          pose: 'Mỉm cười sắc sảo sẵn sàng huy động mạng lưới Tây Thị',
          hanzi: '西市和驿站的消息，交给我来打听！',
          pinyin: 'Xīshì hé yìzhàn de xiāoxi, jiāogěi wǒ lái dǎting!',
          vi: 'Tin tức Tây Thị và dịch trạm cứ giao cho ta dò hỏi!',
          bubbleAnchor: { left: 77, top: 58, maxWidth: 18, tail: 'left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi10-canh-3',
      title: 'Cảnh 3 · Gọi Xe Thuê (坐出租车 / 开) Chạy Gấp Tới Dịch Trạm (火车站)',
      image: '/assets/hoi10/canh-3.jpg',
      frameStyle: '3 khung hành trình tốc độ mới vẽ: Lý Triêu Tu vẫy gọi xe ngựa thuê giữa phố, Thanh Loan & Bùi Chiêu Ly bước lên xe, đại cảnh cỗ xe song mã phi nhanh về cổng Dịch Trạm Trường An',
      narration:
        'Lo lô hàng sắp bị chuyển đi xa, Lý Triêu Tu lập tức ra đại lộ vẫy gọi một cỗ xe ngựa thuê nhanh (tương ứng 坐出租车 trong HSK 1). Thẩm Thanh Loan và Bùi Chiêu Ly gọn gàng bước lên xe, cỗ xe song mã liền phi nước đại trên đại lộ lát đá hướng thẳng về cổng Dịch Trạm (火车站)!',
      vocabFocus: ['出租车', '火车站', '开'],
      panels: [
        {
          panelId: '10-3-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ tay vẫy cỗ xe thuê chạm gỗ giữa đại lộ rực nắng',
          hanzi: '师傅请停一下！我们坐出租车去火车站！',
          pinyin: 'Shīfu qǐng tíng yíxià! Wǒmen zuò chūzūchē qù huǒchēzhàn!',
          vi: 'Bác tài xin dừng một chút! Chúng tôi đi xe thuê tới dịch trạm / ga tàu hỏa!',
          bubbleAnchor: { left: 19, top: 6, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: '10-3-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Vịn tay Bùi Chiêu Ly bước nhanh lên bậc xe ngựa',
          hanzi: '裴姐姐快上车，师傅开车真快呀！',
          pinyin: 'Péi jiějie kuài shàngchē, shīfu kāichē zhēn kuài ya!',
          vi: 'Bùi tỷ tỷ mau lên xe, bác tài đánh xe nhanh thật đấy!',
          bubbleAnchor: { left: 53, top: 8, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '10-3-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Nhìn qua rèm xe hướng thẳng về cổng lớn Dịch Trạm phía cuối đại lộ',
          hanzi: '坐出租车十分钟就能到驿站，一定来得及！',
          pinyin: 'Zuò chūzūchē shí fēnzhōng jiù néng dào yìzhàn, yídìng láidejí!',
          vi: 'Đi xe thuê mười phút là có thể tới dịch trạm rồi, nhất định kịp!',
          bubbleAnchor: { left: 48, top: 56, maxWidth: 32, tail: 'left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi10-canh-4',
      title: 'Cảnh 4 · Hội Ngộ Tô Minh Nguyệt Tại Cổng Dịch Trạm Trường An',
      image: '/assets/hoi10/canh-4.jpg',
      frameStyle: '3 khung Dịch Trạm nhộn nhịp mới vẽ: Tô Minh Nguyệt cầm sổ vận chuyển mỉm cười trước cổng trạm, Lý Triêu Tu kiểm tra danh sách chuyến hàng tại quầy, đại cảnh sân Dịch Trạm tra soát từng dãy rương gỗ',
      narration:
        'Vừa tới cổng Dịch Trạm Trường An (火车站), tiểu thư thương hội Tô Minh Nguyệt đã cầm sẵn cuốn sổ vận chuyển chờ đón. Nhờ mạng lưới thương lộ của nàng, Lý Triêu Tu đối chiếu xong giờ xuất bến của chuyến hàng hôm qua (昨天) và lập tức cùng cả nhóm rà soát dãy rương gỗ chờ khởi hành ngày mai (明天)!',
      vocabFocus: ['火车站', '昨天', '明天'],
      panels: [
        {
          panelId: '10-4-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Mặc váy lụa xanh ngọc cầm sổ vận chuyển mỉm cười đón tại cổng trạm',
          hanzi: '李公子！我帮你们查了火车站和驿站的货运单！',
          pinyin: 'Lǐ gōngzǐ! Wǒ bāng nǐmen chá le huǒchēzhàn hé yìzhàn de huòyùndān!',
          vi: 'Lý công tử! Thiếp đã giúp các vị tra danh sách vận chuyển của trạm rồi!',
          bubbleAnchor: { left: 29, top: 8, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '10-4-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chống tay trên quầy gỗ chăm chú kiểm tra bảng giờ xuất phát',
          hanzi: '昨天五月十号送来的木箱，明天上午才发车吗？',
          pinyin: 'Zuótiān wǔ yuè shí hào sònglái de mùxiāng, míngtiān shàngwǔ cái fāchē ma?',
          vi: 'Thùng gỗ đưa tới hôm qua ngày 10 tháng 5, sáng mai mới khởi hành sao?',
          bubbleAnchor: { left: 53, top: 10, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '10-4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Cùng Tô Minh Nguyệt & Thanh Loan rà soát dãy rương gỗ giữa sân Dịch Trạm',
          hanzi: '太好了！货物还在站里，我们快分头找找！',
          pinyin: 'Tài hǎo le! Huòwù hái zài zhàn lǐ, wǒmen kuài fēntóu zhǎozhao!',
          vi: 'Tuyệt quá! Hàng hóa vẫn còn ở trong trạm, chúng ta mau chia nhau tìm đi!',
          bubbleAnchor: { left: 37, top: 53, maxWidth: 30, tail: 'bottom-right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi10-canh-5',
      title: 'Cảnh 5 · Cánh Diều Mơ Bay Xa (飞机) & Thùng Gỗ Đóng Dấu Hoa Sen Đỏ',
      image: '/assets/hoi10/canh-5.jpg',
      frameStyle: '3 khung kho hàng mới vẽ kèm vòng tròn cận cảnh ấn sáp hoa sen đỏ: Lý Triêu Tu chỉ cánh diều giải thích về máy bay (飞机), Bùi Chiêu Ly quỳ bên thùng gỗ phát hiện dấu hoa sen đỏ, cả nhóm reo mừng vây quanh vật chứng',
      narration:
        'Giữa lúc nghỉ lấy hơi nhìn cánh diều chim bay vút trên trời xanh, Lý Triêu Tu cười kể với Thẩm Thanh Loan về chiếc “máy bay” (飞机) có thể bay vượt vạn dặm chỉ trong vài canh giờ. Bỗng từ góc kho nắng xiên, Bùi Chiêu Ly khẽ gọi lớn: nàng vừa tìm thấy chiếc thùng gỗ đóng ấn sáp hoa sen đỏ rực!',
      vocabFocus: ['飞机', '开', '看见'],
      panels: [
        {
          panelId: '10-5-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Chỉ cánh diều chim trên bầu trời xanh kể chuyện thú vị cho Thanh Loan',
          hanzi: '以后去很远的地方，可以坐飞机飞上天空！',
          pinyin: 'Yǐhòu qù hěn yuǎn de dìfang, kěyǐ zuò fēijī fēi shàng tiānkōng!',
          vi: 'Sau này đi nơi rất xa, có thể đi máy bay bay lên bầu trời đấy!',
          bubbleAnchor: { left: 5, top: 7, maxWidth: 19, tail: 'bottom-right' },
        },
        {
          panelId: '10-5-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Quỳ xuống bên dãy thùng gỗ chỉ sắc nét vào dấu sáp hoa sen đỏ',
          hanzi: '大家快来！我找到了盖着红莲印章的木箱！',
          pinyin: 'Dàjiā kuài lái! Wǒ zhǎodào le gàizhe hónglián yìnzhāng de mùxiāng!',
          vi: 'Mọi người mau lại đây! Ta đã tìm thấy thùng gỗ đóng dấu hoa sen đỏ rồi!',
          bubbleAnchor: { left: 58, top: 7, maxWidth: 20, tail: 'right' },
        },
        {
          panelId: '10-5-3',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Mỉm cười hào hứng cùng Lý Triêu Tu và Thanh Loan chuẩn bị mở nắp thùng gỗ',
          hanzi: '我们打开木箱看看，里面果然是太医院的药材！',
          pinyin: 'Wǒmen dǎkāi mùxiāng kànkan, lǐmiàn guǒrán shì Tàiyīyuàn de yàocái!',
          vi: 'Chúng ta mở thùng gỗ xem thử, bên trong quả nhiên là dược liệu của Thái Y Viện!',
          bubbleAnchor: { left: 7, top: 64, maxWidth: 32, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi10-canh-6',
      title: 'Cảnh 6 · Hoàng Hôn Rèm Xe & Màn Xuất Hiện Kịch Tính Của Hồ Hồng Nhung',
      image: '/assets/hoi10/canh-6.jpg',
      frameStyle: '3 khung hoàng hôn kịch tính mới vẽ: cận cảnh nữ đối trọng Hồ Hồng Nhung vén rèm xe mỉm cười lạnh lùng, Lý Triêu Tu & Bùi Chiêu Ly ngoái đầu cảnh giác, đại cảnh cổng thành đỏ rực mở màn cao trào Hồi 11–12',
      narration:
        'Hoàng hôn nhuộm đỏ chân trời Dịch Trạm. Ngay khi cả nhóm vừa niêm phong xong thùng dược liệu, một cỗ xe ngựa phủ màn lụa tím lặng lẽ lướt qua cổng trạm — nữ đối trọng sắc sảo Hồ Hồng Nhung (38 tuổi) khẽ vén rèm buông một nụ cười thâm trầm đầy ẩn ý. Lý Triêu Tu và Bùi Chiêu Ly lập tức ngoái đầu nhận ra chân tướng phía sau sắp lộ diện tại Mật Hội Hồi 11!',
      vocabFocus: ['今天', '明天', '年', '月'],
      panels: [
        {
          panelId: '10-6-1',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khẽ vén rèm xe lụa dưới ánh đèn lồng · Ánh mắt sắc sảo mỉm cười ẩn ý',
          hanzi: '李录事，你看到的线索，未必就是真相哦……',
          pinyin: 'Lǐ lùshì, nǐ kàndào de xiànsuǒ, wèibì jiùshì zhēnxiàng o...',
          vi: 'Lý Lục sự à, manh mối ngươi nhìn thấy chưa chắc đã là chân tướng đâu...',
          bubbleAnchor: { left: 33, top: 8, maxWidth: 16, tail: 'left' },
        },
        {
          panelId: '10-6-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ngoái đầu nhìn theo cỗ xe xa dần trong sương tím · Giọng trầm cảnh giác',
          hanzi: '那位紫衣女子就是胡红绒！她一定知道幕后秘密！',
          pinyin: 'Nà wèi zǐyī nǚzǐ jiùshì Hú Hóngróng! Tā yídìng zhīdào mùhòu mìmì!',
          vi: 'Nữ nhân áo tím kia chính là Hồ Hồng Nhung! Ả chắc chắn biết bí mật phía sau!',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '10-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng cạnh Bùi Chiêu Ly giữa ráng chiều đỏ rực trước cổng Dịch Trạm · Quyết tâm tiến sang Hồi 11',
          hanzi: '不管对手是谁，明天第十一回我们定要查个水落石出！',
          pinyin: 'Bùguǎn duìshǒu shì shéi, míngtiān dì shíyī huí wǒmen dìng yào chá ge shuǐluò-shíchū!',
          vi: 'Bất kể đối thủ là ai, ngày mai sang Hồi 11 chúng ta nhất định phải tra ra ngọn ngành!',
          bubbleAnchor: { left: 36, top: 47, maxWidth: 30, tail: 'bottom-right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 1 & Cảnh 3, chọn câu diễn đạt chuẩn cả TRẬT TỰ NGÀY THÁNG lẫn PHƯƠNG TIỆN DI CHUYỂN trong HSK 1:',
    options: [
      '今天是五月十号星期三，我们坐出租车去火车站！',
      '今天是星期三十号五月，我们去火车站坐出租车！',
      '今天是十号五月星期三，出租车坐我们去火车站！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Ngày tháng tiếng Trung luôn xếp từ Lớn → Nhỏ: Tháng (五月) → Ngày (十号) → Thứ (星期三).',
      'Gợi ý 2: Phương tiện (坐出租车) luôn đặt TRƯỚC động từ điểm đến (去火车站).',
    ],
    successLine:
      'Hoàn thành rực rỡ Hồi 10/12 (126/150 từ HSK 1)! Chạm trán đối trọng Hồ Hồng Nhung, sẵn sàng tiến vào hai hồi chốt Quyển Hạ Hồi 11–12 (+15 Danh vọng).',
  },
};

export function getHoi10DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI10_EXTENDED.storyPages.flatMap((page) => page.panels);
}
