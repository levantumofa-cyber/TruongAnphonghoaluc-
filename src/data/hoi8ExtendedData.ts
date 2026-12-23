import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 8 / 12 (QUYỂN HẠ HSK 1 — 6 CẢNH): YẾN TIỆC VƯỜN TRÀ, TRƯỞNG BỐI LÂM – TRÌNH & THẦN Y DIỆP THANH DAO
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 7 ("明天林家茶园见！"):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1: Phân biệt 会 / 能 / 想, cảm xúc 喜欢 / 认识 / 高兴, tính từ 漂亮 / 大 / 小, gia đình 爸爸 / 妈妈 / 岁.
 * - Giới thiệu bậc trưởng bối Lâm Văn Tuân (70t), Trình Minh Hà (66t) & nữ thần y Diệp Thanh Dao, chạm mốc 102/150 từ HSK 1!
 */
export const HSK1_HOI8_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-8',
  number: 8,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 8: Yến Tiệc Vườn Trà, Trưởng Bối & Y Nữ Diệp Thanh Dao',
  theme: 'Quyển Hạ (Hồi 8/12) · Phân biệt 会 / 能 / 想, Cảm xúc 喜欢 / 高兴 & Gia Đình',
  sceneTheme: 'scene-garden',
  sceneLabel: 'Vườn Trà Hoa Quế Lâm Gia & Cổng Trúc Dược Hương · 6 Cảnh',
  setting: 'Đình thưởng trà bên hồ cá chép hoa quế vàng, án thư pháp ngoài hiên & cổng trăng rừng trúc',
  summary:
    'Sáng hôm sau, Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly đến dự Yến Tiệc Vườn Trà tại trang viên hoa quế rộng đẹp của lão quan trí sĩ Lâm Văn Tuân (70 tuổi) và lão phu nhân hiền hậu Trình Minh Hà (66 tuổi). Sau màn giao lưu gia đình ấm áp và trình diễn thư pháp chữ Hán được tán thưởng, nữ thần y Thái Y Viện Diệp Thanh Dao bước qua cổng trúc, nhận ra vị thảo dược cung đình trong chiếc túi thơm và hẹn cả nhóm sang Dược Phòng ở Hồi 9!',
  npcs: ['Lâm Văn Tuân', 'Trình Minh Hà', 'Diệp Thanh Dao', 'Bùi Chiêu Ly', 'Thẩm Thanh Loan'],

  vocab12: [
    { hanzi: '会', pinyin: 'huì', meaning: 'Biết (kỹ năng học được)', tip: '我会写汉字 (Ta biết viết chữ Hán).' },
    { hanzi: '能', pinyin: 'néng', meaning: 'Có thể (năng lực/điều kiện)', tip: '我能闻出草药 (Ta có thể ngửi ra thảo dược).' },
    { hanzi: '想', pinyin: 'xiǎng', meaning: 'Muốn, nhớ', tip: '我想喝一杯热茶 (Ta muốn uống một chén trà nóng).' },
    { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'Thích', tip: '我很喜欢这个茶园 (Ta rất thích khu vườn trà này).' },
    { hanzi: '认识', pinyin: 'rènshi', meaning: 'Quen biết', tip: '认识您我很高兴！(Quen biết ngài ta rất vui!).' },
    { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'Vui vẻ, phấn khởi', tip: '大家今天都很高兴 (Mọi người hôm nay đều rất vui).' },
    { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'Xinh đẹp, đẹp đẽ', tip: '这个茶园很漂亮 (Khu vườn trà này rất đẹp).' },
    { hanzi: '大', pinyin: 'dà', meaning: 'To, lớn', tip: '大茶园 (vườn trà lớn), 大桌子 (bàn lớn).' },
    { hanzi: '小', pinyin: 'xiǎo', meaning: 'Nhỏ, bé', tip: '小香袋 (túi thơm nhỏ), 小猫 (mèo con).' },
    { hanzi: '爸爸', pinyin: 'bàba', meaning: 'Cha, bố', tip: '我爸爸喜欢喝茶 (Cha ta thích uống trà).' },
    { hanzi: '妈妈', pinyin: 'māma', meaning: 'Mẹ, má', tip: '我妈妈做菜很好吃 (Mẹ ta nấu ăn rất ngon).' },
    { hanzi: '岁', pinyin: 'suì', meaning: 'Tuổi', tip: '程老夫人今年六十六岁 (Trình lão phu nhân năm nay 66 tuổi).' },
  ],

  masterWords: getHsk1WordsForHoi12(8),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[8],

  grammar: [
    {
      title: '1. Phân biệt động từ năng nguyện 会 (kỹ năng) · 能 (khả năng/cho phép) · 想 (mong muốn)',
      formula: 'Chủ ngữ + 会 / 能 / 想 + Động từ',
      note: '会 dùng cho kỹ năng học được (会写汉字); 能 dùng cho điều kiện hoặc năng lực thực hiện (能闻出草药 / 明天你能来吗); 想 diễn tả ý muốn (想喝茶).',
    },
    {
      title: '2. Câu vị ngữ tính từ & cảm xúc với 很 (không dùng 是!)',
      formula: 'Chủ ngữ + 很 + 漂亮 / 高兴 / 大 / 小  |  认识 + [Ai đó]，我很高兴！',
      note: 'Trong tiếng Trung, câu miêu tả dùng 很 (茶园很漂亮, 我很高兴), tuyệt đối tránh dịch từng chữ kiểu Việt là “茶园是漂亮”.',
    },
  ],

  grammarSamples: [
    { hanzi: '认识各位年轻人，我很高兴！', vi: 'Quen biết các vị trẻ tuổi, ta rất vui mừng!' },
    { hanzi: '这个茶园很大，也很漂亮！', vi: 'Khu vườn trà này rất rộng lớn, lại rất xinh đẹp!' },
    { hanzi: '我会写汉字，也能读一点儿古书。', vi: 'Ta biết viết chữ Hán, cũng có thể đọc một chút sách cổ.' },
    { hanzi: '我能辨认这个小香袋里的草药，明天你们能来药房吗？', vi: 'Ta có thể nhận biết thảo dược trong túi thơm nhỏ này, ngày mai các vị có thể tới dược phòng không?' },
  ],

  grammarScenePage: 4,
  challengeFormulaLabel: 'Thử Thách Hồi 8 · Phân Biệt 会 vs 能 & Câu Cảm Xúc 认识……很高兴',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi8-canh-1',
      title: 'Cảnh 1 · Yến Tiệc Vườn Trà Hoa Quế & Vấn An Trưởng Bối Lâm – Trình',
      image: '/assets/hoi8/canh-1.jpg',
      frameStyle: '4 khung trang viên cổ phong mới vẽ: toàn cảnh lão quan Lâm Văn Tuân đón khách bên cầu cá chép hoa quế vàng, lão phu nhân Trình Minh Hà rót trà hoa cúc, Lý Triêu Tu chắp tay bái kiến, Thanh Loan vui vẻ bên bàn hoa quả & bánh trung thu',
      narration:
        'Sáng thu nắng vàng rực rỡ, cánh cổng Vườn Trà Lâm Gia mở rộng tỏa ngát hương hoa quế. Lão quan trí sĩ Lâm Văn Tuân (70 tuổi, râu bạc điềm đạm) đứng bên cầu gỗ hồ cá chép niềm nở đón khách; lão phu nhân Trình Minh Hà (66 tuổi) tự tay rót trà hoa cúc nóng hổi. Lý Triêu Tu chắp tay hành lễ chuẩn mực, còn Thẩm Thanh Loan thích thú trước khu vườn vừa rộng (大) vừa đẹp (漂亮)!',
      vocabFocus: ['认识', '高兴', '漂亮', '大'],
      panels: [
        {
          panelId: '8-1-1',
          speaker: 'Lâm Văn Tuân',
          pose: 'Lão quan râu bạc đứng trước đình hoa quế & cầu cá chép · Đưa tay đón khách',
          hanzi: '欢迎来到林家茶园！认识各位年轻人，我很高兴！',
          pinyin: 'Huānyíng láidào Línjiā cháyuán! Rènshi gèwèi niánqīngrén, wǒ hěn gāoxìng!',
          vi: 'Hoan nghênh tới Vườn Trà Lâm Gia! Quen biết các vị trẻ tuổi, ta rất vui!',
          bubbleAnchor: { left: 37, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '8-1-2',
          speaker: 'Trình Minh Hà',
          pose: 'Lão phu nhân hiền hậu mỉm cười rót trà hoa cúc vàng óng',
          hanzi: '请喝菊花茶！你们喜欢吃月饼和水果吗？',
          pinyin: 'Qǐng hē júhuā chá! Nǐmen xǐhuan chī yuèbǐng hé shuǐguǒ ma?',
          vi: 'Mời dùng trà hoa cúc! Các con có thích ăn bánh trung thu và hoa quả không?',
          bubbleAnchor: { left: 20, top: 61, maxWidth: 17, tail: 'left' },
        },
        {
          panelId: '8-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Chắp tay thi lễ cung kính, phong thái nho nhã mực thước',
          hanzi: '林老、程老好！认识您二位我很高兴！',
          pinyin: 'Lín lǎo, Chéng lǎo hǎo! Rènshi nín èr wèi wǒ hěn gāoxìng!',
          vi: 'Kính chào Lâm lão và Trình lão! Quen biết hai vị vãn bối rất vui!',
          bubbleAnchor: { left: 40, top: 82, maxWidth: 23, tail: 'top-left' },
        },
        {
          panelId: '8-1-4',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Rạng rỡ cười đùa bên mâm hoa quả & bánh trung thu',
          hanzi: '这个茶园很大，也很漂亮！我太喜欢这里了！',
          pinyin: 'Zhège cháyuán hěn dà, yě hěn piàoliang! Wǒ tài xǐhuan zhèlǐ le!',
          vi: 'Khu vườn trà này rất rộng lớn, lại rất đẹp! Muội thích nơi này quá!',
          bubbleAnchor: { left: 73, top: 54, maxWidth: 20, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi8-canh-2',
      title: 'Cảnh 2 · Chuyện Gia Đình (爸爸 / 妈妈 / 岁) & Nếp Nhà Cổ Phong',
      image: '/assets/hoi8/canh-2.jpg',
      frameStyle: '3 khung vườn thu mới vẽ: Trình Minh Hà mời bánh hoa cúc hỏi chuyện cha mẹ, Lâm Văn Tuân vuốt râu tán thưởng dưới hiên đình, Lý Triêu Tu cúi chào mỉm cười bên cầu đá hồ sen hoa quế rơi',
      narration:
        'Bên bàn trà ấm áp dưới tán hoa quế vàng, lão phu nhân Trình Minh Hà dịu dàng hỏi thăm cha mẹ (爸爸、妈妈) và gia phong của Lý Triêu Tu. Nghe biết Lâm lão tiên sinh năm nay đã bảy mươi tuổi (七十岁) còn lão phu nhân sáu mươi sáu tuổi (六十六岁) mà vẫn tinh anh khỏe mạnh, Lý Triêu Tu cúi mình đáp lễ đầy trân trọng.',
      vocabFocus: ['爸爸', '妈妈', '岁', '喜欢'],
      panels: [
        {
          panelId: '8-2-1',
          speaker: 'Trình Minh Hà',
          pose: 'Mỉm cười hiền từ bên đĩa bánh hoa cúc hỏi thăm cha mẹ Lý công tử',
          hanzi: '我今年六十六岁，林老七十岁。你爸爸妈妈喜欢喝茶吗？',
          pinyin: 'Wǒ jīnnián liùshíliù suì, Lín lǎo qīshí suì. Nǐ bàba māma xǐhuan hē chá ma?',
          vi: 'Bà năm nay 66 tuổi, Lâm lão 70 tuổi. Cha mẹ con có thích uống trà không?',
          bubbleAnchor: { left: 26, top: 7, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '8-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Cúi mình đáp lễ đầy ấm áp giữa cánh hoa quế bay bên cầu đá',
          hanzi: '我爸爸很喜欢喝热茶，我妈妈喜欢看书和种花！',
          pinyin: 'Wǒ bàba hěn xǐhuan hē rè chá, wǒ māma xǐhuan kànshū hé zhònghuā!',
          vi: 'Cha con rất thích uống trà nóng, mẹ con thích đọc sách và trồng hoa!',
          bubbleAnchor: { left: 46, top: 58, maxWidth: 32, tail: 'left' },
        },
        {
          panelId: '8-2-3',
          speaker: 'Lâm Văn Tuân',
          pose: 'Vuốt râu bạc gật đầu hài lòng dưới mái đình thu',
          hanzi: '好家风！一会儿请李公子写几个汉字，让大家看看！',
          pinyin: 'Hǎo jiāfēng! Yíhuìr qǐng Lǐ gōngzǐ xiě jǐ ge Hànzì, ràng dàjiā kànkan!',
          vi: 'Gia phong tốt lắm! Chốc nữa mời Lý công tử viết mấy chữ Hán cho mọi người thưởng lãm!',
          bubbleAnchor: { left: 53, top: 10, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi8-canh-3',
      title: 'Cảnh 3 · Chuẩn Bị Nghiên Bút & Bàn Chuyện Túi Hương Nhỏ (小)',
      image: '/assets/hoi8/canh-3.jpg',
      frameStyle: '3 khung chéo thanh tao mới vẽ: Bùi Chiêu Ly đặt túi hương nhỏ bên nghiên mực, Thanh Loan mài mực trao bút lông, Lâm Văn Tuân chăm chú soi hoa văn túi thảo dược cạnh bờ hồ',
      narration:
        'Trước khi trổ tài thư pháp, Bùi Chiêu Ly khẽ đặt chiếc túi thơm nhỏ (小香袋) bên nghiên mực và nhờ Lâm Văn Tuân xem qua. Thẩm Thanh Loan nhanh nhẹn mài mực trải giấy Tuyên khích lệ Lý Triêu Tu, còn Lâm lão tiên sinh lập tức nhận ra mùi dược thảo đặc trưng và tiết lộ vị khách tinh thông y lý sắp tới!',
      vocabFocus: ['小', '想', '会'],
      panels: [
        {
          panelId: '8-3-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khẽ đặt túi thơm gấm nhỏ xuống bàn đá cạnh nghiên mực',
          hanzi: '林老先生，我想请您看看这只小香袋。',
          pinyin: 'Lín lǎoxiānsheng, wǒ xiǎng qǐng nín kànkan zhè zhī xiǎo xiāngdài.',
          vi: 'Lâm lão tiên sinh, vãn bối muốn nhờ ngài xem qua chiếc túi thơm nhỏ này.',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '8-3-2',
          speaker: 'Lâm Văn Tuân',
          pose: 'Nâng chiếc túi hương lên soi kỹ · Nhận ra mùi dược thảo Thái Y Viện',
          hanzi: '这草药香很熟悉！我请了一位懂药的姑娘，她马上就来！',
          pinyin: 'Zhè cǎoyào xiāng hěn shúxī! Wǒ qǐng le yí wèi dǒng yào de gūniang, tā mǎshàng jiù lái!',
          vi: 'Hương thảo dược này quen lắm! Ta đã mời một cô nương tinh thông dược lý, nàng sắp tới ngay!',
          bubbleAnchor: { left: 6, top: 64, maxWidth: 28, tail: 'right' },
        },
        {
          panelId: '8-3-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mài mực trải giấy Tuyên · Cười rạng rỡ trao bút lông',
          hanzi: '李公子先写几个字吧，你写汉字很漂亮！',
          pinyin: 'Lǐ gōngzǐ xiān xiě jǐ ge zì ba, nǐ xiě Hànzì hěn piàoliang!',
          vi: 'Lý công tử viết vài chữ trước đi, chữ Hán công tử viết đẹp lắm!',
          bubbleAnchor: { left: 54, top: 7, maxWidth: 18, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi8-canh-4',
      title: 'Cảnh 4 · Tài Thư Pháp (会) & Nữ Thần Y Diệp Thanh Dao Xuất Hiện (能)',
      image: '/assets/hoi8/canh-4.jpg',
      frameStyle: '4 khung chéo kịch tính mới vẽ kèm huy chương ngọc & thảo dược ở tâm: Lý Triêu Tu múa bút thư pháp, Bùi Chiêu Ly sau quạt lụa tán thưởng, Diệp Thanh Dao bước qua cổng trăng rừng trúc cầm bình sứ thanh từ, cùng giám định túi hương thảo dược',
      narration:
        'Lý Triêu Tu cầm bút vung nét chữ Hán bay bổng trên giấy Tuyên khiến Bùi Chiêu Ly sau quạt lụa ánh mắt sáng lên tán thưởng. Đúng lúc ấy, qua cổng trăng rừng trúc xanh mát, nữ thần y Thái Y Viện Diệp Thanh Dao nhẹ nhàng bước tới với bình sứ thanh từ và bó thảo dược trên tay. Vừa đưa túi hương lên ngửi, nàng liền khẳng định mình có thể (能) nhận diện chính xác từng vị thuốc bên trong!',
      vocabFocus: ['会', '能', '漂亮', '认识'],
      panels: [
        {
          panelId: '8-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm bút lông phóng khoáng viết chữ Hán trên giấy Tuyên',
          hanzi: '我会写汉字，今天写“长安平安”送给各位！',
          pinyin: "Wǒ huì xiě Hànzì, jīntiān xiě “Cháng'ān píng'ān” sònggěi gèwèi!",
          vi: 'Ta biết viết chữ Hán, hôm nay xin viết bốn chữ “Trường An Bình An” tặng mọi người!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 20, tail: 'right' },
        },
        {
          panelId: '8-4-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Che nhẹ quạt lụa, ánh mắt long lanh tán thưởng nét bút mạnh mẽ',
          hanzi: '李公子的汉字写得真漂亮！',
          pinyin: 'Lǐ gōngzǐ de Hànzì xiě de zhēn piàoliang!',
          vi: 'Chữ Hán của Lý công tử viết thật đẹp quá!',
          bubbleAnchor: { left: 57, top: 7, maxWidth: 18, tail: 'right' },
        },
        {
          panelId: '8-4-3',
          speaker: 'Diệp Thanh Dao',
          pose: 'Bước qua cổng trăng rừng trúc · Tay nâng bình sứ thanh từ & thảo dược tươi',
          hanzi: '大家好，我叫叶青瑶！认识大家我很高兴！',
          pinyin: 'Dàjiā hǎo, wǒ jiào Yè Qīngyáo! Rènshi dàjiā wǒ hěn gāoxìng!',
          vi: 'Chào mọi người, ta tên Diệp Thanh Dao! Quen biết mọi người ta rất vui!',
          bubbleAnchor: { left: 5, top: 55, maxWidth: 17, tail: 'right' },
        },
        {
          panelId: '8-4-4',
          speaker: 'Diệp Thanh Dao',
          pose: 'Cầm túi hương thêu cẩn thận phân biệt vị thảo dược trước ánh nhìn tập trung của Lý Triêu Tu & Bùi Chiêu Ly',
          hanzi: '我能闻出草药！很像太医院的安神香！',
          pinyin: 'Wǒ néng wénchū cǎoyào! Hěn xiàng Tàiyīyuàn de ānshénxiāng!',
          vi: 'Ta có thể ngửi ra thảo dược! Rất giống hương an thần của Thái Y Viện!',
          bubbleAnchor: { left: 54, top: 47, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi8-canh-5',
      title: 'Cảnh 5 · Lời Hẹn Dược Phòng & Phân Biệt Thảo Dược (能……吗？)',
      image: '/assets/hoi8/canh-5.jpg',
      frameStyle: '3 khung vườn dược thảo nắng sáng mới vẽ: Diệp Thanh Dao ôm giỏ thảo dược gửi lời mời, Lý Triêu Tu chắp tay quyết tâm cạnh đèn đá thu, Thanh Loan dắt tay Diệp cô nương dạo lối vườn thuốc',
      narration:
        'Diệp Thanh Dao giải thích rằng muốn biết chính xác loại thảo dược hiếm này xuất xứ từ đâu và ai đã pha chế, cần phải về dược phòng đối chiếu sổ dược điển. Nàng ôn tồn hỏi cả nhóm ngày mai có thể (能) ghé qua dược phòng của mình cùng kiểm tra hay không.',
      vocabFocus: ['能', '想', '喜欢', '高兴'],
      panels: [
        {
          panelId: '8-5-1',
          speaker: 'Diệp Thanh Dao',
          pose: 'Ôm giỏ thảo dược tươi mỉm cười gửi lời mời chân thành',
          hanzi: '明天上午，你们能来我的药房查一查药方吗？',
          pinyin: 'Míngtiān shàngwǔ, nǐmen néng lái wǒ de yàofáng chá yì chá yàofāng ma?',
          vi: 'Sáng mai, các vị có thể tới dược phòng của ta tra thử đơn thuốc không?',
          bubbleAnchor: { left: 33, top: 9, maxWidth: 23, tail: 'left' },
        },
        {
          panelId: '8-5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chắp tay cảm tạ bên đèn đá lá phong · Ánh mắt kiên định',
          hanzi: '当然能！我想弄清楚这只香袋的来历！',
          pinyin: 'Dāngrán néng! Wǒ xiǎng nòngqīngchu zhè zhī xiāngdài de láilì!',
          vi: 'Đương nhiên có thể! Ta muốn làm rõ nguồn gốc của chiếc túi thơm này!',
          bubbleAnchor: { left: 60, top: 8, maxWidth: 18, tail: 'right' },
        },
        {
          panelId: '8-5-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cười tươi nắm tay Diệp Thanh Dao dạo dọc luống thảo dược',
          hanzi: '我也想去药房看看，顺便学一点儿草药知识！',
          pinyin: 'Wǒ yě xiǎng qù yàofáng kànkan, shùnbiàn xué yìdiǎnr cǎoyào zhīshi!',
          vi: 'Muội cũng muốn tới dược phòng xem thử, tiện thể học thêm chút kiến thức thảo dược!',
          bubbleAnchor: { left: 7, top: 61, maxWidth: 31, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi8-canh-6',
      title: 'Cảnh 6 · Bái Biệt Trưởng Bối & Hẹn Sáng Mai Tại Dược Phòng Hồi 9',
      image: '/assets/hoi8/canh-6.jpg',
      frameStyle: '3 khung hoàng hôn vàng mới vẽ: Lâm Văn Tuân & Trình Minh Hà vẫy tiễn bên cổng hoa quế, Diệp Thanh Dao trao bình trà thảo mộc bên rừng trúc, Lý Triêu Tu nâng ngọc bội giữa đại lộ vàng mở sang Hồi 9',
      narration:
        'Yến tiệc Vườn Trà khép lại trong nắng chiều vàng rực. Hai vị trưởng bối Lâm Văn Tuân và Trình Minh Hà đứng trước cổng hoa quế vẫy tiễn đầy thương mến, Diệp Thanh Dao hẹn sáng mai cùng lang y Ngụy Hồng Linh tiếp đón tại Dược Phòng — mở ra Hồi 9 với trời thu đổ mưa và bí mật thảo dược!',
      vocabFocus: ['高兴', '认识', '能', '会'],
      panels: [
        {
          panelId: '8-6-1',
          speaker: 'Trình Minh Hà',
          pose: 'Đứng cạnh Lâm Văn Tuân bên cổng hoa quế vẫy tiễn đầy thương mến',
          hanzi: '孩子们常来玩！见到大家太高兴了！',
          pinyin: 'Háizimen cháng lái wán! Jiàndào dàjiā tài gāoxìng le!',
          vi: 'Các con nhớ thường xuyên tới chơi nhé! Gặp mọi người vui quá!',
          bubbleAnchor: { left: 32, top: 6, maxWidth: 17, tail: 'bottom-left' },
        },
        {
          panelId: '8-6-2',
          speaker: 'Diệp Thanh Dao',
          pose: 'Khẽ cúi đầu nâng hũ trà thảo mộc bên rặng trúc xanh hẹn gặp tại Dược Phòng',
          hanzi: '明天上午九点，我在药房等各位，不见不散！',
          pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒ zài yàofáng děng gèwèi, bú jiàn bú sàn!',
          vi: 'Chín giờ sáng mai, ta chờ mọi người tại Dược Phòng, không gặp không về!',
          bubbleAnchor: { left: 52, top: 10, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '8-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Nâng miếng ngọc bội đón nắng chiều trên đại lộ Trường An tiến sang Hồi 9',
          hanzi: '认识林老、程老和叶姑娘太高兴了！明天药房见！',
          pinyin: 'Rènshi Lín lǎo, Chéng lǎo hé Yè gūniang tài gāoxìng le! Míngtiān yàofáng jiàn!',
          vi: 'Quen biết Lâm lão, Trình lão và Diệp cô nương vui quá! Hẹn gặp ngày mai ở Dược Phòng!',
          bubbleAnchor: { left: 43, top: 53, maxWidth: 25, tail: 'left' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 4 trong Yến Tiệc Vườn Trà, Lý Triêu Tu muốn nói “Ta biết viết chữ Hán”, còn Diệp Thanh Dao nói “Ta có thể ngửi ra thảo dược bên trong”. Chọn cặp câu phân biệt chuẩn 会 và 能:',
    options: [
      '我会写汉字。 / 我能闻出里面的草药！',
      '我是写汉字。 / 我很闻出里面的草药！',
      '我高兴写汉字。 / 我漂亮闻出里面的草药！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Kỹ năng học được qua rèn luyện (viết chữ Hán, nói tiếng Trung) dùng động từ năng nguyện 会 (huì).',
      'Gợi ý 2: Khả năng/điều kiện thực hiện trong hoàn cảnh cụ thể (ngửi nhận ra thảo dược, ngày mai có thể tới) dùng 能 (néng).',
    ],
    successLine:
      'Hoàn thành xuất sắc Hồi 8/12 (102/150 từ HSK 1)! Bạn đã kết giao với thần y Diệp Thanh Dao và sẵn sàng tiến sang Dược Phòng Hồi 9 (+15 Danh vọng).',
  },
};

export function getHoi8DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI8_EXTENDED.storyPages.flatMap((page) => page.panels);
}
