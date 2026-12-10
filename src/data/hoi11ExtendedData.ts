import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 11 / 12 (QUYỂN HẠ HSK 1 — 6 CẢNH): MẬT HỘI DƯỚI ÁNH ĐÈN LỒNG, MỘ DUNG SƯƠNG & PHÁ ÁN HỒ HỒNG NHUNG
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 10 ("明天第十一回我们定要查个水落石出！"):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1: Quá khứ 了 / 没, hỏi nguyên nhân 怎么 / 怎么样, phương vị 桌子 / 椅子 / 上 / 下, sổ ngân lượng 本 / 钱 & mua sắm lễ hội 水果 / 苹果 / 杯子.
 * - Màn xuất hiện hào sảng của vị Hồng Nhan thứ 5: Nữ tướng quân Mộ Dung Sương + màn lật kèo bất ngờ của Hồ Hồng Nhung & lệnh tuyên triệu thăng phẩm!
 */
export const HSK1_HOI11_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-11',
  number: 11,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 11: Mật Hội Đèn Lồng, Mộ Dung Sương & Phá Án Sen Đỏ',
  theme: 'Quyển Hạ (Hồi 11/12) · Quá khứ 了 / 没, Phương vị 桌子 / 椅子 / 上 / 下 & Hỏi 怎么 / 怎么样',
  sceneTheme: 'scene-lantern',
  sceneLabel: 'Đình Đèn Lồng & Chợ Đêm Trường An · 6 Cảnh',
  setting: 'Đình Đèn Lồng đêm mật hội, bàn đối chất ngân lượng, sân phủ bắt hung thủ & phố đèn lồng rực sáng đón Giao Thừa',
  summary:
    'Đêm hội đèn lồng, Lý Triêu Tu cùng Bùi Chiêu Ly tới tiểu đình đối chất Hồ Hồng Nhung thì nữ hiệp Mộ Dung Sương bất ngờ phi thân bảo vệ! Tại bàn đối chất, họ tìm thấy quyển sổ ngân lượng trên bàn (桌子上) và mật quyển giấu dưới gầm bàn (桌子下), vạch trần kẻ tham quan thật sự trốn sau rèm — hóa ra Hồ Hồng Nhung không hề lấy tiền (我没拿钱) mà âm thầm điều tra! Ngụy Đồng Trọng dẫn quân bắt gọn hung thủ, cả nhóm dạo phố đèn lồng ăn mừng và nhận chiếu chỉ thăng phẩm đêm Giao Thừa!',
  npcs: ['Mộ Dung Sương', 'Hồ Hồng Nhung', 'Bùi Chiêu Ly', 'Ngụy Đồng Trọng', 'Tô Minh Nguyệt', 'Diệp Thanh Dao'],

  vocab12: [
    { hanzi: '喂', pinyin: 'wèi', meaning: 'Này! Alo!', tip: 'Tiếng gọi chú ý hoặc mở đầu khi liên lạc: 喂！别动！' },
    { hanzi: '怎么', pinyin: 'zěnme', meaning: 'Sao lại, bằng cách nào', tip: 'Đặt trước động từ hỏi nguyên nhân hoặc phương thức.' },
    { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'Thế nào, ra sao', tip: 'Hỏi cảm nhận hoặc xin ý kiến: 这个办法怎么样？' },
    { hanzi: '没', pinyin: 'méi', meaning: 'Không, chưa (quá khứ)', tip: 'Phủ định việc đã xảy ra: 我没拿钱！(tuyệt đối không dùng 不拿了).' },
    { hanzi: '了', pinyin: 'le', meaning: 'Rồi (hoàn thành)', tip: 'Đặt sau động từ/cuối câu chỉ sự việc đã hoàn thành: 查清了！' },
    { hanzi: '做', pinyin: 'zuò', meaning: 'Làm, thực hiện', tip: '你们在做什么？/ 我没做那件事！' },
    { hanzi: '上', pinyin: 'shàng', meaning: 'Trên, phía trên', tip: 'Đặt SAU danh từ: 桌子上 (trên mặt bàn).' },
    { hanzi: '下', pinyin: 'xià', meaning: 'Dưới, phía dưới', tip: 'Đặt SAU danh từ: 桌子下 (dưới gầm bàn).' },
    { hanzi: '桌子', pinyin: 'zhuōzi', meaning: 'Cái bàn', tip: '桌子上有一本账本 (Trên bàn có một quyển sổ).' },
    { hanzi: '椅子', pinyin: 'yǐzi', meaning: 'Cái ghế', tip: '她坐在椅子上喝茶 (Nàng ngồi trên ghế uống trà).' },
    { hanzi: '本', pinyin: 'běn', meaning: 'Quyển, cuốn', tip: 'Lượng từ cho sách/sổ: 这本账本 (quyển sổ sách này).' },
    { hanzi: '钱', pinyin: 'qián', meaning: 'Tiền bạc, ngân lượng', tip: '我没拿一分钱！(Ta không lấy một đồng tiền nào!).' },
  ],

  masterWords: getHsk1WordsForHoi12(11),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[11],

  grammar: [
    {
      title: '1. Hoàn thành quá khứ với 了 và phủ định tuyệt đối bằng 没 (KHÔNG dùng 了)',
      formula: 'Khẳng định: Chủ ngữ + Động từ + 了 + Tân ngữ  |  Phủ định: Chủ ngữ + 没(有) + Động từ',
      note: 'VD: 我找到了！(Ta tìm thấy rồi!) ↔ 我没拿钱！(Ta không lấy tiền — bỏ chữ 了 khi đã có 没!).',
    },
    {
      title: '2. Phân biệt 怎么 (trước Động từ) vs 怎么样 (cuối câu) & Phương vị từ 上 / 下',
      formula: '怎么 + Động từ (làm thế nào / sao lại?)  |  ……怎么样？ (thế nào?)  |  Danh từ + 上 / 下',
      note: 'Trong tiếng Trung, phương vị từ luôn đứng SAU danh từ: 桌子上 (trên bàn), 桌子下 (dưới bàn).',
    },
  ],

  grammarSamples: [
    { hanzi: '喂！你怎么在这里？你们在做什么？', vi: 'Này! Sao ngươi lại ở đây? Các ngươi đang làm gì vậy?' },
    { hanzi: '桌子上有一本账本，桌子下有密卷！', vi: 'Trên bàn có một quyển sổ sách, dưới gầm bàn có cuộn mật thư!' },
    { hanzi: '我没拿那笔钱，真正的坏人已经被抓住了！', vi: 'Ta không lấy khoản tiền đó, kẻ gian thật sự đã bị bắt giữ rồi!' },
    { hanzi: '破案了！我们去夜市买水果庆祝怎么样？', vi: 'Phá án rồi! Chúng ta đi chợ đêm mua trái cây ăn mừng thì thế nào?' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Hồi 11 · Phủ định quá khứ 没 + Động từ & Phương vị 桌子上 / 下',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi11-canh-1',
      title: 'Cảnh 1 · Đình Đèn Lồng Mật Hội & Nữ Hiệp Mộ Dung Sương Xuất Hiện (喂 / 怎么)',
      image: '/assets/hoi11/canh-1.jpg',
      frameStyle: '3 khung đêm đèn lồng mới vẽ: Lý Triêu Tu & Bùi Chiêu Ly tiến vào đình đèn lồng, Hồ Hồng Nhung áo tím đứng điềm nhiên bên sổ đỏ, nữ hiệp Mộ Dung Sương phi thân đáp xuống lan can đá giữ chuôi kiếm bảo vệ',
      narration:
        'Đêm hội đèn lồng rực sáng trời Trường An. Lý Triêu Tu và Bùi Chiêu Ly vừa bước vào tiểu đình đã thấy Hồ Hồng Nhung áo tím đứng điềm nhiên bên cuốn sổ đóng ấn đỏ. Ngay khoảnh khắc căng thẳng, một bóng dáng anh khí bất ngờ phi thân đáp gọn xuống lan can đá: Nữ tướng quân Mộ Dung Sương tay giữ chuôi kiếm xuất hiện hộ giá!',
      vocabFocus: ['喂', '怎么', '做'],
      panels: [
        {
          panelId: '11-1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Bước vào hành lang đèn lồng bên Bùi Chiêu Ly · Cảnh giác quan sát tiểu đình',
          hanzi: '昭离你看，胡红绒怎么一个人在这里等我们？',
          pinyin: 'Zhāolí nǐ kàn, Hú Hóngróng zěnme yígè rén zài zhèlǐ děng wǒmen?',
          vi: 'Chiêu Ly nhìn kìa, sao Hồ Hồng Nhung lại đợi chúng ta một mình ở đây?',
          bubbleAnchor: { left: 27, top: 8, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '11-1-2',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Đứng thản nhiên bên bàn gỗ đặt sổ dấu đỏ · Nụ cười thâm trầm khó đoán',
          hanzi: '李录事果然来了，今晚的灯笼很亮吧？',
          pinyin: 'Lǐ lùshì guǒrán lái le, jīnwǎn de dēnglong hěn liàng ba?',
          vi: 'Lý Lục sự quả nhiên đã tới, đèn lồng đêm nay sáng lắm phải không?',
          bubbleAnchor: { left: 53, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '11-1-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Phi thân đáp xuống lan can đá giữa rừng đèn lồng đỏ · Tay giữ chuôi kiếm đầy khí phách',
          hanzi: '喂！别耍花样！李公子放心，有我慕容霜在这里护着你们！',
          pinyin: 'Wèi! Bié shuǎ huāyàng! Lǐ gōngzǐ fàngxīn, yǒu wǒ Mùróng Shuāng zài zhèlǐ hùzhe nǐmen!',
          vi: 'Này! Chớ giở trò! Lý công tử yên tâm, có Mộ Dung Sương ta ở đây bảo vệ các vị!',
          bubbleAnchor: { left: 21, top: 56, maxWidth: 33, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi11-canh-2',
      title: 'Cảnh 2 · Đối Chất Trước Bàn Đèn Lồng (桌子 / 椅子 / 上 / 下)',
      image: '/assets/hoi11/canh-2.jpg',
      frameStyle: '3 khung đình đèn lồng mới vẽ: Mộ Dung Sương chỉ thẳng về phía bàn ghế gỗ, Hồ Hồng Nhung thong thả ngồi ghế nhấp trà, toàn cảnh bàn đối chất hé lộ sổ đỏ trên bàn (桌子上) và mật quyển giấu dưới gầm bàn (桌子下)',
      narration:
        'Mộ Dung Sương bước tới chỉ rõ chiếc bàn gỗ (桌子) và hàng ghế chạm (椅子) giữa tiểu đình. Hồ Hồng Nhung vẫn thong thả ngồi nhấp chén trà như đã đoán trước mọi chuyện. Khi cả hai phía ngồi xuống đối chất, đôi mắt tinh tường của Lý Triêu Tu lập tức phát hiện trên mặt bàn (桌子上) có hộp gỗ & sổ sách, còn dưới gầm bàn (桌子下) lại giấu một cuộn mật thư!',
      vocabFocus: ['桌子', '椅子', '上', '下'],
      panels: [
        {
          panelId: '11-2-1',
          speaker: 'Mộ Dung Sương',
          pose: 'Chống hông chỉ tay dứt khoát về phía bàn gỗ giữa đình đèn lồng',
          hanzi: '说清楚！你把太医院的记录藏在桌子哪儿了？',
          pinyin: 'Shuō qīngchu! Nǐ bǎ Tàiyīyuàn de jìlù cáng zài zhuōzi nǎr le?',
          vi: 'Nói rõ đi! Ngươi giấu hồ sơ của Thái Y Viện ở chỗ nào quanh chiếc bàn?',
          bubbleAnchor: { left: 26, top: 8, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '11-2-2',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Ngồi ung dung trên ghế gỗ nâng chén trà mỉm cười bình thản',
          hanzi: '慕容将军别急，坐椅子上慢慢看吧。',
          pinyin: 'Mùróng jiāngjūn bié jí, zuò yǐzi shàng mànmàn kàn ba.',
          vi: 'Mộ Dung tướng quân chớ vội, ngồi lên ghế từ từ xem đi.',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 20, tail: 'right' },
        },
        {
          panelId: '11-2-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Quan sát sắc bén cả mặt bàn lẫn cuộn thư giấu kín dưới gầm bàn',
          hanzi: '大家看！桌子上有一本账本，桌子下还藏着密卷！',
          pinyin: 'Dàjiā kàn! Zhuōzi shàng yǒu yì běn zhàngběn, zhuōzi xià hái cángzhe mìjuàn!',
          vi: 'Mọi người nhìn kìa! Trên bàn có một quyển sổ, dưới bàn còn giấu mật quyển!',
          bubbleAnchor: { left: 37, top: 53, maxWidth: 25, tail: 'bottom-right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi11-canh-3',
      title: 'Cảnh 3 · Sổ Ngân Lượng (本 / 钱), Phủ Định Quá Khứ (没 / 做) & Chặn Hung Thủ',
      image: '/assets/hoi11/canh-3.jpg',
      frameStyle: '4 khung chéo kịch tính mới vẽ: Lý Triêu Tu mở quyển sổ ngân lượng kinh ngạc, Hồ Hồng Nhung vung tay áo phủ nhận việc lấy tiền (我没拿), Bùi Chiêu Ly đối chiếu ấn sen đỏ & túi hương, Mộ Dung Sương rút kiếm chặn tên lại dịch bỏ chạy',
      narration:
        'Mở quyển sổ sách (这本账本) ra, Lý Triêu Tu sửng sốt thấy khoản ngân lượng (钱) bị rút ruột khổng lồ! Hồ Hồng Nhung lập tức xua tay nghiêm giọng khẳng định mình không làm việc xấu cũng không lấy một đồng nào (我没做，也没拿钱). Đúng lúc Bùi Chiêu Ly đối chiếu khớp ấn sen đỏ, một tên thư lại áo xám ngoài cửa hốt hoảng bỏ chạy — liền bị lưỡi kiếm sắc bén của Mộ Dung Sương chặn đứng!',
      vocabFocus: ['本', '钱', '没', '做'],
      panels: [
        {
          panelId: '11-3-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Mở rộng trang sổ sách trên bàn · Ánh mắt bàng hoàng trước con số ngân lượng bị sửa',
          hanzi: '这本账本有问题！有人私吞了很多钱！',
          pinyin: 'Zhè běn zhàngběn yǒu wèntí! Yǒurén sītūn le hěn duō qián!',
          vi: 'Quyển sổ sách này có vấn đề! Có kẻ đã biển thủ rất nhiều tiền bạc!',
          bubbleAnchor: { left: 30, top: 7, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '11-3-2',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Nâng tay áo lụa tím lắc đầu điềm tĩnh bên khung cửa đêm',
          hanzi: '我没做那件事，也没拿一分钱！幕后另有其人！',
          pinyin: 'Wǒ méi zuò nà jiàn shì, yě méi ná yì fēn qián! Mùhòu lìng yǒu qírén!',
          vi: 'Ta không làm chuyện đó, cũng không lấy một đồng tiền nào! Sau lưng còn có kẻ khác!',
          bubbleAnchor: { left: 55, top: 7, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '11-3-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Giơ cao ấn sen đỏ đối chiếu cùng túi thảo dược · Đôi mắt tinh anh kết luận',
          hanzi: '印章和药香袋完全对上了，真正的内鬼就在门外！',
          pinyin: 'Yìnzhāng hé yàoxiāngdài wánquán duìshàng le, zhēnzhèng de nèiguǐ jiù zài ménwài!',
          vi: 'Ấn triện và túi thảo dược khớp hoàn toàn rồi, kẻ nội gián thật sự đang ở ngay ngoài cửa!',
          bubbleAnchor: { left: 26, top: 53, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '11-3-4',
          speaker: 'Mộ Dung Sương',
          pose: 'Tuốt kiếm sáng loáng đứng chắn lối cửa gỗ ngăn tên lại dịch bỏ trốn',
          hanzi: '想跑？没门儿！站住！',
          pinyin: 'Xiǎng pǎo? Méiménr! Zhànzhù!',
          vi: 'Muốn chạy sao? Không có cửa đâu! Đứng lại!',
          bubbleAnchor: { left: 48, top: 54, maxWidth: 19, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi11-canh-4',
      title: 'Cảnh 4 · Chân Tướng Đại Bạch (了), Bắt Gọn Hung Thủ & Ngọc Bội Tín Vật',
      image: '/assets/hoi11/canh-4.jpg',
      frameStyle: '3 khung phá án rực rỡ mới vẽ: Ngụy Đồng Trọng dẫn nha dịch cầm đuốc bắt gọn kẻ áo đen bên rương ấn sen đỏ, Hồ Hồng Nhung mỉm cười trao tín vật ngọc bích cho Lý Triêu Tu, Lý Triêu Tu & Mộ Dung Sương ôm quyền tương kính',
      narration:
        'Ánh đuốc bừng sáng cổng đình! Thượng cấp Ngụy Đồng Trọng nhận mật thư bồ câu liền kịp dẫn quân ập tới bắt gọn tên nội gián cùng thùng gỗ ấn sen đỏ. Hóa ra Hồ Hồng Nhung vốn âm thầm truy vết kẻ tham quan này suốt nhiều tháng — nàng mỉm cười trao lại tín vật ngọc bích cho Lý Triêu Tu, còn Mộ Dung Sương hào sảng ôm quyền kết giao tri kỷ!',
      vocabFocus: ['了', '怎么', '怎么样'],
      panels: [
        {
          panelId: '11-4-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Uy nghiêm bước qua cổng vòm rực ánh đuốc áp giải kẻ chủ mưu quỳ bên rương hàng',
          hanzi: '太好了！人赃并获，这起大案终于查清了！',
          pinyin: "Tài hǎo le! Rénzāng-bìnghuò, zhè qǐ dà'àn zhōngyú cháqīng le!",
          vi: 'Tuyệt lắm! Bắt tận tay day tận trán, vụ đại án này rốt cuộc đã tra rõ rồi!',
          bubbleAnchor: { left: 6, top: 9, maxWidth: 31, tail: 'right' },
        },
        {
          panelId: '11-4-2',
          speaker: 'Hồ Hồng Nhung',
          pose: 'Mỉm cười tán thưởng dưới ánh đèn lồng · Trao tín vật ngọc bích phát sáng cho Lý Triêu Tu',
          hanzi: '你没让我失望，这块玉佩送给你！',
          pinyin: 'Nǐ méi ràng wǒ shīwàng, zhè kuài yùpèi sònggěi nǐ!',
          vi: 'Ngươi không làm ta thất vọng, miếng ngọc bội này tặng cho ngươi!',
          bubbleAnchor: { left: 26, top: 80, maxWidth: 22, tail: 'top-left' },
        },
        {
          panelId: '11-4-3',
          speaker: 'Mộ Dung Sương',
          pose: 'Cười rạng rỡ ôm quyền hành lễ võ hiệp cùng Lý Triêu Tu dưới đèn lồng ấm',
          hanzi: '李公子真厉害！以后一起破案怎么样？',
          pinyin: "Lǐ gōngzǐ zhēn lìhai! Yǐhòu yìqǐ pò'àn zěnmeyàng?",
          vi: 'Lý công tử thật lợi hại! Sau này cùng nhau phá án thì thế nào?',
          bubbleAnchor: { left: 51, top: 52, maxWidth: 16, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi11-canh-5',
      title: 'Cảnh 5 · Dạo Chợ Đêm Đèn Lồng Ăn Mừng (买 / 水果 / 苹果 / 杯子)',
      image: '/assets/hoi11/canh-5.jpg',
      frameStyle: '3 khung chợ đêm rực rỡ mới vẽ: Thanh Loan & Tô Minh Nguyệt chọn táo đỏ lê ngọt, Diệp Thanh Dao & Bùi Chiêu Ly ngắm chén trà sứ, Lý Triêu Tu & Mộ Dung Sương cười vang dạo phố cùng mèo con & cún con',
      narration:
        'Trút bỏ mọi căng thẳng, cả nhóm hòa vào biển người rực sáng của chợ đêm đèn lồng Trường An! Thẩm Thanh Loan và Tô Minh Nguyệt ríu rít chọn mua táo đỏ (苹果) cùng trái cây tươi (水果); Diệp Thanh Dao và Bùi Chiêu Ly ghé tiệm gốm (商店) chọn chén trà sứ (杯子); còn Lý Triêu Tu và Mộ Dung Sương vừa cười nói vừa dạo bước bên chú mèo nhỏ (小猫) và cún con (小狗)!',
      vocabFocus: ['买', '水果', '苹果', '杯子'],
      panels: [
        {
          panelId: '11-5-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Nâng quả lê và táo đỏ mỉm cười vui vẻ bên Thẩm Thanh Loan tại sạp hoa quả',
          hanzi: '这家的水果和苹果都很新鲜，多买一点儿吧！',
          pinyin: 'Zhè jiā de shuǐguǒ hé píngguǒ dōu hěn xīnxiān, duō mǎi yìdiǎnr ba!',
          vi: 'Trái cây và táo ở hàng này đều rất tươi, mua nhiều một chút nhé!',
          bubbleAnchor: { left: 32, top: 7, maxWidth: 16, tail: 'left' },
        },
        {
          panelId: '11-5-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Nâng chén sứ trắng thanh nhã cùng Diệp Thanh Dao tại gian hàng thủ công',
          hanzi: '这家商店的茶杯真漂亮，给林老买几个吧！',
          pinyin: 'Zhè jiā shāngdiàn de chábēi zhēn piàoliang, gěi Lín lǎo mǎi jǐ ge ba!',
          vi: 'Chén trà ở cửa hàng này đẹp quá, mua mấy chiếc biếu Lâm lão nhé!',
          bubbleAnchor: { left: 52, top: 7, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: '11-5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Cười tươi sánh bước cùng Mộ Dung Sương giữa phố đèn lồng có mèo con & cún con chạy theo',
          hanzi: '长安的灯笼夜市真热闹，连小猫和小狗都很高兴！',
          pinyin: "Cháng'ān de dēnglong yèshì zhēn rènào, lián xiǎomāo hé xiǎogǒu dōu hěn gāoxìng!",
          vi: 'Chợ đêm đèn lồng Trường An thật náo nhiệt, đến mèo con và cún con cũng vui lây!',
          bubbleAnchor: { left: 17, top: 54, maxWidth: 34, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi11-canh-6',
      title: 'Cảnh 6 · Chiếu Chỉ Thăng Phẩm & Đêm Trời Đèn Khổng Minh Chờ Hồi Kết',
      image: '/assets/hoi11/canh-6.jpg',
      frameStyle: '3 khung điện vàng & bầu trời đèn Khổng Minh mới vẽ: Ngụy Đồng Trọng trang trọng trao cuộn chiếu chỉ vàng, Lý Triêu Tu hai tay cung kính tiếp nhận, đại cảnh thành Trường An hàng trăm đèn trời bay lên mở màn Đêm Giao Thừa Hồi 12',
      narration:
        'Trở về công đường khi trống canh vang lên, Ngụy Đồng Trọng đại nhân nở nụ cười tự hào trao cho Lý Triêu Tu cuộn chiếu chỉ vàng óng: triều đình chính thức tuyên triệu chàng dự Lễ Thăng Phẩm ngay sáng Giao Thừa! Đứng trên lầu cao cùng Mộ Dung Sương ngắm hàng trăm ngọn đèn trời bay lên giữa trời sao Trường An, Lý Triêu Tu sẵn sàng bước vào Hồi 12 Đại Kết Cục!',
      vocabFocus: ['了', '怎么样', '明天'],
      panels: [
        {
          panelId: '11-6-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Hai tay nâng cuộn chiếu chỉ vàng buộc dải lụa đỏ · Gương mặt đầy tự hào',
          hanzi: '李录事立了大功！明天除夕上午，正式为你升官！',
          pinyin: 'Lǐ lùshì lì le dàgōng! Míngtiān Chúxī shàngwǔ, zhèngshì wèi nǐ shēngguān!',
          vi: 'Lý Lục sự đã lập đại công! Sáng mai Giao Thừa sẽ chính thức làm lễ thăng quan cho ngươi!',
          bubbleAnchor: { left: 31, top: 8, maxWidth: 26, tail: 'left' },
        },
        {
          panelId: '11-6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Cung kính cúi người giơ hai tay tiếp nhận cuộn chiếu chỉ vàng rực',
          hanzi: '多谢魏大人！我一定不负所托！',
          pinyin: 'Duōxiè Wèi dàrén! Wǒ yídìng bú fù suǒtuō!',
          vi: 'Đa tạ Ngụy đại nhân! Hạ quan nhất định không phụ lòng tin cậy!',
          bubbleAnchor: { left: 61, top: 7, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: '11-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng trên lầu cao cạnh Mộ Dung Sương ngắm hàng trăm đèn trời Trường An bay lên',
          hanzi: '第十一回圆满破案了！明天第十二回除夕升官，我们不见不散！',
          pinyin: "Dì shíyī huí yuánmǎn pò'àn le! Míngtiān dì shí'èr huí Chúxī shēngguān, wǒmen bú jiàn bú sàn!",
          vi: 'Hồi 11 đã phá án viên mãn rồi! Ngày mai sang Hồi 12 Giao Thừa thăng phẩm, không gặp không về!',
          bubbleAnchor: { left: 10, top: 55, maxWidth: 40, tail: 'right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 2 & Cảnh 3 Hồi 11, chọn câu dùng chuẩn CẢ PHƯƠNG VỊ TỪ lẫn PHỦ ĐỊNH QUÁ KHỨ trong HSK 1:',
    options: [
      '桌子上有一本账本，我没拿那笔钱！',
      '上桌子有一本账本，我没拿了那笔钱！',
      '桌子上有一本账本，我不拿那笔钱了昨天！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Phương vị từ 上/下 luôn đặt SAU danh từ → 桌子上 (không nói 上桌子).',
      'Gợi ý 2: Phủ định việc đã xảy ra dùng 没 + Động từ và bỏ 了 → 我没拿 (không nói 我没拿了).',
    ],
    successLine:
      'Xuất sắc phá án Hồi 11/12 (138/150 từ HSK 1)! Kết giao Nữ tướng quân Mộ Dung Sương và nhận chiếu chỉ thăng phẩm bước vào Đại Kết Cục Hồi 12 (+15 Danh vọng).',
  },
};

export function getHoi11DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI11_EXTENDED.storyPages.flatMap((page) => page.panels);
}
