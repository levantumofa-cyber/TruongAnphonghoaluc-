import { HEROINES, PROTAGONIST } from './heroinesData';
import {
  getHsk1WordsForHoi12,
  HSK1_12HOI_FOUR_SKILL_PACKS,
  type Hsk1FourSkillPack,
  type Hsk1MasterWord,
} from './hsk1Complete150Data';
import { SUPPORTING_CHARACTERS } from './supportingCastData';

export interface Hoi1VocabItem {
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip: string;
}

export interface Hoi1GrammarItem {
  title: string;
  formula: string;
  note: string;
}

export type BubbleTailDirection =
  | 'left'
  | 'right'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left';

export interface SpeechBubbleAnchor {
  left: number;
  top: number;
  maxWidth?: number;
  tail: BubbleTailDirection;
}

export interface Hoi1StoryPanel {
  panelId: string;
  speaker: string;
  pose: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  bubbleAnchor?: SpeechBubbleAnchor;
}

export type ComposedComicLayoutVariant =
  | 'slanted-4'
  | 'panoramic-5'
  | 'directions-4'
  | 'identity-3'
  | 'alley-4'
  | 'group-4';

export interface ComposedComicCell {
  imageUrl: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  toneFilter?: string;
}

export interface ComposedComicLayout {
  variant: ComposedComicLayoutVariant;
  cells: ComposedComicCell[];
}

export interface Hoi1StoryPage {
  page: number;
  sceneKey: string;
  title: string;
  image: string;
  frameStyle: string;
  narration: string;
  vocabFocus: string[];
  artPrompt?: string;
  composedLayout?: ComposedComicLayout;
  panels: Hoi1StoryPanel[];
}

export interface Hoi1Challenge {
  prompt: string;
  options: string[];
  correctIndex: number;
  hints: [string, string];
  successLine: string;
}

export interface Hoi1GrammarSample {
  hanzi: string;
  vi: string;
}

export interface Hoi1ExtendedData {
  id: string;
  number: number;
  hskLevel?: number;
  examRole?: 'midterm' | 'final';
  title: string;
  theme: string;
  sceneTheme: string;
  sceneLabel: string;
  setting: string;
  summary: string;
  npcs: string[];
  vocab12: Hoi1VocabItem[];
  masterWords?: Hsk1MasterWord[];
  fourSkillPack?: Hsk1FourSkillPack;
  grammar: Hoi1GrammarItem[];
  grammarSamples?: Hoi1GrammarSample[];
  grammarScenePage?: number;
  challengeFormulaLabel?: string;
  storyPages: Hoi1StoryPage[];
  challenge: Hoi1Challenge;
}

/**
 * HỒI 1 / 12 (QUYỂN THƯỢNG HSK 1 — 6 CẢNH): BƯỚC CHÂN VÀO TRƯỜNG AN & QUÁN TRÀ CỬA TÂY
 * Cấu trúc chuẩn 12 Hồi × 6 Cảnh (72 cảnh/HSK 1): nhịp học nhẹ ~13–15 từ/Hồi + 2 ngữ pháp + 4 kỹ năng.
 */
