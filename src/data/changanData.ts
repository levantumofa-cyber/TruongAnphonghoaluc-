export type SpeechSpeed = 0.75 | 1.0;

export const ASSETS = {
  comicStage: '/assets/changan/comic_changan_cute_hd.jpg',
  vnStage: '/assets/aistudio/19efdb88-cacf-4db7-bf63-0acc4dfecf44_a8952fe3.webp',
} as const;

export interface StrokeHint {
  char: string;
  radicals: string;
  mnemonic: string;
  strokes: string[];
  svgPaths: string[];
}

export interface ComicScene {
  id: number;
  label: string;
  title: string;
  progressStart: number;
  progressEnd: number;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  englishHint: string;
  speakerQuote: string;
  narration: string;
  toneRule: string;
  cameraClass: string;
  hotspotLabel: string;
  strokeHint: StrokeHint;
}

export interface Hsk1Episode {
  id: number;
  phase: 'half1' | 'half2';
  title: string;
  subtitle: string;
  grammarFocus: string;
  vocabFocus: string;
  milestoneTag?: string;
  scenes: ComicScene[];
}

export interface HskRoadmapPart {
  level: string;
  title: string;
  rank: string;
  setting: string;
  plotSummary: string;
  grammarSummary: string;
}

export interface VNChoice {
  id: string;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  isCorrect: boolean;
  praiseReply: string;
  socraticHint1: string;
  socraticHint2: string;
  nextStepIndex: number;
}

export interface VNDialogueStep {
  id: string;
  speaker: string;
  mood: string;
  line: string;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  note: string;
  choices?: VNChoice[];
}

export interface LearningModule {
  id: number;
  title: string;
  duration: string;
  summary: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  hanziDisplay?: string;
  options: string[];
  correctIndex: number;
  hintStep1: string;
  hintStep2: string;
  explanation: string;
}

export interface ToneCard {
  tone: 1 | 2 | 3 | 4;
  name: string;
  mark: string;
  examplePinyin: string;
  exampleHanzi: string;
  meaning: string;
  pitchDesc: string;
  svgPath: string;
}

const DEFAULT_STROKE_HINTS: Record<string, StrokeHint> = {
  你: {
    char: '你',
    radicals: '亻(nhân đứng) + 尔 (nhĩ)',
    mnemonic: 'Một người (亻) đứng trước mặt trao lời chào thân thiện.',
    strokes: ['Phẩy đứng', 'Sổ thẳng', 'Phẩy ngắn', 'Ngang móc', 'Sổ móc', 'Chấm trái', 'Chấm phải'],
    svgPaths: ['M 34 18 L 20 48', 'M 28 36 L 28 84', 'M 56 16 L 44 38', 'M 49 30 L 80 30 L 73 42', 'M 62 34 L 62 82 L 54 76', 'M 48 52 L 40 70', 'M 73 52 L 83 70'],
  },
  问: {
    char: '问',
    radicals: '门 (cổng cửa) + 口 (miệng)',
    mnemonic: 'Đứng trước cổng (门) mở miệng (口) cất tiếng hỏi thăm.',
    strokes: ['Chấm khóa cửa', 'Sổ khung trái', 'Ngang gập móc phải', 'Sổ miệng trái', 'Ngang gập miệng', 'Ngang đóng miệng'],
    svgPaths: ['M 26 18 L 32 25', 'M 22 30 L 22 84', 'M 38 22 L 78 22 L 78 84 L 69 78', 'M 38 46 L 38 68', 'M 38 46 L 62 46 L 62 68', 'M 38 68 L 62 68'],
  },
  茶: {
    char: '茶',
    radicals: '艹 (thảo) + 人 (người) + 木 (cây)',
    mnemonic: 'Con người (人) ngồi dưới tán cỏ (艹) và cây (木) thưởng trà.',
    strokes: ['Ngang thảo', 'Sổ trái', 'Sổ phải', 'Phẩy mái', 'Mác mái', 'Ngang mộc', 'Sổ móc', 'Phẩy trái', 'Chấm phải'],
    svgPaths: ['M 22 24 L 78 24', 'M 38 15 L 38 33', 'M 62 15 L 62 33', 'M 50 35 L 22 58', 'M 50 35 L 78 58', 'M 30 62 L 70 62', 'M 50 48 L 50 86 L 44 81', 'M 38 70 L 26 82', 'M 62 70 L 74 82'],
  },
  好: {
    char: '好',
    radicals: '女 (phụ nữ) + 子 (con trẻ)',
    mnemonic: 'Người mẹ (女) ôm con nhỏ (子) tượng trưng cho sự tốt lành.',
    strokes: ['Phẩy chấm nữ', 'Phẩy nữ', 'Ngang nữ', 'Ngang phẩy tử', 'Cong móc tử', 'Ngang tử'],
    svgPaths: ['M 32 18 L 22 52 L 42 74', 'M 42 36 L 20 80', 'M 16 44 L 46 38', 'M 54 22 L 78 22 L 66 40', 'M 66 40 L 66 84 L 57 77', 'M 48 54 L 84 54'],
  },
  安: {
    char: '安',
    radicals: '宀 (mái nhà) + 女 (phụ nữ)',
    mnemonic: 'Mái nhà (宀) che chở cho người phụ nữ (女) ngồi yên bình bên trong.',
    strokes: ['Chấm đỉnh mái', 'Chấm mái trái', 'Ngang móc mái', 'Phẩy chấm nữ', 'Phẩy nữ', 'Ngang dài'],
    svgPaths: ['M 50 14 L 50 24', 'M 24 26 L 20 38', 'M 24 27 L 78 27 L 72 36', 'M 48 36 L 34 62 L 66 80', 'M 64 48 L 32 82', 'M 18 54 L 82 54'],
  },
  我: {
    char: '我',
    radicals: '扌 (bàn tay) + 戈 (cây giáo cổ)',
    mnemonic: 'Bàn tay cầm cây giáo cổ tự bảo vệ mình — "Chính là ta!".',
    strokes: ['Phẩy đỉnh trái', 'Ngang xuyên suốt', 'Sổ móc trái', 'Hất lên', 'Nghiêng móc giáo', 'Phẩy chéo', 'Chấm tua rua'],
    svgPaths: ['M 42 20 L 22 28', 'M 18 44 L 82 38', 'M 34 26 L 34 82 L 24 76', 'M 18 64 L 46 52', 'M 54 16 L 68 78 L 82 82 L 84 68', 'M 76 48 L 48 76', 'M 66 20 L 76 28'],
  },
};

function makeFourScenes(
  items: Array<{
    title: string;
    hanzi: string;
    pinyin: string;
    vietnamese: string;
    englishHint: string;
    speakerQuote: string;
    narration: string;
    toneRule: string;
    hotspotLabel: string;
    strokeKey: keyof typeof DEFAULT_STROKE_HINTS;
  }>
): ComicScene[] {
  const cameras = [
    'scale-100 translate-x-0 translate-y-0',
    'scale-[1.03] translate-x-[1%] translate-y-[1%]',
    'scale-[1.03] -translate-x-[1%] translate-y-[1%]',
    'scale-[1.02] translate-x-0 -translate-y-[1%]',
  ];
  return items.map((item, idx) => ({
    id: idx + 1,
    label: `Cảnh ${idx + 1}`,
    title: item.title,
    progressStart: idx * 25,
    progressEnd: (idx + 1) * 25,
    hanzi: item.hanzi,
    pinyin: item.pinyin,
    vietnamese: item.vietnamese,
    englishHint: item.englishHint,
    speakerQuote: item.speakerQuote,
    narration: item.narration,
    toneRule: item.toneRule,
    cameraClass: cameras[idx] ?? cameras[0],
    hotspotLabel: item.hotspotLabel,
    strokeHint: DEFAULT_STROKE_HINTS[item.strokeKey],
  }));
}

