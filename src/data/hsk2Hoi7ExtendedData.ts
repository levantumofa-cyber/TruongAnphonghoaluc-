import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HỒI 7 / 12 (QUYỂN HẠ HSK 2 — 6 CẢNH ĐỘC BẢN): YẾN TIỆC KHÚC GIANG & MẬT THƯ GIỮA BÀN TIỆC
 * - Khai màn Quyển Hạ HSK 2 (từ #79 đến #90 trong tổng 150 từ HSK 2 chuẩn).
 * - Trọng tâm ngữ pháp: Kính ngữ 您 (欢迎您 / 请您), cấu trúc chuyển giao V + 给 + Người nhận (送给) & từ vựng ẩm thực Đại Đường – Tây Vực (好 + V: 好吃/好喝).
 * - Trọn bộ 6 bức tranh truyện độc bản với Tô Minh Nguyệt, Trương Phương Hà, Hồ Hồng Nhung, Lý Triêu Tu, Bùi Chiêu Ly & Thẩm Thanh Loan.
 */
export const HSK2_HOI7_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi7',
  number: 7,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 7: Yến Tiệc Khúc Giang & Mật Thư Giữa Bàn Tiệc',
  theme: 'Khai màn Quyển Hạ HSK 2 · Kính ngữ 您, động từ 送给 & Ẩm thực Trường An – Tây Vực',
  sceneTheme: 'Thủy đình Hồ Khúc Giang rực hoa đăng · Bàn yến đặc sản Tây Vực · Bóng tuyết đầu đêm',
  sceneLabel: 'HSK 2 · Hồi 7 · 6 Cảnh · Thủy Đình Hồ Khúc Giang',
  setting:
    'Thủy đình Khúc Giang lung linh đèn hoa đăng soi bóng hồ thu, bàn yến đặc sản Đại Đường – Tây Vực, bình phong gỗ chạm và hành lang ven hồ khi những bông tuyết đầu mùa bắt đầu rơi.',
  summary:
    'Khai màn Quyển Hạ HSK 2! Lý Triêu Tu, Bùi Chiêu Ly và Thẩm Thanh Loan nhận thiệp mạ vàng dự Yến tiệc Khúc Giang do Tô Minh Nguyệt đón tiếp. Giữa bàn yến đầy thịt cừu, cá tươi, mì sợi, canh trứng, dưa hấu Tây Vực và thức uống ấm, Hồ Hồng Nhung cố tình xuất hiện tạo bằng chứng ngoại phạm, nhưng tiểu nhị vạm vỡ Trương Phương Hà đã khéo léo chuyển phong mật thư ép sáp đỏ giấu dưới khay trà — nét chữ Tào Mạnh Linh tố giác vị trí kho mật ngoại thành ngay trước cơn gió tuyết đầu đêm!',
  npcs: [
    'Lý Triêu Tu (Thất phẩm Phán quan)',
    'Tô Minh Nguyệt (Chủ thương hội Tây Thị)',
    'Bùi Chiêu Ly (Thư hương thế gia)',
    'Thẩm Thanh Loan (Ám vệ tri kỷ)',
    'Trương Phương Hà (Tiểu nhị sảnh tiệc Khúc Giang)',
    'Hồ Hồng Nhung (Đối trọng áo gấm tía)',
  ],
  vocab12: [
    { hanzi: '欢迎', pinyin: 'huānyíng', meaning: 'Hoan nghênh, chào đón', tip: '欢迎您来曲江宴！(Hoan nghênh ngài tới Yến tiệc Khúc Giang!).' },
    { hanzi: '您', pinyin: 'nín', meaning: 'Ngài, ông/bà (kính ngữ)', tip: 'Chữ 你 đặt trên bộ tâm (心): đặt đối phương trong lòng — không có 您们.' },
    { hanzi: '好吃', pinyin: 'hǎochī', meaning: 'Ngon miệng', tip: 'Cấu trúc 好 + V: 好吃 (ngon), 好喝 (ngon/dễ uống), 好看 (đẹp mắt).' },
    { hanzi: '羊肉', pinyin: 'yángròu', meaning: 'Thịt cừu', tip: 'Đặc sản trứ danh Tây Thị Trường An: 烤羊肉 (thịt cừu nướng).' },
    { hanzi: '鱼', pinyin: 'yú', meaning: 'Con cá', tip: 'Chữ tượng hình chú cá — đặc sản cá tươi hồ Khúc Giang.' },
    { hanzi: '面条', pinyin: 'miàntiáo', meaning: 'Mì sợi', tip: '一碗汤面条 (Một bát mì nước nóng hổi).' },
    { hanzi: '鸡蛋', pinyin: 'jīdàn', meaning: 'Trứng gà', tip: '鸡 (gà) + 蛋 (trứng) → 鸡蛋汤 (canh trứng gà).' },
    { hanzi: '西瓜', pinyin: 'xīguā', meaning: 'Dưa hấu', tip: 'Tây qua (西瓜) — trái dưa ngọt từ Tây Vực tiến vào Trường An.' },
    { hanzi: '牛奶', pinyin: 'niúnǎi', meaning: 'Sữa bò', tip: 'Thức uống béo thơm từ thương lộ phương Bắc & Tây Vực.' },
    { hanzi: '咖啡', pinyin: 'kāfēi', meaning: 'Cà phê (nước hạt rang Tây Vực)', tip: 'Từ phiên âm chuẩn HSK 2: 一杯咖啡 (một ly cà phê).' },
    { hanzi: '服务员', pinyin: 'fúwùyuán', meaning: 'Người phục vụ, tiểu nhị', tip: 'Cách gọi lịch sự nhân viên sảnh tiệc / quán ăn chuẩn HSK 2.' },
    { hanzi: '送', pinyin: 'sòng', meaning: 'Tặng, chuyển giao, đưa tiễn', tip: 'Mẫu vàng HSK 2: V + 给 + Người nhận → 送给我 (chuyển/tặng cho ta).' },
  ],
  masterWords: getHsk2WordsForHoi12(7),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[7],
  grammar: [
    {
      title: 'Kính ngữ 您 & Câu cầu khiến lịch sự 欢迎您 / 请您',
      formula: '欢迎您 + V / N  |  请您 + V (mời ngài làm gì)',
      note: '您 (nín) là dạng trang trọng của 你, dùng với trưởng bối, thượng cấp hoặc khách quý (như Tô Minh Nguyệt đón Lý Triêu Tu). Lưu ý: tiếng Trung chuẩn KHÔNG nói 您们; khi gọi nhiều khách quý hãy dùng 各位 hoặc 大家!',
    },
    {
      title: 'Cấu trúc chuyển giao V + 给 + Người nhận (送给) & Tạo tính từ 好 + V',
      formula: 'Chủ ngữ + 送给 / 拿给 + Người nhận + Vật  |  好 + 吃 / 喝 / 看',
      note: 'Động từ 送 vừa mang nghĩa "tặng quà", vừa mang nghĩa "đưa/chuyển giao" (服务员送给我一封信) hoặc "đưa tiễn". Ngoài ra, ghép 好 + Động từ tạo ngay tính từ HSK 2: 好吃 (ngon miệng), 好喝 (ngon/dễ uống), 好看 (đẹp mắt).',
    },
  ],
  grammarSamples: [
    { hanzi: '欢迎您来曲江宴！这里的羊肉和鱼都非常好吃！', vi: 'Hoan nghênh ngài tới Yến tiệc Khúc Giang! Thịt cừu và cá ở đây đều cực kỳ ngon!' },
    { hanzi: '服务员刚送给我的茶盘下面，竟然压着一封密信！', vi: 'Dưới khay trà tiểu nhị vừa chuyển cho ta lại kẹp một phong mật thư!' },
    { hanzi: '这杯热牛奶很好喝，西域咖啡也请您尝尝！', vi: 'Chén sữa nóng này rất dễ uống, cà phê Tây Vực cũng mời ngài nếm thử!' },
  ],
  grammarScenePage: 4,
  challengeFormulaLabel: 'Kính ngữ 您 · V + 给 + Người nhận (送给) · Ẩm thực HSK 2',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h7_c1',
      title: 'Cảnh 1: Hoa Đăng Hồ Khúc Giang & Lời Đón Tiếp Kính Trọng',
      image: '/assets/aistudio/H_i_7_c_nh_1_6d2bd97c.webp',
      frameStyle: '3 khung xiên thủy đình hoa đăng hoàng hôn · Khai màn Quyển Hạ HSK 2',
      narration:
        'Hoàng hôn tím hồng buông xuống mặt hồ Khúc Giang rực rỡ thuyền rồng và đèn lồng đỏ. Tại đại sảnh Thủy đình, Tô Minh Nguyệt diện lễ phục gấm đỏ thêu hoa sen ra tận bậc thềm dùng kính ngữ 您 đón tiếp Lý Triêu Tu và Bùi Chiêu Ly vào dự yến tiệc thương hội.',
      vocabFocus: ['欢迎', '您', '好吃'],
      panels: [
        {
          panelId: 'h2-h7-p1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Ngắm thuyền hoa đăng và thủy đình Khúc Giang rực sáng dưới ráng chiều',
          hanzi: '曲江夜宴真热闹，今晚各路商客都到了！',
          pinyin: 'Qǔjiāng yèyàn zhēn rènao, jīnwǎn gèlù shāngkè dōu dào le!',
          vi: 'Yến tiệc đêm Khúc Giang thật náo nhiệt, tối nay thương khách khắp nơi đều tới đủ rồi!',
          bubbleAnchor: { left: 7, top: 14, maxWidth: 23, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h7-p1-2',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Mỉm cười giơ tay mời đón khách quý bước vào đại sảnh thủy đình',
          hanzi: '欢迎您来曲江宴，请这边入座！',
          pinyin: 'Huānyíng nín lái Qǔjiāngyàn, qǐng zhèbiān rùzuò!',
          vi: 'Hoan nghênh ngài tới Yến tiệc Khúc Giang, mời đi lối này nhập tiệc!',
          bubbleAnchor: { left: 55, top: 8, maxWidth: 18, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p1-3',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Thi lễ đón Lý Triêu Tu và Bùi Chiêu Ly giữa sảnh yến tiệc rực đèn lồng',
          hanzi: '今晚长安和西域的名菜都上齐了，一定让您满意！',
          pinyin: 'Jīnwǎn Cháng\'ān hé Xīyù de míngcài dōu shàngqí le, yídìng ràng nín mǎnyì!',
          vi: 'Tối nay đặc sản Trường An và Tây Vực đều đã dọn đủ cả, nhất định khiến ngài hài lòng!',
          bubbleAnchor: { left: 9, top: 70, maxWidth: 28, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h7_c2',
      title: 'Cảnh 2: Bàn Yến Đại Đường – Tây Vực Đầy Đủ Mỹ Vị',
      image: '/assets/aistudio/H_i_7_c_nh_2_6f8b2b95.webp',
      frameStyle: 'Khung tròn đặc tả bàn yến 6 mỹ vị · Tiểu nhị Trương Phương Hà phục vụ tận tình',
      narration:
        'Tiểu nhị cao lớn, hiền hậu Trương Phương Hà bưng mâm đầy ắp đặc sản tiến tới: thịt cừu nướng xiên, cá hồ Khúc Giang, mì sợi nóng hổi, canh trứng gà, dưa hấu đỏ mọng cùng sữa bò ấm và nước hạt rang Tây Vực (cà phê) thơm đậm!',
      vocabFocus: ['好吃', '羊肉', '鱼', '面条', '鸡蛋', '西瓜', '牛奶', '咖啡', '服务员'],
      panels: [
        {
          panelId: 'h2-h7-p2-1',
          speaker: 'Trương Phương Hà',
          pose: 'Tươi cười bưng khay dưa hấu đỏ và món ngon giới thiệu trước bàn tiệc',
          hanzi: '请您尝尝！烤羊肉、鲜鱼、面条和西域西瓜都非常好吃！',
          pinyin: 'Qǐng nín chángchang! Kǎo yángròu, xiānyú, miàntiáo hé Xīyù xīguā dōu fēicháng hǎochī!',
          vi: 'Mời ngài nếm thử! Thịt cừu nướng, cá tươi, mì sợi và dưa hấu Tây Vực đều cực kỳ ngon!',
          bubbleAnchor: { left: 26, top: 7, maxWidth: 25, tail: 'left' },
        },
        {
          panelId: 'h2-h7-p2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm đũa mỉm cười tán thưởng bàn yến trước mặt Tô Minh Nguyệt và Bùi Chiêu Ly',
          hanzi: '这里的羊肉和鱼真好吃，鸡蛋汤也很香！',
          pinyin: 'Zhèlǐ de yángròu hé yú zhēn hǎochī, jīdàntāng yě hěn xiāng!',
          vi: 'Thịt cừu và cá ở đây thật ngon miệng, canh trứng gà cũng rất thơm!',
          bubbleAnchor: { left: 6, top: 71, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p2-3',
          speaker: 'Trương Phương Hà',
          pose: 'Rót thức uống nóng từ bình gốm mời khách quý trên bàn tiệc',
          hanzi: '还有热牛奶和西域咖啡，请您慢慢品尝！',
          pinyin: 'Hái yǒu rè niúnǎi hé Xīyù kāfēi, qǐng nín mànmàn pǐncháng!',
          vi: 'Còn có sữa bò nóng và cà phê Tây Vực nữa, mời ngài thong thả thưởng thức!',
          bubbleAnchor: { left: 76, top: 51, maxWidth: 19, tail: 'left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h7_c3',
      title: 'Cảnh 3: Hồ Hồng Nhung Chạm Chén & Bóng Đen Sau Bình Phong',
      image: '/assets/aistudio/H_i_7_c_nh_3_b2e1343f.webp',
      frameStyle: 'Lưới 4 khung chéo đấu trí · Tay áo bí mật nhét thư & Hắc ảnh lẩn ra bờ hồ',
      narration:
        'Giữa đại sảnh, Hồ Hồng Nhung khoác áo gấm tía viền lông chồn điềm nhiên nâng chén kính Lý Triêu Tu nhằm tạo chứng cứ ngoại phạm. Đúng khoảnh khắc ấy, sau bình phong hậu đường có một bàn tay nhanh chóng nhét phong thư dưới đáy khay trà rồi bóng đen lặng lẽ lẩn vào rặng liễu ven hồ!',
      vocabFocus: ['您', '咖啡', '送'],
      panels: [
        {
          panelId: 'h2-h7-p3-1',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Ngồi uy nghi trong áo gấm tía viền lông, khẽ nâng chén trà đậm mời từ xa',
          hanzi: '李大人好胃口！这杯西域浓咖啡，请您慢慢品！',
          pinyin: 'Lǐ dàrén hǎo wèikǒu! Zhè bēi Xīyù nóng kāfēi, qǐng nín mànmàn pǐn!',
          vi: 'Lý đại nhân ăn ngon miệng ghê! Chén cà phê đậm vị Tây Vực này mời ngài thong thả thưởng thức!',
          bubbleAnchor: { left: 31, top: 7, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: 'h2-h7-p3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Bình thản nâng chén đáp lễ Hồ Hồng Nhung bên cạnh Tô Minh Nguyệt',
          hanzi: '多谢胡夫人盛情，本官也敬您一杯！',
          pinyin: 'Duōxiè Hú fūrén shèngqíng, běnguān yě jìng nín yì bēi!',
          vi: 'Đa tạ thịnh tình của Hồ phu nhân, bổn quan cũng kính ngài một chén!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p3-3',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Quan sát bàn tay nhét mật thư sau bình phong và bóng đen lẩn ra bờ hồ',
          hanzi: '屏风后有人悄悄放了信，又闪进湖边树影里了！',
          pinyin: 'Píngfēng hòu yǒurén qiāoqiāo fàng le xìn, yòu shǎnjìn húbiān shùyǐng lǐ le!',
          vi: 'Sau bình phong có người lặng lẽ đặt thư rồi lập tức lẩn vào bóng cây ven hồ rồi!',
          bubbleAnchor: { left: 68, top: 43, maxWidth: 24, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h7_c4',
      title: 'Cảnh 4: Bức Mật Thư Sáp Đỏ Kẹp Dưới Đáy Khay Trà',
      image: '/assets/aistudio/H_i_7_c_nh_4_cf3ec977.webp',
      frameStyle: 'Khung tròn đặc tả bàn tay rút mật thư sáp đỏ dưới khay trà',
      narration:
        'Trương Phương Hà bưng khay trà tiến tới, ghé sát tai Lý Triêu Tu thì thầm báo có người nhờ chuyển gấp vật này. Nhân lúc đặt khay xuống bàn, Lý Triêu Tu nhẹ tay rút ngay phong mật thư ép sáp đỏ — cấu trúc chuẩn HSK 2: 服务员送给我的茶盘下面压着一封密信!',
      vocabFocus: ['服务员', '送', '您'],
      panels: [
        {
          panelId: 'h2-h7-p4-1',
          speaker: 'Trương Phương Hà',
          pose: 'Cúi người che miệng thì thầm khẽ vào tai Lý Triêu Tu khi bưng khay trà',
          hanzi: '大人小声！刚才有人让我把这茶盘送给您，底下藏着东西！',
          pinyin: 'Dàrén xiǎoshēng! Gāngcái yǒurén ràng wǒ bǎ zhè chápán sòng gěi nín, dǐxia cáng zhe dōngxi!',
          vi: 'Đại nhân khẽ tiếng! Vừa nãy có người bảo tiểu nhân mang khay trà này chuyển cho ngài, bên dưới giấu đồ!',
          bubbleAnchor: { left: 6, top: 10, maxWidth: 17, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p4-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm phong mật thư đóng sáp đỏ quay sang báo nhanh cho Bùi Chiêu Ly',
          hanzi: '服务员刚送给我的茶盘下面，竟然压着一封密信！',
          pinyin: 'Fúwùyuán gāng sòng gěi wǒ de chápán xiàmiàn, jìngrán yā zhe yì fēng mìxìn!',
          vi: 'Dưới khay trà tiểu nhị vừa mang cho ta lại kẹp một phong mật thư!',
          bubbleAnchor: { left: 6, top: 69, maxWidth: 27, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p4-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ánh mắt sắc bén giữ bình tĩnh, ra hiệu ra hành lang vắng đọc mật thư',
          hanzi: '这里耳目众多，我们快去湖边长廊拆开看看！',
          pinyin: 'Zhèlǐ ěrmù zhòngduō, wǒmen kuài qù húbiān chángláng chāikāi kànkan!',
          vi: 'Ở đây tai mắt đông đảo, chúng ta mau ra hành lang ven hồ mở ra xem thử!',
          bubbleAnchor: { left: 72, top: 75, maxWidth: 22, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h7_c5',
      title: 'Cảnh 5: Giải Mã Nét Chữ Tào Mạnh Linh & Sơ Đồ Kho Mật',
      image: '/assets/aistudio/H_i_7_c_nh_5_ec4af40b.webp',
      frameStyle: 'Khung bát giác soi bản đồ kho mật dưới ánh đèn lồng ven hồ',
      narration:
        'Dưới hành lang đèn lồng vắng vẻ ven hồ Khúc Giang, Lý Triêu Tu mở phong thư cùng Bùi Chiêu Ly và Thẩm Thanh Loan. Nét chữ thẻ tre thanh mảnh quen thuộc kèm sơ đồ căn kho nhỏ lộ rõ chân tướng: Tào Mạnh Linh sợ bị diệt khẩu nên mạo hiểm gửi mật đồ kho chứa bạc giả ngay sát cửa Tây!',
      vocabFocus: ['送', '服务员', '您'],
      panels: [
        {
          panelId: 'h2-h7-p5-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Mở tờ mật thư có vẽ sơ đồ kho mật dưới ánh đèn lồng hành lang',
          hanzi: '信里画着城外一座密仓，还标了今晚运银的时间！',
          pinyin: 'Xìnlǐ huà zhe chéngwài yí zuò mìcāng, hái biāo le jīnwǎn yùnyín de shíjiān!',
          vi: 'Trong thư vẽ một kho mật ngoài thành, còn đánh dấu cả giờ chuyển bạc tối nay!',
          bubbleAnchor: { left: 5, top: 16, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p5-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Chỉ tay vào nét chữ trên mật thư khẳng định danh tính người gửi',
          hanzi: '这是曹孟灵的笔迹！他怕被灭口，特地送来密仓地址立功赎罪！',
          pinyin: 'Zhè shì Cáo Mènglíng de bǐjì! Tā pà bèi mièkǒu, tèdì sònglái mìcāng dìzhǐ lìgōng shúzuì!',
          vi: 'Đây là nét chữ của Tào Mạnh Linh! Hắn sợ bị diệt khẩu nên cố ý gửi địa chỉ kho mật để lập công chuộc tội!',
          bubbleAnchor: { left: 6, top: 69, maxWidth: 29, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p5-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Tròn mắt kinh ngạc khi nhìn thấy vị trí kho mật ngay sát cửa Tây',
          hanzi: '密仓就在西门外不远，我们现在就去查吗？',
          pinyin: 'Mìcāng jiù zài Xīmén wài bù yuǎn, wǒmen xiànzài jiù qù chá ma?',
          vi: 'Kho mật ở ngay ngoài cửa Tây không xa, chúng ta đi kiểm tra ngay bây giờ sao?',
          bubbleAnchor: { left: 70, top: 51, maxWidth: 25, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h7_c6',
      title: 'Cảnh 6: Tuyết Đầu Mùa Rơi — Rời Yến Tiệc Tiến Vào Ngõ Đêm',
      image: '/assets/aistudio/H_i_7_c_nh_6_d4433dce.webp',
      frameStyle: 'Khung bát giác cất kín mật thư & Bờ hồ tuyết rơi · Mở lối sang Hồi 8',
      narration:
        'Những bông tuyết trắng đầu tiên bất ngờ lất phất rơi trên mặt hồ Khúc Giang! Lý Triêu Tu cẩn thận giấu phong mật thư vào trong áo bào, cùng Bùi Chiêu Ly và Thẩm Thanh Loan khoác áo choàng có mũ rời khỏi thủy đình rực đèn, băng màn đêm tuyết rơi hướng thẳng tới kho mật ngoại thành ở Hồi 8!',
      vocabFocus: ['送', '欢迎', '您'],
      panels: [
        {
          panelId: 'h2-h7-p6-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Khoác áo choàng đen có mũ chắn gió lạnh cùng Bùi Chiêu Ly và Thẩm Thanh Loan',
          hanzi: '外面开始飘雪了，大家快穿上斗篷，别着凉！',
          pinyin: 'Wàimiàn kāishǐ piāoxuě le, dàjiā kuài chuānshang dǒupeng, bié zháoliáng!',
          vi: 'Bên ngoài bắt đầu bay tuyết rồi, mọi người mau khoác áo choàng vào kẻo nhiễm lạnh!',
          bubbleAnchor: { left: 29, top: 6, maxWidth: 25, tail: 'left' },
        },
        {
          panelId: 'h2-h7-p6-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Trùm mũ áo choàng bước nhanh theo Lý Triêu Tu rời thủy đình hoa đăng',
          hanzi: '多亏服务员及时把密信送来，趁雪还没大，我们快走！',
          pinyin: 'Duōkuī fúwùyuán jíshí bǎ mìxìn sònglái, chèn xuě hái méi dà, wǒmen kuài zǒu!',
          vi: 'May nhờ tiểu nhị kịp thời chuyển mật thư tới, nhân lúc tuyết chưa lớn chúng ta mau đi!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 30, tail: 'right' },
        },
        {
          panelId: 'h2-h7-p6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Sải bước quả quyết dẫn đầu dọc bờ hồ tuyết rơi hướng về cửa Tây',
          hanzi: '密信我已经收好了！趁夜赶去西门外密仓，绝不能让银箱跑了！',
          pinyin: 'Mìxìn wǒ yǐjīng shōuhǎo le! Chènyè gǎnqù Xīmén wài mìcāng, jué bù néng ràng yínxiāng pǎo le!',
          vi: 'Mật thư ta đã cất kỹ rồi! Thừa dịp đêm tối gấp rút tới kho mật ngoài cửa Tây, tuyệt đối không để rương bạc chạy thoát!',
          bubbleAnchor: { left: 72, top: 56, maxWidth: 22, tail: 'left' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách HSK 2 · Hồi 7: Chọn câu tiếng Trung chuẩn 100% kính ngữ 您, động từ 送给 và từ vựng ẩm thực để nói "Hoan nghênh ngài tới Yến tiệc Khúc Giang! Thịt cừu và cá tiểu nhị vừa mang lên cho ngài đều rất ngon miệng!":',
    options: [
      '欢迎您来曲江宴！服务员刚送给您的羊肉和鱼都非常好吃！',
      '欢迎您们来曲江宴！服务员刚送您的羊肉和鱼都非常吃好！',
      '欢迎您来曲江宴！服务员刚给送您的羊肉和鱼都非常好看吃！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Tiếng Trung chuẩn KHÔNG có từ "您们" (dùng 您 cho số ít, 各位/大家 cho số nhiều), và tính từ "ngon miệng" là 好吃 (không phải 吃好).',
      'Gợi ý 2: Cấu trúc chuyển giao/tặng chuẩn HSK 2 là Động từ + 给 + Người nhận: 送给您 (không đảo thành 给送您!).',
    ],
    successLine:
      'Xuất sắc! Bạn đã mở màn Quyển Hạ HSK 2 trọn vẹn với 12 từ ẩm thực – lễ nghi (您, 欢迎, 送给, 好吃) và nắm trong tay mật đồ kho bạc giả (+20 Danh vọng HSK 2)!',
  },
};

export function getHsk2Hoi7DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI7_EXTENDED.storyPages.flatMap((page) => page.panels);
}
