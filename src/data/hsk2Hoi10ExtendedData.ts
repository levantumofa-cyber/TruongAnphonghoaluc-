import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HỒI 10 / 12 (QUYỂN HẠ HSK 2 — 6 CẢNH ĐỘC BẢN): THAO TRƯỜNG CẤM VỆ & TÍN HIỆU XÚC CÚC
 * - Tiếp nối Quyển Hạ HSK 2 (từ #115 đến #126 trong tổng 150 từ HSK 2 chuẩn).
 * - Trọng tâm ngữ pháp: Động từ ly hợp sinh hoạt & thể thao (起床 · 上班 · 跑步 · 游泳 · 唱歌 · 跳舞) và phân biệt 踢 (chân) vs 打 (tay).
 * - Trọn bộ 6 bức tranh Thao trường Cấm vệ Đại Đường độc bản với Lý Triêu Tu, Mộ Dung Sương, Thẩm Thanh Loan, Bùi Chiêu Ly & bé Lâm Tú Anh.
 */
export const HSK2_HOI10_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi10',
  number: 10,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 10: Thao Trường Cấm Vệ & Tín Hiệu Xúc Cúc',
  theme: 'Động từ ly hợp (起床 · 上班 · 跑步 · 唱歌 · 跳舞) & Thể thao 踢足球 / 打篮球',
  sceneTheme: 'Bình minh Thao trường Cấm vệ · Hội Xúc cúc lưới đỏ · Nhạc đài ca múa & Trướng quân giải mã',
  sceneLabel: 'HSK 2 · Hồi 10 · 6 Cảnh · Thao Trường Cấm Vệ',
  setting:
    'Thao trường Cấm vệ Trường An rực cờ xí đón nắng sớm, sân đá Xúc cúc náo nhiệt, khán đài ca múa Đại Đường, hậu trướng chậu nước rửa mực và trướng tướng quân thắp đèn giải mã trước hoàng hôn.',
  summary:
    'Theo dấu tấm thẻ đồng văn ưng từ Hồi 9, sáng sớm cả nhóm tiến vào Thao trường Cấm vệ — nơi tướng sĩ ngày nào cũng 6 giờ thức dậy chạy bộ (六点起床跑步), 7 giờ đi làm tuần tra (上班). Giữa đại hội Xúc cúc (踢足球) tưng bừng khiến Thẩm Thanh Loan và bé Lâm Tú Anh reo hò vui vẻ (玩得真快乐), Bùi Chiêu Ly phát hiện nhịp trống ca hát nhảy múa (唱歌跳舞) đang truyền mật hiệu cho nội gián. Bé Lâm Tú Anh nhanh chân giật lại tờ mật hiệu kẻ gian suýt giặt trôi (洗掉) trong chậu nước; cả nhóm giải mã ra thời điểm kẻ địch ra tay ngay đêm tuyết tối nay, mở màn trận phục kích quyết định ở Hồi 11!',
  npcs: [
    'Mộ Dung Sương (Nữ tướng Cấm vệ)',
    'Lý Triêu Tu (Thất phẩm Phán quan)',
    'Thẩm Thanh Loan (Ám vệ tri kỷ)',
    'Bùi Chiêu Ly (Thư hương thế gia)',
    'Lâm Tú Anh (Cô bé lanh lợi)',
  ],
  vocab12: [
    { hanzi: '运动', pinyin: 'yùndòng', meaning: 'Vận động, thể thao', tip: '每天运动身体好 (Mỗi ngày vận động thân thể khỏe mạnh).' },
    { hanzi: '跑步', pinyin: 'pǎobù', meaning: 'Chạy bộ', tip: 'Động từ ly hợp: 早上跑步 (chạy bộ buổi sáng), 跑一会儿步 (chạy bộ một lát).' },
    { hanzi: '游泳', pinyin: 'yóuyǒng', meaning: 'Bơi lội', tip: 'Cả hai chữ đều có bộ thủy 3 chấm (氵): 夏天去游泳 (Mùa hè đi bơi).' },
    { hanzi: '踢足球', pinyin: 'tī zúqiú', meaning: 'Đá bóng (Xúc cúc Đại Đường)', tip: 'Dùng chân sút bóng luôn dùng 踢 (tī): 将士们踢足球 (Tướng sĩ đá Xúc cúc).' },
    { hanzi: '打篮球', pinyin: 'dǎ lánqiú', meaning: 'Chơi bóng rổ', tip: 'Dùng tay chơi bóng dùng 打 (dǎ) — phân biệt rõ 踢足球 (chân) vs 打篮球 (tay).' },
    { hanzi: '跳舞', pinyin: 'tiàowǔ', meaning: 'Nhảy múa, khiêu vũ', tip: 'Động từ ly hợp: 跳一支舞 (múa một điệu), 唱歌跳舞 (ca hát nhảy múa).' },
    { hanzi: '唱歌', pinyin: 'chànggē', meaning: 'Ca hát', tip: 'Động từ ly hợp: 唱一首歌 (hát một bài ca) — không mang tân ngữ trực tiếp phía sau.' },
    { hanzi: '起床', pinyin: 'qǐchuáng', meaning: 'Thức dậy, rời giường', tip: '六点起床 (6 giờ thức dậy) — động từ ly hợp mở đầu nhịp sinh hoạt hằng ngày.' },
    { hanzi: '上班', pinyin: 'shàngbān', meaning: 'Đi làm, lên trực công vụ', tip: '七点上班 (7 giờ đi làm/vào ca trực) ↔ 下班 (tan làm).' },
    { hanzi: '洗', pinyin: 'xǐ', meaning: 'Rửa, giặt', tip: 'Bộ thủy 3 chấm (氵): 洗手 (rửa tay), 洗掉 (giặt trôi/rửa sạch).' },
    { hanzi: '玩', pinyin: 'wán', meaning: 'Chơi, vui chơi', tip: '玩得真快乐 (Chơi thật vui vẻ), 出去玩 (ra ngoài chơi).' },
    { hanzi: '快乐', pinyin: 'kuàilè', meaning: 'Vui vẻ, hạnh phúc', tip: 'Hai thanh 4 dứt khoát (kuàilè): 大家玩得真快乐！(Mọi người chơi thật vui!).' },
  ],
  masterWords: getHsk2WordsForHoi12(10),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[10],
  grammar: [
    {
      title: 'Động từ ly hợp sinh hoạt & nghệ thuật (起床 · 上班 · 跑步 · 唱歌 · 跳舞)',
      formula: 'V + O  →  V + Số lượng / Trợ từ (了/过/一会儿) + O',
      note: 'Các từ 起床, 上班, 跑步, 游泳, 唱歌, 跳舞 có kết cấu Động + Tân ngữ nên KHÔNG đặt tân ngữ trực tiếp phía sau. Khi muốn thêm số lượng hoặc thời lượng, ta chèn vào giữa: 跑三十分钟步 (chạy bộ 30 phút), 唱一首歌 (hát một bài), 跳一支舞 (múa một điệu).',
    },
    {
      title: 'Phân biệt động từ thể thao 踢 (chân) vs 打 (tay) & Bổ ngữ trình độ 得',
      formula: '踢 + 足球  |  打 + 篮球  |  V + 得 + 很/真 + Tính từ (玩得真快乐)',
      note: 'Trong HSK 2, môn dùng chân dùng 踢 (踢足球 — đá bóng/Xúc cúc), môn dùng tay dùng 打 (打篮球 — chơi bóng rổ). Để khen mức độ của hành động, dùng 玩得真快乐 (chơi thật vui vẻ).',
    },
  ],
  grammarSamples: [
    { hanzi: '禁卫军每天六点起床跑步，七点就去上班巡逻！', vi: 'Cấm vệ quân mỗi ngày 6 giờ thức dậy chạy bộ, 7 giờ đã đi làm tuần tra!' },
    { hanzi: '将士们踢足球玩得真快乐！我们也顺便看看周围吧！', vi: 'Các tướng sĩ đá Xúc cúc chơi thật vui vẻ! Chúng ta cũng nhân tiện quan sát xung quanh nhé!' },
    { hanzi: '那位乐师唱歌跳舞的节拍不对，他在给暗哨传暗号！', vi: 'Nhịp ca hát nhảy múa của nhạc công kia không đúng, hắn đang truyền mật hiệu cho lính gác ngầm!' },
  ],
  grammarScenePage: 2,
  challengeFormulaLabel: 'Động từ ly hợp (起床/跑步/唱歌/跳舞) · Thể thao 踢足球 vs 打篮球',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h10_c1',
      title: 'Cảnh 1: Bình Minh Thao Trường — 6 Giờ Thức Dậy Rèn Quân',
      image: '/assets/aistudio/H_i_10_c_nh_1_541aca02.webp',
      frameStyle: 'Toàn cảnh Thao trường Cấm vệ bình minh · Quân sĩ chạy bộ & Mộ Dung Sương đón đoàn',
      narration:
        'Ánh bình minh dát vàng khắp Thao trường Cấm vệ rộng lớn, cờ hiệu đỏ tung bay bên hai chòi canh gỗ. Từng hàng quân sĩ đang chạy bộ rèn thể lực (跑步) đều tăm tắp. Mộ Dung Sương khoác giáp nhẹ oai phong đón Lý Triêu Tu và Thẩm Thanh Loan, giới thiệu nếp sinh hoạt kỷ luật: sáng nào quân sĩ cũng 6 giờ thức dậy chạy bộ (六点起床跑步), 7 giờ đã lên trực công vụ (上班).',
      vocabFocus: ['起床', '跑步', '上班', '运动'],
      panels: [
        {
          panelId: 'h2-h10-p1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Sải bước vào thao trường nắng sớm, ngắm hàng quân sĩ chạy bộ đầy khí thế',
          hanzi: '大家一大早就开始运动，禁卫校场真有精神！',
          pinyin: 'Dàjiā yídàzǎo jiù kāishǐ yùndòng, jìnwèi xiàochǎng zhēn yǒu jīngshén!',
          vi: 'Mọi người sáng tinh mơ đã bắt đầu vận động, thao trường Cấm vệ thật có khí thế!',
          bubbleAnchor: { left: 5, top: 7, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: 'h2-h10-p1-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Tay đặt chuôi kiếm đứng đón giữa sân thao trường nắng vàng',
          hanzi: '禁卫军每天六点起床跑步，七点就去上班巡逻！',
          pinyin: 'Jìnwèijūn měitiān liù diǎn qǐchuáng pǎobù, qī diǎn jiù qù shàngbān xúnluó!',
          vi: 'Cấm vệ quân mỗi ngày 6 giờ thức dậy chạy bộ, 7 giờ đã đi làm tuần tra!',
          bubbleAnchor: { left: 40, top: 6, maxWidth: 26, tail: 'right' },
        },
        {
          panelId: 'h2-h10-p1-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khoác áo choàng viền lông đứng cạnh Lý Triêu Tu lắng nghe kế hoạch kiểm tra hội thao',
          hanzi: '今日蹴鞠大会人这么多，细作一定混在里面！',
          pinyin: 'Jīnrì cùjū dàhuì rén zhème duō, xìzuò yídìng hùn zài lǐmiàn!',
          vi: 'Hội Xúc cúc hôm nay đông người thế này, kẻ nội gián chắc chắn lẫn ở bên trong!',
          bubbleAnchor: { left: 75, top: 50, maxWidth: 21, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h10_c2',
      title: 'Cảnh 2: Trận Xúc Cúc Náo Nhiệt Giữa Sân Cờ',
      image: '/assets/aistudio/H_i_10_c_nh_2_1f215b47.webp',
      frameStyle: 'Bộ ba khung vòm cổ điển · Tướng sĩ tung cú sút Xúc cúc qua lưới đỏ & Tiếng reo hò',
      narration:
        'Giữa sân thao trường, đại hội Xúc cúc (踢足球) khai cuộc tưng bừng! Một võ sĩ bật cao tung cú sút đưa quả cầu da vút qua khung lưới lụa đỏ trong tiếng reo hò vang dội. Thẩm Thanh Loan cùng bé Lâm Tú Anh đứng bên hàng rào gỗ vỗ tay cười rạng rỡ (玩得真快乐), còn Lý Triêu Tu mỉm cười liên tưởng môn thể thao hiện đại ngoài đá bóng còn có bơi lội (游泳) và bóng rổ (打篮球).',
      vocabFocus: ['踢足球', '玩', '快乐', '游泳', '打篮球'],
      panels: [
        {
          panelId: 'h2-h10-p2-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Vỗ tay rạng rỡ bên hàng rào gỗ ngắm tướng sĩ thi đấu Xúc cúc',
          hanzi: '将士们踢足球玩得真快乐！我们也顺便看看周围吧！',
          pinyin: 'Jiàngshìmen tī zúqiú wán de zhēn kuàilè! Wǒmen yě shùnbiàn kànkan zhōuwéi ba!',
          vi: 'Các tướng sĩ đá Xúc cúc chơi thật vui vẻ! Chúng ta cũng nhân tiện quan sát xung quanh nhé!',
          bubbleAnchor: { left: 5, top: 7, maxWidth: 23, tail: 'bottom' },
        },
        {
          panelId: 'h2-h10-p2-2',
          speaker: 'Lâm Tú Anh',
          pose: 'Bé gái tóc hai búi vỗ tay thích thú bên cạnh Thẩm Thanh Loan',
          hanzi: '好厉害的一脚！大唐的蹴鞠比赛真好玩！',
          pinyin: 'Hǎo lìhai de yì jiǎo! Dàtáng de cùjū bǐsài zhēn hǎowán!',
          vi: 'Cú đá lợi hại quá! Trận thi đấu Xúc cúc Đại Đường chơi vui thật đó!',
          bubbleAnchor: { left: 5, top: 78, maxWidth: 23, tail: 'top-left' },
        },
        {
          panelId: 'h2-h10-p2-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Tựa lan can gỗ mỉm cười quan sát sân đấu và nhớ về các môn thể thao hiện đại',
          hanzi: '用脚是踢足球，用手是打篮球，夏天还能去游泳呢！',
          pinyin: 'Yòng jiǎo shì tī zúqiú, yòng shǒu shì dǎ lánqiú, xiàtiān hái néng qù yóuyǒng ne!',
          vi: 'Dùng chân là đá bóng, dùng tay là chơi bóng rổ, mùa hè còn có thể đi bơi nữa!',
          bubbleAnchor: { left: 72, top: 7, maxWidth: 23, tail: 'bottom' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h10_c3',
      title: 'Cảnh 3: Nhạc Công Ca Múa Truyền Mật Hiệu',
      image: '/assets/aistudio/H_i_10_c_nh_3_5908d941.webp',
      frameStyle: 'Nhạc đài vũ nữ xoay lụa · Tay trống gõ nhịp lạ & Khung thoi Bùi Chiêu Ly phát hiện mật mã',
      narration:
        'Trên khán đài giữa hai trống trận lớn, các vũ nữ vung dải lụa mềm mại biểu diễn ca hát nhảy múa (唱歌跳舞). Bỗng đôi mắt sắc sảo của Bùi Chiêu Ly dừng lại ở một tay trống áo xanh gõ những nhịp ngắt quãng kỳ lạ. Nàng lập tức ghé tai báo khẽ với Lý Triêu Tu và Mộ Dung Sương: tiết tấu trống đó không khớp nhạc phổ — hắn đang truyền mật hiệu cho lính gác ngầm!',
      vocabFocus: ['唱歌', '跳舞', '运动'],
      panels: [
        {
          panelId: 'h2-h10-p3-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng cạnh lan can ngắm sân khấu ca múa dưới nắng vàng',
          hanzi: '台上的乐师正在唱歌跳舞，气氛真热闹。',
          pinyin: 'Táishàng de yuèshī zhèngzài chànggē tiàowǔ, qìfēn zhēn rènào.',
          vi: 'Các nghệ sĩ trên đài đang ca hát nhảy múa, không khí thật náo nhiệt.',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 24, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h10-p3-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Nghiêng người ghé sát nói nhỏ với ánh mắt tinh tường chỉ thẳng tay trống',
          hanzi: '那位乐师唱歌跳舞的节拍不对——他在给暗哨传暗号！',
          pinyin: 'Nà wèi yuèshī chànggē tiàowǔ de jiépāi búduì — tā zài gěi ànshào chuán ànhào!',
          vi: 'Nhịp ca hát nhảy múa của nhạc công kia không đúng — hắn đang truyền mật hiệu cho lính gác ngầm!',
          bubbleAnchor: { left: 33, top: 52, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: 'h2-h10-p3-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Nhíu mày nắm chặt chuôi kiếm chuẩn bị bao vây hậu trường',
          hanzi: '好胆量！敢在校场传密信，我马上派人盯紧他！',
          pinyin: 'Hǎo dǎnliàng! Gǎn zài xiàochǎng chuán mìxìn, wǒ mǎshàng pàirén dīngjǐn tā!',
          vi: 'To gan thật! Dám truyền mật thư ngay tại thao trường, ta lập tức phái người bám sát hắn!',
          bubbleAnchor: { left: 33, top: 76, maxWidth: 23, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h10_c4',
      title: 'Cảnh 4: Bé Lâm Tú Anh Chặn Bắt Mẩu Giấy Giặt Sạch',
      image: '/assets/aistudio/H_i_10_c_nh_4_7581ffaa.webp',
      frameStyle: '4 khung nhịp hành động & Khung thoi mảnh vải ướt mực · Chiến công của bé Lâm Tú Anh',
      narration:
        'Phía sau dãy lều hậu trường, bé Lâm Tú Anh bất ngờ bắt gặp một gã tiểu lại đang lén vò rửa (洗) mảnh giấy mật hiệu trong chậu nước để phi tang! Nhanh như cắt, cô bé lao ra giật phăng mảnh giấy ướt mực từ tay kẻ gian rồi chạy ù về hành lang trao tận tay Lý Triêu Tu, Bùi Chiêu Ly và Thẩm Thanh Loan trước sự kinh ngạc của cả nhóm.',
      vocabFocus: ['洗', '玩', '快乐'],
      panels: [
        {
          panelId: 'h2-h10-p4-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Lao ra từ sau thùng gỗ nhanh tay giật mạnh mảnh giấy khỏi chậu nước',
          hanzi: '不许洗掉！你拿的是什么？',
          pinyin: 'Bùxǔ xǐdiào! Nǐ ná de shì shénme?',
          vi: 'Không được giặt trôi! Thứ ngươi cầm là cái gì?',
          bubbleAnchor: { left: 53, top: 3, maxWidth: 28, tail: 'bottom-left' },
        },
        {
          panelId: 'h2-h10-p4-2',
          speaker: 'Lâm Tú Anh',
          pose: 'Chạy ùa tới hành lang giơ cao mảnh giấy mật hiệu trao cho Lý Triêu Tu',
          hanzi: '大人！他想洗掉纸条，我抢回来啦！',
          pinyin: 'Dàrén! Tā xiǎng xǐdiào zhǐtiáo, wǒ qiǎng huílái la!',
          vi: 'Đại nhân! Hắn định giặt trôi mảnh giấy, muội giật lại được rồi nè!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 23, tail: 'bottom' },
        },
        {
          panelId: 'h2-h10-p4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đỡ lấy mảnh giấy ướt mực cùng Bùi Chiêu Ly và Thẩm Thanh Loan soi kỹ từng nét chữ',
          hanzi: '秀英真机灵！上面的暗号字迹还没被水洗掉！',
          pinyin: 'Xiùyīng zhēn jīlíng! Shàngmiàn de ànhào zìjì hái méi bèi shuǐ xǐdiào!',
          vi: 'Tú Anh thật lanh lợi! Nét chữ mật hiệu bên trên vẫn chưa bị nước rửa trôi!',
          bubbleAnchor: { left: 68, top: 43, maxWidth: 26, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h10_c5',
      title: 'Cảnh 5: Giải Mã Thời Điểm Đêm Tuyết Hành Động',
      image: '/assets/aistudio/H_i_10_c_nh_5_04c407ef.webp',
      frameStyle: 'Song khung vòm trướng quân ánh đèn ấm · Đối chiếu nhịp trống & Vạch kế hoạch trên bản đồ',
      narration:
        'Trong trướng quân thắp đèn lồng ấm, Lý Triêu Tu và Bùi Chiêu Ly trải dài cuộn giấy chấm nhịp trống đối chiếu với bản ghi chép. Từng nhóm chấm mật mã lập tức hé lộ chân tướng rúng động: "Tý thời · Tuyết dạ · Phủ nha". Trong trướng chỉ huy, Lý Triêu Tu đặt mạnh tay lên bản đồ Trường An quả quyết: đêm nay lúc tuyết rơi lớn bọn chúng sẽ ra tay — ta mai phục trước!',
      vocabFocus: ['上班', '起床', '运动'],
      panels: [
        {
          panelId: 'h2-h10-p5-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ngón tay thon mảnh chỉ từng dãy chấm tiết tấu trống trên cuộn giấy dưới ánh đèn',
          hanzi: '把鼓点节拍和纸条合起来看，写着“子时、雪夜、府衙”！',
          pinyin: 'Bǎ gǔdiǎn jiépāi hé zhǐtiáo hé qǐlái kàn, xiězhe "zǐshí, xuěyè, fǔyá"!',
          vi: 'Ghép nhịp trống với mảnh giấy lại xem, ghi rõ "Giờ Tý, Đêm tuyết, Phủ nha"!',
          bubbleAnchor: { left: 7, top: 5, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h10-p5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Đập tay dứt khoát xuống bản đồ Trường An trong trướng chỉ huy',
          hanzi: '暗号说今晚下大雪时他们就动手！我们提前埋伏！',
          pinyin: 'Ànhào shuō jīnwǎn xià dàxuě shí tāmen jiù dòngshǒu! Wǒmen tíqián máifú!',
          vi: 'Mật hiệu báo đêm nay tuyết rơi lớn bọn chúng sẽ ra tay! Ta mai phục trước!',
          bubbleAnchor: { left: 53, top: 5, maxWidth: 39, tail: 'bottom' },
        },
        {
          panelId: 'h2-h10-p5-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Ánh mắt rực lửa chiến ý nắm chắc chuôi kiếm nhìn thẳng vào bản đồ',
          hanzi: '好！我立刻调集禁卫，今晚守住府衙密库！',
          pinyin: 'Hǎo! Wǒ lìkè diàojí jìnwèi, jīnwǎn shǒuzhù fǔyá mìkù!',
          vi: 'Tốt! Ta lập tức điều động Cấm vệ, đêm nay giữ chặt kho mật phủ nha!',
          bubbleAnchor: { left: 70, top: 22, maxWidth: 23, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h10_c6',
      title: 'Cảnh 6: Bố Trí Thiên La Địa Võng Trước Hoàng Hôn',
      image: '/assets/aistudio/H_i_10_c_nh_6_3e12411c.webp',
      frameStyle: 'Hoàng hôn ráng đỏ rực rỡ toàn thao trường · Mộ Dung Sương rút kiếm dẫn quân xuất phát',
      narration:
        'Hoàng hôn nhuộm đỏ rực chân trời sau hàng cờ thao trường. Quân sĩ khẩn trương thu trại chỉnh đốn binh khí, Lý Triêu Tu cầm chắc tấm lệnh bài vàng, Thẩm Thanh Loan dõi theo chuẩn bị hậu cần chu toàn. Giữa ánh đuốc bập bùng, Mộ Dung Sương rút kiếm chỉ huy toàn đội tinh nhuệ thẳng tiến hồi phủ — đêm tuyết phục kích kịch tính ở Hồi 11 chính thức bắt đầu!',
      vocabFocus: ['运动', '跑步', '快乐'],
      panels: [
        {
          panelId: 'h2-h10-p6-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm tấm lệnh bài vàng dưới ráng chiều đỏ rực, thần thái điềm tĩnh quyết đoán',
          hanzi: '人证物证都齐了，今晚就能彻底查清幕后主使！',
          pinyin: 'Rénzhèng wùzhèng dōu qí le, jīnwǎn jiù néng chèdǐ cháqīng mùhòu zhǔshǐ!',
          vi: 'Nhân chứng vật chứng đều đủ cả rồi, đêm nay có thể tra rõ tận gốc kẻ chủ mưu!',
          bubbleAnchor: { left: 25, top: 41, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: 'h2-h10-p6-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Đưa tay giữ cổ áo choàng nhìn đoàn quân chỉnh đốn hành trang trong ráng chiều',
          hanzi: '风雪快来了，大家一切小心，平安归来！',
          pinyin: 'Fēngxuě kuài lái le, dàjiā yíqiè xiǎoxīn, píng\'ān guīlái!',
          vi: 'Gió tuyết sắp tới rồi, mọi người hết sức cẩn thận, bình an trở về!',
          bubbleAnchor: { left: 74, top: 41, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: 'h2-h10-p6-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Rút kiếm thép sáng lòa dẫn đầu đội Cấm vệ rực ánh đuốc trước hoàng hôn',
          hanzi: '今晚行动，一个也别想逃走！出发！',
          pinyin: 'Jīnwǎn xíngdòng, yí gè yě bié xiǎng táozǒu! Chūfā!',
          vi: 'Hành động đêm nay, một tên cũng đừng hòng chạy thoát! Xuất phát!',
          bubbleAnchor: { left: 6, top: 67, maxWidth: 27, tail: 'right' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách HSK 2 · Hồi 10: Chọn câu tiếng Trung dùng ĐÚNG động từ thể thao (踢 vs 打) và động từ ly hợp chuẩn HSK 2 để nói "Cấm vệ quân 6 giờ thức dậy chạy bộ, buổi chiều đá bóng chơi thật vui vẻ!":',
    options: [
      '禁卫军六点起床跑步，下午踢足球玩得真快乐！',
      '禁卫军六点起床跑步，下午打足球玩得真快乐！',
      '禁卫军六点起床床跑步，下午去上班班踢足球！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Nhớ cặp đối lập vàng HSK 2 — dùng chân là 踢 (踢足球), dùng tay là 打 (打篮球).',
      'Gợi ý 2: Các động từ ly hợp 起床, 跑步, 上班 đã chứa sẵn tân ngữ nên đứng gọn gàng, không thêm tân ngữ lặp phía sau!',
    ],
    successLine:
      'Xuất sắc! Bạn đã nắm chắc nhóm động từ ly hợp sinh hoạt — thể thao (起床, 跑步, 上班, 踢足球, 打篮球, 唱歌, 跳舞) của HSK 2 và phá giải trọn vẹn mật hiệu trống thao trường Cấm vệ (+20 Danh vọng HSK 2)!',
  },
};

export function getHsk2Hoi10DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI10_EXTENDED.storyPages.flatMap((page) => page.panels);
}
