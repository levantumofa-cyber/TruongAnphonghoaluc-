import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 4 / 12 (QUYỂN THƯỢNG HSK 1 — 6 CẢNH): GIA ĐÌNH LÂM GIA, THƯ PHÁP, 5 CỔ THƯ & LỜI HẸN TÂY THỊ
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 3 ngay trong thư phòng Lâm gia:
 * - 5 trang truyện cổ phong mới vẽ v3-canh-7..11.jpg + Cảnh 6 chia tay mở sang Hồi 5
 * - Trọng tâm HSK 1: gia đình 5 người (家/口/岁), khả năng viết chữ Hán (会), đếm số (五本书), giờ giấc & trật tự thời gian 明天上午九点.
 */
export const HSK1_HOI4_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-4',
  number: 4,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 4: Gia Đình Lâm Gia, 5 Cổ Thư & Lời Hẹn Tây Thị',
  theme: 'Quyển Thượng (Hồi 4/12) · Gia đình, tuổi (岁), kỹ năng (会), số đếm & giờ giấc',
  sceneTheme: 'scene-archive',
  sceneLabel: 'Thư phòng Lâm gia & Hiên nắng Trường An · 6 Cảnh',
  setting: 'Kệ sách thư phòng, bàn thư pháp cổ, sân nhật quỹ & đại lộ Trường An hướng về Tây Thị',
  summary:
    'Tiểu đệ 7 tuổi Lâm Tuấn Minh ló đầu sau kệ sách mở ra câu chuyện gia đình 5 người ấm áp; Bùi Chiêu Ly thử tài viết chữ Hán (会) của Lý Triêu Tu, phát hiện tờ mật thư kẹp trong 5 cuốn cổ thư đã biến mất. Sau giờ bánh hoa quế bên nhật quỹ, cả nhóm trải bản đồ Trường An hẹn 9 giờ sáng mai tới Tây Thị điều tra!',
  npcs: ['Thẩm Thanh Loan', 'Bùi Chiêu Ly', 'Lâm An Nhược', 'Lâm Tú Anh', 'Lâm Tuấn Minh'],

  vocab12: [
    { hanzi: '家', pinyin: 'jiā', meaning: 'Nhà, gia đình', tip: '我家有五口人 (Nhà muội có 5 người).' },
    { hanzi: '岁', pinyin: 'suì', meaning: 'Tuổi', tip: '我今年七岁！ (Năm nay đệ bảy tuổi!).' },
    { hanzi: '会', pinyin: 'huì', meaning: 'Biết (do học tập)', tip: '你会写汉字吗？ — 我会写一点儿汉字.' },
    { hanzi: '写', pinyin: 'xiě', meaning: 'Viết', tip: '写汉字 (viết chữ Hán).' },
    { hanzi: '汉字', pinyin: 'Hànzì', meaning: 'Chữ Hán', tip: '会写一点儿汉字 (biết viết một chút chữ Hán).' },
    { hanzi: '五', pinyin: 'wǔ', meaning: 'Số 5', tip: '桌子上有五本书 (Trên bàn có năm quyển sách).' },
    { hanzi: '看见', pinyin: 'kànjiàn', meaning: 'Nhìn thấy', tip: '你看见了吗？ — 我没有看见.' },
    { hanzi: '现在', pinyin: 'xiànzài', meaning: 'Bây giờ', tip: '请问，现在几点了？ (Xin hỏi bây giờ mấy giờ rồi?).' },
    { hanzi: '点', pinyin: 'diǎn', meaning: 'Giờ (trên đồng hồ)', tip: '现在上午十点了 (Bây giờ 10 giờ sáng rồi).' },
    { hanzi: '想', pinyin: 'xiǎng', meaning: 'Muốn', tip: '我想喝热茶，也想去西市！' },
    { hanzi: '明天', pinyin: 'míngtiān', meaning: 'Ngày mai', tip: '明天上午九点，我们去西市，好吗？' },
    { hanzi: '太……了', pinyin: 'tài …… le', meaning: 'Quá... rồi!', tip: '太好了！(Tuyệt quá!) · 太好吃了！(Ngon quá!).' },
  ],

  masterWords: getHsk1WordsForHoi12(4),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[4],

  grammar: [
    {
      title: '1. Hỏi nhân khẩu, tuổi trẻ em & năng lực với 会 / 想',
      formula: '你家有几口人？  |  我今年七岁！  |  你会写汉字吗？ → 我会写一点儿汉字。',
      note: '会 dùng cho kỹ năng phải học mới biết (nói ngoại ngữ, viết chữ Hán); 想 diễn tả mong muốn (我想喝热茶).',
    },
    {
      title: '2. Trật tự thời gian (Lớn → Nhỏ) & câu hẹn ……，好吗？',
      formula: 'Ngày (明天) + Buổi (上午) + Giờ (九点)  |  明天上午九点去西市，好吗？',
      note: 'Tiếng Trung luôn sắp xếp thời gian từ đơn vị lớn tới nhỏ: 明天上午九点 (9 giờ sáng mai).',
    },
  ],

  grammarSamples: [
    { hanzi: '我家有五口人：爸爸、妈妈、我、妹妹和弟弟。', vi: 'Nhà muội có năm người: cha, mẹ, muội, em gái và em trai.' },
    { hanzi: '我会说一点儿汉语，也会写一点儿汉字。', vi: 'Ta biết nói một chút tiếng Hán, cũng biết viết một chút chữ Hán.' },
    { hanzi: '请问，现在几点了？— 现在上午十点了！', vi: 'Xin hỏi bây giờ mấy giờ rồi? — Bây giờ 10 giờ sáng rồi!' },
    { hanzi: '明天上午九点，我们去西市，好吗？— 太好了！', vi: '9 giờ sáng mai chúng ta đi Tây Thị nhé? — Tuyệt quá!' },
  ],

  grammarScenePage: 5,
  challengeFormulaLabel: 'Thử Thách Hồi 4 (Cảnh 4–5) · 明天上午九点 | 会 / 想',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi4-canh-1',
      title: 'Cảnh 1 · Tiểu Đệ Lâm Tuấn Minh (7 Tuổi) & Gia Đình 5 Người',
      image: '/assets/hoi2/v3-canh-7.jpg',
      frameStyle: '3 khung ấm áp: bé Tuấn Minh ló đầu sau kệ sách, tỷ tỷ An Nhược giới thiệu, 3 chị em khoe tuổi',
      narration:
        'Giữa lúc trò chuyện, tiểu đệ 7 tuổi Lâm Tuấn Minh ló đầu tinh nghịch từ sau kệ sách hỏi xem khách là ai. Lâm An Nhược dịu dàng giới thiệu em trai và kể nhà mình có 5 người; ba chị em cười rạng rỡ khoe tuổi cùng khách quý.',
      vocabFocus: ['家', '岁', '五'],
      panels: [
        {
          panelId: '4-1-1',
          speaker: 'Lâm Tuấn Minh',
          pose: 'Ló đầu sau kệ sách · Tò mò nhìn khách',
          hanzi: '姐姐，他们是谁？',
          pinyin: 'Jiějie, tāmen shì shéi?',
          vi: 'Tỷ tỷ, họ là ai vậy?',
          bubbleAnchor: { left: 7, top: 34, maxWidth: 17, tail: 'right' },
        },
        {
          panelId: '4-1-2',
          speaker: 'Lâm An Nhược',
          pose: 'Đặt tay lên vai em trai · Kể về gia đình 5 người',
          hanzi: '这是我弟弟林俊明。我家有五口人：爸爸、妈妈、我、妹妹和弟弟。',
          pinyin: 'Zhè shì wǒ dìdi Lín Jùnmíng. Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, wǒ, mèimei hé dìdi.',
          vi: 'Đây là em trai Lâm Tuấn Minh. Nhà muội có 5 người: cha, mẹ, muội, em gái và em trai.',
          bubbleAnchor: { left: 74, top: 7, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '4-1-3',
          speaker: 'Lâm Tuấn Minh',
          pose: 'Cười tươi giơ tay khoe tuổi cùng hai chị',
          hanzi: '我今年七岁！秀英九岁，姐姐十五岁！',
          pinyin: 'Wǒ jīnnián qī suì! Xiùyīng jiǔ suì, jiějie shíwǔ suì!',
          vi: 'Năm nay đệ bảy tuổi! Chị Tú Anh chín tuổi, đại tỷ mười lăm tuổi!',
          bubbleAnchor: { left: 77, top: 56, maxWidth: 19, tail: 'left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi4-canh-2',
      title: 'Cảnh 2 · Bùi Chiêu Ly Thử Tài Viết Chữ Hán (会 / 写汉字)',
      image: '/assets/hoi2/v3-canh-8.jpg',
      frameStyle: '3 khung cắt chéo: Bùi Chiêu Ly bên án thư, Lý Triêu Tu cầm bút lông, Thẩm Thanh Loan mỉm cười',
      narration:
        'Ngồi bên án thư bày giấy tuyên chỉ và nghiên mực cổ, Bùi Chiêu Ly khẽ hỏi Lý Triêu Tu có biết viết chữ Hán không. Lý Triêu Tu điềm tĩnh cầm bút lông đáp mình biết nói và viết một chút, còn Thẩm Thanh Loan mỉm cười khen chàng rất thích đọc sách.',
      vocabFocus: ['会', '写', '汉字'],
      panels: [
        {
          panelId: '4-2-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cầm quạt lụa bên án thư · Hỏi khả năng với 会',
          hanzi: '李公子，你会写汉字吗？',
          pinyin: 'Lǐ gōngzǐ, nǐ huì xiě Hànzì ma?',
          vi: 'Lý công tử, ngài có biết viết chữ Hán không?',
          bubbleAnchor: { left: 26, top: 8, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '4-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm bút lông điềm tĩnh · Đáp bằng 会 + 一点儿',
          hanzi: '我会说一点儿汉语，也会写一点儿汉字。',
          pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě yìdiǎnr Hànzì.',
          vi: 'Ta biết nói một chút tiếng Hán, cũng biết viết một chút chữ Hán.',
          bubbleAnchor: { left: 75, top: 10, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '4-2-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mỉm cười ngắm nét bút chấm mực',
          hanzi: '他很喜欢看书，写得也很好！',
          pinyin: 'Tā hěn xǐhuan kànshū, xiě de yě hěn hǎo!',
          vi: 'Ngài ấy rất thích đọc sách, viết cũng rất đẹp!',
          bubbleAnchor: { left: 6, top: 72, maxWidth: 21, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi4-canh-3',
      title: 'Cảnh 3 · Đếm 5 Cuốn Cổ Thư & Phát Hiện Tờ Mật Thư Biến Mất',
      image: '/assets/hoi2/v3-canh-9.jpg',
      frameStyle: '3 khung phá án: Tuấn Minh đếm 5 quyển sách, Bùi Chiêu Ly thấy vết hằn giấy mất tích, An Nhược lắc đầu',
      narration:
        'Bé Lâm Tuấn Minh háo hức đếm đủ năm quyển cổ thư Trường An xếp trên bàn. Bùi Chiêu Ly mở sách kiểm tra thì khẽ nhíu mày: tờ giấy mật thư vốn kẹp trong sách đã không cánh mà bay! Lâm An Nhược xác nhận mình không nhìn thấy.',
      vocabFocus: ['五', '看见', '家'],
      panels: [
        {
          panelId: '4-3-1',
          speaker: 'Lâm Tuấn Minh',
          pose: 'Chỉ tay đếm năm quyển cổ thư trên bàn',
          hanzi: '一、二、三、四、五……桌子上有五本书！',
          pinyin: 'Yī, èr, sān, sì, wǔ…… Zhuōzi shàng yǒu wǔ běn shū!',
          vi: 'Một, hai, ba, bốn, năm…… Trên bàn có năm quyển sách!',
          bubbleAnchor: { left: 32, top: 6, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '4-3-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Nhíu mày nhìn trang sách trống vết kẹp giấy',
          hanzi: '奇怪，书里没有那张纸。安若，你看见了吗？',
          pinyin: 'Qíguài, shū lǐ méiyǒu nà zhāng zhǐ. Ānruò, nǐ kànjiàn le ma?',
          vi: 'Kỳ lạ thật, trong sách không có tờ giấy đó. An Nhược, muội có thấy không?',
          bubbleAnchor: { left: 53, top: 5, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '4-3-3',
          speaker: 'Lâm An Nhược',
          pose: 'Lắc đầu bối rối bên chồng cổ thư',
          hanzi: '我没有看见。没关系，我们一起找一找！',
          pinyin: 'Wǒ méiyǒu kànjiàn. Méiguānxi, wǒmen yìqǐ zhǎo yi zhǎo!',
          vi: 'Muội không nhìn thấy. Không sao, chúng ta cùng tìm thử xem!',
          bubbleAnchor: { left: 6, top: 59, maxWidth: 19, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi4-canh-4',
      title: 'Cảnh 4 · Xem Giờ Nhật Quỹ & Thưởng Bánh Hoa Quế Trường An',
      image: '/assets/hoi2/v3-canh-10.jpg',
      frameStyle: '3 khung ấm cúng: nhật quỹ ngoài sân tre, Tú Anh bưng bánh hoa quế & trà nóng, Tuấn Minh ăn bánh khen ngon',
      narration:
        'Ánh nắng xiên qua nhật quỹ đá ngoài sân tre, Lý Triêu Tu hỏi giờ biết đã 10 giờ sáng. Đúng lúc Lâm Tú Anh bưng khay bánh hoa quế vàng óng cùng ấm trà nóng bước vào; bé Tuấn Minh cắn miếng bánh hai má phúng phính tấm tắc khen ngon.',
      vocabFocus: ['现在', '点', '想', '太……了'],
      panels: [
        {
          panelId: '4-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhìn nắng sớm qua nhật quỹ đá · Hỏi giờ',
          hanzi: '请问，现在几点了？— 现在上午十点了！',
          pinyin: 'Qǐngwèn, xiànzài jǐ diǎn le? — Xiànzài shàngwǔ shí diǎn le!',
          vi: 'Xin hỏi bây giờ mấy giờ rồi? — Bây giờ 10 giờ sáng rồi!',
          bubbleAnchor: { left: 4, top: 6, maxWidth: 25, tail: 'right' },
        },
        {
          panelId: '4-4-2',
          speaker: 'Lâm Tú Anh',
          pose: 'Bưng khay bánh hoa quế & ấm trà xanh',
          hanzi: '哥哥姐姐，你们想吃什么？想喝热茶吗？',
          pinyin: 'Gēge jiějie, nǐmen xiǎng chī shénme? Xiǎng hē rè chá ma?',
          vi: 'Ca ca tỷ tỷ, mọi người muốn ăn gì? Có muốn uống trà nóng không?',
          bubbleAnchor: { left: 53, top: 6, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '4-4-3',
          speaker: 'Lâm Tuấn Minh',
          pose: 'Ăn bánh hoa quế bên Lý Triêu Tu thưởng trà nóng',
          hanzi: '我想喝热茶！— 这个点心太好吃了！',
          pinyin: 'Wǒ xiǎng hē rè chá! — Zhège diǎnxin tài hǎochī le!',
          vi: 'Ta muốn uống trà nóng! — Điểm tâm này ngon quá đi mất!',
          bubbleAnchor: { left: 40, top: 57, maxWidth: 25, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi4-canh-5',
      title: 'Cảnh 5 · Trải Bản Đồ Trường An & Lời Hẹn Sáng Mai Tại Tây Thị',
      image: '/assets/hoi2/v3-canh-11.jpg',
      frameStyle: '3 khung hội tụ: Bùi Chiêu Ly trải bản đồ chỉ Tây Thị, Lý Triêu Tu hào hứng đồng ý, cả 3 chốt hẹn',
      narration:
        'Muốn tìm lại tờ mật thư bị mất, Bùi Chiêu Ly trải cuộn bản đồ Trường An chỉ thẳng vào khu Tây Thị sầm uất và hẹn 9 giờ sáng mai cùng lên đường. Cả Lý Triêu Tu lẫn Thẩm Thanh Loan đều hào hứng đồng ý!',
      vocabFocus: ['明天', '点', '想', '太……了'],
      panels: [
        {
          panelId: '4-5-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Chỉ tay lên bản đồ Tây Thị · Ra lời hẹn',
          hanzi: '明天上午九点，我们去西市，好吗？',
          pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen qù Xīshì, hǎo ma?',
          vi: 'Chín giờ sáng mai, chúng ta đi Tây Thị, được không?',
          bubbleAnchor: { left: 33, top: 6, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: '4-5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Gật đầu hào hứng · Khẳng định đi cùng',
          hanzi: '太好了！明天我也去！',
          pinyin: 'Tài hǎo le! Míngtiān wǒ yě qù!',
          vi: 'Tuyệt quá! Ngày mai ta cũng đi!',
          bubbleAnchor: { left: 82, top: 10, maxWidth: 16, tail: 'left' },
        },
        {
          panelId: '4-5-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mỉm cười mong chờ bên cuộn bản đồ',
          hanzi: '太好了，我也想去西市！',
          pinyin: 'Tài hǎo le, wǒ yě xiǎng qù Xīshì!',
          vi: 'Tốt quá, ta cũng muốn đi Tây Thị!',
          bubbleAnchor: { left: 7, top: 65, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '4-5-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Mỉm cười hẹn 9 giờ sáng mai tại Tây Thị',
          hanzi: '好，明天上午九点见！',
          pinyin: 'Hǎo, míngtiān shàngwǔ jiǔ diǎn jiàn!',
          vi: 'Được, hẹn 9 giờ sáng mai gặp!',
          bubbleAnchor: { left: 78, top: 65, maxWidth: 17, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi4-canh-6',
      title: 'Cảnh 6 · Chia Tay Sau Bữa Trưa & Hẹn Sáng Mai Bước Sang Hồi 5',
      image: '/assets/hoi4/canh-6.jpg',
      frameStyle: '3 khung cổ phong bất đối xứng mới vẽ: ba chị em Lâm gia vẫy chào trước cổng gỗ, Bùi Chiêu Ly dưới hiên trúc xanh, đại cảnh Lý Triêu Tu sải bước hướng về cổng Tây Thị',
      narration:
        'Dùng bữa trưa xong, Lý Triêu Tu cảm ơn sự đón tiếp nồng hậu của mọi người. Ba chị em Lâm An Nhược, Lâm Tú Anh và Lâm Tuấn Minh đứng trước cổng chạm khắc vẫy chào rạng rỡ, Bùi Chiêu Ly cầm quạt lụa dưới hiên trúc nhắc lời hẹn 9 giờ sáng mai tại Tây Thị, còn Lý Triêu Tu ôm sổ nhỏ sải bước phấn khởi hướng về cổng Tây Thị — mở lối sang Hồi 5!',
      vocabFocus: ['明天', '点', '太……了'],
      panels: [
        {
          panelId: '4-6-1',
          speaker: 'Lâm An Nhược',
          pose: 'Đứng trước cổng thư phòng cùng Tú Anh & Tuấn Minh vẫy chào rạng rỡ',
          hanzi: '李公子再见！明天见！',
          pinyin: 'Lǐ gōngzǐ zàijiàn! Míngtiān jiàn!',
          vi: 'Tạm biệt Lý công tử! Hẹn gặp ngày mai!',
          bubbleAnchor: { left: 32, top: 8, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '4-6-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cầm quạt lụa đứng dưới hiên trúc xanh · Nhắc lời hẹn sáng mai',
          hanzi: '明天上午九点，西市见，李公子！',
          pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, Xīshì jiàn, Lǐ gōngzǐ!',
          vi: 'Chín giờ sáng mai, hẹn gặp tại Tây Thị, Lý công tử!',
          bubbleAnchor: { left: 56, top: 8, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '4-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Ôm sổ nhỏ sải bước phấn khởi trên đại lộ Trường An hướng về Tây Thị',
          hanzi: '今天的午饭很好吃，认识大家我太高兴了！',
          pinyin: 'Jīntiān de wǔfàn hěn hǎochī, rènshi dàjiā wǒ tài gāoxìng le!',
          vi: 'Bữa trưa hôm nay rất ngon, quen biết mọi người ta vui quá!',
          bubbleAnchor: { left: 38, top: 61, maxWidth: 26, tail: 'left' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 5 trên bàn trải bản đồ Trường An, Bùi Chiêu Ly muốn hẹn: “9 giờ sáng mai chúng ta đi Tây Thị, được không?” — chọn câu chuẩn trật tự thời gian HSK 1:',
    options: [
      '明天上午九点，我们去西市，好吗？',
      '九点上午明天，我们去西市，好吗？',
      '上午明天九点，去西市我们，吗好？',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Trật tự thời gian tiếng Trung luôn đi từ đơn vị lớn đến nhỏ: Ngày (明天) → Buổi (上午) → Giờ (九点).',
      'Gợi ý 2: Câu rủ rê lịch sự kết thúc bằng cụm “……，好吗？”.',
    ],
    successLine:
      'Hoàn thành Hồi 4/12 (Quyển Thượng HSK 1)! Tiến thẳng sang Hồi 5 với bản đồ Tây Thị & mật thư còn bỏ ngỏ (+15 Danh vọng).',
  },
};

export function getHoi4DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI4_EXTENDED.storyPages.flatMap((page) => page.panels);
}