export const HSK1_EPISODES: Hsk1Episode[] = [
  {
    id: 1,
    phase: 'half1',
    title: 'Hồi 1: Bước Chân Đầu Tiên Vào Trường An',
    subtitle: 'Lý Triêu Tu xuyên không chạm mặt Thẩm Thanh Loan, Trương Phương Hà & Lâm Tú Anh',
    grammarFocus: 'Xin lỗi (对不起/没关系), xưng danh (叫/姓), lựa chọn (还是) & 哪里/在',
    vocabFocus: '哪里, 这, 在, 对不起, 没关系, 谢谢, 请, 叫, 姓, 是, 不, 还是, 谁, 知道, 再见',
    scenes: makeFourScenes([
      {
        title: 'Chạm Mặt Tại Trà Đình',
        hanzi: '你好',
        pinyin: 'nǐ hǎo',
        vietnamese: 'Xin chào',
        englishHint: 'Hello',
        speakerQuote: 'Thẩm Thanh Loan: 你好 (Xin chào!)',
        narration: 'Tỉnh giấc với nửa miếng ngọc bội mây rồng trong tay, Lý Triêu Tu (Tự: Vô Trần) chạm mặt nữ quan Thẩm Thanh Loan giữa Chu Tước Nhai.',
        toneRule: 'Biến điệu thanh 3: hai thanh 3 đứng cạnh nhau, âm đầu đọc thành thanh 2 (ní hǎo).',
        hotspotLabel: 'Toàn cảnh 4 ô truyện',
        strokeKey: '你',
      },
      {
        title: 'Vòng Xoáy Cuộn Thư',
        hanzi: '请问',
        pinyin: 'qǐng wèn',
        vietnamese: 'Xin hỏi',
        englishHint: 'Excuse me',
        speakerQuote: 'Lý Triêu Tu: 请问，这里是长安吗？(Xin hỏi, đây là Trường An sao?)',
        narration: 'Dòng chữ vàng từ cổ thư kéo Lý Triêu Tu trở về Đại Đường thịnh thế, khởi đầu thân phận Cửu phẩm Lục sự.',
        toneRule: 'Âm q bật hơi nhẹ; trợ từ 吗 (thanh nhẹ) đặt cuối câu biến thành câu hỏi Có/Không.',
        hotspotLabel: 'Ô 1–2 · Cuộn thư mở lối',
        strokeKey: '问',
      },
      {
        title: 'Xưng Danh Nhập Phủ',
        hanzi: '我叫',
        pinyin: 'wǒ jiào',
        vietnamese: 'Ta tên là',
        englishHint: 'My name is',
        speakerQuote: 'Lý Triêu Tu: 我叫无尘，不是外人。(Ta tên Vô Trần, không phải người ngoài.)',
        narration: 'Tạm dùng tên tự Vô Trần che giấu thân phận Tứ Hoàng tử khi ra mắt Bùi Chiêu Ly và Thẩm Thanh Loan.',
        toneRule: 'Cấu trúc xưng danh chuẩn HSK 1: 我叫 + Tên; phủ định dùng 不是 (bú shì — biến điệu thanh 2).',
        hotspotLabel: 'Ô 3 · Giấu thân phận',
        strokeKey: '我',
      },
      {
        title: 'Lời Cảm Tạ Đầu Tiên',
        hanzi: '谢谢',
        pinyin: 'xiè xie',
        vietnamese: 'Cảm ơn',
        englishHint: 'Thank you',
        speakerQuote: 'Thẩm Thanh Loan: 不客气！(Đừng khách sáo!)',
        narration: 'Mở đầu mối lương duyên nơi phủ nha: 谢谢 (cảm ơn) ↔ 不客气 (đừng khách sáo), 对不起 ↔ 没关系.',
        toneRule: 'Âm tiết thứ hai đọc thanh nhẹ (xie), ngắn và êm hơn âm đầu.',
        hotspotLabel: 'Ô 4 · Đối thoại mở màn',
        strokeKey: '好',
      },
    ]),
  },
  {
    id: 2,
    phase: 'half1',
    title: 'Hồi 2: Mật Lệnh Trong Kho Công Văn',
    subtitle: 'Kiểm kê kho thư tịch cùng Thẩm Thanh Loan & nhận diện đồ vật',
    grammarFocus: 'Chỉ thị từ 这 / 那 / 哪 / 谁 / 什么 & trợ từ sở hữu 的',
    vocabFocus: '这, 那, 哪, 谁, 什么, 的, 书, 茶, 水, 钱, 东西, 名字',
    scenes: makeFourScenes([
      {
        title: 'Nửa Miếng Ngọc Bội Lộ Diện',
        hanzi: '这是什么',
        pinyin: 'zhè shì shénme',
        vietnamese: 'Đây là cái gì',
        englishHint: 'What is this?',
        speakerQuote: 'Thẩm Thanh Loan: 请问，这是什么东西？(Xin hỏi, đây là món đồ gì?)',
        narration: 'Nửa miếng ngọc bội mây rồng rơi ra giữa kho công văn — Thẩm Thanh Loan tinh ý che giấu giúp Lý Triêu Tu.',
        toneRule: 'zhè thanh 4 dứt khoát; shénme có âm me đọc thanh nhẹ.',
        hotspotLabel: 'Kiểm kê kho công văn',
        strokeKey: '问',
      },
      {
        title: 'Sổ Sách Của Phủ Nha',
        hanzi: '我的书',
        pinyin: 'wǒ de shū',
        vietnamese: 'Sách của ta',
        englishHint: 'My book',
        speakerQuote: 'Lý Triêu Tu: 这是我的书，不是你的。(Đây là sách của ta, không phải của cô nương.)',
        narration: 'Dùng trợ từ sở hữu 的 (de) nối người sở hữu trước, đồ vật sau (ngược trật tự tiếng Việt).',
        toneRule: 'Trợ từ 的 luôn đọc thanh nhẹ (de).',
        hotspotLabel: 'Trợ từ sở hữu 的',
        strokeKey: '我',
      },
      {
        title: 'Thưởng Trà Kho Công Văn',
        hanzi: '谁的茶',
        pinyin: 'shéi de chá',
        vietnamese: 'Trà của ai',
        englishHint: 'Whose tea?',
        speakerQuote: 'Bùi Chiêu Ly: 那是谁的茶？(Kia là chén trà của ai vậy?)',
        narration: 'Phân biệt nhanh 这 (đây — gần), 那 (kia — xa), 哪 (nào — hỏi) và 谁 (ai).',
        toneRule: 'shéi thanh 2 đi lên; chá thanh 2 uốn lưỡi.',
        hotspotLabel: 'Phân biệt 这 / 那 / 谁',
        strokeKey: '茶',
      },
      {
        title: 'Tên Trên Mật Lệnh',
        hanzi: '名字',
        pinyin: 'míngzi',
        vietnamese: 'Họ tên · Danh tự',
        englishHint: 'Name',
        speakerQuote: 'Thẩm Thanh Loan: 这封公文上是谁的名字？(Trên công văn này là tên của ai?)',
        narration: 'Phát hiện danh sách quan viên khả nghi trong sổ trực ban kho công văn Trường An.',
        toneRule: 'míng thanh 2 đi lên, zi đọc thanh nhẹ.',
        hotspotLabel: 'Manh mối mật lệnh',
        strokeKey: '你',
      },
    ]),
  },
  {
    id: 3,
    phase: 'half1',
    title: 'Hồi 3: Dấu Vết Vật Tín & Thân Phận',
    subtitle: 'Tra soát nhân sự phủ nha với cấu trúc 有 / 没有',
    grammarFocus: 'Động từ sở hữu 有 / 没有 & danh từ chỉ người / thân phận',
    vocabFocus: '有, 没有, 人, 朋友, 老师, 学生, 医生, 先生, 小姐, 姑娘',
    scenes: makeFourScenes([
      {
        title: 'Ai Là Người Giữ Khóa?',
        hanzi: '有朋友',
        pinyin: 'yǒu péngyou',
        vietnamese: 'Có bằng hữu',
        englishHint: 'Have friends',
        speakerQuote: 'Lý Triêu Tu: 我在长安有朋友。(Ta có bằng hữu tại Trường An.)',
        narration: 'Kết giao đồng minh tại phủ nha: Thẩm Thanh Loan giữ công văn, Bùi Chiêu Ly giữ gia phả cổ.',
        toneRule: 'péng thanh 2 đi lên; you đọc thanh nhẹ.',
        hotspotLabel: 'Kết giao tri kỷ',
        strokeKey: '你',
      },
      {
        title: 'Quy Tắc Vàng 没有',
        hanzi: '没有钱',
        pinyin: 'méi yǒu qián',
        vietnamese: 'Không có tiền',
        englishHint: 'Have no money',
        speakerQuote: 'Lý Triêu Tu: 我现在没有钱，也没有印信。(Hiện tại ta không có tiền, cũng không có ấn tín.)',
        narration: 'Tứ Hoàng tử lưu lạc trắng tay, ghi nhớ quy tắc thép: phủ định của 有 bắt buộc dùng 没有 (cấm dùng 不有!).',
        toneRule: 'méi thanh 2, yǒu thanh 3 trầm, qián thanh 2.',
        hotspotLabel: 'Cấm kỵ 不有 → 没有',
        strokeKey: '我',
      },
      {
        title: 'Thỉnh Giáo Bùi Tiểu Thư',
        hanzi: '裴小姐',
        pinyin: 'Péi xiǎojiě',
        vietnamese: 'Bùi tiểu thư',
        englishHint: 'Miss Pei',
        speakerQuote: 'Thẩm Thanh Loan: 裴小姐是我的老师。(Bùi tiểu thư là thầy dạy lễ nghi của ta.)',
        narration: 'Học cách xưng hô lịch sự thời Đường & hiện đại: 先生 (tiên sinh), 小姐 (tiểu thư), 姑娘 (cô nương), 老师 (thầy/cô).',
        toneRule: 'Hai thanh 3 trong xiǎojiě biến điệu thành xiáojiě.',
        hotspotLabel: 'Danh xưng phủ nha',
        strokeKey: '好',
      },
      {
        title: 'Manh Mối Y Quán',
        hanzi: '医生',
        pinyin: 'yīshēng',
        vietnamese: 'Y sư · Bác sĩ',
        englishHint: 'Doctor',
        speakerQuote: 'Bùi Chiêu Ly: 府里有好医生吗？(Trong phủ có vị y sư giỏi nào không?)',
        narration: 'Gieo manh mối đầu tiên về Thái y viện — nơi y nữ Diệp Thanh Dao nắm giữ y án mẫu phi.',
        toneRule: 'Cả yī và shēng đều là thanh 1 ngang cao.',
        hotspotLabel: 'Gieo mối Thái y viện',
        strokeKey: '安',
      },
    ]),
  },
  {
    id: 4,
    phase: 'half1',
    title: 'Hồi 4: Tiếng Chuông Canh Ba & Ngày Tháng',
    subtitle: 'Đối chiếu sổ trực ban đêm theo năm · tháng · ngày · thứ',
    grammarFocus: 'Số đếm 一~十, 零 & trật tự thời gian Lớn → Nhỏ',
    vocabFocus: '一~十, 零, 今天, 明天, 昨天, 年, 月, 日, 号, 星期',
    scenes: makeFourScenes([
      {
        title: 'Sổ Trực Ban Hôm Nay',
        hanzi: '今天',
        pinyin: 'jīntiān',
        vietnamese: 'Hôm nay',
        englishHint: 'Today',
        speakerQuote: 'Thẩm Thanh Loan: 今天是星期几？(Hôm nay là thứ mấy?)',
        narration: 'Đối chiếu lịch trực ban: 昨天 (hôm qua) · 今天 (hôm nay) · 明天 (ngày mai).',
        toneRule: 'jīn và tiān đều là thanh 1 phẳng, giữ cao độ đều.',
        hotspotLabel: 'Lịch trực nha môn',
        strokeKey: '安',
      },
      {
        title: 'Trật Tự Lớn → Nhỏ',
        hanzi: '十月五号',
        pinyin: 'shí yuè wǔ hào',
        vietnamese: 'Ngày 5 tháng 10',
        englishHint: 'October 5th',
        speakerQuote: 'Lý Triêu Tu: 案卷写着十月五号。(Hồ sơ vụ án ghi ngày 5 tháng 10.)',
        narration: 'Khác tiếng Việt (ngày trước tháng sau), tiếng Trung luôn xếp từ Lớn → Nhỏ: Năm (年) → Tháng (月) → Ngày (号/日).',
        toneRule: 'shí thanh 2; yuè thanh 4; wǔ thanh 3; hào thanh 4.',
        hotspotLabel: 'Quy tắc Năm → Tháng → Ngày',
        strokeKey: '问',
      },
      {
        title: 'Thứ Mấy Trong Tuần',
        hanzi: '星期三',
        pinyin: 'xīngqīsān',
        vietnamese: 'Thứ Tư',
        englishHint: 'Wednesday',
        speakerQuote: 'Bùi Chiêu Ly: 我们星期三再查档案。(Thứ Tư chúng ta tra lại hồ sơ nhé.)',
        narration: 'Mẹo tránh nhầm: 星期一 là Thứ Hai, nên 星期三 là Thứ Tư (lệch +1 so với cách đếm thứ tiếng Việt!).',
        toneRule: 'Cả ba âm xīng, qī, sān đều thanh 1.',
        hotspotLabel: 'Mẹo nhớ 星期',
        strokeKey: '好',
      },
      {
        title: 'Hẹn Gặp Ngày Mai',
        hanzi: '明天见',
        pinyin: 'míngtiān jiàn',
        vietnamese: 'Hẹn ngày mai gặp lại',
        englishHint: 'See you tomorrow',
        speakerQuote: 'Thẩm Thanh Loan: 明天见，无尘公子！(Hẹn ngày mai, Vô Trần công tử!)',
        narration: 'Tiếng chuông canh ba điểm nhịp, kết thúc ca trực đêm đầu tiên đầy ăn ý.',
        toneRule: 'míng thanh 2, tiān thanh 1, jiàn thanh 4.',
        hotspotLabel: 'Chuông canh ba Trường An',
        strokeKey: '你',
      },
    ]),
  },
  {
    id: 5,
    phase: 'half1',
    title: 'Hồi 5: Phiên Chợ Tây Thị Cùng Tô Minh Nguyệt',
    subtitle: 'Ra mắt tiểu thư thương hội Tây Thị, hỏi giờ, giá cả & lượng từ',
    grammarFocus: 'Giờ giấc (现在, 点, 分钟), tiền tệ (多少钱, 块) & phân biệt 两 / 二',
    vocabFocus: '现在, 点, 分钟, 块, 毛, 元, 多少, 几, 个, 本, 些, 买',
    scenes: makeFourScenes([
      {
        title: 'Gặp Tô Minh Nguyệt Tại Tây Thị',
        hanzi: '多少钱',
        pinyin: 'duōshao qián',
        vietnamese: 'Bao nhiêu tiền',
        englishHint: 'How much?',
        speakerQuote: 'Lý Triêu Tu: 请问，这盒茶多少钱？(Xin hỏi, hộp trà này bao nhiêu tiền?)',
        narration: 'Giữa Tây Thị phồn hoa, Tô Minh Nguyệt xuất hiện cầm bàn tính ngọc, nắm rõ mọi luồng ngân lượng kinh thành.',
        toneRule: 'duō thanh 1, shao đọc thanh nhẹ khi ghép thành duōshao.',
        hotspotLabel: 'Ra mắt Tô Minh Nguyệt',
        strokeKey: '茶',
      },
      {
        title: 'Phân Biệt 两 Và 二',
        hanzi: '两本书',
        pinyin: 'liǎng běn shū',
        vietnamese: 'Hai quyển sách',
        englishHint: 'Two books',
        speakerQuote: 'Tô Minh Nguyệt: 我买两本书，两杯茶。(Ta mua hai quyển sách, hai chén trà.)',
        narration: 'Khi đếm số lượng đi kèm lượng từ (个, 本, 块), luôn dùng 两 (liǎng), không dùng 二 (èr)!',
        toneRule: 'Hai thanh 3 ở liǎng běn biến điệu đọc thành liáng běn.',
        hotspotLabel: 'Quy tắc vàng 两 + Lượng từ',
        strokeKey: '我',
      },
      {
        title: 'Tiếng Trống Giờ Đóng Chợ',
        hanzi: '现在几点',
        pinyin: 'xiànzài jǐ diǎn',
        vietnamese: 'Bây giờ mấy giờ',
        englishHint: 'What time is it?',
        speakerQuote: 'Tô Minh Nguyệt: 现在几点了？西市快关门了。(Bây giờ mấy giờ rồi? Chợ Tây Thị sắp đóng cổng.)',
        narration: 'Dùng 几 cho số lượng dự đoán nhỏ (<10) và hỏi giờ (几点); dùng 多少 cho số lớn hoặc giá tiền.',
        toneRule: 'jǐ diǎn biến điệu thanh 3 đọc thành jí diǎn.',
        hotspotLabel: 'Phân biệt 几 / 多少',
        strokeKey: '问',
      },
      {
        title: 'Giao Dịch Mười Đồng',
        hanzi: '十块钱',
        pinyin: 'shí kuài qián',
        vietnamese: 'Mười đồng (tệ)',
        englishHint: 'Ten yuan',
        speakerQuote: 'Tô Minh Nguyệt: 算公子十块钱吧！(Tính công tử mười đồng thôi nhé!)',
        narration: 'Khẩu ngữ dùng 块 (kuài), văn viết trang trọng dùng 元 (yuán); 10 毛 (máo) = 1 块.',
        toneRule: 'shí thanh 2 đi lên; kuài thanh 4 rơi mạnh.',
        hotspotLabel: 'Đơn vị tiền tệ 块 / 元',
        strokeKey: '好',
      },
    ]),
  },
  {
    id: 6,
    phase: 'half1',
    title: 'Hồi 6: Lối Rẽ Trong Phủ Nha',
    subtitle: 'Xác định vị trí kho mật & hoàn tất nửa đầu HSK 1 (Khảo hạch Giữa kỳ)',
    grammarFocus: 'Động từ vị trí 在 & phương vị từ 上 / 下 / 里 / 前面 / 后面',
    vocabFocus: '在, 哪儿, 这儿, 那儿, 上, 下, 里, 前面, 后面, 家, 商店, 桌子',
    milestoneTag: 'Khảo Hạch Giữa Kỳ (Hồi 1–6 · +50 Danh vọng)',
    scenes: makeFourScenes([
      {
        title: 'Bản Đồ 108 Phường Trường An',
        hanzi: '长安',
        pinyin: 'Cháng\'ān',
        vietnamese: 'Kinh thành Trường An',
        englishHint: 'Chang\'an',
        speakerQuote: 'Bùi Chiêu Ly: 我们在长安朱雀街。(Chúng ta đang ở phố Chu Tước, Trường An.)',
        narration: 'Mở bản đồ kinh thành xác định vị trí các ty, phủ, thương hội Tây Thị và tàng thư các.',
        toneRule: 'Cháng thanh 2 đi lên; ān thanh 1 ngang cao.',
        hotspotLabel: 'Bản đồ 108 phường',
        strokeKey: '安',
      },
      {
        title: 'Truy Tìm Kho Mật Văn',
        hanzi: '在哪儿',
        pinyin: 'zài nǎr',
        vietnamese: 'Ở đâu',
        englishHint: 'Where?',
        speakerQuote: 'Lý Triêu Tu: 请问，藏书阁在哪儿？(Xin hỏi, Tàng Thư Các ở đâu?)',
        narration: 'Cấu trúc hỏi nơi chốn chuẩn HSK 1: Danh từ + 在哪儿？ (Trong văn viết hoặc miền Nam dùng 在哪里).',
        toneRule: 'nǎr đọc uốn lưỡi nhẹ ở cuối âm.',
        hotspotLabel: 'Hỏi vị trí 在哪儿',
        strokeKey: '问',
      },
      {
        title: 'Vị Trí Trên Bàn & Bên Trong',
        hanzi: '桌子上面',
        pinyin: 'zhuōzi shàngmian',
        vietnamese: 'Phía trên mặt bàn',
        englishHint: 'On the table',
        speakerQuote: 'Thẩm Thanh Loan: 密信在桌子里面，不在上面。(Mật thư ở trong ngăn bàn, không ở trên mặt bàn.)',
        narration: 'Phương vị từ tiếng Trung (上, 下, 里, 前面, 后面) luôn đặt SAU danh từ (Bàn + trên = Trên bàn).',
        toneRule: 'zi và mian đọc thanh nhẹ tự nhiên.',
        hotspotLabel: 'Phương vị từ đặt SAU danh từ',
        strokeKey: '安',
      },
      {
        title: 'Sẵn Sàng Sát Hạch Giữa Kỳ',
        hanzi: '在这儿',
        pinyin: 'zài zhèr',
        vietnamese: 'Ở ngay đây',
        englishHint: 'Right here',
        speakerQuote: 'Thẩm Thanh Loan: 线索就在这儿！准备中期考核吧！(Manh mối ở ngay đây! Chuẩn bị sát hạch giữa kỳ nhé!)',
        narration: 'Hoàn tất Hồi 1–6! Mở Khảo Hạch Giữa Kỳ *Sát Hạch Lục Sự Nhập Phủ* trong Thư Các để nhận +50 Danh vọng.',
        toneRule: 'zài và zhèr đều là thanh 4, dứt khoát rõ ràng.',
        hotspotLabel: 'Mốc Khảo Hạch Giữa Kỳ',
        strokeKey: '我',
      },
    ]),
  },
  {
    id: 7,
    phase: 'half2',
    title: 'Hồi 7: Di Chuyển & Nhịp Sống Nha Môn',
    subtitle: 'Rèn luyện động từ hành động, cấu trúc 在 + Địa điểm + Động từ & câu liên động',
    grammarFocus: 'Động từ hành động & trật tự 在 + Địa điểm + Động từ (Câu liên động)',
    vocabFocus: '去, 来, 回, 坐, 住, 吃, 喝, 看, 听, 说, 读, 写, 工作, 学习, 睡觉',
    scenes: makeFourScenes([
      {
        title: 'Học Tập Tại Phủ Nha',
        hanzi: '在家学习',
        pinyin: 'zài jiā xuéxí',
        vietnamese: 'Ở nhà học tập',
        englishHint: 'Study at home',
        speakerQuote: 'Lý Triêu Tu: 我今天在家学习汉语。(Hôm nay ta ở nhà học tiếng Trung.)',
        narration: 'Nhớ trật tự vàng tiếng Trung: Chủ ngữ + Thời gian + 在 + Địa điểm + Động từ (Địa điểm luôn đứng TRƯỚC hành động!).',
        toneRule: 'xuéxí cả hai âm đều thanh 2; nhớ chữ x gặp ü bỏ 2 dấu chấm.',
        hotspotLabel: 'Trật tự 在 + Địa điểm + Động từ',
        strokeKey: '我',
      },
      {
        title: 'Câu Liên Động 去 + Làm Gì',
        hanzi: '去喝茶',
        pinyin: 'qù hē chá',
        vietnamese: 'Đi uống trà',
        englishHint: 'Go drink tea',
        speakerQuote: 'Bùi Chiêu Ly: 我们去茶馆看书吧！(Chúng ta tới trà quán đọc sách nhé!)',
        narration: 'Câu liên động dùng 2 động từ nối tiếp: Động từ 1 (去/来/坐) + Động từ 2 chỉ mục đích (喝茶/看书/买东西).',
        toneRule: 'qù đọc tròn môi (q + ü), thanh 4 rơi mạnh.',
        hotspotLabel: 'Câu liên động HSK 1',
        strokeKey: '茶',
      },
      {
        title: 'Đọc Công Văn & Viết Báo Cáo',
        hanzi: '写汉字',
        pinyin: 'xiě Hànzì',
        vietnamese: 'Viết chữ Hán',
        englishHint: 'Write Hanzi',
        speakerQuote: 'Thẩm Thanh Loan: 公子每天读公文、写汉字。(Công tử mỗi ngày đọc công văn, viết chữ Hán.)',
        narration: 'Bộ tứ kỹ năng ngôn ngữ: 听 (nghe) · 说 (nói) · 读 (đọc) · 写 (viết).',
        toneRule: 'xiě thanh 3 trầm; Hànzì hai thanh 4 dứt khoát.',
        hotspotLabel: 'Bộ tứ 听 · 说 · 读 · 写',
        strokeKey: '你',
      },
      {
        title: 'Tan Ca Trở Về',
        hanzi: '回家',
        pinyin: 'huí jiā',
        vietnamese: 'Về nhà',
        englishHint: 'Go home',
        speakerQuote: 'Tô Minh Nguyệt: 很晚了，早点儿回家睡觉吧！(Khuya rồi, về nhà nghỉ ngơi sớm nhé!)',
        narration: 'Giữ nhịp công vụ và nghỉ ngơi điều độ giúp Lý Triêu Tu duy trì phong độ suốt hành trình.',
        toneRule: 'huí thanh 2 đi lên; jiā thanh 1 ngang cao.',
        hotspotLabel: 'Nhịp sống Trường An',
        strokeKey: '安',
      },
    ]),
  },
  {
    id: 8,
    phase: 'half2',
    title: 'Hồi 8: Tâm Ý Trong Yến Tiệc Vườn Trà',
    subtitle: 'Bày tỏ mong muốn, năng lực, sở thích & ẩm thực cùng Ngũ Mỹ Nhân',
    grammarFocus: 'Động từ năng nguyện 想 / 要 / 会 / 能 & phân biệt 会 vs 能, 想 vs 要',
    vocabFocus: '想, 要, 会, 能, 喜欢, 认识, 汉语, 汉字, 菜, 米饭, 水果',
    scenes: makeFourScenes([
      {
        title: 'Mong Muốn Nhẹ Nhàng 想',
        hanzi: '想喝茶',
        pinyin: 'xiǎng hē chá',
        vietnamese: 'Muốn uống trà',
        englishHint: 'Would like to drink tea',
        speakerQuote: 'Lý Triêu Tu: 我想喝茶，也想吃水果。(Ta muốn uống trà, cũng muốn ăn hoa quả.)',
        narration: 'Phân biệt 想 (muốn nhẹ nhàng, lịch sự) với 要 (cần/muốn dứt khoát, đặt món).',
        toneRule: 'xiǎng thanh 3 trầm sâu trước hē thanh 1.',
        hotspotLabel: 'Phân biệt 想 / 要',
        strokeKey: '茶',
      },
      {
        title: 'Kỹ Năng Học Được 会',
        hanzi: '会说汉语',
        pinyin: 'huì shuō Hànyǔ',
        vietnamese: 'Biết nói tiếng Trung',
        englishHint: 'Can speak Chinese',
        speakerQuote: 'Bùi Chiêu Ly: 公子会说汉语，也会写诗！(Công tử biết nói tiếng Hán, lại biết làm thơ!)',
        narration: 'Phân biệt 会 (kỹ năng do học tập mà biết) với 能 (có điều kiện/khả năng thực hiện trong tình huống cụ thể).',
        toneRule: 'huì thanh 4; shuō thanh 1; Hànyǔ thanh 4 + thanh 3.',
        hotspotLabel: 'Phân biệt 会 / 能',
        strokeKey: '我',
      },
      {
        title: 'Tâm Ý Yêu Thích 喜欢',
        hanzi: '很喜欢',
        pinyin: 'hěn xǐhuan',
        vietnamese: 'Rất thích',
        englishHint: 'Really like',
        speakerQuote: 'Thẩm Thanh Loan: 我很喜欢长安的茶和菜。(Ta rất thích trà và món ăn Trường An.)',
        narration: 'Giữa yến tiệc vườn trà, trao đổi sở thích giúp Lý Triêu Tu tăng nhanh hảo cảm Tâm Ý với các hồng nhan.',
        toneRule: 'hěn xǐ biến điệu đọc thành hén xǐ; huan đọc thanh nhẹ.',
        hotspotLabel: 'Yến tiệc vườn trà',
        strokeKey: '好',
      },
      {
        title: 'Rất Vui Được Quen Biết',
        hanzi: '认识你',
        pinyin: 'rènshi nǐ',
        vietnamese: 'Quen biết bạn',
        englishHint: 'Meet / Know you',
        speakerQuote: 'Lý Triêu Tu: 认识你很高兴！(Rất vui được quen biết cô nương!)',
        narration: 'Câu giao tiếp vàng chốn quan trường và tiệc trà Đại Đường.',
        toneRule: 'rèn thanh 4 uốn lưỡi; shi đọc thanh nhẹ.',
        hotspotLabel: 'Câu giao tiếp vàng',
        strokeKey: '你',
      },
    ]),
  },
  {
    id: 9,
    phase: 'half2',
    title: 'Hồi 9: Gió Tuyết Đêm Trường & Sắc Thái Cảm Xúc',
    subtitle: 'Miêu tả thời tiết, sức khỏe, ngoại hình & câu cảm thán 太...了',
    grammarFocus: 'Câu vị ngữ tính từ với 很, cảm thán 太...了 & hỏi cách thức 怎么 / 怎么样',
    vocabFocus: '大, 小, 多, 少, 冷, 热, 天气, 下雨, 高兴, 漂亮, 身体, 爱, 很, 太...了',
    scenes: makeFourScenes([
      {
        title: 'Thời Tiết Đêm Trường An',
        hanzi: '天气很冷',
        pinyin: 'tiānqì hěn lěng',
        vietnamese: 'Thời tiết rất lạnh',
        englishHint: 'The weather is very cold',
        speakerQuote: 'Bùi Chiêu Ly: 今天天气很冷，外面下雨了。(Hôm nay trời rất lạnh, bên ngoài đổ mưa rồi.)',
        narration: 'Câu vị ngữ tính từ tiếng Trung dùng 很 trước tính từ (天气很冷), tuyệt đối không dùng 是 (sai: 天气是冷).',
        toneRule: 'hěn lěng biến điệu hai thanh 3 → đọc thành hén lěng.',
        hotspotLabel: 'Vị ngữ tính từ với 很',
        strokeKey: '安',
      },
      {
        title: 'Lời Khen Cảm Thán 太...了',
        hanzi: '太漂亮了',
        pinyin: 'tài piàoliang le',
        vietnamese: 'Đẹp quá đi mất!',
        englishHint: 'So beautiful!',
        speakerQuote: 'Lý Triêu Tu: 沈姑娘今天太漂亮了！(Thẩm cô nương hôm nay xinh đẹp quá!)',
        narration: 'Cấu trúc cảm thán cực tự nhiên: 太 + Tính từ + 了 (太好了 Tuyệt quá! · 太冷了 Lạnh quá!).',
        toneRule: 'liang và le đều đọc thanh nhẹ.',
        hotspotLabel: 'Cảm thán 太...了',
        strokeKey: '好',
      },
      {
        title: 'Hỏi Thăm Sức Khỏe',
        hanzi: '身体怎么样',
        pinyin: 'shēntǐ zěnmeyàng',
        vietnamese: 'Sức khỏe thế nào?',
        englishHint: 'How is your health?',
        speakerQuote: 'Thẩm Thanh Loan: 公子身体怎么样？喝一点儿热茶吧！(Sức khỏe công tử thế nào? Uống một chút trà nóng nhé!)',
        narration: 'Dùng 怎么样 để hỏi tình trạng/nhận xét ("như thế nào?"), và 一点儿 ("một chút") cho lời mời dịu dàng.',
        toneRule: 'zěn thanh 3, me thanh nhẹ, yàng thanh 4.',
        hotspotLabel: 'Hỏi thăm 怎么样',
        strokeKey: '茶',
      },
      {
        title: 'Niềm Vui Dưới Đèn Lồng',
        hanzi: '很高兴',
        pinyin: 'hěn gāoxìng',
        vietnamese: 'Rất vui mừng',
        englishHint: 'Very happy',
        speakerQuote: 'Bùi Chiêu Ly: 看到公子平安，我很高兴。(Thấy công tử bình an, thiếp rất vui.)',
        narration: 'Ghi nhớ các cặp tính từ trái nghĩa HSK 1: 大↔小 (lớn/nhỏ), 多↔少 (nhiều/ít), 冷↔热 (lạnh/nóng).',
        toneRule: 'gāo thanh 1 ngang cao; xìng thanh 4 dứt khoát.',
        hotspotLabel: 'Cặp tính từ đối nghĩa',
        strokeKey: '好',
      },
    ]),
  },
  {
    id: 10,
    phase: 'half2',
    title: 'Hồi 10: Phép Biến Điệu & Câu Hỏi Mở Rộng',
    subtitle: 'Làm chủ biến điệu 不 · 一 · Thanh 3 và phó từ 都 · 和 · 请 · 呢',
    grammarFocus: 'Quy tắc biến điệu 不 / 一 / Thanh 3 + Phó từ 都, liên từ 和 & hỏi tiếp nối 呢',
    vocabFocus: '不, 一, 都, 和, 请, 呢, 怎么, 一下',
    scenes: makeFourScenes([
      {
        title: 'Biến Điệu Của 不 (bù → bú)',
        hanzi: '不是',
        pinyin: 'bú shì',
        vietnamese: 'Không phải',
        englishHint: 'Is not',
        speakerQuote: 'Lý Triêu Tu: 这不是普通的玉佩。(Đây không phải miếng ngọc bội tầm thường.)',
        narration: 'Quy tắc biến điệu 不: đứng trước thanh 4 (như 是 shì, 去 qù, 对 duì), bù tự động đọc thành thanh 2 (bú)!',
        toneRule: 'bù + thanh 4 → đọc bú (bú shì, bú qù, bú duì).',
        hotspotLabel: 'Biến điệu 不',
        strokeKey: '我',
      },
      {
        title: 'Biến Điệu Của 一 (yī → yí / yì)',
        hanzi: '一个',
        pinyin: 'yí gè',
        vietnamese: 'Một cái / một người',
        englishHint: 'One (item)',
        speakerQuote: 'Tô Minh Nguyệt: 买一个茶杯，看一会儿书。(Mua một chén trà, đọc một lát sách.)',
        narration: '一 đọc nguyên yī khi đếm số; đứng trước thanh 4 đọc yí (yí gè); đứng trước thanh 1, 2, 3 đọc yì (yì bēi, yì běn).',
        toneRule: '一 biến điệu thông minh theo thanh phía sau.',
        hotspotLabel: 'Biến điệu 一',
        strokeKey: '茶',
      },
      {
        title: 'Phó Từ 都 & Liên Từ 和',
        hanzi: '我们都',
        pinyin: 'wǒmen dōu',
        vietnamese: 'Chúng ta đều',
        englishHint: 'We all',
        speakerQuote: 'Bùi Chiêu Ly: 我和沈姑娘都相信你。(Ta và Thẩm cô nương đều tin tưởng chàng.)',
        narration: 'Nhớ vị trí: 都 luôn đứng TRƯỚC động từ/tính từ và SAU chủ ngữ số nhiều; 和 chỉ nối danh từ (không nối 2 câu!).',
        toneRule: 'dōu thanh 1 ngang cao; men đọc thanh nhẹ.',
        hotspotLabel: 'Cấu trúc A 和 B 都...',
        strokeKey: '你',
      },
      {
        title: 'Câu Hỏi Ngắn Gọn Với 呢',
        hanzi: '你呢',
        pinyin: 'nǐ ne',
        vietnamese: 'Còn bạn thì sao?',
        englishHint: 'And you?',
        speakerQuote: 'Thẩm Thanh Loan: 我想喝热茶，你呢？(Ta muốn uống trà nóng, còn công tử thì sao?)',
        narration: 'Thêm 呢 sau danh từ/đại từ để hỏi ngược lại cực tự nhiên ("...thì sao?"), hoặc hỏi vị trí ("Sách của ta đâu rồi?" → 我的书呢？).',
        toneRule: 'ne luôn đọc thanh nhẹ.',
        hotspotLabel: 'Trợ từ ngữ khí 呢',
        strokeKey: '问',
      },
    ]),
  },
  {
    id: 11,
    phase: 'half2',
    title: 'Hồi 11: Mật Hội Dưới Ánh Đèn Lồng',
    subtitle: 'Tổng ôn liên hoàn Tứ Đại Trụ Cột câu HSK 1: 是 · 有 · 在 · 很/想/会/能',
    grammarFocus: 'Liên hoàn 4 trụ cột ngữ pháp HSK 1 qua tình huống mật hội Trường An',
    vocabFocus: '是, 有, 没有, 在, 很, 想, 会, 能, 线索, 玉佩',
    scenes: makeFourScenes([
      {
        title: 'Trụ Cột 1 · Khẳng Định Thân Phận 是',
        hanzi: '我是',
        pinyin: 'wǒ shì',
        vietnamese: 'Ta là',
        englishHint: 'I am',
        speakerQuote: 'Bùi Chiêu Ly: 你是皇子，不是普通录事。(Chàng là Hoàng tử, không phải Lục sự tầm thường.)',
        narration: 'Đêm mật hội đèn lồng: Bùi Chiêu Ly đối chiếu gia phả cổ với nửa miếng ngọc bội mây rồng của Lý Triêu Tu.',
        toneRule: 'shì thanh 4 uốn lưỡi dứt khoát.',
        hotspotLabel: 'Trụ cột 1: 是 / 不是',
        strokeKey: '我',
      },
      {
        title: 'Trụ Cột 2 · Nắm Giữ Manh Mối 有',
        hanzi: '有线索',
        pinyin: 'yǒu xiànsuǒ',
        vietnamese: 'Có manh mối',
        englishHint: 'Have clues',
        speakerQuote: 'Thẩm Thanh Loan: 档案里有线索，没有漏洞。(Trong hồ sơ có manh mối, không có sơ hở.)',
        narration: 'Khẳng định dùng 有, phủ định luôn dùng 没有 — tổng hợp hồ sơ kho công văn và sổ Tây Thị.',
        toneRule: 'yǒu thanh 3; xiàn thanh 4; suǒ thanh 3.',
        hotspotLabel: 'Trụ cột 2: 有 / 没有',
        strokeKey: '问',
      },
      {
        title: 'Trụ Cột 3 · Định Vị Mật Hội 在',
        hanzi: '在茶亭',
        pinyin: 'zài chátíng',
        vietnamese: 'Ở trà đình',
        englishHint: 'At the tea pavilion',
        speakerQuote: 'Tô Minh Nguyệt: 我们晚上在茶亭见面。(Tối nay chúng ta gặp nhau ở trà đình.)',
        narration: 'Luôn đặt cụm 在 + Địa điểm ngay TRƯỚC hành động (见面 gặp mặt).',
        toneRule: 'zài thanh 4; chá thanh 2; tíng thanh 2.',
        hotspotLabel: 'Trụ cột 3: 在 + Địa điểm',
        strokeKey: '茶',
      },
      {
        title: 'Trụ Cột 4 · Quyết Tâm Phục Vị 能',
        hanzi: '能成功',
        pinyin: 'néng chénggōng',
        vietnamese: 'Có thể thành công',
        englishHint: 'Can succeed',
        speakerQuote: 'Lý Triêu Tu: 有你们在，我一定能成功！(Có các nàng bên cạnh, ta nhất định sẽ thành công!)',
        narration: 'Sẵn sàng bước vào Hồi 12 — Đêm Giao Thừa Thăng Phẩm & Đại Khảo HSK 1!',
        toneRule: 'néng thanh 2; chéng thanh 2; gōng thanh 1.',
        hotspotLabel: 'Trụ cột 4: 很 / 想 / 会 / 能',
        strokeKey: '安',
      },
    ]),
  },
  {
    id: 12,
    phase: 'half2',
    title: 'Hồi 12: Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2',
    subtitle: 'Tổng kết HSK 1, nhận sắc phong Thất phẩm Phán quan & mở lối Thiên 2',
    grammarFocus: 'Tổng kết 12 Hồi HSK 1 & chuẩn bị bước sang Thiên 2: Phủ Doãn Kỳ Án',
    vocabFocus: '升官, 判官, 案子, 以后, 一起, 准备, 平安, 再见',
    milestoneTag: 'Đại Khảo Cuối Kỳ HSK 1 (Hồi 7–12 · +100 Danh vọng)',
    scenes: makeFourScenes([
      {
        title: 'Sắc Phong Thăng Phẩm',
        hanzi: '升官',
        pinyin: 'shēngguān',
        vietnamese: 'Thăng quan tiến chức',
        englishHint: 'Promotion',
        speakerQuote: 'Thẩm Thanh Loan: 恭喜无尘公子升官为七品判官！(Chúc mừng Vô Trần công tử thăng Thất phẩm Phán quan!)',
        narration: 'Đêm giao thừa phủ nha rực sáng đèn lồng — Lý Triêu Tu hoàn thành chặng Tiềm Long Tại Dã (HSK 1).',
        toneRule: 'Cả shēng và guān đều là thanh 1 ngang cao.',
        hotspotLabel: 'Sắc phong Thất phẩm',
        strokeKey: '好',
      },
      {
        title: 'Đồng Hành Dài Lâu 一起',
        hanzi: '一起准备',
        pinyin: 'yìqǐ zhǔnbèi',
        vietnamese: 'Cùng nhau chuẩn bị',
        englishHint: 'Prepare together',
        speakerQuote: 'Bùi Chiêu Ly: 以后我们一起查这个案子。(Sau này chúng ta cùng nhau điều tra vụ án này.)',
        narration: 'Nhớ biến điệu 一 trước thanh 3: yìqǐ (cùng nhau), đặt trước động từ hành động.',
        toneRule: 'yì thanh 4 + qǐ thanh 3; zhǔn thanh 3 + bèi thanh 4.',
        hotspotLabel: 'Chuẩn bị Thiên 2',
        strokeKey: '我',
      },
      {
        title: 'Chúc Trường An Bình An',
        hanzi: '平安',
        pinyin: 'píng\'ān',
        vietnamese: 'Bình an',
        englishHint: 'Peace & safety',
        speakerQuote: 'Lý Triêu Tu: 祝长安平安，祝各位平安！(Chúc Trường An bình an, chúc mọi người bình an!)',
        narration: 'Mật chiếu điều tra vụ án ngân khố kinh thành bị rút ruột vừa được chuyển tới bàn Phán quan.',
        toneRule: 'píng thanh 2 bật hơi nhẹ; ān thanh 1 ngang cao.',
        hotspotLabel: 'Mật chiếu ngân khố',
        strokeKey: '安',
      },
      {
        title: 'Mở Cánh Cửa Thiên 2 (HSK 2)',
        hanzi: '以后见',
        pinyin: 'yǐhòu jiàn',
        vietnamese: 'Hẹn gặp ở chặng kế tiếp',
        englishHint: 'See you ahead',
        speakerQuote: 'Tô Minh Nguyệt: 府尹奇案等着公子呢！(Phủ Doãn Kỳ Án đang chờ công tử đó!)',
        narration: 'Hoàn tất Đại Khảo Cuối Kỳ HSK 1 trong Thư Các để nhận +100 Danh vọng và mở khóa Thiên 2: Phủ Doãn Kỳ Án!',
        toneRule: 'yǐ thanh 3, hòu thanh 4, jiàn thanh 4.',
        hotspotLabel: 'Đại Khảo Cuối Kỳ HSK 1',
        strokeKey: '你',
      },
    ]),
  },
];

