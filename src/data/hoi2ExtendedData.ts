import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 2 / 12 (QUYỂN THƯỢNG HSK 1 — 6 CẢNH): XÁC NHẬN THÂN PHẬN, TÌ NỮ LÂM TÚ ANH & CHIẾC TRÂM GỖ
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 1 ngay tại bàn trà Cửa Tây:
 * - Trương Phương Hà hỏi thăm thân phận (你们是长安人吗？ / 我不是长安人)
 * - Tì nữ 9 tuổi Lâm Tú Anh chạy vào trao chiếc trâm gỗ chạm chim hạc & chỉ đường tới Thư phòng Lâm gia
 * - Chia tay quán trà bước vào ngõ nắng hướng tới Hồi 3 (Thư phòng Lâm gia).
 */
export const HSK1_HOI2_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-2',
  number: 2,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 2: Xác Nhận Thân Phận, Lâm Tú Anh & Chiếc Trâm Gỗ',
  theme: 'Quyển Thượng (Hồi 2/12) · Phủ định 不是, câu hỏi 谁/哪里 & nhận manh mối trâm gỗ',
  sceneTheme: 'scene-teahouse',
  sceneLabel: 'Quán trà Cửa Tây & Ngõ đá tới Thư phòng · 6 Cảnh',
  setting: 'Bàn trà trong quán Cửa Tây và con phố đá nắng sớm dẫn sang Thư phòng Lâm gia',
  summary:
    'Tiếp nối ngay cuộc trò chuyện tại quán trà Cửa Tây, Lý Triêu Tu đáp lại lời hỏi thăm của Trương Phương Hà bằng mẫu câu 不是 và giới thiệu Thẩm Thanh Loan là bằng hữu. Đúng lúc bé gái 9 tuổi Lâm Tú Anh chạy vào trao chiếc trâm gỗ chạm hạc do một vị khách nữ gửi lại và tình nguyện dẫn đường tới Thư phòng Lâm gia.',
  npcs: ['Thẩm Thanh Loan', 'Trương Phương Hà', 'Lâm Tú Anh'],

  vocab12: [
    { hanzi: '是', pinyin: 'shì', meaning: 'Là', tip: 'Khẳng định danh tính: 她是我的朋友.' },
    { hanzi: '不是', pinyin: 'bú shì', meaning: 'Không phải', tip: 'Phủ định của 是: 我不是长安人.' },
    { hanzi: '吗', pinyin: 'ma', meaning: 'Phải không?', tip: 'Thêm cuối câu trần thuật: 你们是长安人吗？' },
    { hanzi: '的', pinyin: 'de', meaning: 'Của', tip: 'Biểu thị sở hữu/quan hệ: 我的朋友.' },
    { hanzi: '朋友', pinyin: 'péngyou', meaning: 'Bạn bè, bằng hữu', tip: '她是我的朋友，沈清鸾.' },
    { hanzi: '谁', pinyin: 'shéi', meaning: 'Ai', tip: 'Hỏi người: 你是谁？那个客人是谁？' },
    { hanzi: '什么', pinyin: 'shénme', meaning: 'Cái gì', tip: '这是什么？ (Đây là cái gì?).' },
    { hanzi: '有', pinyin: 'yǒu', meaning: 'Có', tip: '我有东西要给您 (Muội có đồ vật cần đưa cho ngài).' },
    { hanzi: '知道', pinyin: 'zhīdào', meaning: 'Biết, hay biết', tip: '您到书房就知道她是谁了！' },
    { hanzi: '在', pinyin: 'zài', meaning: 'Ở, tại', tip: '书房在哪里？ — 书房在那边.' },
    { hanzi: '哪里', pinyin: 'nǎlǐ', meaning: 'Ở đâu', tip: '她现在在哪里？ (Bây giờ vị ấy ở đâu?).' },
    { hanzi: '再见', pinyin: 'zàijiàn', meaning: 'Tạm biệt', tip: '再见，张大哥！ (Tạm biệt Trương đại ca!).' },
  ],

  masterWords: getHsk1WordsForHoi12(2),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[2],

  grammar: [
    {
      title: '1. Định danh & phủ định thân phận (A 是 B | A 不是 B | A 是 B 吗？)',
      formula: '你们是长安人吗？  →  我不是长安人。她是我的朋友。',
      note: 'Chữ 不 đứng trước thanh 4 (是 shì) biến điệu đọc thành bú shì.',
    },
    {
      title: '2. Câu hỏi với từ nghi vấn (谁 / 什么 / 哪里) & định vị 在',
      formula: '那个客人是谁？  |  这是什么？  |  书房在哪里？ → 书房在那边，很近！',
      note: 'Câu đã có 谁 / 什么 / 哪里 thì KHÔNG thêm 吗 ở cuối câu.',
    },
  ],

  grammarSamples: [
    { hanzi: '你们是长安人吗？— 我不是长安人。', vi: 'Các vị là người Trường An phải không? — Ta không phải người Trường An.' },
    { hanzi: '她是我的朋友，沈清鸾。', vi: 'Nàng là bằng hữu của ta, Thẩm Thanh Loan.' },
    { hanzi: '那个客人是谁？她现在在哪里？', vi: 'Vị khách đó là ai? Bây giờ vị ấy ở đâu?' },
    { hanzi: '书房在那边，很近！再见，张大哥！', vi: 'Thư phòng ở đằng kia, rất gần! Tạm biệt Trương đại ca!' },
  ],

  grammarScenePage: 1,
  challengeFormulaLabel: 'Thử Thách Hồi 2 (Cảnh 4–5) · 不是 | 谁 | 在哪里',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi2-canh-1',
      title: 'Cảnh 1 · Xác Nhận Thân Phận Người Phương Xa & Bằng Hữu',
      image: '/assets/hoi1/v3-canh-8.jpg',
      frameStyle: '3 khung bất đối xứng: Trương đại ca hỏi tò mò, cận cảnh phong thái Hoàng tử, giới thiệu bạn đồng hành',
      narration:
        'Nghe giọng nói khác lạ, Trương Phương Hà tò mò hỏi hai vị có phải người Trường An không. Lý Triêu Tu điềm đạm đáp mình không phải người Trường An mà từ phương xa tới, rồi trang trọng giới thiệu Thẩm Thanh Loan là bằng hữu đồng hành.',
      vocabFocus: ['是', '不是', '吗', '朋友'],
      panels: [
        {
          panelId: '2-1-1',
          speaker: 'Trương Phương Hà',
          pose: 'Nghiêng người bên bàn trà · Tò mò hỏi thăm',
          hanzi: '你们是长安人吗？',
          pinyin: "Nǐmen shì Cháng'ān rén ma?",
          vi: 'Các vị là người Trường An phải không?',
          bubbleAnchor: { left: 29, top: 8, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '2-1-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Ánh mắt sâu lắng · Phong thái hoàng tử điềm đạm',
          hanzi: '我不是长安人，我从很远的地方来。',
          pinyin: "Wǒ bú shì Cháng'ān rén, wǒ cóng hěn yuǎn de dìfang lái.",
          vi: 'Ta không phải người Trường An, ta từ nơi rất xa tới.',
          bubbleAnchor: { left: 72, top: 15, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '2-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đưa tay giới thiệu Thẩm Thanh Loan bên bàn trà',
          hanzi: '她是我的朋友，沈清鸾。',
          pinyin: 'Tā shì wǒ de péngyou, Shěn Qīngluán.',
          vi: 'Nàng là bằng hữu của ta, Thẩm Thanh Loan.',
          bubbleAnchor: { left: 42, top: 53, maxWidth: 21, tail: 'left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi2-canh-2',
      title: 'Cảnh 2 · Tì Nữ Đưa Tin Lâm Tú Anh (9 Tuổi) Xuất Hiện',
      image: '/assets/hoi1/canh-8.jpg',
      frameStyle: '4 khung bất đối xứng: bé Tú Anh chạy vào quán, cúi chào tìm người, Lý Triêu Tu giơ tay đáp lời',
      narration:
        'Bất ngờ, bé gái 9 tuổi Lâm Tú Anh buộc tóc hai búi lanh lợi chạy vào quán trà, tay ôm bọc vải nhỏ và lớn tiếng hỏi thăm xem vị nào là Lý công tử. Lý Triêu Tu dịu dàng giơ tay đáp lời và hỏi danh tính cô bé.',
      vocabFocus: ['谁', '是', '有'],
      panels: [
        {
          panelId: '2-2-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Chạy nhanh vào quán trà · Cúi chào tìm người',
          hanzi: '大家好！请问，哪位是李公子？',
          pinyin: 'Dàjiā hǎo! Qǐngwèn, nǎ wèi shì Lǐ gōngzǐ?',
          vi: 'Chào mọi người! Xin hỏi, vị nào là Lý công tử?',
          bubbleAnchor: { left: 53, top: 10, maxWidth: 22, tail: 'bottom-left' },
        },
        {
          panelId: '2-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ tay đáp lời · Ánh mắt dịu dàng',
          hanzi: '我就是。小妹妹，你是谁？',
          pinyin: 'Wǒ jiù shì. Xiǎo mèimei, nǐ shì shéi?',
          vi: 'Chính là ta. Tiểu muội muội, muội là ai?',
          bubbleAnchor: { left: 21, top: 68, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: '2-2-3',
          speaker: 'Lâm Tú Anh',
          pose: 'Hai tay trao bọc vải nhỏ trước bàn trà',
          hanzi: '我叫林秀英！我有东西要给您。',
          pinyin: 'Wǒ jiào Lín Xiùyīng! Wǒ yǒu dōngxi yào gěi nín.',
          vi: 'Muội tên là Lâm Tú Anh! Muội có đồ vật cần đưa cho ngài.',
          bubbleAnchor: { left: 54, top: 53, maxWidth: 22, tail: 'left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi2-canh-3',
      title: 'Cảnh 3 · Báo Tin Vị Khách Ở Thư Phòng Lâm Gia & Trao Trâm Gỗ',
      image: '/assets/hoi1/v2-canh-5.jpg',
      frameStyle: '3 khung bất đối xứng: Lâm Tú Anh báo tin, Lý Triêu Tu kinh ngạc, mở bọc vải lộ chiếc trâm gỗ',
      narration:
        'Lâm Tú Anh nói rõ món đồ này do một vị khách ở thư phòng Lâm gia dặn mang gửi tận tay Lý công tử. Mở bọc vải trên bàn gỗ, một chiếc trâm gỗ chạm chim hạc tinh xảo hiện ra trước ánh mắt ngạc nhiên của hai người.',
      vocabFocus: ['的', '什么', '是'],
      panels: [
        {
          panelId: '2-3-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Báo tin rõ ràng về vị khách tại thư phòng',
          hanzi: '这是林家书房的一位客人留下的。',
          pinyin: 'Zhè shì Línjiā shūfáng de yí wèi kèrén liúxià de.',
          vi: 'Đây là do một vị khách ở thư phòng Lâm gia để lại.',
          bubbleAnchor: { left: 10, top: 28, maxWidth: 28, tail: 'bottom' },
        },
        {
          panelId: '2-3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nghiêng người chăm chú · Hỏi về món vật tín',
          hanzi: '我就是李兆修。这是什么？',
          pinyin: 'Wǒ jiù shì Lǐ Zhàoxiū. Zhè shì shénme?',
          vi: 'Ta chính là Lý Triêu Tu. Đây là cái gì?',
          bubbleAnchor: { left: 65, top: 8, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '2-3-3',
          speaker: 'Lâm Tú Anh',
          pose: 'Đặt chiếc trâm gỗ chạm hạc lên bàn trà',
          hanzi: '这是一支木簪，留给您的！',
          pinyin: 'Zhè shì yì zhī mùzān, liú gěi nín de!',
          vi: 'Đây là một chiếc trâm gỗ, để lại cho ngài!',
          bubbleAnchor: { left: 47, top: 56, maxWidth: 27, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi2-canh-4',
      title: 'Cảnh 4 · Chiếc Trâm Gỗ & Manh Mối Vị Khách Nữ (她)',
      image: '/assets/hoi1/canh-10.jpg',
      frameStyle: '3 khung đặc tả: bàn tay đặt trâm gỗ chạm chim hạc, Thẩm Thanh Loan xem kỹ hoa văn, Lý Triêu Tu suy tư',
      narration:
        'Bàn tay nhỏ đặt chiếc trâm gỗ chạm chim hạc lên mặt bàn. Lâm Tú Anh truyền lại lời nhắn: cứ tới thư phòng sẽ biết vị khách nữ ấy là ai; Thẩm Thanh Loan xem kỹ hoa văn tinh xảo còn Lý Triêu Tu nhíu mày hỏi tung tích nàng.',
      vocabFocus: ['知道', '谁', '在', '哪里'],
      panels: [
        {
          panelId: '2-4-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Đặt trâm gỗ lên bàn · Truyền lại lời nhắn',
          hanzi: '她说，您到书房就知道她是谁了！',
          pinyin: 'Tā shuō, nín dào shūfáng jiù zhīdào tā shì shéi le!',
          vi: 'Vị ấy nói, ngài tới thư phòng liền sẽ biết vị ấy là ai!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 29, tail: 'bottom-left' },
        },
        {
          panelId: '2-4-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cầm trâm gỗ quan sát kỹ nét chạm khắc',
          hanzi: '这支木簪的花纹很特别！',
          pinyin: 'Zhè zhī mùzān de huāwén hěn tèbié!',
          vi: 'Hoa văn trên chiếc trâm gỗ này rất đặc biệt!',
          bubbleAnchor: { left: 28, top: 47, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '2-4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhíu mày suy tư · Hỏi dò tung tích vị khách',
          hanzi: '那个客人是谁？她现在在哪里？',
          pinyin: 'Nàge kèrén shì shéi? Tā xiànzài zài nǎlǐ?',
          vi: 'Vị khách đó là ai? Bây giờ vị ấy ở đâu?',
          bubbleAnchor: { left: 53, top: 47, maxWidth: 21, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi2-canh-5',
      title: 'Cảnh 5 · Hỏi Đường Tới Thư Phòng Lâm Gia',
      image: '/assets/hoi1/v2-canh-6.jpg',
      frameStyle: '3 khung bất đối xứng: Thẩm Thanh Loan hỏi đường, Lâm Tú Anh chỉ ngõ đá nắng sớm, chuẩn bị rời quán',
      narration:
        'Thẩm Thanh Loan hỏi ngay đường tới thư phòng Lâm gia; bé Lâm Tú Anh hào hứng chỉ sang con ngõ đá ngay đằng kia và tình nguyện dẫn đường. Lý Triêu Tu cất trâm gỗ vào tay áo, cảm ơn cô bé rồi đứng dậy xuất phát.',
      vocabFocus: ['哪里', '在', '是'],
      panels: [
        {
          panelId: '2-5-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Chống cằm suy tư · Hỏi đường tới thư phòng',
          hanzi: '秀英，书房在哪里？',
          pinyin: 'Xiùyīng, shūfáng zài nǎlǐ?',
          vi: 'Tú Anh, thư phòng ở đâu?',
          bubbleAnchor: { left: 14, top: 6, maxWidth: 21, tail: 'bottom-left' },
        },
        {
          panelId: '2-5-2',
          speaker: 'Lâm Tú Anh',
          pose: 'Chỉ tay ra ngõ đá nắng sớm · Đề nghị dẫn đường',
          hanzi: '书房在那边，很近！我带你们去吧！',
          pinyin: 'Shūfáng zài nàbiān, hěn jìn! Wǒ dài nǐmen qù ba!',
          vi: 'Thư phòng ở đằng kia, rất gần! Để muội dẫn hai vị đi nhé!',
          bubbleAnchor: { left: 53, top: 12, maxWidth: 25, tail: 'right' },
        },
        {
          panelId: '2-5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Cất trâm gỗ · Cảm ơn cô bé lanh lợi',
          hanzi: '对，我是李兆修。谢谢你，秀英！',
          pinyin: 'Duì, wǒ shì Lǐ Zhàoxiū. Xièxie nǐ, Xiùyīng!',
          vi: 'Đúng vậy, ta là Lý Triêu Tu. Cảm ơn muội, Tú Anh!',
          bubbleAnchor: { left: 55, top: 53, maxWidth: 24, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi2-canh-6',
      title: 'Cảnh 6 · Tạm Biệt Quán Trà — Lên Đường Tới Thư Phòng Lâm Gia',
      image: '/assets/hoi1/canh-12.jpg',
      frameStyle: '3 khung khép hồi: khung dọc Trương đại ca vẫy tiễn, Lý Triêu Tu chào lại, ba người bước vào nắng sớm Trường An',
      narration:
        'Trước cửa quán trà Cửa Tây, Trương Phương Hà cao lớn vẫy tay tiễn khách nồng hậu và hẹn lần sau ghé lại. Lý Triêu Tu quay đầu vẫy chào Trương đại ca rồi cùng Thẩm Thanh Loan và bé Lâm Tú Anh rảo bước hướng về thư phòng Lâm gia, mở sang Hồi 3!',
      vocabFocus: ['再见', '在', '朋友'],
      panels: [
        {
          panelId: '2-6-1',
          speaker: 'Trương Phương Hà',
          pose: 'Đứng trước cửa quán · Vẫy tay tiễn khách',
          hanzi: '两位慢走，欢迎再来！',
          pinyin: 'Liǎng wèi màn zǒu, huānyíng zài lái!',
          vi: 'Hai vị đi thong thả, hoan nghênh lần sau lại tới!',
          bubbleAnchor: { left: 9, top: 8, maxWidth: 24, tail: 'bottom-right' },
        },
        {
          panelId: '2-6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Quay đầu giơ tay vẫy chào Trương đại ca',
          hanzi: '再见，张大哥！清鸾，秀英，我们走吧！',
          pinyin: 'Zàijiàn, Zhāng dàgē! Qīngluán, Xiùyīng, wǒmen zǒu ba!',
          vi: 'Tạm biệt Trương đại ca! Thanh Loan, Tú Anh, chúng ta đi thôi!',
          bubbleAnchor: { left: 40, top: 7, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '2-6-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Bước đi cùng Lý Triêu Tu & bé Tú Anh dưới nắng sớm',
          hanzi: '张大哥再见！我们去林家书房吧！',
          pinyin: 'Zhāng dàgē zàijiàn! Wǒmen qù Línjiā shūfáng ba!',
          vi: 'Tạm biệt Trương đại ca! Chúng ta tới thư phòng Lâm gia thôi!',
          bubbleAnchor: { left: 41, top: 46, maxWidth: 25, tail: 'right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Nghe tin về vị khách bí ẩn để lại chiếc trâm gỗ (Cảnh 4), Lý Triêu Tu muốn hỏi: “Vị khách đó là ai? Bây giờ vị ấy ở đâu?” — chọn câu chuẩn HSK 1:',
    options: [
      '那个客人是谁？她现在在哪里？',
      '那个客人是谁吗？她现在在什么？',
      '那个客人不是谁？她哪里现在？',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Câu đã có đại từ nghi vấn 谁 (ai) và 哪里 (ở đâu) thì không thêm 吗 ở cuối câu.',
      'Gợi ý 2: Trật tự chuẩn vị trí là: Chủ ngữ (她) + Thời gian (现在) + 在 + 哪里？',
    ],
    successLine:
      'Hoàn thành Hồi 2/12 (Quyển Thượng HSK 1)! Theo chân Lâm Tú Anh bước vào Hồi 3: Thư Phòng Lâm Gia & Chiếc Hộp Đáy Kép (+15 Danh vọng).',
  },
};

export function getHoi2DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI2_EXTENDED.storyPages.flatMap((page) => page.panels);
}
