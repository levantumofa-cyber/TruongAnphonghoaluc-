import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HỒI 8 / 12 (QUYỂN HẠ HSK 2 — 6 CẢNH ĐỘC BẢN): NGÕ ĐÊM TRƯỜNG AN & KHO MẬT NGOẠI THÀNH
 * - Tiếp nối Quyển Hạ HSK 2 (từ #91 đến #102 trong tổng 150 từ HSK 2 chuẩn).
 * - Trọng tâm ngữ pháp: Cấu trúc khoảng cách A 离 B 很近 / 很远 / 不远, thời tiết (晴/阴/下雪) & phương vị chỉ đường (旁边 · 左边 · 右边 · 外 · 进).
 * - Trọn bộ 6 bức tranh đêm tuyết độc bản với Lý Triêu Tu, Bùi Chiêu Ly, Thẩm Thanh Loan, Mộ Dung Sương & Tào Mạnh Linh.
 */
export const HSK2_HOI8_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi8',
  number: 8,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 8: Ngõ Đêm Trường An & Kho Mật Ngoại Thành',
  theme: 'Khoảng cách A 离 B 很近/远 · Thời tiết (晴/阴/下雪) & Phương vị chỉ đường (左边/右边/旁边)',
  sceneTheme: 'Ngõ đá tuyết rơi ngoại ô Cửa Tây · Ngã ba cây hòe cổ · Kho mật ven kênh đào',
  sceneLabel: 'HSK 2 · Hồi 8 · 6 Cảnh · Ngõ Đêm Ngoại Thành',
  setting:
    'Con ngõ đá cổ trắng xóa tuyết đêm ngoài Cửa Tây Trường An, ngã ba cây hòe cổ phủ tuyết, nhà kho đúc bạc bí mật còn hồng than lửa và đường tuyết hằn vết bánh xe dẫn thẳng ra bến kênh Tây Thị.',
  summary:
    'Hôm qua còn nắng đẹp (晴), chiều chuyển âm u (阴), đến đêm bất ngờ đổ tuyết lớn (下雪). Lý Triêu Tu cùng Bùi Chiêu Ly, Thẩm Thanh Loan hội quân với nữ tướng Mộ Dung Sương ngoài Cửa Tây, đối chiếu khoảng cách (离西门不远，离运河很近) và rẽ đúng ngã ba bên phải cây hòe cổ (大树右边) đột kích kho mật. Lò nấu bạc vẫn còn than hồng, Tào Mạnh Linh kịp trao danh sách thuyền bè chỉ rõ vết bánh xe tươi mới dẫn thẳng ra bến kênh Tây Thị!',
  npcs: [
    'Lý Triêu Tu (Thất phẩm Phán quan)',
    'Bùi Chiêu Ly (Thư hương thế gia)',
    'Thẩm Thanh Loan (Ám vệ tri kỷ)',
    'Mộ Dung Sương (Nữ tướng Cấm vệ)',
    'Tào Thư Lại (Tào Mạnh Linh)',
  ],
  vocab12: [
    { hanzi: '下雪', pinyin: 'xiàxuě', meaning: 'Tuyết rơi', tip: 'Động từ ly hợp: 下雪了 (tuyết rơi rồi), 下大雪 (tuyết rơi lớn).' },
    { hanzi: '晴', pinyin: 'qíng', meaning: 'Nắng đẹp, quang đãng', tip: 'Bộ nhật (日) + 青 → 晴天 (ngày trời nắng đẹp).' },
    { hanzi: '阴', pinyin: 'yīn', meaning: 'Âm u, nhiều mây', tip: '阴天 (trời âm u, râm mát) — đối lập với 晴天.' },
    { hanzi: '离', pinyin: 'lí', meaning: 'Cách (khoảng cách)', tip: 'Công thức vàng HSK 2: A + 离 + B + 很近 / 很远 / 不远.' },
    { hanzi: '远', pinyin: 'yuǎn', meaning: 'Xa', tip: 'Trái nghĩa với 近: 密仓离西门不远 (Kho mật cách cửa Tây không xa).' },
    { hanzi: '近', pinyin: 'jìn', meaning: 'Gần', tip: 'Bộ xước (辶) chỉ bước chân: 离运河很近 (rất gần kênh đào).' },
    { hanzi: '路', pinyin: 'lù', meaning: 'Con đường, lối đi', tip: 'Lượng từ là 条: 两条路 (hai con đường), 这条路 (con đường này).' },
    { hanzi: '旁边', pinyin: 'pángbiān', meaning: 'Bên cạnh', tip: 'Danh từ + 旁边: 大树旁边 (bên cạnh cây lớn).' },
    { hanzi: '左边', pinyin: 'zuǒbiān', meaning: 'Bên trái', tip: '左边去城外 (Bên trái đi ra ngoài thành).' },
    { hanzi: '右边', pinyin: 'yòubiān', meaning: 'Bên phải', tip: '右边进密仓 (Bên phải đi vào kho mật).' },
    { hanzi: '外', pinyin: 'wài', meaning: 'Bên ngoài', tip: '城外 (ngoài thành), 门外 (ngoài cửa), 外面 (phía ngoài).' },
    { hanzi: '进', pinyin: 'jìn', meaning: 'Bước vào, tiến vào', tip: '进去 (đi vào trong) ↔ 出去 (đi ra ngoài).' },
  ],
  masterWords: getHsk2WordsForHoi12(8),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[8],
  grammar: [
    {
      title: 'Cấu trúc tả khoảng cách A 离 B 很近 / 很远 / 不远',
      formula: 'Địa điểm A + 离 + Địa điểm B + 很近 / 很远 / 不远 / + Số lượng',
      note: 'Trong tiếng Trung HSK 2, để nói A cách B gần hay xa, BẮT BUỘC dùng giới từ 离 (lí) đặt giữa hai địa điểm (VD: 密仓离西门不远，离运河很近). Cấm dùng 在 hay 比 thay cho 离!',
    },
    {
      title: 'Phương vị từ chỉ đường (旁边 · 左边 · 右边 · 外) & Xu hướng 进去',
      formula: 'Danh từ + 旁边 / 左边 / 右边 / 外面  |  进 + (Địa điểm) + 去/来',
      note: 'Phương vị từ luôn đứng SAU danh từ mốc (大树旁边 — bên cạnh cây lớn, 城外 — ngoài thành). Khi bước vào bên trong xa người nói, dùng 进去 (我先进去看看!).',
    },
  ],
  grammarSamples: [
    { hanzi: '昨天还是晴天，下午阴了，晚上竟然下雪了！', vi: 'Hôm qua vẫn còn nắng đẹp, buổi chiều âm u, tối nay lại đổ tuyết rồi!' },
    { hanzi: '密仓离西门不远，离运河非常近！', vi: 'Kho mật cách cửa Tây không xa, cách kênh đào cực kỳ gần!' },
    { hanzi: '大树旁边有两条路，左边去城外，右边进密仓！', vi: 'Bên cạnh cây lớn có hai con đường, bên trái ra ngoài thành, bên phải vào kho mật!' },
  ],
  grammarScenePage: 3,
  challengeFormulaLabel: 'Khoảng cách A 离 B + 很近/远 · Phương vị 左边/右边/旁边',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h8_c1',
      title: 'Cảnh 1: Trời Âm U Bất Ngờ Đổ Tuyết Trắng Ngõ',
      image: '/assets/aistudio/H_i_8_c_nh_1_123a699c.webp',
      frameStyle: 'Khung tròn tay hứng bông tuyết dưới đèn lồng · Hành quân trong ngõ đêm Trường An',
      narration:
        'Rời Yến tiệc Khúc Giang bước vào con ngõ cổ, những bông tuyết trắng rơi dày phủ lên mái ngói xanh. Thẩm Thanh Loan thích thú giơ tay hứng tuyết thốt lên thời tiết chuyển nhanh từ nắng (晴) sang âm u (阴) rồi đổ tuyết (下雪); Lý Triêu Tu và Bùi Chiêu Ly lập tức nhận ra tuyết rơi giúp lưu rõ dấu vết xe chở bạc!',
      vocabFocus: ['下雪', '晴', '阴', '路'],
      panels: [
        {
          panelId: 'h2-h8-p1-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Ngẩng đầu thích thú giơ bàn tay hứng những bông tuyết đầu mùa dưới đèn lồng',
          hanzi: '昨天还是晴天，下午阴了，晚上竟然下雪了！',
          pinyin: 'Zuótiān háishì qíngtiān, xiàwǔ yīn le, wǎnshang jìngrán xiàxuě le!',
          vi: 'Hôm qua vẫn còn nắng đẹp, buổi chiều âm u, tối nay lại đổ tuyết rồi!',
          bubbleAnchor: { left: 10, top: 7, maxWidth: 27, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p1-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Xách đèn lồng giấy dẫn đường dọc con ngõ đá phủ tuyết trắng',
          hanzi: '下雪正好！银车的车辙会清楚留在路上！',
          pinyin: 'Xiàxuě zhènghǎo! Yínchē de chēzhé huì qīngchu liúzài lùshàng!',
          vi: 'Tuyết rơi đúng lúc lắm! Vết bánh xe bạc sẽ in hằn rõ rệt trên mặt đường!',
          bubbleAnchor: { left: 6, top: 64, maxWidth: 33, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p1-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đi sát sau Lý Triêu Tu nhắc nhanh lộ trình hội quân ngoài Cửa Tây',
          hanzi: '慕容将军正在西门外等我们，大家加快脚步！',
          pinyin: 'Mùróng jiāngjūn zhèngzài Xīmén wài děng wǒmen, dàjiā jiākuài jiǎobù!',
          vi: 'Mộ Dung tướng quân đang đợi chúng ta ngoài Cửa Tây, mọi người rảo bước lên!',
          bubbleAnchor: { left: 7, top: 79, maxWidth: 32, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h8_c2',
      title: 'Cảnh 2: Hội Quân Ngoài Cửa Tây & Đo Khoảng Cách A 离 B',
      image: '/assets/aistudio/H_i_8_c_nh_2_67ffb61b.webp',
      frameStyle: 'Khung tròn soi bản đồ kênh đào · Mộ Dung Sương cưỡi chiến mã hộ tống',
      narration:
        'Ngoài Cửa Tây Trường An, nữ tướng Mộ Dung Sương mặc giáp đỏ thẫm cưỡi chiến mã cùng toán Cấm vệ đón sẵn. Lý Triêu Tu mở sơ đồ mật thư đối chiếu khoảng cách chuẩn xác: kho mật cách Cửa Tây không xa (离西门不远), lại cực gần kênh đào (离运河非常近)!',
      vocabFocus: ['离', '远', '近', '外'],
      panels: [
        {
          panelId: 'h2-h8-p2-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Cưỡi chiến mã nâu trước Cửa Tây phủ tuyết chào đón nhóm Lý Triêu Tu',
          hanzi: '西门外下雪了，你们没事吧？',
          pinyin: 'Xīmén wài xiàxuě le, nǐmen méishì ba?',
          vi: 'Ngoài Cửa Tây đổ tuyết rồi, các vị không sao chứ?',
          bubbleAnchor: { left: 5, top: 8, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Đưa tay trình bày tọa độ kho mật trên sơ đồ với Mộ Dung Sương',
          hanzi: '密仓离西门不远，离运河非常近！',
          pinyin: 'Mìcāng lí Xīmén bù yuǎn, lí yùnhé fēicháng jìn!',
          vi: 'Kho mật cách cửa Tây không xa, cách kênh đào cực kỳ gần!',
          bubbleAnchor: { left: 33, top: 6, maxWidth: 28, tail: 'bottom-left' },
        },
        {
          panelId: 'h2-h8-p2-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Thúc ngựa dẫn đội Cấm vệ tiến dọc bờ kênh tuyết trắng cùng Lý Triêu Tu',
          hanzi: '我带禁卫护送，马上沿河边小路包抄过去！',
          pinyin: 'Wǒ dài jìnwèi hùsòng, mǎshàng yán hébiān xiǎolù bāochāo guòqù!',
          vi: 'Ta dẫn Cấm vệ hộ tống, lập tức men theo lối nhỏ ven kênh bao vây tới đó!',
          bubbleAnchor: { left: 5, top: 74, maxWidth: 26, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h8_c3',
      title: 'Cảnh 3: Ngã Ba Cây Hòe Cổ — Trái Ra Thành, Phải Vào Kho',
      image: '/assets/aistudio/H_i_8_c_nh_3_dd3a7970.webp',
      frameStyle: 'Lưới 4 khung trinh thám ngã ba cây hòe tuyết phủ · Phân biệt 旁边 / 左边 / 右边',
      narration:
        'Tới gốc cây hòe cổ khổng lồ phủ đầy tuyết trắng, con đường tách làm hai ngả. Đèn lồng soi rõ dấu chân và vệt bánh xe hằn sâu hướng bên phải; Bùi Chiêu Ly phân tích rành mạch: bên cạnh cây lớn có hai con đường, bên trái ra ngoài thành (左边去城外), bên phải mới dẫn vào kho mật (右边进密仓)!',
      vocabFocus: ['旁边', '左边', '右边', '路', '外'],
      panels: [
        {
          panelId: 'h2-h8-p3-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Dừng chân cầm đèn lồng quan sát hai ngả đường tuyết cạnh gốc cây hòe cổ',
          hanzi: '前面就是大树岔口，我们走哪一条路？',
          pinyin: 'Qiánmiàn jiùshì dàshù chàkǒu, wǒmen zǒu nǎ yì tiáo lù?',
          vi: 'Phía trước chính là ngã ba cây lớn, chúng ta đi con đường nào?',
          bubbleAnchor: { left: 34, top: 7, maxWidth: 27, tail: 'bottom-left' },
        },
        {
          panelId: 'h2-h8-p3-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đưa tay chỉ dứt khoát về lối bên phải giải thích cho Thẩm Thanh Loan',
          hanzi: '大树旁边有两条路，左边去城外，右边通向密仓！',
          pinyin: 'Dàshù pángbiān yǒu liǎng tiáo lù, zuǒbiān qù chéngwài, yòubiān tōngxiàng mìcāng!',
          vi: 'Bên cạnh cây lớn có hai con đường, bên trái ra ngoài thành, bên phải dẫn tới kho mật!',
          bubbleAnchor: { left: 28, top: 55, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: 'h2-h8-p3-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Soi đèn xuống nền tuyết thấy rõ hàng dấu chân và vết bánh xe rẽ phải',
          hanzi: '快看！雪地上的新脚印全往右边去了！',
          pinyin: 'Kuài kàn! Xuědì shàng de xīn jiǎoyìn quán wǎng yòubiān qù le!',
          vi: 'Mau nhìn kìa! Dấu chân mới trên nền tuyết đều đi về phía bên phải cả!',
          bubbleAnchor: { left: 73, top: 6, maxWidth: 21, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h8_c4',
      title: 'Cảnh 4: Đột Kích Kho Mật Ven Kênh — Than Lửa Vẫn Còn Hồng',
      image: '/assets/aistudio/H_i_8_c_nh_4_ec98ee13.webp',
      frameStyle: '3 khung hành động phá cửa kho mật · Cận cảnh lò đúc bạc còn đỏ than',
      narration:
        'Mộ Dung Sương đẩy bung hai cánh cửa gỗ phủ tuyết, tuốt trường kiếm cảnh giới bước vào trước (先进去看看). Trong nhà kho lộn xộn chỉ còn rương gỗ mở trống, nhưng lò luyện chì vẫn đang âm ỉ than hồng — chứng tỏ kẻ địch mới vội vã rút đi chưa đầy một khắc!',
      vocabFocus: ['进', '外', '近'],
      panels: [
        {
          panelId: 'h2-h8-p4-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Đẩy bung cửa kho tuyết phủ, tuốt kiếm xông vào trước bảo vệ Lý và Thẩm',
          hanzi: '小心！我先进去看看，里面有热气！',
          pinyin: 'Xiǎoxīn! Wǒ xiān jìnqù kànkan, lǐmiàn yǒu rèqì!',
          vi: 'Cẩn thận! Ta vào trước xem sao, bên trong vẫn còn hơi nóng!',
          bubbleAnchor: { left: 5, top: 12, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p4-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Soi đèn kiểm tra các rương gỗ trống rỗng và lò than còn đỏ lửa',
          hanzi: '银箱刚被搬空，炭火还是热的，他们跑不远！',
          pinyin: 'Yínxiāng gāng bèi bānkōng, tànhuǒ háishì rè de, tāmen pǎo bù yuǎn!',
          vi: 'Rương bạc vừa bị chuyển trống, than lửa vẫn còn nóng, chúng chạy chưa xa đâu!',
          bubbleAnchor: { left: 6, top: 68, maxWidth: 30, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p4-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Nhìn theo vệt chân tuyết lộn xộn kéo từ bên trong kho ra thẳng ngoài cửa',
          hanzi: '门外有人影！好像是熟人来了！',
          pinyin: 'Ménwài yǒu rényǐng! Hǎoxiàng shì shúrén lái le!',
          vi: 'Ngoài cửa có bóng người! Hình như là người quen tới rồi!',
          bubbleAnchor: { left: 78, top: 47, maxWidth: 17, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h8_c5',
      title: 'Cảnh 5: Tào Mạnh Linh Giao Sổ Thuyền & Chỉ Dấu Bánh Xe Mới',
      image: '/assets/aistudio/H_i_8_c_nh_5_003f5f94.webp',
      frameStyle: 'Khung thoi trao sổ thuyền dưới đèn lồng · Tào Mạnh Linh chỉ đường truy kích',
      narration:
        'Từ bóng tường tuyết ngoài kho mật, Tào Mạnh Linh vội vã bước ra dâng bản danh sách thuyền bè vận chuyển bạc lậu cho Lý Triêu Tu và Bùi Chiêu Ly. Hắn chỉ thẳng vào hai vệt bánh xe mới tinh kéo dài trên tuyết: bọn chúng vừa đẩy toàn bộ rương bạc xuống bến thuyền kênh đào!',
      vocabFocus: ['外', '路', '近'],
      panels: [
        {
          panelId: 'h2-h8-p5-1',
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Kính cẩn hai tay dâng tờ danh sách thuyền chở bạc cho Lý Triêu Tu trong đêm tuyết',
          hanzi: '大人，这是运银船单，小的全都带来了！',
          pinyin: 'Dàrén, zhè shì yùnyín chuándān, xiǎode quándōu dàilái le!',
          vi: 'Đại nhân, đây là danh sách thuyền chở bạc, tiểu nhân đều mang cả tới rồi!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 28, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h8-p5-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Bình tĩnh quan sát tờ danh sách thuyền và thái độ vội vã của Tào Mạnh Linh',
          hanzi: '上面写着船号和停靠的码头！',
          pinyin: 'Shàngmiàn xiězhe chuánhào hé tíngkào de mǎtóu!',
          vi: 'Trên này có ghi rõ số thuyền và bến neo đậu!',
          bubbleAnchor: { left: 47, top: 6, maxWidth: 20, tail: 'bottom-left' },
        },
        {
          panelId: 'h2-h8-p5-3',
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Chỉ thẳng tay dọc hai vệt bánh xe tươi mới trên con ngõ tuyết trắng',
          hanzi: '大人快看！外面的车辙很新，他们刚把银箱运到码头！',
          pinyin: 'Dàrén kuài kàn! Wàimiàn de chēzhé hěn xīn, tāmen gāng bǎ yínxiāng yùndào mǎtóu!',
          vi: 'Đại nhân mau nhìn! Vết bánh xe bên ngoài còn rất mới, chúng vừa chuyển rương bạc ra bến thuyền!',
          bubbleAnchor: { left: 23, top: 56, maxWidth: 26, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h8_c6',
      title: 'Cảnh 6: Theo Vệt Bánh Xe Trên Tuyết — Tiến Thẳng Bến Kênh Tây Thị',
      image: '/assets/aistudio/H_i_8_c_nh_6_afedefec.webp',
      frameStyle: 'Khung tròn vệt bánh xe tuyết trắng & Toàn cảnh bến kênh rực đèn · Mở lối Hồi 9',
      narration:
        'Dưới ánh đèn lồng vàng ấm, hai vệt bánh xe song song in hằn trên nền tuyết trắng kéo dài thẳng tắp về phía bến thuyền kênh đào đang lấp lánh ánh lửa. Cả nhóm lập tức đuổi gấp trong màn tuyết đêm — cuộc truy kích đường bạc thủy lộ ở Hồi 9 chính thức khai màn!',
      vocabFocus: ['离', '近', '路', '下雪'],
      panels: [
        {
          panelId: 'h2-h8-p6-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ đèn lồng chỉ thẳng về hướng vệt bánh xe mới tinh trên nền tuyết',
          hanzi: '车辙一路往河边去，就在前面！',
          pinyin: 'Chēzhé yílù wǎng hébiān qù, jiù zài qiánmiàn!',
          vi: 'Vết bánh xe kéo thẳng ra bờ kênh, ở ngay phía trước!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Xách đèn lồng dẫn đầu sải bước nhanh dọc con đường tuyết ven bờ kênh',
          hanzi: '码头离这里很近，我们顺着这条路快追！',
          pinyin: 'Mǎtóu lí zhèlǐ hěn jìn, wǒmen shùn zhe zhè tiáo lù kuài zhuī!',
          vi: 'Bến thuyền cách đây rất gần, chúng ta men theo con đường này đuổi gấp!',
          bubbleAnchor: { left: 6, top: 75, maxWidth: 29, tail: 'right' },
        },
        {
          panelId: 'h2-h8-p6-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Cưỡi chiến mã tiến sát sau Lý Triêu Tu, ánh mắt khóa chặt các thuyền đen ngoài bến',
          hanzi: '前面运河码头的船还没开，今晚一定拦住他们！',
          pinyin: 'Qiánmiàn yùnhé mǎtóu de chuán hái méi kāi, jīnwǎn yídìng lánzhù tāmen!',
          vi: 'Thuyền ở bến kênh đào phía trước vẫn chưa nhổ neo, đêm nay nhất định chặn được chúng!',
          bubbleAnchor: { left: 68, top: 53, maxWidth: 26, tail: 'left' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách HSK 2 · Hồi 8: Chọn câu tiếng Trung chuẩn 100% cấu trúc khoảng cách A 离 B và phương vị chỉ đường để nói "Kho mật cách cửa Tây không xa; bên cạnh cây lớn có hai con đường, bên phải dẫn vào kho mật!":',
    options: [
      '密仓离西门不远；大树旁边有两条路，右边进密仓！',
      '密仓在西门不远；旁边大树有两条路，右边进密仓！',
      '密仓比西门不远；大树旁边有两条路，进右边密仓！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Diễn tả khoảng cách giữa hai địa điểm A và B chuẩn HSK 2 BẮT BUỘC dùng 离 (密仓离西门不远), không dùng 在 hay 比!',
      'Gợi ý 2: Phương vị từ 旁边 luôn đứng SAU danh từ mốc (大树旁边 — bên cạnh cây lớn), không đảo ra phía trước!',
    ],
    successLine:
      'Xuất sắc! Bạn đã nắm chắc cấu trúc vàng A 离 B 很近/不远 cùng bộ phương vị chỉ đường HSK 2 và truy sát dấu bánh xe tới tận bến kênh Tây Thị (+20 Danh vọng HSK 2)!',
  },
};

export function getHsk2Hoi8DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI8_EXTENDED.storyPages.flatMap((page) => page.panels);
}