// Backward-compatible default scenes alias
export const COMIC_SCENES: ComicScene[] = HSK1_EPISODES[0].scenes;

export const HSK_ROADMAP_6_PARTS: HskRoadmapPart[] = [
  {
    level: 'HSK 1',
    title: 'Thiên 1: Tiềm Long Tại Dã',
    rank: 'Cửu phẩm Lục sự (Lý Triêu Tu ẩn danh)',
    setting: 'Nha môn Trường An & Chợ Tây Thị (12 Hồi + 2 Kỳ Khảo Hạch)',
    plotSummary: 'Ẩn danh làm Cửu phẩm Lục sự, kết giao Thẩm Thanh Loan, Bùi Chiêu Ly, Tô Minh Nguyệt, xử lý công văn & vượt 2 kỳ sát hạch thăng Thất phẩm Phán quan.',
    grammarSummary: 'Pinyin, biến điệu (不, 一, thanh 3), 是 / 有 / 在 / 想 / 会 / 能, lượng từ & thời gian.',
  },
  {
    level: 'HSK 2',
    title: 'Thiên 2: Phủ Doãn Kỳ Án',
    rank: 'Thất phẩm Phán quan',
    setting: 'Các phường thị Trường An & Ngân khố kinh thành',
    plotSummary: 'Nhận mật chiếu điều tra ngân khố bị rút ruột. Tô Minh Nguyệt mở sổ Tây Thị, y nữ Diệp Thanh Dao xuất hiện phát hiện kỳ độc trên thỏi bạc bị đánh tráo.',
    grammarSummary: 'Động thái 了 / 着 / 过, 已经 / 正在 / 就 / 才, so sánh 比 / 更 / 最, bổ ngữ 得 & 因为...所以....',
  },
  {
    level: 'HSK 3',
    title: 'Thiên 3: Khâm Sai Tây Hành',
    rank: 'Ngũ phẩm Khâm sai',
    setting: 'Châu quận biên viễn & tuyến thương lộ phía Tây',
    plotSummary: 'Truy đường dây bạc lậu ra biên ải. Giữa bão cát và phục kích, nữ tướng Mộ Dung Sương xuất hiện giải vây, hợp lực cùng Bùi Chiêu Ly phá âm mưu thương lộ.',
    grammarSummary: 'Câu chữ 把 & bị động 被, bổ ngữ kết quả (完/懂/到/好), bổ ngữ xu hướng & 只要...就... / 只有...才....',
  },
  {
    level: 'HSK 4',
    title: 'Thiên 4: Triều Đường Phong Vân',
    rank: 'Tam phẩm Thượng thư',
    setting: 'Hoàng thành Đại Minh Cung & Sứ quán ngoại bang',
    plotSummary: 'Trở về Đại Minh Cung đối đầu sứ bộ ngoại bang. Bùi Chiêu Ly & Diệp Thanh Dao giúp giải mã mật thư, phá âm mưu đầu độc quốc yến & ghép khớp nửa mảnh ngọc bội thứ hai.',
    grammarSummary: 'Văn phong trang trọng, chính sự – ngoại giao, câu phức 既然...就..., 无论...都..., 即使...也....',
  },
  {
    level: 'HSK 5',
    title: 'Thiên 5: Cửu Ngũ Chí Tôn',
    rank: 'Nhất phẩm Nhiếp chính → Hoàng đế',
    setting: 'Điện Hàm Nguyên & Kinh đô Trường An',
    plotSummary: 'Quyền thần binh biến tại Điện Hàm Nguyên. Lý Triêu Tu công khai huyết thống Tứ Hoàng tử, Ngũ Mỹ Nhân hợp lực hộ giá, chàng đăng cơ & sắc phong Hoàng hậu Bùi Chiêu Ly.',
    grammarSummary: 'Thành ngữ 4 chữ, điển cố lịch sử, hùng biện thuyết phục & đọc hiểu văn bản dài.',
  },
  {
    level: 'HSK 6',
    title: 'Thiên 6: Thịnh Thế Trường An',
    rank: 'Thiên tử Đại Đường',
    setting: 'Con đường Tơ lụa & bang giao bốn phương',
    plotSummary: 'Thái bình thịnh thế rực rỡ trên Con đường Tơ lụa. Hoàng đế Lý Triêu Tu cùng ngũ vị hồng nhan trị quốc an dân, đưa Trường An lên đỉnh cao phồn hoa.',
    grammarSummary: 'Cận nghĩa tinh tế, văn ngôn – hiện đại đan xen, văn bản ngoại giao & quốc sự đỉnh cao.',
  },
];

