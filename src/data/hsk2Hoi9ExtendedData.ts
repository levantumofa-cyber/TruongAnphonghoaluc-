import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HỒI 9 / 12 (QUYỂN HẠ HSK 2 — 6 CẢNH ĐỘC BẢN): TRUY TUNG BẾN KÊNH TÂY THỊ & ĐƯỜNG BẠC THỦY LỘ
 * - Tiếp nối Quyển Hạ HSK 2 (từ #103 đến #114 trong tổng 150 từ HSK 2 chuẩn).
 * - Trọng tâm ngữ pháp: Giới từ lộ trình 从 A 到 B, chỉ phương hướng 往 + Phương hướng + V & xin phép 可以 + V + 吗？
 * - Trọn bộ 6 bức tranh thủy lộ Trường An độc bản với Lý Triêu Tu, Tô Minh Nguyệt, Bùi Chiêu Ly, Trình Vân Lăng, Mộ Dung Sương & Thẩm Thanh Loan.
 */
export const HSK2_HOI9_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi9',
  number: 9,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 9: Truy Tung Bến Kênh Tây Thị & Đường Bạc Thủy Lộ',
  theme: 'Giới từ lộ trình 从…到… · Chỉ hướng 往 + Phương hướng + V & Xin phép 可以',
  sceneTheme: 'Bến kênh sương sớm Tây Thị · Truy kích thủy môn tường cao · Khoang thuyền hai đáy & Cầu đá ven sông',
  sceneLabel: 'HSK 2 · Hồi 9 · 6 Cảnh · Đường Bạc Thủy Lộ',
  setting:
    'Bến kênh đào Trường An ngập sương xanh ban mai, dòng thủy lộ dài hướng về thủy môn tường thành cao vút, khoang thuyền buôn mui đen hai đáy và cầu đá soi bản đồ mở lối tới thao trường Cấm vệ.',
  summary:
    'Từ kho mật đến bến kênh đào (从密仓到运河码头), rương bạc vừa bị chuyển lên một chiếc thuyền mui đen. Nhờ mạng lưới bến bãi của Trình Vân Lăng và thuyền nhanh thương hội của Tô Minh Nguyệt, cả nhóm đuổi dọc con kênh dài (很长) chặn chiếc thuyền đen đang tiến về phía Tây (往西边走) ngay trước cửa thủy môn tường cao (高墙). Mộ Dung Sương tung móc neo giữ thuyền, Lý Triêu Tu xuất trình quan bài xin khám khoang (我可以上船检查船舱吗), thu giữ 4 rương bạc công cùng tấm thẻ đồng văn ưng rơi dưới khe ván — manh mối chỉ thẳng tới hội Xúc cúc Thao trường Cấm vệ ở Hồi 10!',
  npcs: [
    'Lý Triêu Tu (Thất phẩm Phán quan)',
    'Tô Minh Nguyệt (Chủ thương hội Tây Thị)',
    'Bùi Chiêu Ly (Thư hương thế gia)',
    'Trình Vân Lăng (Chưởng quỹ bến Tây)',
    'Mộ Dung Sương (Nữ tướng Cấm vệ)',
    'Thẩm Thanh Loan (Ám vệ tri kỷ)',
  ],
  vocab12: [
    { hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', meaning: 'Xe buýt công cộng', tip: 'Phương tiện công cộng chuẩn HSK 2 (được Lý Triêu Tu liên tưởng thú vị khi so tốc độ giao thông xưa – nay).' },
    { hanzi: '船', pinyin: 'chuán', meaning: 'Thuyền, tàu thủy', tip: 'Bộ chu (舟) chỉ chiếc thuyền: 一条黑船 (một chiếc thuyền đen), 坐船 (đi thuyền).' },
    { hanzi: '机场', pinyin: 'jīchǎng', meaning: 'Sân bay', tip: '去机场 (ra sân bay) — từ vựng giao thông hiện đại cốt lõi HSK 2.' },
    { hanzi: '旅游', pinyin: 'lǚyóu', meaning: 'Du lịch, du ngoạn', tip: '来长安旅游 (đến Trường An du ngoạn) — lái thuyền giả vờ làm thuyền du ngoạn để qua mắt quan phủ.' },
    { hanzi: '出', pinyin: 'chū', meaning: 'Đi ra, xuất ra', tip: '出城 (ra khỏi thành), 运出城 (chở ra khỏi thành) ↔ 进 (bước vào).' },
    { hanzi: '走', pinyin: 'zǒu', meaning: 'Đi, di chuyển, rời đi', tip: '往西边走 (đi về phía Tây), 往那边走 (đi về phía đó).' },
    { hanzi: '到', pinyin: 'dào', meaning: 'Đến, tới nơi / đạt được', tip: 'Vừa đi với 从…到… (从西市到城外), vừa làm bổ ngữ kết quả (追到, 找到).' },
    { hanzi: '往', pinyin: 'wǎng', meaning: 'Hướng về phía', tip: 'Công thức vàng HSK 2: 往 + Phương hướng + Động từ (往西边走, 往前看).' },
    { hanzi: '长', pinyin: 'cháng', meaning: 'Dài', tip: '这条运河很长 (Con kênh này rất dài), 水路这么长 (Đường thủy dài thế này).' },
    { hanzi: '高', pinyin: 'gāo', meaning: 'Cao', tip: '城墙这么高 (Tường thành cao thế này) — trái nghĩa với 矮 / 低.' },
    { hanzi: '从', pinyin: 'cóng', meaning: 'Từ (xuất phát điểm)', tip: 'Luôn mở đầu điểm xuất phát trong mẫu 从 A 到 B (从密仓到运河码头).' },
    { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'Có thể (được phép)', tip: 'Hai thanh 3 đọc biến điệu kéyǐ: 我可以上船检查吗？(Ta có thể lên thuyền kiểm tra không?).' },
  ],
  masterWords: getHsk2WordsForHoi12(9),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[9],
  grammar: [
    {
      title: 'Giới từ lộ trình 从 A 到 B (Từ điểm A đến điểm B)',
      formula: '从 + Điểm xuất phát (Không gian / Thời gian) + 到 + Điểm kết thúc',
      note: 'Trong tiếng Trung HSK 2, 从……到…… diễn tả trọn vẹn điểm đầu và điểm cuối của hành trình hoặc thời gian (VD: 从密仓到运河码头 — từ kho mật đến bến kênh đào; 从西市到城外 — từ Tây Thị ra ngoài thành).',
    },
    {
      title: 'Chỉ phương hướng 往 + Hướng + V & Câu xin phép 可以 + V + 吗？',
      formula: '往 + Phương hướng (东/西/前/左/右) + 走/开/看  |  我可以 + V + 吗？',
      note: 'Giới từ 往 (wǎng) đứng TRƯỚC phương hướng rồi mới tới động từ (那条黑船正往西边走 — chiếc thuyền đen đang đi về phía Tây). Khi xin phép lịch sự, dùng 可以 + Động từ + 吗？(我可以上船检查船舱吗？).',
    },
  ],
  grammarSamples: [
    { hanzi: '从密仓到运河码头，那批货刚换上了一条黑船！', vi: 'Từ kho mật đến bến kênh đào, lô hàng đó vừa chuyển lên một chiếc thuyền đen!' },
    { hanzi: '快看！那条黑船正往西边走，马上就要出城了！', vi: 'Mau nhìn! Chiếc thuyền đen kia đang chạy về phía Tây, sắp ra khỏi thành rồi!' },
    { hanzi: '我是长安判官，我可以上船检查船舱吗？', vi: 'Ta là Phán quan Trường An, ta có thể lên thuyền kiểm tra khoang thuyền không?' },
  ],
  grammarScenePage: 2,
  challengeFormulaLabel: 'Lộ trình 从 A 到 B · Chỉ hướng 往 + Hướng + 走 · Xin phép 可以',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h9_c1',
      title: 'Cảnh 1: Bến Kênh Sương Sớm & Mạng Lưới Chưởng Quỹ',
      image: '/assets/aistudio/H_i_9_c_nh_1_6a70a5dd.webp',
      frameStyle: 'Toàn cảnh bến kênh sương sớm Tây Thị · Trình Vân Lăng chỉ hướng thuyền đen',
      narration:
        'Bình minh mờ sương phủ khắp bến kênh đào Trường An. Trình Vân Lăng kịp báo tin nóng: từ kho mật tới bến kênh đào (从密仓到运河码头), lô rương bạc vừa bị chuyển lên một chiếc thuyền mui đen nhổ neo lúc canh năm! Lý Triêu Tu lập tức nhờ thuyền nhanh thương hội của Tô Minh Nguyệt rẽ sóng đuổi theo dọc dòng kênh dài (很长).',
      vocabFocus: ['从', '到', '船', '长'],
      panels: [
        {
          panelId: 'h2-h9-p1-1',
          speaker: 'Trình Vân Lăng',
          pose: 'Đứng đầu bến gỗ chỉ thẳng tay ra chiếc thuyền mui đen đang lướt giữa sương sớm',
          hanzi: '从密仓到运河码头，那批货刚换上了一条黑船！',
          pinyin: 'Cóng mìcāng dào yùnhé mǎtóu, nà pī huò gāng huànshàng le yì tiáo hēichuán!',
          vi: 'Từ kho mật đến bến kênh đào, lô hàng đó vừa chuyển lên một chiếc thuyền đen!',
          bubbleAnchor: { left: 23, top: 75, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: 'h2-h9-p1-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Ánh mắt sắc bén hướng dọc con kênh dài thẳng tắp về phía cửa thủy môn',
          hanzi: '这条运河这么长，快备快船追过去！',
          pinyin: 'Zhè tiáo yùnhé zhème cháng, kuài bèi kuàichuán zhuī guòqù!',
          vi: 'Con kênh này dài thế này, mau chuẩn bị thuyền nhanh đuổi theo!',
          bubbleAnchor: { left: 46, top: 50, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: 'h2-h9-p1-3',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Đưa tay mời sang chiếc thuyền nhanh của thương hội đã cập sát bờ đá',
          hanzi: '商会的快船已经停在岸边，我们马上出发！',
          pinyin: 'Shānghuì de kuàichuán yǐjīng tíng zài ànbiān, wǒmen mǎshàng chūfā!',
          vi: 'Thuyền nhanh của thương hội đã đậu sẵn bên bờ, chúng ta lập tức xuất phát!',
          bubbleAnchor: { left: 72, top: 38, maxWidth: 22, tail: 'bottom-right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h9_c2',
      title: 'Cảnh 2: Chiếc Thuyền Đen Rẽ Sóng Về Phía Tây',
      image: '/assets/aistudio/H_i_9_c_nh_2_9e16c02e.webp',
      frameStyle: 'Thuyền nhanh xé sóng truy kích · Khung thoi thủy môn tường thành cao vút',
      narration:
        'Thuyền nhanh thương hội rẽ sóng trắng xóa đuổi sát phía sau. Trước mặt là bức tường thành cao sừng sững (城墙这么高) cùng cửa thủy môn đang mở — Tô Minh Nguyệt chỉ thẳng về phía trước hô lớn: chiếc thuyền đen đang chạy về phía Tây (往西边走), sắp lọt ra khỏi thành (出城) rồi!',
      vocabFocus: ['往', '走', '出', '高', '船'],
      panels: [
        {
          panelId: 'h2-h9-p2-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng mũi thuyền nắm thành gỗ dõi theo cửa thủy môn dưới tường thành cao',
          hanzi: '前面城墙这么高，水门马上就要关了！',
          pinyin: 'Qiánmiàn chéngqiáng zhème gāo, shuǐmén mǎshàng jiù yào guān le!',
          vi: 'Tường thành phía trước cao thế này, cửa thủy môn sắp đóng lại rồi!',
          bubbleAnchor: { left: 38, top: 8, maxWidth: 24, tail: 'left' },
        },
        {
          panelId: 'h2-h9-p2-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cầm quạt tròn điềm tĩnh đứng sau Lý Triêu Tu báo kế hoạch phục kích ở cửa thủy môn',
          hanzi: '慕容将军已经在前方水门拦截，我们加速包抄！',
          pinyin: 'Mùróng jiāngjūn yǐjīng zài qiánfāng shuǐmén lánjié, wǒmen jiāsù bāochāo!',
          vi: 'Mộ Dung tướng quân đã chặn sẵn ở cửa thủy môn phía trước, chúng ta tăng tốc bao vây!',
          bubbleAnchor: { left: 4, top: 41, maxWidth: 25, tail: 'top-left' },
        },
        {
          panelId: 'h2-h9-p2-3',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Vươn tay áo gấm đỏ chỉ thẳng về chiếc thuyền mui đen trước mặt',
          hanzi: '快看！那条黑船正往西边走，马上就要出城了！',
          pinyin: 'Kuài kàn! Nà tiáo hēichuán zhèng wǎng xībiān zǒu, mǎshàng jiù yào chūchéng le!',
          vi: 'Mau nhìn! Chiếc thuyền đen kia đang chạy về phía Tây, sắp ra khỏi thành rồi!',
          bubbleAnchor: { left: 28, top: 59, maxWidth: 26, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h9_c3',
      title: 'Cảnh 3: Áp Mạn Tung Neo & Lệnh Khám Khoang Thuyền',
      image: '/assets/aistudio/H_i_9_c_nh_3_ad563a04.webp',
      frameStyle: 'Lưới 4 khung tốc độ cao · Mộ Dung Sương tung móc neo & Lý Triêu Tu xuất trình quan bài',
      narration:
        'Ngay sát chân tường thành, Mộ Dung Sương tung móc neo sắt ghìm chặt mũi thuyền đen. Lý Triêu Tu tung mình bước lên boong giơ cao quan bài Phán quan điềm tĩnh hỏi: "Ta có thể lên thuyền kiểm tra khoang thuyền không?" (我可以上船检查船舱吗？). Tên lái thuyền luống cuống bịa chuyện chở khách đi du ngoạn Trường An (旅游) nhưng lập tức bị Mộ Dung Sương vạch trần!',
      vocabFocus: ['可以', '旅游', '到', '船'],
      panels: [
        {
          panelId: 'h2-h9-p3-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Đứng mũi thuyền giữ lái áp sát mạn thuyền đen cho Mộ Dung Sương ra tay',
          hanzi: '已经追到黑船了！慕容将军，快钩住船头！',
          pinyin: 'Yǐjīng zhuīdào hēichuán le! Mùróng jiāngjūn, kuài gōuzhù chuántóu!',
          vi: 'Đã đuổi kịp thuyền đen rồi! Mộ Dung tướng quân, mau móc chặt mũi thuyền!',
          bubbleAnchor: { left: 24, top: 8, maxWidth: 26, tail: 'left' },
        },
        {
          panelId: 'h2-h9-p3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhảy lên boong thuyền đen giơ cao lệnh bài Phán quan trước mặt lái thuyền hoảng hốt',
          hanzi: '我是长安判官，我可以上船检查船舱吗？',
          pinyin: 'Wǒ shì Cháng\'ān pànguān, wǒ kěyǐ shàngchuán jiǎnchá chuáncāng ma?',
          vi: 'Ta là Phán quan Trường An, ta có thể lên thuyền kiểm tra khoang thuyền không?',
          bubbleAnchor: { left: 4, top: 44, maxWidth: 22, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h9-p3-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Áp sát nắm chuôi kiếm trừng mắt trước lời biện bạch vụng về của gã lái thuyền',
          hanzi: '还敢假装来长安旅游？快打开船舱！',
          pinyin: 'Hái gǎn jiǎzhuāng lái Cháng\'ān lǚyóu? Kuài dǎkāi chuáncāng!',
          vi: 'Còn dám giả vờ đến Trường An du ngoạn sao? Mau mở khoang thuyền ra!',
          bubbleAnchor: { left: 46, top: 79, maxWidth: 24, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h9_c4',
      title: 'Cảnh 4: Khoang Hai Đáy, Bốn Rương Bạc & Thẻ Đồng Dưới Khe Ván',
      image: '/assets/aistudio/H_i_9_c_nh_4_77c959b6.webp',
      frameStyle: 'Lật ván sàn khoang hai đáy · Khung tròn cận cảnh nhặt thẻ đồng thao trường',
      narration:
        'Lật tấm ván sàn khoang thuyền, hầm bí mật hai đáy hiện ra với trọn 4 rương bạc công suýt bị tuồn ra khỏi thành (运出城)! Giữa khe ván bụi gỗ, Bùi Chiêu Ly tinh mắt nhặt lên một tấm thẻ đồng ánh kim khắc phù hiệu thao trường do kẻ áp tải đánh rơi lúc vội tẩu thoát.',
      vocabFocus: ['到', '出', '可以', '船'],
      panels: [
        {
          panelId: 'h2-h9-p4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Cùng Mộ Dung Sương lật nắp hầm sàn thuyền lộ ra bốn rương bạc công xếp kín',
          hanzi: '找到四箱官银了！差点运出城！',
          pinyin: 'Zhǎodào sì xiāng guānyín le! Chàdiǎn yùn chūchéng!',
          vi: 'Tìm thấy bốn rương bạc công rồi! Suýt chút nữa bị chở ra khỏi thành!',
          bubbleAnchor: { left: 46, top: 7, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: 'h2-h9-p4-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Quỳ xuống giơ cao tấm thẻ đồng lấp lánh vừa gắp lên từ khe sàn khoang thuyền',
          hanzi: '船舱底下果然有暗格，还掉了一块校场铜牌！',
          pinyin: 'Chuáncāng dǐxia guǒrán yǒu àngé, hái diào le yí kuài xiàochǎng tóngpái!',
          vi: 'Dưới khoang thuyền quả nhiên có ngăn bí mật, lại còn rơi một tấm thẻ đồng thao trường!',
          bubbleAnchor: { left: 7, top: 61, maxWidth: 28, tail: 'right' },
        },
        {
          panelId: 'h2-h9-p4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Chăm chú quan sát hoa văn khắc trên tấm thẻ đồng cùng Mộ Dung Sương',
          hanzi: '上面有鹰纹，明天可以去校场查明白！',
          pinyin: 'Shàngmiàn yǒu yīngwén, míngtiān kěyǐ qù xiàochǎng chámíngbai!',
          vi: 'Trên đó có hoa văn chim ưng, ngày mai có thể tới thao trường tra rõ!',
          bubbleAnchor: { left: 46, top: 49, maxWidth: 20, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h9_c5',
      title: 'Cảnh 5: Cầu Đá Soi Bản Đồ — Đường Thủy Xưa & Giao Thông Thời Nay',
      image: '/assets/aistudio/H_i_9_c_nh_5_228e4b08.webp',
      frameStyle: 'Khung thoi liên tưởng xuyên không xe buýt – sân bay · Đối chiếu bản đồ thủy lộ trên cầu đá',
      narration:
        'Tạm dừng chân trên cầu đá ven kênh đối chiếu bản đồ thủy – bộ, Lý Triêu Tu cảm thán đường thủy từ Tây Thị ra ngoài thành dài dằng dặc (从西市到城外水路这么长). Chàng khẽ mỉm cười nhớ về thế giới hiện đại có xe buýt công cộng (公共汽车) và sân bay (机场) đi muôn dặm trong chớp mắt, còn ở Đại Đường lại phải ngắm từng con thuyền du ngoạn (旅游) và trạm ngựa!',
      vocabFocus: ['从', '到', '长', '公共汽车', '机场', '旅游'],
      panels: [
        {
          panelId: 'h2-h9-p5-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Trải bản đồ thủy lộ trên lan can cầu đá chỉ rõ tuyến sông dài từ Tây Thị ra ngoại thành',
          hanzi: '从西市到城外水路这么长，没有快船真追不上！',
          pinyin: 'Cóng Xīshì dào chéngwài shuǐlù zhème cháng, méiyǒu kuàichuán zhēn zhuībúshàng!',
          vi: 'Từ Tây Thị ra ngoài thành đường thủy dài thế này, không có thuyền nhanh thật chẳng đuổi kịp!',
          bubbleAnchor: { left: 4, top: 53, maxWidth: 25, tail: 'top-left' },
        },
        {
          panelId: 'h2-h9-p5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Khẽ mỉm cười liên tưởng thú vị tới xe buýt công cộng và sân bay ở thế giới hiện đại',
          hanzi: '现代坐公共汽车去机场多快，古代全靠船和马！',
          pinyin: 'Xiàndài zuò gōnggòng qìchē qù jīchǎng duō kuài, gǔdài quán kào chuán hé mǎ!',
          vi: 'Thời hiện đại đi xe buýt ra sân bay nhanh biết bao, thời cổ hoàn toàn dựa vào thuyền với ngựa!',
          bubbleAnchor: { left: 47, top: 5, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: 'h2-h9-p5-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Đứng trên cầu đá háo hức ngắm dòng kênh nhộn nhịp thuyền buôn và thuyền khách phương xa',
          hanzi: '大唐运河真热闹，外地来旅游的客船都很多！',
          pinyin: 'Dàtáng yùnhé zhēn rènao, wàidì lái lǚyóu de kèchuán dōu hěn duō!',
          vi: 'Kênh đào Đại Đường thật náo nhiệt, thuyền khách phương xa tới du ngoạn cũng rất đông!',
          bubbleAnchor: { left: 74, top: 47, maxWidth: 21, tail: 'bottom-right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h9_c6',
      title: 'Cảnh 6: Cờ Hiệu Cấm Vệ Chỉ Thẳng Tới Thao Trường Xúc Cúc',
      image: '/assets/aistudio/H_i_9_c_nh_6_874c49f7.webp',
      frameStyle: 'Lục giác cận cảnh thẻ đồng ưng vàng · Tiếng trống thao trường vang vọng mở lối Hồi 10',
      narration:
        'Dưới ánh nắng ban mai bên bờ kênh rủ liễu, Mộ Dung Sương giơ cao tấm thẻ đồng khắc đại bàng cánh rộng xác nhận đó chính là tín vật của đội tuần tra Thao trường Cấm vệ. Tiếng trống trận và cờ đỏ bay phấp phới từ thao trường phía xa báo hiệu hội Xúc cúc Đại Đường ngày mai — sáng sớm mai cả nhóm sẽ tiến thẳng từ kênh đào tới thao trường (从运河到校场) bắt tận tay kẻ nội gián ở Hồi 10!',
      vocabFocus: ['从', '到', '往', '走', '高'],
      panels: [
        {
          panelId: 'h2-h9-p6-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Giơ cao tấm thẻ đồng văn ưng soi dưới nắng ban mai bên bờ kênh rủ liễu',
          hanzi: '这是禁卫校场铜牌，城墙再高也挡不住内鬼！',
          pinyin: 'Zhè shì jìnwèi xiàochǎng tóngpái, chéngqiáng zài gāo yě dǎng búzhù nèiguǐ!',
          vi: 'Đây là thẻ đồng thao trường Cấm vệ, tường thành cao mấy cũng chẳng ngăn được nội gián!',
          bubbleAnchor: { left: 19, top: 73, maxWidth: 19, tail: 'top-left' },
        },
        {
          panelId: 'h2-h9-p6-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Ánh mắt cương nghị quay sang hẹn kế hoạch điều tra cùng Lý Triêu Tu và Bùi Chiêu Ly',
          hanzi: '明天校场有蹴鞠大会，我们去查清谁在暗中接应！',
          pinyin: 'Míngtiān xiàochǎng yǒu cùjū dàhuì, wǒmen qù cháqīng shéi zài ànzhōng jiēyìng!',
          vi: 'Ngày mai thao trường có hội Xúc cúc, chúng ta tới tra rõ ai đang tiếp ứng trong bóng tối!',
          bubbleAnchor: { left: 36, top: 53, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: 'h2-h9-p6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Điềm tĩnh gật đầu chốt lịch tiến thẳng tới Thao trường Cấm vệ vào sáng sớm hôm sau',
          hanzi: '好！从运河到校场，明天一早就往那边走！',
          pinyin: 'Hǎo! Cóng yùnhé dào xiàochǎng, míngtiān yìzǎo jiù wǎng nàbiān zǒu!',
          vi: 'Tốt! Từ kênh đào tới thao trường, sáng sớm mai liền đi về phía đó!',
          bubbleAnchor: { left: 68, top: 78, maxWidth: 26, tail: 'top-left' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách HSK 2 · Hồi 9: Chọn câu tiếng Trung chuẩn 100% giới từ lộ trình 从…到… và chỉ phương hướng 往 + Hướng + 走 để nói "Từ kho mật đến bến kênh đào, chiếc thuyền đen kia đang đi về phía Tây!":',
    options: [
      '从密仓到运河码头，那条黑船正往西边走！',
      '到密仓从运河码头，那条黑船正走往西边！',
      '从密仓在运河码头，那条黑船正在西边往走！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Lộ trình từ điểm đầu A đến điểm cuối B luôn đặt 从 trước A và 到 trước B: 从密仓到运河码头.',
      'Gợi ý 2: Giới từ chỉ hướng 往 luôn đứng TRƯỚC phương hướng rồi mới đến động từ: 往西边走 (không đảo thành 走往西边!).',
    ],
    successLine:
      'Xuất sắc! Bạn đã nắm chắc bộ giới từ vàng 从…到…, 往 + Phương hướng + 走 cùng câu xin phép 可以 của HSK 2 và thu giữ trọn 4 rương bạc cùng thẻ đồng thao trường (+20 Danh vọng HSK 2)!',
  },
};

export function getHsk2Hoi9DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI9_EXTENDED.storyPages.flatMap((page) => page.panels);
}
