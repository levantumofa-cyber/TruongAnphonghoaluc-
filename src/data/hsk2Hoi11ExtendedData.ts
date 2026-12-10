import { type Hoi1ExtendedData, type Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HSK 2 — HỒI 11/12 (QUYỂN HẠ — ĐÊM TUYẾT PHỤC KÍCH & NHÂN QUẢ PHÁ VÂY):
 * Đêm tuyết rơi phủ trắng Phủ nha Trường An, Lý Triêu Tu cùng Mộ Dung Sương, Bùi Chiêu Ly,
 * Thẩm Thanh Loan và Trình Nhật Linh giăng lưới mai phục, bắt quả tang thích khách đánh tráo
 * hộp ấn giả và trực tiếp đối đầu đấu trí với Hồ Hồng Nhung giữa trời tuyết!
 * Bao phủ trọn bộ 12 từ HSK 2 Hồi 11 (因为, 所以, 虽然, 但是, 别, 再, 懂, 回答, 介绍, 等, 站, 教室)
 * cùng 2 cấu trúc ngữ pháp cốt lõi: câu phức nhân quả/chuyển ngoặt (因为…所以… | 虽然…但是…)
 * và mệnh lệnh cấm đoán 别 + V + bổ ngữ kết quả 懂.
 */
export const HSK2_HOI11_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi11',
  number: 11,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 11: Đêm Tuyết Phục Kích & Nhân Quả Phá Vây',
  theme: 'Câu phức nhân quả & chuyển ngoặt (因为…所以 / 虽然…但是) · Cấm đoán 别 + V & Bổ ngữ 懂',
  sceneTheme: 'Đêm tuyết phủ hành lang Phủ nha · Kiếm sáng chặn thích khách · Hồ Hồng Nhung lộ diện & Bình minh phá vây',
  sceneLabel: 'HSK 2 · Hồi 11 · 6 Cảnh · Đêm Tuyết Phục Kích',
  setting:
    'Hành lang đèn lồng đỏ phủ tuyết trắng tại Phủ nha Trường An, kho niêm phong hồ sơ, gian giảng đường huấn học ấm ánh nến và sân công đường rạng đông sau tuyết.',
  summary:
    'Đúng như mật hiệu giải mã ở Hồi 10, đêm tuyết rơi lớn (因为下大雪) thích khách liền vượt mái đột nhập kho niêm phong đánh tráo hộp ấn giả. Mộ Dung Sương rút kiếm quát "站住！别动！", Thẩm Thanh Loan giơ đèn bao vây, Trình Nhật Linh khóa chặt cửa kho bảo vệ hồ sơ gốc! Giữa làn gió tuyết, Hồ Hồng Nhung che ô giấy dầu hiện thân đấu trí cùng Lý Triêu Tu (我都听懂了！你的计划虽然很巧妙，但是已经失败了！). Sau cuộc hỏi cung gấp trong gian giảng đường nhỏ (教室) hé lộ đường dây tuồn bạc giả sang Tây Vực và tấm ngọc bài trăng khuyết Hồ Hồng Nhung bỏ lại trên tuyết, cả nhóm ôm trọn nhân tang đón rạng đông tiến vào phiên đại thẩm Hồi 12!',
  npcs: [
    'Mộ Dung Sương (Nữ tướng Cấm vệ)',
    'Lý Triêu Tu (Thất phẩm Phán quan)',
    'Bùi Chiêu Ly (Tiểu thư thư hương)',
    'Thẩm Thanh Loan (Hồng nhan tri kỷ)',
    'Hồ Hồng Nhung (Nhân vật bí ẩn Tây Vực)',
    'Trình Nhật Linh (Thư lại phụ trách kho hồ sơ)',
  ],
  masterWords: getHsk2WordsForHoi12(11),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[11],
  vocab12: [
    { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'Bởi vì', tip: 'Luôn đi cặp 因为…，所以… (Bởi vì…, cho nên…).' },
    { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'Cho nên, vì vậy', tip: 'Mở đầu vế kết quả sau 因为.' },
    { hanzi: '虽然', pinyin: 'suīrán', meaning: 'Tuy rằng, mặc dù', tip: 'Luôn đi cặp 虽然…，但是… (Tuy…, nhưng…).' },
    { hanzi: '但是', pinyin: 'dànshì', meaning: 'Nhưng, nhưng mà', tip: 'Mở đầu vế chuyển ngoặt đối lập sau 虽然.' },
    { hanzi: '别', pinyin: 'bié', meaning: 'Đừng (câu mệnh lệnh)', tip: '别动！(Đừng nhúc nhích!), 别再说谎 (Đừng nói dối nữa).' },
    { hanzi: '再', pinyin: 'zài', meaning: 'Lại, thêm lần nữa (tương lai)', tip: 'Phó từ chỉ lặp lại chưa xảy ra: 再跑 / 再介绍.' },
    { hanzi: '懂', pinyin: 'dǒng', meaning: 'Hiểu rõ, thông suốt', tip: 'Hay đứng sau động từ làm bổ ngữ kết quả: 听懂了 (nghe hiểu rồi).' },
    { hanzi: '回答', pinyin: 'huídá', meaning: 'Trả lời, hồi đáp', tip: '请老实回答问题！(Hãy thành thật trả lời câu hỏi!).' },
    { hanzi: '介绍', pinyin: 'jièshào', meaning: 'Giới thiệu', tip: '我来介绍一下 / 再给你介绍几位大人物.' },
    { hanzi: '等', pinyin: 'děng', meaning: 'Đợi, chờ đợi', tip: '等一下！(Đợi một chút!), 等着你 (đang đợi ngài).' },
    { hanzi: '站', pinyin: 'zhàn', meaning: 'Đứng / trạm dừng', tip: '站住！(Đứng lại!) — khẩu lệnh đanh thép của Cấm vệ.' },
    { hanzi: '教室', pinyin: 'jiàoshì', meaning: 'Phòng học, giảng đường', tip: 'Gian phòng huấn học nhỏ trong phủ nha nơi thẩm vấn khẩn.' },
  ],
  grammar: [
    {
      title: '1. Cặp liên từ câu phức cốt lõi HSK 2: 因为…，所以… & 虽然…，但是…',
      formula: '因为 + Nguyên nhân，所以 + Kết quả  |  虽然 + Nhượng bộ，但是 + Chuyển ngoặt',
      note: 'Khác tiếng Anh, tiếng Trung THƯỜNG XUYÊN dùng cả hai vế trong cùng một câu! Ví dụ: 因为今晚下大雪，所以刺客以为没人巡夜 (Vì đêm nay tuyết lớn, nên thích khách tưởng không ai tuần đêm); 虽然这一夜很辛苦，但是我们终于人赃并获 (Tuy đêm nay rất vất vả, nhưng ta cuối cùng đã bắt trọn người lẫn tang vật!).',
    },
    {
      title: '2. Câu cầu khiến cấm đoán 别 + V, phó từ 再 & bổ ngữ kết quả 懂',
      formula: '别 (+ 再) + V (+ 了)！  |  V + 懂 + 了 (听懂了 / 看懂了)',
      note: '别 (bié) = 不要 dùng ra lệnh ngăn cản cực dứt khoát: 站住！别动！(Đứng lại! Đừng nhúc nhích!), 别再说谎了！(Đừng nói dối nữa!). Khi ghép 懂 sau 听/看 ta có bổ ngữ kết quả: 我都听懂了！(Ta đều nghe hiểu rồi!).',
    },
  ],
  grammarSamples: [
    { hanzi: '因为今晚下大雪，所以刺客以为没人巡夜！', vi: 'Bởi vì đêm nay tuyết rơi lớn, cho nên thích khách tưởng không ai tuần đêm!' },
    { hanzi: '站住！别动！再跑我就不客气了！', vi: 'Đứng lại! Đừng nhúc nhích! Chạy nữa ta sẽ không khách sáo đâu!' },
    { hanzi: '我都听懂了！你的计划虽然很巧妙，但是已经失败了！', vi: 'Ta đều nghe hiểu rồi! Kế hoạch của ngươi tuy rất tinh vi, nhưng đã thất bại rồi!' },
  ],
  grammarScenePage: 3,
  challengeFormulaLabel: 'Câu phức 因为…所以 / 虽然…但是 · Cấm đoán 别 + V · Bổ ngữ 听懂了',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h11_c1',
      title: 'Cảnh 1: Hành Lang Đèn Lồng Tuyết Rơi & Vòng Mai Phục',
      image: '/assets/aistudio/H_i_11_c_nh_1_237638fe.webp',
      frameStyle: 'Đêm tuyết phủ trắng sân Phủ nha · Bóng áo đen vượt mái ngói & Đội mai phục sẵn sàng',
      narration:
        'Tuyết rơi dày đặc dưới ánh đèn lồng đỏ dọc hành lang Phủ nha Trường An. Hai bóng áo đen lén lút trượt qua mái ngói tuyết hướng về kho niêm phong! Ẩn mình sau hàng cột gỗ, Mộ Dung Sương siết chuôi kiếm, Bùi Chiêu Ly khẽ nhắc đồng đội giữ yên lặng, còn Lý Triêu Tu giơ tay ra hiệu cho Trình Nhật Linh siết sẵn xích sắt đợi địch lọt hẳn vào vòng vây.',
      vocabFocus: ['因为', '所以', '等', '别'],
      panels: [
        {
          panelId: 'h2-h11-p1-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Nấp dưới hiên đèn lồng tay giữ chuôi kiếm dõi theo bóng áo đen trên mái tuyết',
          hanzi: '因为今晚下大雪，所以刺客以为没人巡夜！',
          pinyin: 'Yīnwèi jīnwǎn xià dàxuě, suǒyǐ cìkè yǐwéi méi rén xúnyè!',
          vi: 'Bởi vì đêm nay tuyết rơi lớn, cho nên thích khách tưởng không ai tuần đêm!',
          bubbleAnchor: { left: 44, top: 6, maxWidth: 27, tail: 'bottom-left' },
        },
        {
          panelId: 'h2-h11-p1-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khoác áo choàng viền lông tím đứng sát bên Mộ Dung Sương quan sát sân tuyết',
          hanzi: '他们正往密库方向摸过去，大家别出声！',
          pinyin: 'Tāmen zhèng wǎng mìkù fāngxiàng mō guòqù, dàjiā bié chūshēng!',
          vi: 'Bọn chúng đang lần mò về hướng kho mật, mọi người đừng phát ra tiếng động!',
          bubbleAnchor: { left: 22, top: 79, maxWidth: 22, tail: 'top-left' },
        },
        {
          panelId: 'h2-h11-p1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ bàn tay ra hiệu bình tĩnh chờ thời cơ bên cạnh Trình Nhật Linh cầm xích sắt',
          hanzi: '先等一下，等他们拿到假印盒再一起抓！',
          pinyin: 'Xiān děng yíxià, děng tāmen nádào jiǎ yìnhé zài yìqǐ zhuā!',
          vi: 'Khoan đợi một chút, đợi chúng cầm hộp ấn giả rồi hãy cùng nhau bắt trọn!',
          bubbleAnchor: { left: 50, top: 79, maxWidth: 24, tail: 'top-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h11_c2',
      title: 'Cảnh 2: Đứng Lại! Đừng Nhúc Nhích!',
      image: '/assets/aistudio/H_i_11_c_nh_2_a131f564.webp',
      frameStyle: 'Bộ ba khung hành động tốc độ cao · Kiếm sáng chặn thích khách & Khóa chặt cửa kho',
      narration:
        'Ngay khi tên thích khách bịt mặt ôm chặt chiếc hộp gấm chứa ấn giả lao ra sân tuyết, ánh kiếm lạnh lẽo của Mộ Dung Sương lập tức chĩa thẳng chặn đứng lối thoát! Từ hành lang đèn lồng, Thẩm Thanh Loan giơ đèn chỉ hướng hô gọi Cấm vệ khép vòng vây, còn Trình Nhật Linh nhanh tay quấn xích sắt khóa kín cánh cửa gỗ bảo vệ toàn bộ hồ sơ gốc.',
      vocabFocus: ['站', '别', '再'],
      panels: [
        {
          panelId: 'h2-h11-p2-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Tung áo choàng đỏ chĩa kiếm thép sáng lòa chặn thẳng trước mặt thích khách',
          hanzi: '站住！别动！再跑我就不客气了！',
          pinyin: 'Zhànzhù! Bié dòng! Zài pǎo wǒ jiù bú kèqi le!',
          vi: 'Đứng lại! Đừng nhúc nhích! Chạy nữa ta sẽ không khách sáo đâu!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 24, tail: 'top-left' },
        },
        {
          panelId: 'h2-h11-p2-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Tay cầm đèn lồng sáng rực chỉ hướng kẻ gian dưới hành lang tuyết rơi',
          hanzi: '人赃并获！快站好，别让他逃出院子！',
          pinyin: 'Rénzāngbìnghuò! Kuài zhànhǎo, bié ràng tā táochū yuànzi!',
          vi: 'Bắt tại trận cả người lẫn tang vật! Mau đứng chắn cho vững, đừng để hắn thoát khỏi sân!',
          bubbleAnchor: { left: 34, top: 79, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: 'h2-h11-p2-3',
          speaker: 'Trình Nhật Linh',
          pose: 'Dùng xích sắt và ổ khóa đồng khóa chặt cánh cửa gỗ kho niêm phong',
          hanzi: '库门已经锁好了，里面的真卷宗一点儿没动！',
          pinyin: 'Kùmén yǐjīng suǒhǎo le, lǐmiàn de zhēn juànzōng yìdiǎnr méi dòng!',
          vi: 'Cửa kho đã khóa chặt rồi, hồ sơ gốc bên trong không hề bị đụng tới chút nào!',
          bubbleAnchor: { left: 69, top: 6, maxWidth: 25, tail: 'bottom' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h11_c3',
      title: 'Cảnh 3: Hồ Hồng Nhung Xuất Hiện Trong Đêm Tuyết',
      image: '/assets/aistudio/H_i_11_c_nh_3_af912968.webp',
      frameStyle: '4 khung đối đầu kịch tính · Ô giấy dầu giữa gió tuyết & Màn đấu trí sắc bén',
      narration:
        'Giữa làn gió tuyết cuộn bay, một bóng dáng kiều diễm khoác áo choàng lông thú thêu phượng vàng, che ô giấy dầu, cầm tẩu ngọc thản nhiên bước tới — chính là Hồ Hồng Nhung! Bùi Chiêu Ly khẽ giật mình nhận ra nhân vật đứng sau màn sương Tây Thị, còn Lý Triêu Tu bước lên đối mặt trực diện, điềm tĩnh tuyên bố toàn bộ âm mưu đã bị phá tan!',
      vocabFocus: ['懂', '虽然', '但是'],
      panels: [
        {
          panelId: 'h2-h11-p3-1',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Che ô giấy dầu cầm tẩu ngọc mỉm cười sắc sảo giữa màn tuyết rơi lả tả',
          hanzi: '李大人真厉害，这么快就看懂了我的安排。',
          pinyin: 'Lǐ dàrén zhēn lìhai, zhème kuài jiù kàndǒng le wǒ de ānpái.',
          vi: 'Lý đại nhân thật lợi hại, nhanh như vậy đã nhìn thấu sự sắp đặt của ta rồi.',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 27, tail: 'right' },
        },
        {
          panelId: 'h2-h11-p3-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đứng dưới hành lang đèn lồng nắm chặt vạt áo choàng lông cảnh giác',
          hanzi: '果然是你！你虽然藏得很深，但是露出了马脚！',
          pinyin: 'Guǒrán shì nǐ! Nǐ suīrán cáng de hěn shēn, dànshì lùchū le mǎjiǎo!',
          vi: 'Quả nhiên là ngươi! Ngươi tuy ẩn giấu rất kỹ, nhưng đã để lộ sơ hở rồi!',
          bubbleAnchor: { left: 27, top: 75, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: 'h2-h11-p3-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Hiên ngang đối diện trong hành lang tuyết, giọng nói dứt khoát không nao núng',
          hanzi: '我都听懂了！你的计划虽然很巧妙，但是已经失败了！',
          pinyin: 'Wǒ dōu tīngdǒng le! Nǐ de jìhuà suīrán hěn qiǎomiào, dànshì yǐjīng shībài le!',
          vi: 'Ta đều nghe hiểu rồi! Kế hoạch của ngươi tuy rất tinh vi, nhưng đã thất bại rồi!',
          bubbleAnchor: { left: 72, top: 58, maxWidth: 23, tail: 'left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h11_c4',
      title: 'Cảnh 4: Hỏi Cung Gấp Tại Giảng Đường Nhỏ Phủ Nha',
      image: '/assets/aistudio/H_i_11_c_nh_4_9678ab52.webp',
      frameStyle: '5 khung thẩm vấn dưới ánh nến · Ghi lời khai & Truy dấu bản đồ thương lộ Tây Vực',
      narration:
        'Trong gian giảng đường huấn học nhỏ (教室) ấm ánh nến của phủ nha, tên thích khách bị trói quỳ rạp trước hộp ấn giả. Trước lời chất vấn sắc bén của Lý Triêu Tu, hắn mồ hôi đầm đìa cúi đầu khai nhận toàn bộ đường dây tuồn bạc giả ra tuyến thương lộ Tây Vực. Bùi Chiêu Ly ghi chép từng chữ khẩu cung, còn cả nhóm lập tức đối chiếu vị trí trên bản đồ Đại Đường!',
      vocabFocus: ['教室', '回答', '别', '再'],
      panels: [
        {
          panelId: 'h2-h11-p4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Ngồi sau án gỗ đặt hộp ấn giả, tay chỉ thẳng kẻ phạm tội dưới ánh nến',
          hanzi: '就在这间教室里老实回答问题，别再说谎了！',
          pinyin: 'Jiù zài zhè jiān jiàoshì lǐ lǎoshi huídá wèntí, bié zài shuōhuǎng le!',
          vi: 'Hãy thành thật trả lời câu hỏi ngay tại gian phòng học này, đừng nói dối nữa!',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 27, tail: 'right' },
        },
        {
          panelId: 'h2-h11-p4-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cầm bút lông ghi nhanh lời khai ngay trên bàn gỗ bên cạnh Thẩm Thanh Loan',
          hanzi: '他都回答清楚了！假银果然要运往西域商路！',
          pinyin: 'Tā dōu huídá qīngchu le! Jiǎyín guǒrán yào yùnwǎng Xīyù shānglù!',
          vi: 'Hắn đã khai báo rõ ràng cả rồi! Bạc giả quả nhiên định chuyển lên thương lộ Tây Vực!',
          bubbleAnchor: { left: 24, top: 80, maxWidth: 24, tail: 'top-left' },
        },
        {
          panelId: 'h2-h11-p4-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cúi nhìn bản đồ Trường An — Tây Vực cùng Lý Triêu Tu và Bùi Chiêu Ly',
          hanzi: '因为路途很远，所以他们才急着今晚换假印！',
          pinyin: 'Yīnwèi lùtú hěn yuǎn, suǒyǐ tāmen cái jízhe jīnwǎn huàn jiǎyìn!',
          vi: 'Bởi vì đường sá rất xa, cho nên bọn chúng mới gấp gáp đánh tráo ấn giả đêm nay!',
          bubbleAnchor: { left: 48, top: 77, maxWidth: 30, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h11_c5',
      title: 'Cảnh 5: Hồ Hồng Nhung Bỏ Lại Tín Vật Tây Vực Rồi Rút Lui',
      image: '/assets/aistudio/H_i_11_c_nh_5_f1a1d955.webp',
      frameStyle: '3 khung gió tuyết ảo ảnh · Ngọc bài trăng khuyết rơi trên tuyết & Lời hẹn Tây Vực',
      narration:
        'Dù tay chân đã sa lưới, Hồ Hồng Nhung vẫn bình tĩnh quay gót giữa làn tuyết mù mịt, khẽ buông rơi một tấm ngọc bài xanh khắc hoa văn trăng khuyết xuống nền tuyết trắng dưới ánh đèn lồng đỏ. Mộ Dung Sương vung kiếm truy đuổi, còn Lý Triêu Tu quỳ gối nhặt tấm ngọc bài — lời thách đấu cho hành trình Tây Hành HSK 3 đã âm thầm mở ra!',
      vocabFocus: ['别', '等', '再', '介绍'],
      panels: [
        {
          panelId: 'h2-h11-p5-1',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khẽ thả tấm ngọc bài khắc trăng khuyết xuống nền tuyết cùng nụ cười bí ẩn',
          hanzi: '李大人别急，西域路上我等着再给你介绍大人物！',
          pinyin: 'Lǐ dàrén bié jí, Xīyù lùshàng wǒ děngzhe zài gěi nǐ jièshào dàrénwù!',
          vi: 'Lý đại nhân đừng vội, trên đường Tây Vực ta đợi giới thiệu thêm đại nhân vật cho ngài!',
          bubbleAnchor: { left: 34, top: 43, maxWidth: 24, tail: 'left' },
        },
        {
          panelId: 'h2-h11-p5-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Vung kiếm lao qua lan can tuyết chắn trước bảo vệ Lý Triêu Tu',
          hanzi: '站住！别跑！她竟然借着大雪脱身了！',
          pinyin: 'Zhànzhù! Bié pǎo! Tā jìngrán jièzhe dàxuě tuōshēn le!',
          vi: 'Đứng lại! Đừng chạy! Ả ta vậy mà mượn màn tuyết dày thoát thân mất rồi!',
          bubbleAnchor: { left: 72, top: 39, maxWidth: 23, tail: 'left' },
        },
        {
          panelId: 'h2-h11-p5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Quỳ gối nhặt tấm ngọc bài trăng khuyết lạnh buốt trên nền tuyết',
          hanzi: '别追了！她留下的这块玉牌，就是下一个线索！',
          pinyin: 'Bié zhuī le! Tā liúxià de zhè kuài yùpái, jiùshì xià yí gè xiànsuǒ!',
          vi: 'Đừng đuổi nữa! Tấm ngọc bài ả để lại này chính là manh mối tiếp theo!',
          bubbleAnchor: { left: 47, top: 79, maxWidth: 27, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h11_c6',
      title: 'Cảnh 6: Nhân Tang Đầy Đủ Đón Bình Minh Công Đường',
      image: '/assets/aistudio/H_i_11_c_nh_6_f8d3fd3b.webp',
      frameStyle: 'Rạng đông hồng vàng phủ tuyết công đường · Ôm hộp tang vật & Nụ cười phá vây',
      narration:
        'Tuyết ngừng rơi, ánh rạng đông hồng vàng chiếu sáng mái ngói phủ tuyết trước đại sảnh Phủ nha Trường An. Phía xa lính canh áp giải tên phạm nhân vào công đường, còn Lý Triêu Tu ôm chặt hộp ấn giả, Bùi Chiêu Ly nâng cuộn khẩu cung và Mộ Dung Sương hiên ngang sánh bước. Tuy một đêm đầy hiểm nguy vất vả (虽然很辛苦), nhưng mọi chứng cứ đã trọn vẹn sẵn sàng cho phiên đại thẩm Hồi 12!',
      vocabFocus: ['虽然', '但是', '因为', '所以'],
      panels: [
        {
          panelId: 'h2-h11-p6-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ôm cuộn khẩu cung nở nụ cười rạng rỡ giữa nắng bình minh sau đêm tuyết',
          hanzi: '虽然这一夜很辛苦，但是我们终于人赃并获！',
          pinyin: 'Suīrán zhè yí yè hěn xīnkǔ, dànshì wǒmen zhōngyú rénzāngbìnghuò!',
          vi: 'Tuy đêm nay vô cùng vất vả, nhưng chúng ta cuối cùng đã bắt trọn cả người lẫn tang vật!',
          bubbleAnchor: { left: 25, top: 6, maxWidth: 28, tail: 'bottom' },
        },
        {
          panelId: 'h2-h11-p6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Ôm hộp ấn giả bước đi vững vàng dưới ráng bình minh công đường',
          hanzi: '因为证据都齐全了，所以今天公堂一定能结案！',
          pinyin: 'Yīnwèi zhèngjù dōu qíquán le, suǒyǐ jīntiān gōngtáng yídìng néng jié\'àn!',
          vi: 'Bởi vì chứng cứ đều đầy đủ cả rồi, cho nên hôm nay công đường nhất định kết án được!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 27, tail: 'top-left' },
        },
        {
          panelId: 'h2-h11-p6-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Ánh mắt kiên định dõi theo đại sảnh Phủ nha sẵn sàng cho phiên đại thẩm cuối cùng',
          hanzi: '大家先别放松，等大堂宣判后再好好庆祝！',
          pinyin: 'Dàjiā xiān bié fàngsōng, děng dàtáng xuānpàn hòu zài hǎohǎo qìngzhù!',
          vi: 'Mọi người khoan vội chủ quan, đợi đại đường tuyên án xong rồi hãy ăn mừng thật lớn!',
          bubbleAnchor: { left: 65, top: 6, maxWidth: 29, tail: 'bottom-left' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách HSK 2 · Hồi 11: Chọn câu tiếng Trung dùng CHUẨN cặp liên từ chuyển ngoặt 虽然…但是… và bổ ngữ kết quả 听懂了 để nói "Ta đều nghe hiểu rồi! Kế hoạch của ngươi tuy rất tinh vi, nhưng đã thất bại rồi!":',
    options: [
      '我都听懂了！你的计划虽然很巧妙，但是已经失败了！',
      '我都懂听了！你的计划因为很巧妙，但是已经失败了！',
      '我都听懂了！你的计划虽然很巧妙，所以已经失败了！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Bổ ngữ kết quả 懂 luôn đứng SAU động từ nghe/nhìn: 听懂了 (nghe hiểu rồi), không đảo thành 懂听了.',
      'Gợi ý 2: Cặp liên từ nhượng bộ — chuyển ngoặt luôn cố định là 虽然…，但是… (không trộn 因为 với 但是 hay 虽然 với 所以!).',
    ],
    successLine:
      'Xuất sắc! Bạn đã làm chủ bộ câu phức đỉnh cao HSK 2 (因为…所以…, 虽然…但是…), mệnh lệnh cấm đoán 别 + V và bổ ngữ 听懂了, bắt trọn nhân tang đêm tuyết (+20 Danh vọng HSK 2)!',
  },
};

export function getHsk2Hoi11DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI11_EXTENDED.storyPages.flatMap((page) => page.panels);
}