export const VN_DIALOGUE_STEPS: VNDialogueStep[] = [
  {
    id: 'vn-1',
    speaker: 'Thẩm Thanh Loan',
    mood: 'Ấm áp · Đón tiếp',
    line: 'Ta là Thẩm Thanh Loan, giữ kho công văn tại phủ nha. Công tử Vô Trần (Lý Triêu Tu) mới đến Chu Tước Nhai, hãy chọn câu chào lịch sự đúng chuẩn để mở đầu nhé!',
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    vietnamese: 'Xin chào',
    note: 'Đọc biến điệu thanh 3: ní hǎo · Nền tảng giao tiếp HSK 1.',
    choices: [
      {
        id: 'c1',
        hanzi: '你好！请问这里是长安吗？',
        pinyin: 'Nǐ hǎo! Qǐng wèn zhèlǐ shì Cháng\'ān ma?',
        vietnamese: 'Xin chào! Xin hỏi đây có phải là Trường An không?',
        isCorrect: true,
        praiseReply: 'Khí chất quả nhiên bất phàm! Đúng vậy, đây là Trường An. Công tử dùng cả "你好" và "请问" rất tự nhiên (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 1,
      },
      {
        id: 'c2',
        hanzi: '再见！没有钱。',
        pinyin: 'Zàijiàn! Méi yǒu qián.',
        vietnamese: 'Tạm biệt! Không có tiền.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Khoan đã công tử ơi, ta vừa mới gặp mặt sao đã nói "再见" (tạm biệt) rồi? Hãy tìm câu bắt đầu bằng lời chào nhé.',
        socraticHint2: 'Gợi ý nhỏ: Cụm từ chào hỏi đang treo ngay trên cuộn thư bên trái đó — bắt đầu bằng hai chữ có nghĩa "Xin chào"!',
        nextStepIndex: 1,
      },
    ],
  },
  {
    id: 'vn-2',
    speaker: 'Thẩm Thanh Loan',
    mood: 'Tinh tế · Hỏi thăm',
    line: 'Thẩm Thanh Loan liếc thấy nửa miếng ngọc bội mây rồng nhưng giữ kín bí mật. Nàng hỏi: "Trong hành lý công tử có mang theo sách hay trà không?" — Dùng mẫu câu phủ định của 有 thế nào cho chuẩn?',
    hanzi: '没有',
    pinyin: 'méi yǒu',
    vietnamese: 'Không có',
    note: 'Quy tắc vàng HSK 1: Phủ định của 有 luôn là 没有 (tuyệt đối không dùng 不有).',
    choices: [
      {
        id: 'c3',
        hanzi: '我还没有书，但我想喝茶。',
        pinyin: 'Wǒ hái méiyǒu shū, dàn wǒ xiǎng hē chá.',
        vietnamese: 'Ta vẫn chưa có sách, nhưng ta muốn uống trà.',
        isCorrect: true,
        praiseReply: 'Rất chuẩn xác! Công tử không hề mắc bẫy "不有" như nhiều người mới học. Bếp trà vừa sôi, mời công tử thưởng trà (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 2,
      },
      {
        id: 'c4',
        hanzi: '我不有书，不有茶。',
        pinyin: 'Wǒ bù yǒu shū, bù yǒu chá.',
        vietnamese: 'Ta không có sách, không có trà.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Thẩm Thanh Loan khẽ mỉm cười suy tư: Trong tiếng Trung, chữ 有 (có) rất kén chọn, không chịu đi cùng chữ 不 đâu công tử.',
        socraticHint2: 'Gợi ý bước 2: Hãy nhìn cuộn thư bên trái — từ phủ định dành riêng cho 有 bắt đầu bằng thanh 2 (méi...).',
        nextStepIndex: 2,
      },
    ],
  },
  {
    id: 'vn-3',
    speaker: 'Thẩm Thanh Loan',
    mood: 'Dịu dàng · Mời trà',
    line: 'Mời công tử dùng chén trà nóng. Khi muốn nói "Hôm nay ta ở Trường An học tiếng Trung", công tử sắp xếp cụm địa điểm "在长安" ở đâu?',
    hanzi: '在长安',
    pinyin: 'zài Cháng\'ān',
    vietnamese: 'Ở Trường An',
    note: 'Trật tự câu tiếng Trung: Chủ ngữ + Thời gian + 在 + Địa điểm + Hành động.',
    choices: [
      {
        id: 'c5',
        hanzi: '我今天在长安学习汉语。',
        pinyin: 'Wǒ jīntiān zài Cháng\'ān xuéxí Hànyǔ.',
        vietnamese: 'Hôm nay ta ở Trường An học tiếng Trung.',
        isCorrect: true,
        praiseReply: 'Xuất sắc! Đưa địa điểm "在长安" lên TRƯỚC động từ "学习" mới đúng phong thái người bản xứ (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 3,
      },
      {
        id: 'c6',
        hanzi: '我今天学习汉语在长安。',
        pinyin: 'Wǒ jīntiān xuéxí Hànyǔ zài Cháng\'ān.',
        vietnamese: 'Hôm nay ta học tiếng Trung ở Trường An.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Câu này nghe hơi giống trật tự tiếng Việt mất rồi! Tiếng Trung thích nói "Ở đâu" rồi mới nói "Làm gì".',
        socraticHint2: 'Gợi ý bước 2: Hãy chuyển cụm "在长安" đứng ngay trước động từ "学习汉语" nhé!',
        nextStepIndex: 3,
      },
    ],
  },
  {
    id: 'vn-4',
    speaker: 'Thẩm Thanh Loan',
    mood: 'Thán phục · Khích lệ',
    line: 'Tuyệt vời! Chỉ trong một nhịp Bếp Trà 20 phút, công tử đã vượt qua vòng đối đáp đầu tiên. Hãy tiếp tục chinh phục 12 Hồi HSK 1 và 2 Kỳ Khảo Hạch để tiến bước lên Thất phẩm Phán quan nhé!',
    hanzi: '谢谢',
    pinyin: 'xiè xie',
    vietnamese: 'Cảm ơn',
    note: 'Hoàn thành nhịp đối thoại 1:1 · Có thể xuất tóm tắt Markdown tiến độ ở thanh đáy.',
  },
];

