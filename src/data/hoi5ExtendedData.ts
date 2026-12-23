import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 5 / 12 (QUYỂN THƯỢNG HSK 1 — 6 CẢNH): PHIÊN CHỢ TÂY THỊ, TRÌNH VÂN LĂNG & TÔ MINH NGUYỆT
 * Nối tiếp trực tiếp lời hẹn cuối Hồi 4: "明天上午九点，我们去西市，好吗？"
 * - 3 trang truyện cổ phong mới vẽ 4:3 (Cảnh 1, 3, 5) + 3 trang ghép khung giấy cổ (Cảnh 2, 4, 6)
 * - Trọng tâm HSK 1: mua sắm, hỏi giá (多少钱/块), hoa quả & đồ vật (买/商店/水果/苹果/杯子/衣服), 多/少, 听/说.
 */
export const HSK1_HOI5_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-5',
  number: 5,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 5: Phiên Chợ Tây Thị, Chưởng Quỹ Trình Vân Lăng & Tô Minh Nguyệt',
  theme: 'Quyển Thượng (Hồi 5/12) · Mua sắm, hỏi giá (多少钱/块), 多/少 & manh mối Tây Thị',
  sceneTheme: 'scene-market',
  sceneLabel: 'Phiên chợ Tây Thị Trường An · Tiệm cổ vật & Gác trà cổ cầm · 6 Cảnh',
  setting: 'Cổng Tây Thị sầm uất, sạp hoa quả, tiệm gấm sứ Trình Vân Lăng & gác trà Tô Minh Nguyệt',
  summary:
    'Đúng hẹn 9 giờ sáng, Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly hội ngộ tại Tây Thị sầm uất để lần theo dấu vết tờ mật thư thất lạc. Sau khi luyện hỏi giá mua táo (多少钱/块) và ghé tiệm sứ của chị đại Trình Vân Lăng, cả nhóm lên gác trà nghe tiếng đàn cổ cầm, diện kiến Tô Minh Nguyệt và phát hiện dấu triện đỏ dẫn thẳng tới kho công văn Phủ Nha Trường An!',
  npcs: ['Thẩm Thanh Loan', 'Bùi Chiêu Ly', 'Trình Vân Lăng', 'Tô Minh Nguyệt'],

  vocab12: [
    { hanzi: '买', pinyin: 'mǎi', meaning: 'Mua', tip: '我想买三个苹果 (Ta muốn mua ba quả táo).' },
    { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'Cửa hàng, phố tiệm', tip: '西市商店很多 (Tây Thị có rất nhiều cửa tiệm).' },
    { hanzi: '多少钱', pinyin: 'duōshao qián', meaning: 'Bao nhiêu tiền', tip: '请问，这个杯子多少钱？(Xin hỏi chén này bao nhiêu tiền?).' },
    { hanzi: '块', pinyin: 'kuài', meaning: 'Đồng (tiền), miếng', tip: '三个苹果五块钱 (Ba quả táo năm đồng).' },
    { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'Hoa quả, trái cây', tip: '水 (nước) + 果 (quả) = trái cây mọng nước.' },
    { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'Quả táo', tip: '三个苹果 (ba quả táo).' },
    { hanzi: '杯子', pinyin: 'bēizi', meaning: 'Cái chén, cái cốc', tip: '青瓷杯子 (chén sứ thanh từ); lượng từ dùng 个 hoặc 只 (一杯茶 là "một chén trà").' },
    { hanzi: '多', pinyin: 'duō', meaning: 'Nhiều', tip: '这里人很多，东西也很多！(Ở đây rất đông người, đồ cũng nhiều!).' },
    { hanzi: '少', pinyin: 'shǎo', meaning: 'Ít', tip: 'Trái nghĩa với 多: 人少 (ít người), 钱少 (ít tiền).' },
    { hanzi: '衣服', pinyin: 'yīfu', meaning: 'Quần áo, y phục', tip: '买衣服还是买杯子？(Mua y phục hay mua chén trà?).' },
    { hanzi: '听', pinyin: 'tīng', meaning: 'Nghe', tip: '听！谁在弹琴？(Nghe kìa! Ai đang gảy đàn vậy?).' },
    { hanzi: '说', pinyin: 'shuō', meaning: 'Nói', tip: '苏姑娘说印章和档案库有关 (Tô cô nương nói dấu triện liên quan kho hồ sơ).' },
  ],

  masterWords: getHsk1WordsForHoi12(5),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[5],

  grammar: [
    {
      title: '1. Hỏi giá cả & mua bán chuẩn HSK 1 với 多少钱 / 块',
      formula: 'Chủ ngữ (这个苹果 / 杯子) + 多少钱？  →  Số lượng + 块(钱)',
      note: 'Trong khẩu ngữ HSK 1, 块 (kuài) dùng làm đơn vị tiền tệ thông dụng nhất; có thể nói 五块 hoặc 五块钱.',
    },
    {
      title: '2. Câu vị ngữ tính từ với 很 + 多 / 少 & hỏi cảm nhận 怎么样',
      formula: 'Địa điểm + Danh từ + 很 + 多/少  |  这杯茶 / 这个杯子 + 怎么样？',
      note: 'Tiếng Trung KHÔNG dùng 是 trước tính từ: nói 西市人很多 (Tây Thị rất đông người), tuyệt đối không nói 西市人是多.',
    },
  ],

  grammarSamples: [
    { hanzi: '请问，三个苹果多少钱？— 三个苹果五块钱。', vi: 'Xin hỏi ba quả táo bao nhiêu tiền? — Ba quả táo năm đồng.' },
    { hanzi: '西市人很多，商店也很多！', vi: 'Tây Thị rất đông người, cửa hàng cũng rất nhiều!' },
    { hanzi: '老板娘，这个杯子怎么样？— 很漂亮，也不贵！', vi: 'Bà chủ, chiếc chén này thế nào? — Rất đẹp, lại không đắt!' },
    { hanzi: '听！楼上谁在弹琴？— 是苏明月姑娘。', vi: 'Nghe kìa! Trên lầu ai đang gảy đàn? — Là Tô Minh Nguyệt cô nương.' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Hồi 5 (Cảnh 2–3) · 多少钱 / 块 | 很 + 多',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi5-canh-1',
      title: 'Cảnh 1 · Đúng Hẹn 9 Giờ Sáng Tại Cổng Tây Thị Sầm Uất',
      image: '/assets/hoi5/canh-1.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: hội ngộ trước cổng Tây Thị, Thanh Loan chỉ sạp hoa quả, Triêu Tu & Chiêu Ly khảo sát phố chợ',
      narration:
        'Đúng 9 giờ sáng hôm sau như lời hẹn cuối Hồi 4, Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly hội ngộ dưới cổng gỗ Tây Thị rực rỡ đèn lồng. Phố chợ Đại Đường tấp nập thương nhân, cửa tiệm san sát đôi bên đường.',
      vocabFocus: ['商店', '多', '水果'],
      panels: [
        {
          panelId: '5-1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng trước cổng Tây Thị · Chào hai cô nương đúng hẹn',
          hanzi: '早上好！西市人很多，商店也很多！',
          pinyin: 'Zǎoshang hǎo! Xīshì rén hěn duō, shāngdiàn yě hěn duō!',
          vi: 'Chào buổi sáng! Tây Thị đông người quá, cửa hàng cũng rất nhiều!',
          bubbleAnchor: { left: 17, top: 9, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '5-1-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cười rạng rỡ chỉ tay về phía dãy sạp hoa quả tươi',
          hanzi: '你看，那边有很多水果和茶店！',
          pinyin: 'Nǐ kàn, nàbiān yǒu hěn duō shuǐguǒ hé chádiàn!',
          vi: 'Huynh xem, đằng kia có rất nhiều sạp hoa quả và tiệm trà!',
          bubbleAnchor: { left: 26, top: 53, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '5-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Quan sát các biển hiệu dọc phố Tây Thị',
          hanzi: '我们先去哪家商店找线索？',
          pinyin: 'Wǒmen xiān qù nǎ jiā shāngdiàn zhǎo xiànsuǒ?',
          vi: 'Chúng ta đi cửa tiệm nào tìm manh mối trước?',
          bubbleAnchor: { left: 46, top: 53, maxWidth: 17, tail: 'right' },
        },
        {
          panelId: '5-1-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Điềm tĩnh bước bên cạnh · Nhắc tới tiệm chưởng quỹ Trình Vân Lăng',
          hanzi: '先买点水果，再去程云凌的店！',
          pinyin: 'Xiān mǎi diǎn shuǐguǒ, zài qù Chéng Yúnlíng de diàn!',
          vi: 'Mua chút hoa quả trước, rồi sang tiệm của Trình Vân Lăng!',
          bubbleAnchor: { left: 78, top: 49, maxWidth: 18, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi5-canh-2',
      title: 'Cảnh 2 · Sạp Hoa Quả Tây Thị & Thực Hành Hỏi Giá (多少钱 / 块)',
      image: '/assets/hoi5/canh-2.jpg',
      frameStyle: '4 khung chéo phá cách kèm huy chương tròn: Thanh Loan chọn táo trả giá, Triêu Tu đếm 5 đồng xu, cận cảnh táo & tiền đồng, Bùi Chiêu Ly dẫn lối tới tiệm cổ vật',
      narration:
        'Dừng chân trước sạp hoa quả rực rỡ đầu phố Tây Thị, Thẩm Thanh Loan tinh nghịch nâng quả táo đỏ hỏi giá bằng 多少钱. Lý Triêu Tu cười hóm hỉnh đếm năm đồng xu cổ mua ba quả táo, còn Bùi Chiêu Ly uyển chuyển xoay người chỉ lối vào tiệm gấm sứ phía trước!',
      vocabFocus: ['买', '水果', '苹果', '多少钱', '块'],
      panels: [
        {
          panelId: '5-2-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Nâng quả táo đỏ căng mọng giơ ngón tay tinh nghịch hỏi giá',
          hanzi: '请问，苹果多少钱？我想买三个苹果。',
          pinyin: 'Qǐngwèn, píngguǒ duōshao qián? Wǒ xiǎng mǎi sān ge píngguǒ.',
          vi: 'Xin hỏi táo bao nhiêu tiền? Ta muốn mua ba quả táo.',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 21, tail: 'bottom-right' },
        },
        {
          panelId: '5-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhướng mày cười thích thú đếm năm đồng tiền cổ & ôm gói táo đỏ',
          hanzi: '三个苹果五块钱？不贵，我买三个！',
          pinyin: 'Sān ge píngguǒ wǔ kuài qián? Bú guì, wǒ mǎi sān ge!',
          vi: 'Ba quả táo năm đồng sao? Không đắt, ta mua ba quả!',
          bubbleAnchor: { left: 77, top: 9, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '5-2-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Vung nhẹ tay áo bước tới · Ngoái nhìn mỉm cười chỉ về tiệm cổ vật',
          hanzi: '前面就是程掌柜的商店，人不少呢！',
          pinyin: 'Qiánmiàn jiù shì Chéng zhǎngguì de shāngdiàn, rén bù shǎo ne!',
          vi: 'Phía trước chính là tiệm của Trình chưởng quỹ, khách không ít đâu!',
          bubbleAnchor: { left: 50, top: 58, maxWidth: 20, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi5-canh-3',
      title: 'Cảnh 3 · Tiệm Cổ Vật Tây Thị & Chưởng Quỹ Trình Vân Lăng',
      image: '/assets/hoi5/canh-3.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: Trình Vân Lăng mời xem chén sứ, Lý Triêu Tu ngắm chén hỏi giá, Bùi Chiêu Ly đưa trâm gỗ hỏi manh mối',
      narration:
        'Bước vào tiệm sứ gấm tinh xảo, cả nhóm gặp chưởng quỹ Trình Vân Lăng — chị đại phố thị 46 tuổi hào sảng và tinh tường. Lý Triêu Tu khen chiếc chén thanh từ tuyệt đẹp, còn Bùi Chiêu Ly khéo léo đưa chiếc trâm gỗ ra hỏi thăm manh mối tờ giấy thất lạc.',
      vocabFocus: ['杯子', '衣服', '多少钱', '买', '说'],
      panels: [
        {
          panelId: '5-3-1',
          speaker: 'Trình Vân Lăng',
          pose: 'Đứng sau quầy gỗ nâng chén sứ thanh từ đón khách',
          hanzi: '欢迎光临！公子想买衣服还是买杯子？',
          pinyin: 'Huānyíng guānglín! Gōngzǐ xiǎng mǎi yīfu háishi mǎi bēizi?',
          vi: 'Hoan nghênh ghé tiệm! Công tử muốn mua y phục hay mua chén trà?',
          bubbleAnchor: { left: 31, top: 8, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '5-3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nâng niu chiếc chén sứ thanh từ tinh xảo',
          hanzi: '这个杯子很漂亮，多少钱？',
          pinyin: 'Zhège bēizi hěn piàoliang, duōshao qián?',
          vi: 'Chiếc chén này đẹp quá, bao nhiêu tiền vậy?',
          bubbleAnchor: { left: 69, top: 7, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: '5-3-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đưa chiếc trâm gỗ chạm hoa văn hỏi thăm nguồn gốc',
          hanzi: '程掌柜，您见过这支木簪和那张纸吗？',
          pinyin: 'Chéng zhǎngguì, nín jiànguo zhè zhī mùzān hé nà zhāng zhǐ ma?',
          vi: 'Trình chưởng quỹ, bà từng thấy chiếc trâm gỗ này và tờ giấy đó chưa?',
          bubbleAnchor: { left: 10, top: 59, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '5-3-4',
          speaker: 'Trình Vân Lăng',
          pose: 'Ánh mắt lóe sáng · Chỉ tay lên cầu thang dẫn tới gác trà lầu hai',
          hanzi: '楼上苏明月姑娘知道！你们上去听她说吧！',
          pinyin: 'Lóushàng Sū Míngyuè gūniang zhīdào! Nǐmen shàngqù tīng tā shuō ba!',
          vi: 'Tô Minh Nguyệt cô nương trên lầu biết đấy! Các vị lên nghe nàng nói đi!',
          bubbleAnchor: { left: 71, top: 59, maxWidth: 23, tail: 'left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi5-canh-4',
      title: 'Cảnh 4 · Tiếng Đàn Cổ Cầm Gác Trà & Diện Kiến Tô Minh Nguyệt',
      image: '/assets/hoi5/canh-4.jpg',
      frameStyle: '4 khung quyển trục vòm cổ phong: cầu thang gỗ góc ngước đầy nắng, khung cuộn vòm Tô Minh Nguyệt gảy cổ cầm, rót trà mời khách, Thanh Loan hành lễ trình tờ giấy cũ',
      narration:
        'Vừa bước lên cầu thang gỗ chạm trổ theo lời Trình Vân Lăng, làn khói trầm và tiếng đàn cổ cầm thanh thoát vang lên dịu êm. Trên gác trà vòm lộng gió nhìn ra mái ngói Trường An, Tô Minh Nguyệt khẽ dừng tay đàn, rót chén trà ấm mời khách và lắng nghe Thẩm Thanh Loan trình bày đầu mối!',
      vocabFocus: ['听', '说', '少', '多'],
      panels: [
        {
          panelId: '5-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Dừng chân giữa bậc thang gỗ ngập nắng · Ngước nhìn say mê tiếng đàn',
          hanzi: '听！谁在楼上弹琴？太好听了！',
          pinyin: 'Tīng! Shéi zài lóushàng tánqín? Tài hǎotīng le!',
          vi: 'Nghe kìa! Ai đang gảy đàn trên lầu vậy? Hay quá đi mất!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 22, tail: 'bottom' },
        },
        {
          panelId: '5-4-2',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Dừng ngón tay trên dây cổ cầm · Mỉm cười dịu dàng mời khách dùng trà',
          hanzi: '你好，我叫苏明月。这里人少，请坐喝茶！',
          pinyin: 'Nǐ hǎo, wǒ jiào Sū Míngyuè. Zhèlǐ rén shǎo, qǐng zuò hē chá!',
          vi: 'Xin chào, ta tên Tô Minh Nguyệt. Ở đây ít người, mời ngồi uống trà!',
          bubbleAnchor: { left: 42, top: 14, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '5-4-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Chắp tay hành lễ chân thành · Đưa tờ giấy cũ hỏi thăm manh mối',
          hanzi: '苏姑娘，程掌柜说您见过那张旧纸！',
          pinyin: 'Sū gūniang, Chéng zhǎngguì shuō nín jiànguo nà zhāng jiù zhǐ!',
          vi: 'Tô cô nương, Trình chưởng quỹ nói cô từng thấy tờ giấy cũ đó!',
          bubbleAnchor: { left: 64, top: 80, maxWidth: 26, tail: 'top-left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi5-canh-5',
      title: 'Cảnh 5 · Dấu Triện Đỏ Trên Nhạc Phổ & Đồng Bài Thương Hội',
      image: '/assets/hoi5/canh-5.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: Tô Minh Nguyệt mở nhạc phổ & đồng bài, cận cảnh dấu triện đỏ, Triêu Tu quyết định tới phủ nha',
      narration:
        'Tô Minh Nguyệt nhẹ nhàng mở cuộn nhạc phổ cổ đặt cạnh chiếc Đồng Bài Thương Hội Tây Thị. Nàng chỉ vào dấu triện chu sa tròn in góc giấy: mẫu triện ấy trùng khớp hoàn toàn với sổ công văn của Kho Lưu Trữ Phủ Nha Trường An!',
      vocabFocus: ['说', '听', '杯子', '多'],
      panels: [
        {
          panelId: '5-5-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Trải cuộn nhạc phổ cổ & Đồng Bài Thương Hội trên bàn trà',
          hanzi: '你们看，这是西市铜牌和那张古谱。',
          pinyin: 'Nǐmen kàn, zhè shì Xīshì tóngpái hé nà zhāng gǔpǔ.',
          vi: 'Các vị xem, đây là Đồng Bài Tây Thị và tờ nhạc phổ cổ ấy.',
          bubbleAnchor: { left: 74, top: 9, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '5-5-2',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Chỉ nhẹ đầu ngón tay vào dấu triện đỏ trên trang giấy',
          hanzi: '这个红印章很像长安府档案库的！',
          pinyin: "Zhège hóng yìnzhāng hěn xiàng Cháng'ānfǔ dàng'ànkù de!",
          vi: 'Dấu triện đỏ này rất giống của Kho Lưu Trữ Phủ Nha Trường An!',
          bubbleAnchor: { left: 29, top: 59, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '5-5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Ánh mắt sáng rực hướng về tòa lầu phủ nha xa xa ngoài khung cửa',
          hanzi: '谢谢苏姑娘！下午我们去档案库查一查！',
          pinyin: "Xièxie Sū gūniang! Xiàwǔ wǒmen qù dàng'ànkù chá yi chá!",
          vi: 'Đa tạ Tô cô nương! Buổi chiều chúng ta sang kho lưu trữ tra xem sao!',
          bubbleAnchor: { left: 66, top: 58, maxWidth: 20, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi5-canh-6',
      title: 'Cảnh 6 · Chia Tay Tây Thị & Hẹn 2 Giờ Chiều Tới Phủ Nha (Mở Hồi 6)',
      image: '/assets/hoi5/canh-6.jpg',
      frameStyle: '3 khung điện ảnh kèm ô thoi cận cảnh vật tín: Tô Minh Nguyệt vẫy tay bên lan can liễu rủ, Lý Triêu Tu soi đồng bài trước nắng, đại cảnh tiến về cổng Phủ Nha Trường An',
      narration:
        'Tô Minh Nguyệt đứng bên lan can gác trà phất tay áo tiễn biệt trong làn gió liễu. Lý Triêu Tu nâng tấm Đồng Bài Tây Thị soi kỹ dưới nắng trưa đầy suy tư, rồi cùng Bùi Chiêu Ly sải bước tiến thẳng về phía cổng son uy nghiêm của Phủ Nha Trường An — mở màn Hồi 6!',
      vocabFocus: ['说', '买', '块', '商店'],
      panels: [
        {
          panelId: '5-6-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Vẫy tay tiễn khách bên lan can gác trà dưới rặng liễu bay',
          hanzi: '档案库的程日灵先生人很好，你们找他吧！',
          pinyin: "Dàng'ànkù de Chéng Rìlíng xiānsheng rén hěn hǎo, nǐmen zhǎo tā ba!",
          vi: 'Trình Nhật Linh tiên sinh ở kho lưu trữ rất tốt bụng, các vị hãy tìm huynh ấy!',
          bubbleAnchor: { left: 6, top: 9, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '5-6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Ánh mắt sắc bén giơ tấm Đồng Bài Thương Hội soi dưới nắng trưa',
          hanzi: '这块铜牌和档案库一定有关系！',
          pinyin: "Zhè kuài tóngpái hé dàng'ànkù yídìng yǒu guānxi!",
          vi: 'Tấm đồng bài này nhất định có liên quan tới kho lưu trữ!',
          bubbleAnchor: { left: 61, top: 8, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '5-6-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Sánh bước bên Lý Triêu Tu trên đại lộ tiến về cổng Phủ Nha Trường An',
          hanzi: '太好了！下午两点，我们一起去长安府档案库吧！',
          pinyin: "Tài hǎo le! Xiàwǔ liǎng diǎn, wǒmen yìqǐ qù Cháng'ānfǔ dàng'ànkù ba!",
          vi: 'Tuyệt quá! Hai giờ chiều, chúng ta cùng đi Kho Lưu Trữ Phủ Nha Trường An nhé!',
          bubbleAnchor: { left: 48, top: 56, maxWidth: 24, tail: 'bottom-left' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 2–3 ở Tây Thị, Lý Triêu Tu muốn hỏi lịch sự: “Xin hỏi, ba quả táo này bao nhiêu tiền?” — chọn câu đúng chuẩn HSK 1:',
    options: [
      '请问，这三个苹果多少钱？',
      '请问，多少这三个苹果钱？',
      '请问，这三个苹果是很多钱吗？',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Cụm hỏi giá chuẩn luôn đặt 多少钱 (duōshao qián) ở cuối câu sau tên món đồ.',
      'Gợi ý 2: Trật tự đúng là: 请问，+ Món đồ (这三个苹果) + 多少钱？',
    ],
    successLine:
      'Hoàn thành Hồi 5/12 (65/150 từ HSK 1)! Cánh cửa Kho Công Văn Phủ Nha ở Hồi 6 đã sẵn sàng chào đón bạn (+15 Danh vọng).',
  },
};

export function getHoi5DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI5_EXTENDED.storyPages.flatMap((page) => page.panels);
}
