import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 3 / 12 (QUYỂN THƯỢNG HSK 1 — 6 CẢNH): THƯ PHÒNG LÂM GIA, CHIẾC HỘP ĐÁY KÉP & BÙI CHIÊU LY
 * Nối tiếp 100% mạch logic từ Hồi 2 Cảnh 6 (Lâm Tú Anh dẫn Lý Triêu Tu & Thẩm Thanh Loan tới Thư phòng Lâm gia):
 * - Toàn bộ 6 trang tranh cổ phong Đại Đường v2-canh-1..6.jpg đã kiểm duyệt + bong bóng sát miệng nhân vật
 * - Trọng tâm HSK 1: quy tắc vàng 没有 (cấm 不有), sở hữu 的, phân biệt 这/那/哪 và diện kiến Bùi Chiêu Ly.
 */
export const HSK1_HOI3_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-3',
  number: 3,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 3: Thư Phòng Lâm Gia, Hộp Đáy Kép & Bùi Chiêu Ly',
  theme: 'Quyển Thượng (Hồi 3/12) · Sở hữu 的, phủ định vàng 没有 & phân biệt 这/那/哪',
  sceneTheme: 'scene-archive',
  sceneLabel: 'Thư phòng Lâm gia Trường An · 6 Cảnh',
  setting: 'Cổng tre thư phòng Lâm gia & gian án thư chứa chiếc hộp gỗ đáy kép giấu trâm ngọc',
  summary:
    'Theo chân Lâm Tú Anh tới thư phòng Lâm gia gặp trưởng tỷ Lâm An Nhược (15 tuổi), Lý Triêu Tu mở chiếc hộp gỗ ký gửi, học quy tắc vàng 没有 thay cho 不有 và phát hiện đáy kép giấu chiếc trâm ngọc hạc mây khớp với trâm gỗ Hồi 2 — khiến chủ nhân đích thực Bùi Chiêu Ly xuất hiện thử tài.',
  npcs: ['Thẩm Thanh Loan', 'Bùi Chiêu Ly', 'Lâm An Nhược', 'Lâm Tú Anh'],

  vocab12: [
    { hanzi: '这', pinyin: 'zhè', meaning: 'Đây, này', tip: 'Chỉ vật/nơi ở gần: 这是长安的律法书.' },
    { hanzi: '那', pinyin: 'nà', meaning: 'Đó, kia', tip: 'Chỉ vật ở xa hơn: 那支玉簪是我的.' },
    { hanzi: '哪', pinyin: 'nǎ', meaning: 'Nào', tip: 'Đi cùng lượng từ để hỏi chọn: 公子先看哪一件？' },
    { hanzi: '谁', pinyin: 'shéi', meaning: 'Ai', tip: 'Hỏi chủ sở hữu với 的: 这是谁的玉簪？' },
    { hanzi: '的', pinyin: 'de', meaning: 'Của', tip: 'Sở hữu: 我的茶, 裴小姐的玉簪, 你家人的旧书.' },
    { hanzi: '有', pinyin: 'yǒu', meaning: 'Có', tip: 'Khẳng định tồn tại/sở hữu: 桌上有三件东西.' },
    { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'Không có', tip: 'Phủ định duy nhất của 有 — tuyệt đối không nói 不有!' },
    { hanzi: '书', pinyin: 'shū', meaning: 'Sách, cổ thư', tip: 'Lượng từ là 本: 这是什么书？' },
    { hanzi: '东西', pinyin: 'dōngxi', meaning: 'Đồ vật', tip: '上面没有书，但是下面有东西！' },
    { hanzi: '上面', pinyin: 'shàngmiàn', meaning: 'Phía trên', tip: 'Phương vị từ chỉ mặt trên: 上面没有书.' },
    { hanzi: '下面', pinyin: 'xiàmiàn', meaning: 'Phía dưới', tip: 'Phương vị từ chỉ lớp dưới: 下面有东西.' },
    { hanzi: '家人', pinyin: 'jiārén', meaning: 'Người nhà, gia quyến', tip: '那是你家人的旧书，我们慢慢看.' },
  ],

  masterWords: getHsk1WordsForHoi12(3),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[3],

  grammar: [
    {
      title: '1. Quy tắc vàng phủ định 没有 (Tuyệt đối cấm ghép 不有!)',
      formula: '有 ↔ 没有 (sở hữu / tồn tại)  |  是 ↔ 不是 (định danh)',
      note: 'Động từ 有 chỉ đi với 没 thành 没有: 上面没有书，但是下面有东西！ 我没有很多钱。',
    },
    {
      title: '2. Hỏi & xác nhận sở hữu với 谁的 / A 的 B và chỉ thị 这 / 那 / 哪',
      formula: '这是谁的玉簪？ → 那支玉簪是我的。  |  公子先看哪一件？',
      note: '这 (gần), 那 (xa), 哪 (hỏi chọn: nào?). Nhấn mạnh chủ sở hữu đặt 的 ở cuối: 是我的.',
    },
  ],

  grammarSamples: [
    { hanzi: '上面没有书，但是下面有东西！', vi: 'Phía trên không có sách, nhưng phía dưới có đồ vật!' },
    { hanzi: '这是谁的玉簪？— 那支玉簪是我的。', vi: 'Đây là trâm ngọc của ai? — Chiếc trâm ngọc kia là của ta.' },
    { hanzi: '桌上有三件东西，公子先看哪一件？', vi: 'Trên bàn có ba món đồ, công tử xem món nào trước?' },
    { hanzi: '那是你家人的旧书，我们慢慢看。', vi: 'Kia là cuốn sách cũ của người nhà ngài, chúng ta từ từ xem.' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Hồi 3 (Cảnh 3 & 5) · 没有 (Cấm 不有) | A 的 B',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi3-canh-1',
      title: 'Cảnh 1 · Theo Chân Lâm Tú Anh Tới Thư Phòng Lâm Gia',
      image: '/assets/hoi2/v2-canh-1.jpg',
      frameStyle: '3 khung bất đối xứng: Tú Anh chỉ cửa thư phòng, Lâm An Nhược ôm sổ ra đón, bàn sách & chén trà',
      narration:
        'Tiếp nối bước chân rời quán trà ở cuối Hồi 2, Lâm Tú Anh đưa Lý Triêu Tu và Thẩm Thanh Loan tới đúng cửa thư phòng Lâm gia. Trưởng tỷ Lâm An Nhược (15 tuổi) đoan trang ôm sổ sách bước ra đón khách vào gian thư phòng rộng đẹp.',
      vocabFocus: ['这', '那', '书', '谁'],
      panels: [
        {
          panelId: '3-1-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Chỉ cửa thư phòng · Giới thiệu tỷ tỷ An Nhược',
          hanzi: '李公子，这就是林家书房！安若姐姐在里面。',
          pinyin: 'Lǐ gōngzǐ, zhè jiù shì Línjiā shūfáng! Ānruò jiějie zài lǐmiàn.',
          vi: 'Lý công tử, đây chính là thư phòng Lâm gia! Tỷ tỷ An Nhược ở bên trong.',
          bubbleAnchor: { left: 8, top: 8, maxWidth: 23, tail: 'bottom-left' },
        },
        {
          panelId: '3-1-2',
          speaker: 'Lâm An Nhược',
          pose: 'Ôm sổ sách · Cúi chào niềm nở',
          hanzi: '两位请进！我叫林安若，认识你们很高兴。',
          pinyin: 'Liǎng wèi qǐng jìn! Wǒ jiào Lín Ānruò, rènshi nǐmen hěn gāoxìng.',
          vi: 'Mời hai vị vào trong! Muội là Lâm An Nhược, rất vui được quen biết hai vị.',
          bubbleAnchor: { left: 56, top: 13, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '3-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Xem cổ thư & chén trà nóng trên bàn',
          hanzi: '这里很漂亮！沈姑娘，这是什么书？那杯茶是谁的？',
          pinyin: 'Zhèlǐ hěn piàoliang! Shěn gūniang, zhè shì shénme shū? Nà bēi chá shì shéi de?',
          vi: 'Nơi này đẹp quá! Thẩm cô nương, đây là sách gì? Chén trà kia của ai?',
          bubbleAnchor: { left: 41, top: 55, maxWidth: 21, tail: 'left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi3-canh-2',
      title: 'Cảnh 2 · Luật Thư Trường An & Chiếc Hộp Ba Món Đồ',
      image: '/assets/hoi2/v2-canh-2.jpg',
      frameStyle: '3 khung bất đối xứng: Thẩm Thanh Loan bên luật thư, Lý Triêu Tu tâm sự, Lâm An Nhược mở hộp gỗ',
      narration:
        'Thẩm Thanh Loan giới thiệu cuốn luật thư Trường An cùng trà nước An Nhược pha sẵn. Lý Triêu Tu chia sẻ mình không có nhiều tiền hay y phục mới, chỉ mong đọc sách tìm manh mối; đúng lúc Lâm An Nhược mở chiếc hộp gỗ bày ba món đồ ký gửi.',
      vocabFocus: ['这', '那', '哪', '没有', '东西'],
      panels: [
        {
          panelId: '3-2-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Chạm bìa luật thư · Chỉ nước và trà',
          hanzi: '这是长安的律法书。那杯水和茶是给我们的。',
          pinyin: "Zhè shì Cháng'ān de lǜfǎ shū. Nà bēi shuǐ hé chá shì gěi wǒmen de.",
          vi: 'Đây là sách luật Trường An. Ly nước và chén trà kia là dành cho chúng ta.',
          bubbleAnchor: { left: 28, top: 13, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '3-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chạm vạt áo · Tâm sự chân thành',
          hanzi: '我没有很多钱，也没有新衣服，但是我想看这里的书。',
          pinyin: 'Wǒ méiyǒu hěn duō qián, yě méiyǒu xīn yīfu, dànshì wǒ xiǎng kàn zhèlǐ de shū.',
          vi: 'Ta không có nhiều tiền, cũng không có y phục mới, nhưng ta muốn xem sách ở đây.',
          bubbleAnchor: { left: 52, top: 11, maxWidth: 24, tail: 'right' },
        },
        {
          panelId: '3-2-3',
          speaker: 'Lâm An Nhược',
          pose: 'Mở hộp gỗ chạm hoa · Hỏi chọn món nào trước',
          hanzi: '桌上有三件东西，公子先看哪一件？',
          pinyin: 'Zhuō shàng yǒu sān jiàn dōngxi, gōngzǐ xiān kàn nǎ yí jiàn?',
          vi: 'Trên bàn có ba món đồ, công tử xem món nào trước?',
          bubbleAnchor: { left: 21, top: 57, maxWidth: 24, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi3-canh-3',
      title: 'Cảnh 3 · Sửa Lỗi "不有 → 没有" & Lớp Đáy Kép Bí Mật',
      image: '/assets/hoi2/v2-canh-3.jpg',
      frameStyle: '3 khung vát chéo: ngăn hộp trống, Thẩm Thanh Loan sửa ngữ pháp, nhấc lớp đáy kép',
      narration:
        'Mở ngăn trên thấy trống trơn, Lý Triêu Tu buột miệng nói nhầm “不有书”. Thẩm Thanh Loan mỉm cười nhắc ngay chữ 有 không bao giờ đi cùng 不 mà phải dùng 没有; Lý Triêu Tu nói lại thật chuẩn rồi bất ngờ phát hiện lớp đáy kép ẩn giấu vật chứng!',
      vocabFocus: ['有', '没有', '上面', '下面'],
      panels: [
        {
          panelId: '3-3-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhìn ngăn hộp trống · Lỡ ghép sai 不有',
          hanzi: '这里面……不有书，也不有名字？',
          pinyin: 'Zhè lǐmiàn…… bù yǒu shū, yě bù yǒu míngzi?',
          vi: 'Trong này…… "bất hữu" sách, cũng không có tên sao?',
          bubbleAnchor: { left: 29, top: 14, maxWidth: 23, tail: 'left' },
        },
        {
          panelId: '3-3-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Giơ một ngón tay · Nhắc quy tắc 没有',
          hanzi: '不对，要说“没有书”！“有”不能和“不”在一起。',
          pinyin: 'Bú duì, yào shuō “méiyǒu shū”! “Yǒu” bù néng hé “bù” zài yìqǐ.',
          vi: 'Chưa đúng, phải nói “没有书”! Chữ “有” không thể đi cùng “不” đâu.',
          bubbleAnchor: { left: 57.5, top: 11, maxWidth: 21.5, tail: 'right' },
        },
        {
          panelId: '3-3-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Bừng sáng · Nhấc lớp đáy kép phát hiện vật giấu',
          hanzi: '明白了！上面没有书，但是下面有东西！',
          pinyin: 'Míngbai le! Shàngmiàn méiyǒu shū, dànshì xiàmiàn yǒu dōngxi!',
          vi: 'Hiểu rồi! Phía trên không có sách, nhưng phía dưới có đồ vật!',
          bubbleAnchor: { left: 35, top: 58, maxWidth: 28, tail: 'left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi3-canh-4',
      title: 'Cảnh 4 · Chiếc Trâm Ngọc Hạc Mây Dưới Đáy Hồ Sơ Cũ',
      image: '/assets/hoi2/v2-canh-4.jpg',
      frameStyle: '3 khung bất đối xứng: so hai chiếc trâm gỗ & ngọc, hồ sơ niêm sáp đỏ, Lý Triêu Tu suy tư',
      narration:
        'Dưới đáy kép là tập hồ sơ cũ niêm sáp đỏ và chiếc trâm ngọc bích chạm chim hạc giống hệt chiếc trâm gỗ Lâm Tú Anh mang tới ở Hồi 2! Lý Triêu Tu giơ cả hai chiếc trâm đối chiếu, thắc mắc vị khách bí ẩn để lại chúng là ai.',
      vocabFocus: ['这', '那', '的', '谁'],
      panels: [
        {
          panelId: '3-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ song song trâm ngọc & trâm gỗ Hồi 2',
          hanzi: '看！这是一支玉簪，和那支木簪很像！',
          pinyin: 'Kàn! Zhè shì yì zhī yùzān, hé nà zhī mùzān hěn xiàng!',
          vi: 'Nhìn kìa! Đây là một chiếc trâm ngọc, rất giống chiếc trâm gỗ kia!',
          bubbleAnchor: { left: 36, top: 7, maxWidth: 25, tail: 'left' },
        },
        {
          panelId: '3-4-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mở tập hồ sơ cũ đóng dấu sáp đỏ',
          hanzi: '这本旧档案里面也有名字。',
          pinyin: "Zhè běn jiù dàng'àn lǐmiàn yě yǒu míngzi.",
          vi: 'Trong tập hồ sơ cũ này cũng có ghi tên người.',
          bubbleAnchor: { left: 25, top: 56, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: '3-4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Ngẩng đầu suy tư · Hỏi chủ nhân trâm ngọc',
          hanzi: '这是谁的玉簪？那位客人是什么人？',
          pinyin: 'Zhè shì shéi de yùzān? Nà wèi kèrén shì shénme rén?',
          vi: 'Đây là trâm ngọc của ai? Vị khách đó là người thế nào?',
          bubbleAnchor: { left: 52, top: 56, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi3-canh-5',
      title: 'Cảnh 5 · Bùi Chiêu Ly Xuất Hiện — Chủ Nhân Đích Thực Của Chiếc Trâm',
      image: '/assets/hoi2/v2-canh-5.jpg',
      frameStyle: '3 khung kịch tính: khung dọc trái Bùi Chiêu Ly bước qua cửa, Thẩm Thanh Loan hành lễ, cận cảnh quạt lụa',
      narration:
        'Vừa dứt lời, một vị tiểu thư quý phái vận Hán phục đỏ-ngọc bích tay cầm quạt lụa bước qua khung cửa thư phòng — chính là Bùi Chiêu Ly! Nàng thừa nhận cả hai chiếc trâm đều do mình sắp đặt để tìm đúng Lý công tử.',
      vocabFocus: ['那', '的', '谁'],
      panels: [
        {
          panelId: '3-5-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Bước qua khung cửa thư phòng · Xưng danh quý phái',
          hanzi: '那支玉簪是我的。我姓裴，叫裴昭璃。',
          pinyin: 'Nà zhī yùzān shì wǒ de. Wǒ xìng Péi, jiào Péi Zhāolí.',
          vi: 'Chiếc trâm ngọc kia là của ta. Ta họ Bùi, tên là Bùi Chiêu Ly.',
          bubbleAnchor: { left: 11, top: 15, maxWidth: 28, tail: 'bottom' },
        },
        {
          panelId: '3-5-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cúi người hành lễ · Nhận ra danh môn tiểu thư',
          hanzi: '原来是裴小姐！那支木簪也是您的吗？',
          pinyin: 'Yuánlái shì Péi xiǎojiě! Nà zhī mùzān yě shì nín de ma?',
          vi: 'Hóa ra là Bùi tiểu thư! Chiếc trâm gỗ kia cũng là của tiểu thư sao?',
          bubbleAnchor: { left: 66.5, top: 14, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '3-5-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Hạ quạt lụa · Ánh mắt sắc sảo mà điềm tĩnh',
          hanzi: '对，我不是坏人。我找的人就是你，李公子。',
          pinyin: 'Duì, wǒ bú shì huàirén. Wǒ zhǎo de rén jiù shì nǐ, Lǐ gōngzǐ.',
          vi: 'Đúng vậy, ta không phải người xấu. Người ta tìm chính là ngài, Lý công tử.',
          bubbleAnchor: { left: 52, top: 55, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi3-canh-6',
      title: 'Cảnh 6 · Thử Tài Phân Loại 4 Vật Chứng & Cuốn Cổ Thư Gia Tộc',
      image: '/assets/hoi2/v2-canh-6.jpg',
      frameStyle: '3 khung hội tụ: chỉ 4 món trên bàn, Lý Triêu Tu đối đáp rành mạch, trao cuốn cổ thư',
      narration:
        'Bùi Chiêu Ly đặt 4 món ngay trên bàn (chén trà, cuộn hồ sơ, trâm ngọc và cuốn sách cũ không đề tên) để thử khả năng phân định sở hữu của Lý Triêu Tu. Chàng đáp trôi chảy từng món, khiến Bùi tiểu thư hài lòng đẩy cuốn cổ thư của người nhà chàng sang.',
      vocabFocus: ['这', '那', '的', '书', '家人'],
      panels: [
        {
          panelId: '3-6-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đưa tay về phía 4 món trên bàn · Ra đề thử tài',
          hanzi: '李公子，请你说说，桌上这些东西都是谁的？',
          pinyin: 'Lǐ gōngzǐ, qǐng nǐ shuōshuo, zhuō shàng zhèxiē dōngxi dōu shì shéi de?',
          vi: 'Lý công tử, xin ngài nói thử xem, những đồ vật trên bàn này đều là của ai?',
          bubbleAnchor: { left: 23, top: 12, maxWidth: 25, tail: 'left' },
        },
        {
          panelId: '3-6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chỉ từng món trên bàn · Đối đáp rành mạch',
          hanzi: '这是我的茶，这是档案，这是裴小姐的玉簪。那是什么书？',
          pinyin: "Zhè shì wǒ de chá, zhè shì dàng'àn, zhè shì Péi xiǎojiě de yùzān. Nà shì shénme shū?",
          vi: 'Đây là trà của ta, đây là hồ sơ, đây là trâm ngọc của Bùi tiểu thư. Còn kia là sách gì?',
          bubbleAnchor: { left: 53, top: 10, maxWidth: 24, tail: 'right' },
        },
        {
          panelId: '3-6-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đẩy cuốn cổ thư sang trước mặt Lý Triêu Tu',
          hanzi: '不错！那是你家人的旧书，我们慢慢看。',
          pinyin: 'Búcuò! Nà shì nǐ jiārén de jiù shū, wǒmen mànmàn kàn.',
          vi: 'Khá lắm! Kia là cuốn sách cũ của người nhà ngài, chúng ta từ từ xem.',
          bubbleAnchor: { left: 29, top: 61, maxWidth: 25, tail: 'left' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 3 trong thư phòng Lâm gia, Lý Triêu Tu muốn nói: “Phía trên không có sách, nhưng phía dưới có đồ vật!” — chọn câu chuẩn HSK 1:',
    options: [
      '上面没有书，但是下面有东西！',
      '上面不有书，但是下面有东西！',
      '上面不是书，但是下面没有东西！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Động từ 有 (có) luôn phủ định bằng 没有, tuyệt đối không dùng 不有.',
      'Gợi ý 2: Vế đầu là “không có sách” (没有书), vế sau là “có đồ vật” (有东西).',
    ],
    successLine:
      'Hoàn thành Hồi 3/12 (Quyển Thượng HSK 1)! Mở lối sang Hồi 4: Gia Đình Lâm Gia, 5 Cổ Thư & Lời Hẹn Tây Thị (+15 Danh vọng).',
  },
};

export function getHoi3DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI3_EXTENDED.storyPages.flatMap((page) => page.panels);
}