export const FOUR_TONES_DATA: ToneCard[] = [
  {
    tone: 1,
    name: 'Thanh 1 (Âm bình)',
    mark: '¯',
    examplePinyin: 'mā',
    exampleHanzi: '妈',
    meaning: 'Mẹ',
    pitchDesc: 'Cao, phẳng và kéo dài đều (5 → 5).',
    svgPath: 'M 14 20 L 86 20',
  },
  {
    tone: 2,
    name: 'Thanh 2 (Dương bình)',
    mark: 'ˊ',
    examplePinyin: 'má',
    exampleHanzi: '麻',
    meaning: 'Cây gai / Tê',
    pitchDesc: 'Đi lên rõ rệt như dấu sắc hỏi ngạc nhiên (3 → 5).',
    svgPath: 'M 14 54 L 86 18',
  },
  {
    tone: 3,
    name: 'Thanh 3 (Thượng thanh)',
    mark: 'ˇ',
    examplePinyin: 'mǎ',
    exampleHanzi: '马',
    meaning: 'Con ngựa',
    pitchDesc: 'Hạ xuống sâu rồi hơi vồng lên (2 → 1 → 4).',
    svgPath: 'M 14 48 L 46 74 L 86 30',
  },
  {
    tone: 4,
    name: 'Thanh 4 (Khứ thanh)',
    mark: 'ˋ',
    examplePinyin: 'mà',
    exampleHanzi: '骂',
    meaning: 'Mắng',
    pitchDesc: 'Rơi nhanh, mạnh và dứt khoát từ cao xuống thấp (5 → 1).',
    svgPath: 'M 14 18 L 86 72',
  },
];