export const HSK1_HOI1_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-1',
  number: 1,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 1: Bước Chân Vào Trường An & Quán Trà Cửa Tây',
  theme: 'Quyển Thượng (Hồi 1/12) · Chào hỏi, xin lỗi, hỏi tên & chọn đường với 还是',
  sceneTheme: 'scene-teahouse',
  sceneLabel: 'Cổng thành Tây & Quán trà Trường An · 6 Cảnh',
  setting: 'Nền đá trước cổng thành Tây Trường An, con phố gỗ sáng sớm & quán trà đèn lồng đỏ',
  summary:
    'Xuyên không về Trường An dưới màn sương sớm, Lý Triêu Tu vô tình va vào Thẩm Thanh Loan đang ôm sổ sách. Sau lời xin lỗi lịch sự, nàng mời chàng vào quán trà Cửa Tây gặp tiểu nhị vạm vỡ Trương Phương Hà, cùng hỏi tên và chọn hướng đi tới thư phòng bằng cấu trúc 还是.',
  npcs: ['Thẩm Thanh Loan', 'Trương Phương Hà'],

  vocab12: [
    { hanzi: '哪里', pinyin: 'nǎlǐ', meaning: 'Ở đâu, chỗ nào', tip: 'Hỏi địa điểm lịch sự: 这是哪里？' },
    { hanzi: '这', pinyin: 'zhè', meaning: 'Đây, này', tip: 'Chỉ vật hoặc nơi ở gần: 这是长安西门茶馆.' },
    { hanzi: '在', pinyin: 'zài', meaning: 'Ở, tại', tip: 'Đặt trước địa điểm: 我怎么在这里？' },
    { hanzi: '对不起', pinyin: 'duìbuqǐ', meaning: 'Xin lỗi', tip: 'Dùng khi va chạm hoặc làm phiền người khác.' },
    { hanzi: '没关系', pinyin: 'méiguānxi', meaning: 'Không sao đâu', tip: 'Đáp lại nhẹ nhàng sau 对不起.' },
    { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'Cảm ơn, đa tạ', tip: 'Âm tiết thứ hai đọc thanh nhẹ.' },
    { hanzi: '请', pinyin: 'qǐng', meaning: 'Xin mời, xin hỏi', tip: '请问 (xin hỏi), 请坐 (mời ngồi), 请喝茶 (mời uống trà).' },
    { hanzi: '叫', pinyin: 'jiào', meaning: 'Tên là, gọi', tip: 'Hỏi & giới thiệu họ tên: 你叫什么名字？我叫沈清鸾.' },
    { hanzi: '姓', pinyin: 'xìng', meaning: 'Mang họ', tip: '我姓李，叫李朝修 (Ta họ Lý, tên Lý Triêu Tu).' },
    { hanzi: '是', pinyin: 'shì', meaning: 'Là', tip: 'Nối A = B, phủ định bằng 不是.' },
    { hanzi: '不', pinyin: 'bù', meaning: 'Không', tip: 'Biến điệu thanh 2 (bú) trước thanh 4: 不去, 不客气.' },
    { hanzi: '还是', pinyin: 'háishi', meaning: 'Hay là (câu hỏi chọn)', tip: '去客栈还是去书房？ (Đi khách điếm hay thư phòng?).' },
  ],

  masterWords: getHsk1WordsForHoi12(1),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[1],

  grammar: [
    {
      title: '1. Chào hỏi, xin lỗi & hỏi tên lịch sự (对不起 / 请问 / 叫 / 呢)',
      formula: '对不起 ↔ 没关系  |  谢谢 ↔ 不客气  |  请问，你叫什么名字？— 我叫……，你呢？',
      note: 'Đặt 请问 ở đầu câu để lịch sự; dùng 你呢？ để hỏi ngược lại ngắn gọn mà tự nhiên.',
    },
    {
      title: '2. Câu hỏi lựa chọn A 还是 B & phủ định với 不',
      formula: '你们今天去 A 还是去 B？  →  我们先去 A，不去 B。',
      note: 'Trong câu hỏi lựa chọn dùng 还是 (tuyệt đối không thêm 吗 ở cuối). Chữ 不 đọc bú trước thanh 4 như 不去.',
    },
  ],

  grammarSamples: [
    { hanzi: '对不起，我撞到你了！— 没关系！', vi: 'Xin lỗi, ta đụng trúng cô rồi! — Không sao đâu!' },
    { hanzi: '你好！请问，你叫什么名字？— 我叫沈清鸾，你呢？', vi: 'Xin chào! Xin hỏi cô tên gì? — Ta là Thẩm Thanh Loan, còn ngài?' },
    { hanzi: '两位，你们今天去客栈还是去书房？', vi: 'Hai vị, hôm nay đi khách điếm hay đi thư phòng?' },
    { hanzi: '我们先去书房，不去客栈。', vi: 'Chúng ta đi thư phòng trước, không đi khách điếm.' },
  ],

  grammarScenePage: 6,
  challengeFormulaLabel: 'Thử Thách Hồi 1 (Cảnh 6) · A 还是 B | 先去 A，不去 B',

  storyPages: [
    {
      page: 1,
      sceneKey: 'canh-1',
      title: 'Cảnh 1 · Bừng Tỉnh Ngỡ Ngàng Dưới Cổng Thành Tây',
      image: '/assets/hoi1/v2-canh-1.jpg',
      frameStyle: '3 khung bất đối xứng: khung ngang rộng cổng thành sương sớm, cận cảnh ngọc bội, góc đứng dậy nhìn phố gỗ',
      narration:
        'Trong màn sương sớm Đại Đường, Lý Triêu Tu bừng tỉnh ngỡ ngàng trên nền đá trước cổng thành Tây Trường An. Chàng chạm vào nửa mảnh ngọc bội trước ngực rồi loạng choạng đứng dậy lần bước vào con phố gỗ cổ kính.',
      vocabFocus: ['哪里', '这', '在'],
      panels: [
        {
          panelId: '1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Quỳ trên nền đá · Ngỡ ngàng xuyên không',
          hanzi: '这是哪里？我怎么在这里？',
          pinyin: 'Zhè shì nǎlǐ? Wǒ zěnme zài zhèlǐ?',
          vi: 'Đây là đâu? Sao ta lại ở đây?',
          bubbleAnchor: { left: 32, top: 14, maxWidth: 28, tail: 'left' },
        },
        {
          panelId: '1-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Loạng choạng vịn cột · Nhìn phố cổ',
          hanzi: '这里是长安吗？',
          pinyin: "Zhèlǐ shì Cháng'ān ma?",
          vi: 'Đây là Trường An sao?',
          bubbleAnchor: { left: 50, top: 53, maxWidth: 23, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'canh-2',
      title: 'Cảnh 2 · Va Nhầm Đầu Ngõ & Cuộc Gặp Thẩm Thanh Loan',
      image: '/assets/hoi1/v2-canh-2.jpg',
      frameStyle: '3 khung kịch tính: góc rẽ phố va chạm rơi cuộn sách, cùng cúi nhặt xin lỗi, Thẩm Thanh Loan mời vào quán trà',
      narration:
        'Vừa bước tới góc phố, Lý Triêu Tu còn choáng váng nên va phải Thẩm Thanh Loan đang ôm chồng cuộn sách đi ngang khiến sách rơi vãi. Chàng vội cúi nhặt và xin lỗi; thấy chàng sắc mặt nhợt nhạt, nàng mỉm cười mời vào quán trà Cửa Tây phía trước.',
      vocabFocus: ['对不起', '没关系', '谢谢', '请'],
      panels: [
        {
          panelId: '2-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Vội cúi nhặt cuộn sách rơi · Xin lỗi chân thành',
          hanzi: '对不起，我撞到你了！',
          pinyin: 'Duìbuqǐ, wǒ zhuàngdào nǐ le!',
          vi: 'Xin lỗi, ta đụng trúng cô rồi!',
          bubbleAnchor: { left: 26, top: 8, maxWidth: 26, tail: 'left' },
        },
        {
          panelId: '2-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Nhận lại cuộn sách · Mỉm cười dịu dàng',
          hanzi: '没关系！公子没事吧？',
          pinyin: 'Méiguānxi! Gōngzǐ méishì ba?',
          vi: 'Không sao đâu! Công tử không sao chứ?',
          bubbleAnchor: { left: 68, top: 14, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '2-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Chỉ tay về phía quán trà đèn lồng đỏ',
          hanzi: '前面是西门茶馆，请进里面喝杯茶吧。',
          pinyin: 'Qiánmiàn shì Xīmén cháguǎn, qǐng jìn lǐmiàn hē bēi chá ba.',
          vi: 'Phía trước là quán trà Cửa Tây, mời vào trong uống chén trà nhé.',
          bubbleAnchor: { left: 57, top: 53, maxWidth: 24, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'canh-3',
      title: 'Cảnh 3 · Dừng Chân Trước Quán Trà Cửa Tây',
      image: '/assets/hoi1/canh-2.jpg',
      frameStyle: '4 khung bất đối xứng: mặt tiền quán trà đèn lồng, Thẩm Thanh Loan mời vào, cùng bước qua ngưỡng cửa',
      narration:
        'Hai người dừng bước trước quán trà gỗ Cửa Tây treo đèn lồng đỏ ấm áp. Thẩm Thanh Loan mỉm cười đưa tay mời vào trong; Lý Triêu Tu cảm kích gật đầu rồi cùng nàng bước qua bậc cửa.',
      vocabFocus: ['这', '是', '谢谢'],
      panels: [
        {
          panelId: '3-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Đứng dưới đèn lồng · Đưa tay mời vào quán',
          hanzi: '公子，这里是长安西门茶馆。',
          pinyin: "Gōngzǐ, zhèlǐ shì Cháng'ān Xīmén cháguǎn.",
          vi: 'Công tử, đây là quán trà Cửa Tây Trường An.',
          bubbleAnchor: { left: 71, top: 10, maxWidth: 22, tail: 'left' },
        },
        {
          panelId: '3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Gật đầu cảm kích · Bước vào quán trà',
          hanzi: '谢谢。我们进去吧！',
          pinyin: 'Xièxie. Wǒmen jìnqù ba!',
          vi: 'Đa tạ. Chúng ta vào trong đi!',
          bubbleAnchor: { left: 17, top: 55, maxWidth: 16, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'canh-4',
      title: 'Cảnh 4 · Chào Hỏi & Hỏi Tên Đầu Tiên Bên Bàn Trà',
      image: '/assets/hoi1/v2-canh-3.jpg',
      frameStyle: '3 khung bất đối xứng: Lý Triêu Tu hỏi tên, Thẩm Thanh Loan đáp lễ, tiểu nhị bưng khay trà tới',
      narration:
        'Ngồi xuống bàn gỗ ấm cúng trong quán trà, Lý Triêu Tu cảm ơn ân nhân và lễ phép hỏi tên cô nương. Thẩm Thanh Loan mỉm cười tự giới thiệu và hỏi lại; đúng lúc tiểu nhị quán trà vui vẻ bưng ấm chén tới đón khách.',
      vocabFocus: ['叫', '请', '谢谢', '是'],
      panels: [
        {
          panelId: '4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Ngồi bàn trà · Lịch sự hỏi danh tính',
          hanzi: '你好！请问，你叫什么名字？',
          pinyin: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?',
          vi: 'Xin chào! Xin hỏi, cô tên là gì?',
          bubbleAnchor: { left: 23, top: 12, maxWidth: 27, tail: 'left' },
        },
        {
          panelId: '4-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mỉm cười dịu dàng · Xưng tên & hỏi ngược với 呢',
          hanzi: '你好！我叫沈清鸾。你呢？',
          pinyin: 'Nǐ hǎo! Wǒ jiào Shěn Qīngluán. Nǐ ne?',
          vi: 'Xin chào! Ta tên là Thẩm Thanh Loan. Còn ngài?',
          bubbleAnchor: { left: 57, top: 14, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '4-3',
          speaker: 'Trương Phương Hà',
          pose: 'Bưng khay trà nóng · Hào sảng chào khách',
          hanzi: '两位好！请坐，请喝茶！',
          pinyin: 'Liǎng wèi hǎo! Qǐng zuò, qǐng hē chá!',
          vi: 'Chào hai vị! Mời ngồi, mời uống trà!',
          bubbleAnchor: { left: 41, top: 51, maxWidth: 24, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'canh-5',
      title: 'Cảnh 5 · Tiểu Nhị Vạm Vỡ Trương Phương Hà Ra Đón & Mời Trà',
      image: '/assets/hoi1/canh-4.jpg',
      frameStyle: '3 khung bất đối xứng: khung dọc trái tiểu nhị vạm vỡ bưng trà, cận cảnh nụ cười hào sảng, bàn trà thơm',
      narration:
        'Trương Phương Hà cao lớn vạm vỡ đặt ấm chén sứ xanh lên bàn rồi hào sảng tự giới thiệu mình là tiểu nhị quán trà Trường An. Thẩm Thanh Loan khen trà rất thơm và cảm ơn Trương đại ca; ông cười xua tay bảo đừng khách sáo.',
      vocabFocus: ['请', '谢谢', '不', '是'],
      panels: [
        {
          panelId: '5-1',
          speaker: 'Trương Phương Hà',
          pose: 'Bưng khay trà · Tự giới thiệu niềm nở',
          hanzi: '欢迎来到长安茶馆！我是这里的伙计，我叫张芳河。',
          pinyin: "Huānyíng láidào Cháng'ān cháguǎn! Wǒ shì zhèlǐ de huǒji, wǒ jiào Zhāng Fānghé.",
          vi: 'Hoan nghênh tới quán trà Trường An! Ta là tiểu nhị ở đây, tên là Trương Phương Hà.',
          bubbleAnchor: { left: 54, top: 8, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '5-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Nâng chén trà · Khen trà thơm & cảm ơn',
          hanzi: '谢谢你，张大哥。这茶很香！',
          pinyin: 'Xièxie nǐ, Zhāng dàgē. Zhè chá hěn xiāng!',
          vi: 'Cảm ơn huynh, Trương đại ca. Trà này rất thơm!',
          bubbleAnchor: { left: 54, top: 52, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '5-3',
          speaker: 'Trương Phương Hà',
          pose: 'Cười hào sảng · Đáp lời khiêm tốn',
          hanzi: '这位小姐，不客气！请喝茶！',
          pinyin: 'Zhè wèi xiǎojiě, bú kèqi! Qǐng hē chá!',
          vi: 'Vị tiểu thư này, đừng khách sáo! Mời uống trà!',
          bubbleAnchor: { left: 28, top: 10, maxWidth: 22, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'canh-6',
      title: 'Cảnh 6 · Xưng Danh Họ Lý & Lựa Chọn Đường Đi (还是)',
      image: '/assets/hoi1/v2-canh-4.jpg',
      frameStyle: '3 khung vát chéo: Lý Triêu Tu xưng họ tên, Trương đại ca rót trà hỏi hướng, quyết định tới thư phòng',
      narration:
        'Lý Triêu Tu chắp tay xưng họ Lý, tên Triêu Tu. Thấy hai vị khách đang tìm nơi dừng chân, Trương Phương Hà rót trà hỏi hôm nay đi khách điếm hay đi thư phòng; Lý Triêu Tu quyết định tới thư phòng trước để lần tìm tung tích.',
      vocabFocus: ['姓', '叫', '还是', '不'],
      panels: [
        {
          panelId: '6-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Chắp tay điềm đạm · Xưng danh họ Lý',
          hanzi: '我姓李，叫李朝修。请张大哥也坐吧。',
          pinyin: 'Wǒ xìng Lǐ, jiào Lǐ Zhāoxiū. Qǐng Zhāng dàgē yě zuò ba.',
          vi: 'Ta họ Lý, tên Lý Triêu Tu. Mời Trương đại ca cũng ngồi đi.',
          bubbleAnchor: { left: 29, top: 13, maxWidth: 23, tail: 'left' },
        },
        {
          panelId: '6-2',
          speaker: 'Trương Phương Hà',
          pose: 'Rót trà nóng · Đặt câu hỏi lựa chọn 还是',
          hanzi: '两位，你们今天去客栈还是去书房？',
          pinyin: 'Liǎng wèi, nǐmen jīntiān qù kèzhàn háishi qù shūfáng?',
          vi: 'Hai vị, hôm nay các vị đi khách điếm hay đi thư phòng?',
          bubbleAnchor: { left: 55, top: 9, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Quả quyết chọn đi thư phòng trước',
          hanzi: '我们先去书房，不去客栈。',
          pinyin: 'Wǒmen xiān qù shūfáng, bú qù kèzhàn.',
          vi: 'Chúng ta đi thư phòng trước, không đi khách điếm.',
          bubbleAnchor: { left: 59, top: 53, maxWidth: 23, tail: 'left' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại quán trà Cửa Tây (Cảnh 6), tiểu nhị Trương Phương Hà hỏi: “两位，你们今天去客栈还是去书房？” — Lý Triêu Tu đáp đi thư phòng trước, không đi khách điếm:',
    options: [
      '我们先去书房，不去客栈。',
      '我们先去书房，没有去客栈吗？',
      '我们先是书房，还是不去客栈。',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Với câu hỏi lựa chọn A 还是 B, trả lời chọn thẳng một vế (先去书房) và dùng 不去 để phủ định vế còn lại.',
      'Gợi ý 2: Không thêm 吗 vào câu trần thuật và không lặp lại 还是 trong câu trả lời.',
    ],
    successLine:
      'Hoàn thành Hồi 1/12 (Quyển Thượng HSK 1)! Mở lối sang Hồi 2: Xác Nhận Thân Phận & Chiếc Trâm Gỗ Lâm Tú Anh (+15 Danh vọng).',
  },
};

export function getHoi1DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI1_EXTENDED.storyPages.flatMap((page) => page.panels);
}

export function getHoi1VocabByHanzi(
  hanzi: string,
  vocabList: Hoi1VocabItem[] = HSK1_HOI1_EXTENDED.vocab12
): Hoi1VocabItem {
  return vocabList.find((item) => item.hanzi === hanzi) ?? vocabList[0];
}

export function getHoi1SpeakerPortrait(speaker: string): string {
  if (speaker.includes('Triêu Tu')) return PROTAGONIST.portraitUrl;
  const matchedHeroine = HEROINES.find((h) => speaker.includes(h.name));
  if (matchedHeroine) return matchedHeroine.portraitUrl;
  const matchedSupport = SUPPORTING_CHARACTERS.find((c) => speaker.includes(c.name));
  if (matchedSupport) return matchedSupport.portraitUrl;
  if (/Tào\s*(thư\s*lại|Thư\s*Lại|Mạnh\s*Linh)/i.test(speaker)) {
    const tao = SUPPORTING_CHARACTERS.find((c) => c.id === 'tao_manh_linh');
    if (tao) return tao.portraitUrl;
  }
  return PROTAGONIST.portraitUrl;
}

export function getPrimaryStrokeChar(hanzi: string): string {
  const cleaned = hanzi.replace(/[^一-龥]/g, '');
  return cleaned[0] ?? '好';
}

/**
 * Small (128px) square thumbnail for a character portrait, for avatars shown at ~32–48px.
 * Full portraits are ~1377×768 (~250 KB each); thumbnails live in /assets/thumbs/.
 */
export function getPortraitThumb(portraitUrl: string): string {
  const match = portraitUrl.match(/^\/assets\/aistudio\/([^/]+)\.(?:webp|jpe?g|png)$/i);
  return match ? `/assets/thumbs/${match[1]}.webp` : portraitUrl;
}