export const LEARNING_MODULES: LearningModule[] = [
  { id: 1, title: 'Nhịp học 20 phút/ngày (Bếp Trà)', duration: 'Mỗi ngày', summary: '12–15 phút bài chính + 5–8 phút luyện đối thoại cùng Ngũ Mỹ Nhân.' },
  { id: 2, title: 'Pinyin, 4 Thanh & Biến điệu', duration: 'Nhập môn', summary: 'Cao độ mā má mǎ mà, biến điệu Thanh 3, 不 (bú), 一 (yí/yì) và j/q/x/y + ü.' },
  { id: 3, title: 'Hội thoại 1:1 Visual Novel', duration: 'Gợi ý Socratic', summary: 'Chọn hồng nhan đồng hành, trả lời sai nhận gợi ý từng bước không lộ đáp án.' },
  { id: 4, title: '12 Hồi HSK 1 & 6 Thiên HSK 1–6', duration: 'Tiềm Long Tại Dã', summary: 'Hành trình Lý Triêu Tu từ Cửu phẩm Lục sự lên Thiên tử Đại Đường.' },
  { id: 5, title: 'Giải mã hình tượng & viết Hán tự', duration: 'Mễ Tự Cách', summary: 'Tranh nguồn gốc xuyên không dễ thương + tập viết nét trực tiếp.' },
  { id: 6, title: 'Hồng Nhan Các & Thanh Tâm Ý', duration: 'Ngũ Mỹ Nhân', summary: 'Bùi Chiêu Ly, Thẩm Thanh Loan, Tô Minh Nguyệt, Diệp Thanh Dao, Mộ Dung Sương.' },
  { id: 7, title: 'Tứ đại trụ cột ngữ pháp HSK 1', duration: '是 · 有 · 在 · 想', summary: 'Đối chiếu trực quan với tiếng Việt, tránh lỗi 不有, 是好 và sai vị trí 在.' },
  { id: 8, title: '2 Kỳ Khảo Hạch Thăng Phẩm', duration: '+50 / +100 đ', summary: 'Sát Hạch Giữa Kỳ (Hồi 1–6) & Đại Khảo Cuối Kỳ (Hồi 7–12) thăng Thất phẩm.' },
  { id: 9, title: 'Lưu tự động & Xuất Markdown (.md)', duration: 'LocalStorage', summary: 'Tự động lưu Danh vọng, Tâm Ý, khảo hạch và xuất báo cáo .md bất cứ lúc nào.' },
];

// Milestone Exam 1: Sát Hạch Lục Sự Nhập Phủ (After Hồi 6 · +50 Danh vọng)
export const MIDTERM_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'm1',
    prompt: 'Khi nói "Ta không có tiền" (Hồi 3), phủ định đúng của chữ 有 là gì?',
    hanziDisplay: '有',
    options: ['不有钱 (bù yǒu qián)', '没有钱 (méi yǒu qián)', '很没有钱 (hěn méi yǒu qián)'],
    correctIndex: 1,
    hintStep1: 'Thẩm Thanh Loan gợi ý (Bước 1): Chữ 有 (có) là ngoại lệ đặc biệt trong tiếng Trung — không bao giờ đi chung với 不.',
    hintStep2: 'Thẩm Thanh Loan gợi ý (Bước 2): Chọn cụm gọn 3 chữ bắt đầu bằng âm thanh 2 "méi..." nhé công tử!',
    explanation: 'Phủ định của 有 bắt buộc dùng 没有 (méi yǒu), tuyệt đối không dùng 不有.',
  },
  {
    id: 'm2',
    prompt: 'Tại Chợ Tây Thị cùng Tô Minh Nguyệt (Hồi 5), nói "Hai quyển sách" đúng chuẩn lượng từ là?',
    hanziDisplay: '两本书',
    options: ['二本书 (èr běn shū)', '两本书 (liǎng běn shū)', '二个书 (èr gè shū)'],
    correctIndex: 1,
    hintStep1: 'Tô Minh Nguyệt gợi ý (Bước 1): Sách dùng lượng từ 本 (běn), và khi đếm số lượng đi trước lượng từ ta không dùng 二.',
    hintStep2: 'Tô Minh Nguyệt gợi ý (Bước 2): Hãy chọn phương án dùng chữ 两 (liǎng) đi kèm lượng từ 本 nhé!',
    explanation: 'Khi đếm số lượng có lượng từ (个, 本, 块), luôn dùng 两 (liǎng), không dùng 二.',
  },
  {
    id: 'm3',
    prompt: 'Trong tiếng Trung (Hồi 4 & Hồi 6), cách diễn đạt "Ngày 5 tháng 10" theo trật tự Lớn → Nhỏ là?',
    hanziDisplay: '十月五号',
    options: ['五号十月 (wǔ hào shí yuè)', '十月五号 (shí yuè wǔ hào)', '五月十号 (wǔ yuè shí hào)'],
    correctIndex: 1,
    hintStep1: 'Bùi Chiêu Ly gợi ý (Bước 1): Tiếng Trung luôn đặt đơn vị thời gian LỚN đứng trước (Tháng trước, Ngày sau).',
    hintStep2: 'Bùi Chiêu Ly gợi ý (Bước 2): Tháng 10 là 十月, ngày 5 là 五号 — ghép Tháng trước Ngày sau nhé!',
    explanation: 'Trật tự thời gian tiếng Trung đi từ Lớn → Nhỏ: Năm (年) → Tháng (月) → Ngày (号/日).',
  },
];

// Milestone Exam 2: Đại Khảo Cuối Kỳ HSK 1 (After Hồi 12 · +100 Danh vọng & Mở khóa Thiên 2 HSK 2)
export const FINAL_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'f1',
    prompt: 'Theo quy tắc biến điệu Hồi 10, hai chữ "不是" (không phải) và "一个" (một cái) đọc thực tế thế nào?',
    hanziDisplay: '不是 · 一个',
    options: [
      'Đọc thành bú shì và yí gè (cả hai nâng lên thanh 2)',
      'Giữ nguyên bù shì và yī gè',
      'Đọc thành bǔ shì và yǐ gè',
    ],
    correctIndex: 0,
    hintStep1: 'Thẩm Thanh Loan gợi ý (Bước 1): Khi 不 và 一 đứng trước một âm Thanh 4 (shì, gè), cả hai đều đổi giọng để tránh hai thanh 4 va vào nhau.',
    hintStep2: 'Thẩm Thanh Loan gợi ý (Bước 2): Âm biến điệu của 不 và 一 trước Thanh 4 đều đi lên thành Thanh 2 (bú / yí)!',
    explanation: 'Quy tắc biến điệu HSK 1: đứng trước thanh 4, bù → bú (bú shì) và yī → yí (yí gè).',
  },
  {
    id: 'f2',
    prompt: 'Muốn nói "Hôm nay ta ở Trường An học tiếng Trung" (Hồi 7) chuẩn trật tự địa điểm tiếng Trung?',
    hanziDisplay: '在长安学习',
    options: [
      '我今天学习汉语在长安。',
      '我今天在长安学习汉语。',
      '我在今天学习长安汉语。',
    ],
    correctIndex: 1,
    hintStep1: 'Bùi Chiêu Ly gợi ý (Bước 1): Trật tự vàng là: Chủ ngữ + Thời gian + Ở đâu (在...) + Làm gì.',
    hintStep2: 'Bùi Chiêu Ly gợi ý (Bước 2): Đưa cụm "在长安" đứng ngay TRƯỚC động từ "学习汉语" nhé công tử!',
    explanation: 'Trong tiếng Trung, trạng ngữ địa điểm (在 + nơi chốn) luôn đứng TRƯỚC động từ hành động.',
  },
  {
    id: 'f3',
    prompt: 'Khi nói "Hôm nay thời tiết rất đẹp" (Hồi 9), câu vị ngữ tính từ nào đúng chuẩn ngữ pháp HSK 1?',
    hanziDisplay: '天气很好',
    options: [
      '今天天气是好。',
      '今天天气很好。',
      '今天天气很不好很好。',
    ],
    correctIndex: 1,
    hintStep1: 'Bùi Chiêu Ly gợi ý (Bước 1): Tiếng Trung không dùng động từ "是" nối trực tiếp với tính từ "好" đâu nhé.',
    hintStep2: 'Bùi Chiêu Ly gợi ý (Bước 2): Chỉ cần đặt phó từ mức độ "很" ngay trước tính từ "好" là hoàn chỉnh!',
    explanation: 'Câu vị ngữ tính từ tiếng Trung dùng phó từ mức độ (很, 太...了), không dùng 是 trước tính từ.',
  },
];

// Backward-compatible alias for unit tests
export const CHAPTER_ONE_QUIZ: QuizQuestion[] = MIDTERM_EXAM_QUIZ;
