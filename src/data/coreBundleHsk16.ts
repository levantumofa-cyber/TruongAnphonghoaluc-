/**
 * TRƯỜNG AN PHONG HOA LỤC — COMPLETE CORE BUNDLE (HSK 1 – HSK 6)
 * 12 Hồi cốt truyện xuyên không của Hoàng tử Lý Triêu Tu + extraVocab / extraGrammar
 * + Chuyên đề mở rộng & ngoại truyện tuyến phụ + 12 đề thi (6 Giữa kỳ Hồi lẻ, 6 Cuối kỳ Hồi chẵn)
 * đủ 6 hợp phần (Từ vựng, Ngữ pháp, Nghe, Nói, Đọc, Viết) + Cổng kiểm tra & Mini-game "Ôn bù nhanh" 4 kỹ năng.
 */

export type CoreSkill = 'listen' | 'speak' | 'read' | 'write';
export type CoreChannel = 'side_story' | 'mini_game';
export type MiniGameType = 'listening_match' | 'tone_duel' | 'sentence_forge';
export type ExamSectionKey = 'vocab' | 'grammar' | 'listen' | 'speak' | 'read' | 'write';
export type CoreExamType = 'giua_ky' | 'cuoi_ky';

export const CORE_SKILLS: CoreSkill[] = ['listen', 'speak', 'read', 'write'];

export const CORE_SKILL_META: Record<
  CoreSkill,
  { label: string; shortLabel: string; hanzi: string; promptHint: string }
> = {
  listen: {
    label: 'Nghe hiểu',
    shortLabel: 'Nghe',
    hanzi: '听',
    promptHint: 'Nghe chuẩn âm zh-CN rồi xác nhận ý nghĩa câu thoại',
  },
  speak: {
    label: 'Phát âm & Nói',
    shortLabel: 'Nói',
    hanzi: '说',
    promptHint: 'Nghe mẫu thanh điệu và lặp lại to rõ theo phiên âm Pinyin',
  },
  read: {
    label: 'Đọc hiểu',
    shortLabel: 'Đọc',
    hanzi: '读',
    promptHint: 'Nhận diện chữ Hán trong ngữ cảnh hồ sơ & hội thoại Đại Đường',
  },
  write: {
    label: 'Viết & Ghép câu',
    shortLabel: 'Viết',
    hanzi: '写',
    promptHint: 'Gõ hoặc sắp xếp đúng trật tự chữ Hán theo cấu trúc chuẩn',
  },
};

export const EXAM_SECTION_META: Record<
  ExamSectionKey,
  { label: string; hanzi: string; badgeColor: string }
> = {
  vocab: { label: 'Từ vựng', hanzi: '词汇', badgeColor: '#734610' },
  grammar: { label: 'Ngữ pháp', hanzi: '语法', badgeColor: '#992425' },
  listen: { label: 'Nghe hiểu', hanzi: '听力', badgeColor: '#28664B' },
  speak: { label: 'Phản xạ Nói', hanzi: '口语', badgeColor: '#8A5A20' },
  read: { label: 'Đọc hiểu', hanzi: '阅读', badgeColor: '#3B2416' },
  write: { label: 'Viết chữ Hán', hanzi: '书写', badgeColor: '#6E191A' },
};

export const TA_CAST_ROSTER = {
  protagonist: {
    nameVi: 'Lý Triêu Tu',
    hanzi: '李兆修',
    pinyin: 'Lǐ Zhàoxiū',
    role: 'Hoàng tử xuyên không sang Đại Đường — Trường An',
  },
  heroines: [
    {
      nameVi: 'Thẩm Thanh Loan',
      hanzi: '沈清鸾',
      pinyin: 'Shěn Qīngluán',
      focus: 'Sổ sách, chữ viết, lễ nghi, phân tích manh mối',
    },
    {
      nameVi: 'Bùi Chiêu Ly',
      hanzi: '裴昭璃',
      pinyin: 'Péi Zhāolí',
      focus: 'Ngọc khí, vật chứng, tầng bí mật ẩn giấu',
    },
    {
      nameVi: 'Tô Minh Nguyệt',
      hanzi: '苏明月',
      pinyin: 'Sū Míngyuè',
      focus: 'Thi thư, âm luật, manh mối kín đáo',
    },
    {
      nameVi: 'Diệp Thanh Dao',
      hanzi: '叶青瑶',
      pinyin: 'Yè Qīngyáo',
      focus: 'Điều tra thực địa, ngã rẽ phố thị, cuộc hẹn bí mật',
    },
    {
      nameVi: 'Mộ Dung Sương',
      hanzi: '慕容霜',
      pinyin: 'Mùróng Shuāng',
      focus: 'Cảnh giác, đối đầu căng thẳng, võ kỹ/biên ải',
    },
  ],
  retainers: [
    { nameVi: 'Lâm An Nhược', age: 15, role: 'Thư lại tập sự / Tì nữ thân cận' },
    { nameVi: 'Lâm Tú Anh', age: 9, role: 'Tì nữ lanh lợi / Người đưa tin' },
    { nameVi: 'Lâm Tuấn Minh', age: 7, role: 'Thư đồng hiếu kỳ' },
  ],
  elders: [
    { nameVi: 'Lâm Văn Tuân', age: 70, role: 'Lão quan trí sĩ / Lão tiền bối am hiểu điển cố' },
    { nameVi: 'Trình Minh Hà', age: 66, role: 'Lão phu nhân / Trưởng bối am tường nếp nhà' },
  ],
  social: [
    { nameVi: 'Ngụy Đồng Trọng', age: 46, role: 'Quan thượng cấp / Tán sự' },
    { nameVi: 'Trình Vân Lăng', age: 46, role: 'Chị đại phố thị / Chưởng quỹ' },
  ],
  specialists: [
    { nameVi: 'Trình Nhật Linh', age: 41, role: 'Thủ thư / Quản khố' },
    { nameVi: 'Trương Phương Hà', age: 38, role: 'Tiểu nhị / Người chạy bàn' },
    { nameVi: 'Ngụy Hồng Linh', age: 40, role: 'Lang y / Thầy thuốc' },
    { nameVi: 'Hồ Hồng Nhung', age: 38, role: 'Nhân vật đối trọng' },
  ],
} as const;

export interface CoreSideStory {
  id: string;
  title: string;
  companions: string[];
  summary: string;
  keyLineHanzi: string;
  keyLinePinyin: string;
  keyLineVi: string;
}

export interface CoreExtraVocab {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleVi: string;
  strokeHint: string;
  distractors: [string, string, string];
  skills: CoreSkill[];
  channel: CoreChannel;
  miniGameType: MiniGameType;
  masteredRequiredForExam: true;
}

export interface CoreExtraGrammar {
  id: string;
  pattern: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleVi: string;
  distractors: [string, string, string];
  skills: CoreSkill[];
  channel: CoreChannel;
  miniGameType: MiniGameType;
  masteredRequiredForExam: true;
}

export interface CoreBaseChapter {
  hoi: number;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  examType: CoreExamType;
  title: string;
  setting: string;
  themeTopic: string;
  princeArc: string;
  sideStories: CoreSideStory[];
  readingPassage: {
    hanzi: string;
    pinyin: string;
    vi: string;
    question: string;
    correctOption: string;
    distractors: [string, string, string];
  };
  speakingPrompt: {
    situation: string;
    correctHanzi: string;
    pinyin: string;
    vi: string;
    distractors: [string, string, string];
  };
}

export interface CoreFullChapter extends CoreBaseChapter {
  extraVocab: CoreExtraVocab[];
  extraGrammar: CoreExtraGrammar[];
}

export interface CoreExpansionEntry {
  extraVocab: CoreExtraVocab[];
  extraGrammar: CoreExtraGrammar[];
}

export type CompletedSkillMap = Record<string, Partial<Record<CoreSkill, boolean>>>;

export interface QuickReviewTarget {
  hoi: number;
  itemId: string;
  itemType: 'vocab' | 'grammar';
  label: string;
  pinyin: string;
  meaning: string;
  example: string;
  examplePinyin: string;
  exampleVi: string;
  strokeHint?: string;
  missingSkills: CoreSkill[];
  completedSkills: CoreSkill[];
  channel: CoreChannel;
  miniGameType: MiniGameType;
}

export interface ChapterExamGateResult {
  hoi: number;
  examType: CoreExamType;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  checkedHois: number[];
  totalCount: number;
  completedCount: number;
  coveragePercent: number;
  unlocked: boolean;
  quickReviewTargets: QuickReviewTarget[];
}

export interface SixSectionQuestion {
  id: string;
  hoi: number;
  section: ExamSectionKey;
  prompt: string;
  audioText?: string;
  audioPinyin?: string;
  passage?: string;
  passagePinyin?: string;
  passageVi?: string;
  options: string[];
  answerIndex: number;
  acceptedAnswers?: string[];
  explanation: string;
}

export interface CoreSixSectionExam {
  examId: string;
  hoi: number;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  examType: CoreExamType;
  title: string;
  subtitle: string;
  checkedHois: number[];
  passThresholdPercent: number;
  rewardReputation: number;
  questions: SixSectionQuestion[];
}

export interface GradedExamSectionStat {
  section: ExamSectionKey;
  correct: number;
  total: number;
  percent: number;
}

export interface GradedExamResult {
  examId: string;
  hoi: number;
  examType: CoreExamType;
  hskLevel: 1 | 2 | 3 | 4 | 5 | 6;
  correctCount: number;
  totalCount: number;
  scorePercent: number;
  passed: boolean;
  sectionBreakdown: GradedExamSectionStat[];
  questionResults: Record<
    string,
    {
      isCorrect: boolean;
      correctDisplay: string;
      explanation: string;
    }
  >;
}

const ALL_FOUR_SKILLS: CoreSkill[] = ['listen', 'speak', 'read', 'write'];

export const TRUONG_AN_BASE_12_HOI: CoreBaseChapter[] = [
  {
    hoi: 1,
    hskLevel: 1,
    examType: 'giua_ky',
    title: 'Hồi 1: Tỉnh Giấc Trường An & Sổ Điểm Danh Phủ Nha',
    setting: 'Sân phủ nha Trường An lúc sáng sớm',
    themeTopic: 'Chào hỏi, tự giới thiệu, đại từ & nghi vấn cơ bản',
    princeArc:
      'Hoàng tử Lý Triêu Tu xuyên không tỉnh giấc giữa Trường An, tạm ẩn thân làm Cửu phẩm Lục sự. Cùng Thẩm Thanh Loan và thư đồng Lâm Tuấn Minh kiểm kê sổ điểm danh để che giấu thân phận thật.',
    sideStories: [
      {
        id: 'ss-h1-1',
        title: 'Chiếc ngọc bội trên bàn sách',
        companions: ['Thẩm Thanh Loan', 'Lâm Tuấn Minh'],
        summary:
          'Lâm Tuấn Minh tò mò hỏi tên từng món đồ và chủ nhân miếng ngọc bội khắc chữ 兆 (Triêu), mở đầu chuỗi manh mối thân thế.',
        keyLineHanzi: '你好！请问，这是你的玉佩吗？',
        keyLinePinyin: 'Nǐ hǎo! Qǐngwèn, zhè shì nǐ de yùpèi ma?',
        keyLineVi: 'Xin chào! Xin hỏi, đây có phải ngọc bội của huynh không?',
      },
    ],
    readingPassage: {
      hanzi: '李兆修今天刚到长安府衙。沈清鸾问他：“你是新来的录事吗？”他笑着说：“是，我叫李兆修，很高兴认识你。”',
      pinyin:
        'Lǐ Zhàoxiū jīntiān gāng dào Cháng’ān fǔyá. Shěn Qīngluán wèn tā: “Nǐ shì xīn lái de lùshì ma?” Tā xiàozhe shuō: “Shì, wǒ jiào Lǐ Zhàoxiū, hěn gāoxìng rènshi nǐ.”',
      vi: 'Lý Triêu Tu hôm nay mới tới phủ nha Trường An. Thẩm Thanh Loan hỏi chàng: “Huynh là Lục sự mới đến phải không?” Chàng mỉm cười đáp: “Đúng vậy, ta tên Lý Triêu Tu, rất vui được quen biết cô nương.”',
      question: 'Theo đoạn văn, Lý Triêu Tu đảm nhiệm chức danh gì khi mới vào phủ nha?',
      correctOption: 'Lục sự mới đến (新来的录事)',
      distractors: [
        'Chưởng quỹ tửu lâu Tây Thị',
        'Lão quan trí sĩ dạy điển cố',
        'Lang y y quán ngoài cổng thành',
      ],
    },
    speakingPrompt: {
      situation: 'Khi gặp Thẩm Thanh Loan lần đầu tại thư phòng phủ nha, bạn nói câu nào tự nhiên và lịch sự nhất?',
      correctHanzi: '你好，我叫李兆修，很高兴认识你。',
      pinyin: 'Nǐ hǎo, wǒ jiào Lǐ Zhàoxiū, hěn gāoxìng rènshi nǐ.',
      vi: 'Xin chào, ta tên Lý Triêu Tu, rất vui được quen biết cô nương.',
      distractors: [
        '今天天气很冷，我不喝茶。',
        '档案库的钥匙在哪里买？',
        '昨天星期二，明天星期四。',
      ],
    },
  },
  {
    hoi: 2,
    hskLevel: 1,
    examType: 'cuoi_ky',
    title: 'Hồi 2: Sổ Trực Kho Lưu Trữ & Nét Chữ Trên Trâm Ngọc',
    setting: 'Thư phòng & hành lang kho lưu trữ phủ nha',
    themeTopic: 'Thời gian, địa điểm, hành động hằng ngày & trình tự 先…再…',
    princeArc:
      'Bùi Chiêu Ly mang trâm ngọc đến đối chiếu nét chữ với sổ trực. Thủ thư Trình Nhật Linh giao chìa khóa kho lưu trữ, giúp Lý Triêu Tu sắp xếp lịch trình uống trà rồi vào kho tìm vật chứng.',
    sideStories: [
      {
        id: 'ss-h2-1',
        title: 'Chìa khóa kho hồ sơ của Trình Nhật Linh',
        companions: ['Bùi Chiêu Ly', 'Trình Nhật Linh', 'Lâm An Nhược'],
        summary:
          'Lâm An Nhược pha trà nóng còn Trình Nhật Linh nhắc quy củ: ghi sổ ngày tháng trước rồi mới mở cửa kho lưu trữ.',
        keyLineHanzi: '先喝茶，再去档案库找物证。',
        keyLinePinyin: 'Xiān hē chá, zài qù dàng’ànkù zhǎo wùzhèng.',
        keyLineVi: 'Uống trà trước, rồi mới sang kho lưu trữ tìm vật chứng.',
      },
    ],
    readingPassage: {
      hanzi: '今天十月十五号，星期三。上午我们在书房看记录，下午去档案库找玉簪的线索。程日灵说：“先登记，再进去。”',
      pinyin:
        'Jīntiān shíyuè shíwǔ hào, xīngqīsān. Shàngwǔ wǒmen zài shūfáng kàn jìlù, xiàwǔ qù dàng’ànkù zhǎo yùzān de xiànsuǒ. Chéng Rìlíng shuō: “Xiān dēngjì, zài jìnqù.”',
      vi: 'Hôm nay ngày 15 tháng 10, thứ Tư. Buổi sáng chúng ta xem sổ ghi chép ở thư phòng, buổi chiều sang kho lưu trữ tìm manh mối trâm ngọc. Trình Nhật Linh dặn: “Ghi sổ trước rồi hãy vào.”',
      question: 'Buổi chiều nhóm Lý Triêu Tu đi đâu và làm gì?',
      correctOption: 'Sang kho lưu trữ tìm manh mối trâm ngọc (去档案库找线索)',
      distractors: [
        'Ở lại thư phòng ngủ trưa cả ngày',
        'Ra Tây Thị mua giấy bút mới',
        'Sang y quán hỏi thăm sức khỏe',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn rủ Thẩm Thanh Loan uống trà trước rồi mới sang kho lưu trữ làm việc:',
      correctHanzi: '我们先喝茶，再去档案库工作吧。',
      pinyin: 'Wǒmen xiān hē chá, zài qù dàng’ànkù gōngzuò ba.',
      vi: 'Chúng ta uống trà trước rồi hãy sang kho lưu trữ làm việc nhé.',
      distractors: [
        '我昨天不认识这个书房。',
        '这是谁的爸爸和妈妈？',
        '玉簪多少钱一斤？',
      ],
    },
  },
  {
    hoi: 3,
    hskLevel: 2,
    examType: 'giua_ky',
    title: 'Hồi 3: Trà Quán Phố Tây Thị & Lời Đồn Chuyến Hàng',
    setting: 'Trà lâu nhộn nhịp ở Tây Thị Trường An',
    themeTopic: 'So sánh 比, trạng thái 正在, gọi món & hỏi tin tức phố thị',
    princeArc:
      'Lý Triêu Tu cùng Diệp Thanh Dao tới trà quán nơi tiểu nhị cao lớn Trương Phương Hà chạy bàn. Tì nữ Lâm Tú Anh mang tin mới về thương đội vừa vào cổng thành với kiện hàng khả nghi.',
    sideStories: [
      {
        id: 'ss-h3-1',
        title: 'Chén trà nóng của tiểu nhị Trương Phương Hà',
        companions: ['Diệp Thanh Dao', 'Trương Phương Hà', 'Lâm Tú Anh'],
        summary:
          'Trương Phương Hà nhớ rõ vị khách áo xám hôm qua ghé quán sớm hơn hôm nay và để lại mật hiệu bằng đồng tiền cổ.',
        keyLineHanzi: '今天的茶比昨天更香，客人也更多。',
        keyLinePinyin: 'Jīntiān de chá bǐ zuótiān gèng xiāng, kèrén yě gèng duō.',
        keyLineVi: 'Trà hôm nay thơm hơn hôm qua, khách cũng đông hơn nữa.',
      },
    ],
    readingPassage: {
      hanzi: '西市的茶馆比府衙热闹得多。张芳河正在给客人倒茶，林秀英跑进来说：“昨天来的商队已经离开西市了。”',
      pinyin:
        'Xīshì de cháguǎn bǐ fǔyá rènao de duō. Zhāng Fānghé zhèngzài gěi kèrén dào chá, Lín Xiùyīng pǎo jìnlái shuō: “Zuótiān lái de shāngduì yǐjīng líkāi Xīshì le.”',
      vi: 'Trà quán ở Tây Thị náo nhiệt hơn phủ nha nhiều. Trương Phương Hà đang rót trà cho khách thì Lâm Tú Anh chạy vào báo: “Thương đội đến hôm qua đã rời khỏi Tây Thị rồi.”',
      question: 'Lâm Tú Anh mang tin tức gì tới trà quán?',
      correctOption: 'Thương đội đến hôm qua đã rời khỏi Tây Thị',
      distractors: [
        'Trà quán hôm nay đóng cửa nghỉ lễ',
        'Phủ nha náo nhiệt hơn chợ Tây Thị',
        'Trương Phương Hà đã rời khỏi Trường An',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn nhận xét quán trà Tây Thị náo nhiệt hơn thư phòng phủ nha rất nhiều:',
      correctHanzi: '西市的茶馆比书房热闹得多。',
      pinyin: 'Xīshì de cháguǎn bǐ shūfáng rènao de duō.',
      vi: 'Trà quán ở Tây Thị náo nhiệt hơn thư phòng nhiều.',
      distractors: [
        '茶馆没有比书房去。',
        '书房正在喝西市的茶。',
        '昨天比今天是星期三。',
      ],
    },
  },
  {
    hoi: 4,
    hskLevel: 2,
    examType: 'cuoi_ky',
    title: 'Hồi 4: Án Ngân Khố & Bản Đối Chiếu Của Quan Thượng Cấp',
    setting: 'Công đường phủ nha & phòng nghị sự',
    themeTopic: 'Nhân quả 因为…所以…, bổ ngữ kết quả & trải nghiệm 过',
    princeArc:
      'Quan thượng cấp Ngụy Đồng Trọng ra hạn phá vụ chênh lệch ngân khố. Lý Triêu Tu đối chiếu bản kê cũ cùng Tô Minh Nguyệt và chưởng quỹ Trình Vân Lăng, lần ra người đã từng ký tên giả.',
    sideStories: [
      {
        id: 'ss-h4-1',
        title: 'Lời nhắc nghiêm khắc của Ngụy Đồng Trọng',
        companions: ['Tô Minh Nguyệt', 'Ngụy Đồng Trọng', 'Trình Vân Lăng'],
        summary:
          'Trình Vân Lăng xác nhận mình từng thấy dấu triện tương tự ở kho lụa Tây Thị, giúp Lý Triêu Tu khép vòng nghi vấn HSK 2.',
        keyLineHanzi: '因为账本写错了，所以我们必须重新核对。',
        keyLinePinyin: 'Yīnwèi zhàngběn xiě cuò le, suǒyǐ wǒmen bìxū chóngxīn héduì.',
        keyLineVi: 'Vì sổ sách ghi sai rồi, nên chúng ta nhất định phải đối chiếu lại.',
      },
    ],
    readingPassage: {
      hanzi: '魏同仲看了卷宗后说：“因为银库少了三百两，所以明天以前一定要查清楚。”程云凌想了想说：“我以前见过这枚印章。”',
      pinyin:
        'Wèi Tóngzhòng kàn le juànzōng hòu shuō: “Yīnwèi yínkù shǎo le sānbǎi liǎng, suǒyǐ míngtiān yǐqián yīdìng yào chá qīngchu.” Chéng Yúnlíng xiǎng le xiǎng shuō: “Wǒ yǐqián jiànguo zhè méi yìnzhāng.”',
      vi: 'Ngụy Đồng Trọng xem hồ sơ xong nói: “Vì ngân khố thiếu 300 lượng bạc, nên trước ngày mai nhất định phải tra rõ.” Trình Vân Lăng nghĩ một lát rồi nói: “Trước đây ta từng thấy con dấu này rồi.”',
      question: 'Vì sao Ngụy Đồng Trọng yêu cầu phải điều tra rõ trước ngày mai?',
      correctOption: 'Vì ngân khố bị thiếu 300 lượng bạc',
      distractors: [
        'Vì chưởng quỹ Trình Vân Lăng làm mất chìa khóa',
        'Vì ngày mai cả phủ nha đi dã ngoại',
        'Vì không ai đọc hiểu chữ viết trên sổ',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn báo cáo với Ngụy Đồng Trọng rằng bạn đã xem xong hồ sơ và tìm ra manh mối:',
      correctHanzi: '我已经看完了卷宗，也找到了线索。',
      pinyin: 'Wǒ yǐjīng kàn wán le juànzōng, yě zhǎodào le xiànsuǒ.',
      vi: 'Ta đã xem xong tập hồ sơ và cũng đã tìm thấy manh mối rồi.',
      distractors: [
        '我昨天去过银库喝茶。',
        '因为没有书，所以很便宜。',
        '你见过我的玉佩在哪里卖吗？',
      ],
    },
  },
  {
    hoi: 5,
    hskLevel: 3,
    examType: 'giua_ky',
    title: 'Hồi 5: Dược Hương Lạ Nơi Y Quán & Vết Mực Ẩn',
    setting: 'Y quán cổ tĩnh lặng dưới tán hòe Trường An',
    themeTopic: 'Câu chữ 把, bổ ngữ xu hướng & chuyển ngoặt 虽然…但是…',
    princeArc:
      'Bùi Chiêu Ly phát hiện mùi thảo dược thoang thoảng trên mật thư. Lang y Ngụy Hồng Linh giám định hương liệu và phát hiện loại mực tàng hình chỉ hiện chữ khi hơ trên hơi trà nóng.',
    sideStories: [
      {
        id: 'ss-h5-1',
        title: 'Bát thuốc đắng và nét mực ẩn hiện',
        companions: ['Bùi Chiêu Ly', 'Ngụy Hồng Linh'],
        summary:
          'Ngụy Hồng Linh giải thích tuy thảo dược này không độc nhưng chỉ trồng ở phía Tây, giúp thu hẹp nguồn gốc bức mật thư.',
        keyLineHanzi: '请把这封信放在茶杯上面熏一下。',
        keyLinePinyin: 'Qǐng bǎ zhè fēng xìn fàng zài chábēi shàngmiàn xūn yīxià.',
        keyLineVi: 'Xin hãy đặt bức thư này lên trên chén trà hơ một chút.',
      },
    ],
    readingPassage: {
      hanzi: '魏红灵把药方仔细看了一遍，然后告诉李兆修：“虽然这种草药味道很淡，但是它只产在西域，长安城里极少见。”',
      pinyin:
        'Wèi Hónglíng bǎ yàofāng zǐxì kàn le yī biàn, ránhòu gàosu Lǐ Zhàoxiū: “Suīrán zhè zhǒng cǎoyào wèidao hěn dàn, dànshì tā zhǐ chǎn zài Xīyù, Cháng’ān chéng lǐ jí shǎojiàn.”',
      vi: 'Ngụy Hồng Linh xem kỹ đơn thuốc một lượt, rồi nói với Lý Triêu Tu: “Tuy vị thảo dược này mùi rất nhạt, nhưng nó chỉ sinh trưởng ở Tây Vực, trong thành Trường An cực kỳ hiếm thấy.”',
      question: 'Điểm đặc biệt của vị thảo dược mà Ngụy Hồng Linh phát hiện là gì?',
      correctOption: 'Mùi rất nhạt nhưng chỉ có ở Tây Vực, rất hiếm tại Trường An',
      distractors: [
        'Có độc tính mạnh và mọc khắp sân phủ nha',
        'Là loại trà phổ biến bán ở mọi trà quán',
        'Mùi cực nồng và chỉ dùng để nhuộm lụa',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn nhờ Lâm An Nhược cất kỹ bản hồ sơ vào trong hộp gỗ (dùng câu chữ 把):',
      correctHanzi: '请你把这份档案放进木盒子里。',
      pinyin: 'Qǐng nǐ bǎ zhè fèn dàng’àn fàng jìn mù hézi lǐ.',
      vi: 'Phiền muội cất tập hồ sơ này vào trong hộp gỗ nhé.',
      distractors: [
        '木盒子里被档案放了一份。',
        '虽然档案很贵，但是我不喝。',
        '你比这份档案放得快。',
      ],
    },
  },
  {
    hoi: 6,
    hskLevel: 3,
    examType: 'cuoi_ky',
    title: 'Hồi 6: Gia Phong Thế Gia & Cuộc Đối Đáp Với Hồ Hồng Nhung',
    setting: 'Hoa viên phủ đệ & thủy tạ đêm trăng',
    themeTopic: 'Câu chữ 被, tăng tiến 不仅…而且… & điều kiện 只要…就…',
    princeArc:
      'Lão phu nhân Trình Minh Hà mời dự yến gia tộc để đối chiếu hoa văn lụa cổ. Nhân vật đối trọng Hồ Hồng Nhung xuất hiện cài bẫy ngôn từ, buộc Lý Triêu Tu lập luận sắc bén để bảo vệ chứng cứ.',
    sideStories: [
      {
        id: 'ss-h6-1',
        title: 'Màn đối đáp bên thủy tạ',
        companions: ['Trình Minh Hà', 'Hồ Hồng Nhung', 'Thẩm Thanh Loan'],
        summary:
          'Trình Minh Hà nhận ra hoa văn trên mảnh lụa thuộc phủ cũ Hoàng thất, còn Hồ Hồng Nhung bóng gió rằng hồ sơ gốc đã bị đánh tráo.',
        keyLineHanzi: '真相不仅藏在卷宗里，而且藏在人心深处。',
        keyLinePinyin: 'Zhēnxiàng bùjǐn cáng zài juànzōng lǐ, érqiě cáng zài rénxīn shēnchù.',
        keyLineVi: 'Chân tướng không chỉ giấu trong tập hồ sơ mà còn ẩn sâu trong lòng người.',
      },
    ],
    readingPassage: {
      hanzi: '胡红绒笑着说：“那份旧账本早就让人拿走了。”李兆修冷静地回答：“只要我们核对程老夫人留下的礼单，就能证明谁动过手脚。”',
      pinyin:
        'Hú Hóngróng xiàozhe shuō: “Nà fèn jiù zhàngběn zǎojiù ràng rén názǒu le.” Lǐ Zhàoxiū lěngjìng de huídá: “Zhǐyào wǒmen héduì Chéng lǎofūrén liúxià de lǐdān, jiù néng zhèngmíng shéi dòngguo shǒujiǎo.”',
      vi: 'Hồ Hồng Nhung mỉm cười nói: “Cuốn sổ cũ kia đã sớm bị người ta lấy đi rồi.” Lý Triêu Tu bình tĩnh đáp: “Chỉ cần chúng ta đối chiếu danh sách lễ vật Trình lão phu nhân lưu giữ, là có thể chứng minh ai đã giở trò.”',
      question: 'Lý Triêu Tu dự định dựa vào vật gì để chứng minh sự thật?',
      correctOption: 'Danh sách lễ vật mà lão phu nhân Trình Minh Hà còn lưu giữ',
      distractors: [
        'Bức họa cổ treo ở trà quán Tây Thị',
        'Lời hứa miệng của Hồ Hồng Nhung',
        'Đơn thuốc mới kê của lang y',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn khẳng định chỉ cần tìm thấy bản sao lưu là có thể làm sáng tỏ vụ án:',
      correctHanzi: '只要找到备份卷宗，就能查清真相。',
      pinyin: 'Zhǐyào zhǎodào bèifèn juànzōng, jiù néng cháqīng zhēnxiàng.',
      vi: 'Chỉ cần tìm được bản sao lưu hồ sơ, là có thể tra rõ chân tướng.',
      distractors: [
        '虽然找到备份卷宗，所以不知道。',
        '备份卷宗把真相吃掉了。',
        '不是备份卷宗，就是喝茶。',
      ],
    },
  },
  {
    hoi: 7,
    hskLevel: 4,
    examType: 'giua_ky',
    title: 'Hồi 7: Điển Cố Niên Lịch & Bí Ẩn Kho Lương Biên Ải',
    setting: 'Tàng thư các của lão quan trí sĩ Lâm Văn Tuân',
    themeTopic: 'Bất kể 无论…都…, nhấn mạnh 既然…就… & lập luận công vụ',
    princeArc:
      'Lão quan trí sĩ Lâm Văn Tuân tra cứu điển chế triều Đường, chỉ ra sự bất thường trong niên lịch điều chuyển quân lương. Mộ Dung Sương mang tin khẩn từ biên ải về thành Trường An.',
    sideStories: [
      {
        id: 'ss-h7-1',
        title: 'Quy củ triều Đường trong tàng thư các',
        companions: ['Lâm Văn Tuân', 'Mộ Dung Sương'],
        summary:
          'Lâm Văn Tuân truyền dạy cách đọc niên hiệu và đối chiếu sắc lệnh, khẳng định dù quyền thế lớn đến đâu cũng không thể qua mặt sử sách.',
        keyLineHanzi: '无论对方是谁，既然证据确凿，就必须依法禀报。',
        keyLinePinyin: 'Wúlùn duìfāng shì shéi, jìrán zhèngjù quèzáo, jiù bìxū yīfǎ bǐngbào.',
        keyLineVi: 'Bất kể đối phương là ai, đã có chứng cứ xác thực thì nhất định phải bẩm báo đúng pháp luật.',
      },
    ],
    readingPassage: {
      hanzi: '林文遵翻开旧历，指着一行小字说：“既然边关军粮的批文早了三天，就说明有人提前改了日期。无论查起来多困难，我们都不能放弃。”',
      pinyin:
        'Lín Wénzūn fānkāi jiùlì, zhǐzhe yī háng xiǎozì shuō: “Jìrán biānguān jūnliáng de pīwén zǎo le sān tiān, jiù shuōmíng yǒurén tíqián gǎi le rìqī. Wúlùn chá qǐlái duō kùnnan, wǒmen dōu bù néng fàngqì.”',
      vi: 'Lâm Văn Tuân giở cuốn niên lịch cũ, chỉ vào một dòng chữ nhỏ nói: “Đã thấy công văn duyệt quân lương biên ải sớm hơn ba ngày, thì chứng tỏ có kẻ cố tình sửa ngày từ trước. Bất kể điều tra khó khăn thế nào, chúng ta đều không thể bỏ cuộc.”',
      question: 'Chi tiết bất thường mà lão quan Lâm Văn Tuân phát hiện là gì?',
      correctOption: 'Công văn duyệt quân lương bị ghi sớm hơn 3 ngày, chứng tỏ có kẻ sửa ngày',
      distractors: [
        'Quân lương biên ải bị gửi nhầm sang chợ Tây Thị',
        'Cuốn niên lịch cũ bị rách mất toàn bộ phần mục lục',
        'Mộ Dung Sương đến trễ ba ngày so với lịch hẹn',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn bày tỏ quyết tâm với Mộ Dung Sương: bất kể nguy hiểm ra sao, ta cũng sẽ tra đến cùng:',
      correctHanzi: '无论遇到什么困难，我都会查到底。',
      pinyin: 'Wúlùn yùdào shénme kùnnan, wǒ dōu huì chá dàodǐ.',
      vi: 'Bất kể gặp khó khăn gì, ta đều sẽ điều tra đến cùng.',
      distractors: [
        '既然没有困难，所以就不查了。',
        '除了困难以外，我也很喜欢喝茶。',
        '虽然查到底，但是昨天星期五。',
      ],
    },
  },
  {
    hoi: 8,
    hskLevel: 4,
    examType: 'cuoi_ky',
    title: 'Hồi 8: Mật Ước Đêm Mưa & Vòng Vây Tây Thị',
    setting: 'Ngã tư đèn lồng Tây Thị trong cơn mưa đêm',
    themeTopic: 'Ngay cả 即使…也…, loại trừ 除了…以外… & tường thuật phức hợp',
    princeArc:
      'Diệp Thanh Dao và Mộ Dung Sương phối hợp giăng lưới bắt kẻ giao mật lệnh giữa đêm mưa. Lý Triêu Tu đối mặt lời đe dọa của Hồ Hồng Nhung và giải cứu nhân chứng an toàn.',
    sideStories: [
      {
        id: 'ss-h8-1',
        title: 'Cuộc hẹn dưới mái hiên mưa',
        companions: ['Diệp Thanh Dao', 'Mộ Dung Sương', 'Trình Vân Lăng'],
        summary:
          'Ngoài con dấu giả, họ còn thu được bản đồ tuyến vận chuyển lậu nối liền Tây Thị với trạm dịch ngoài thành.',
        keyLineHanzi: '除了那枚假印章以外，我们还缴获了密信。',
        keyLinePinyin: 'Chúle nà méi jiǎ yìnzhāng yǐwài, wǒmen hái jiǎohuò le mìxìn.',
        keyLineVi: 'Ngoài con dấu giả kia ra, chúng ta còn thu giữ được mật thư nữa.',
      },
    ],
    readingPassage: {
      hanzi: '夜雨下得很大，叶青瑶和慕容霜守在西市巷口。除了负责押运的证人以外，其他人都已经安全撤离。李兆修说：“即使今晚风大雨急，我们也要把人证护送回府。”',
      pinyin:
        'Yèyǔ xià de hěn dà, Yè Qīngyáo hé Mùróng Shuāng shǒu zài Xīshì xiàngkǒu. Chúle fùzé yāyùn de zhèngrén yǐwài, qítā rén dōu yǐjīng ānquán chèlí. Lǐ Zhàoxiū shuō: “Jíshǐ jīnwǎn fēng dà yǔ jí, wǒmen yě yào bǎ rénzhèng hùsòng huí fǔ.”',
      vi: 'Mưa đêm rơi rất lớn, Diệp Thanh Dao và Mộ Dung Sương canh gác ở đầu ngõ Tây Thị. Ngoài nhân chứng phụ trách áp giải ra, những người khác đều đã rút lui an toàn. Lý Triêu Tu nói: “Ngay cả khi đêm nay gió to mưa lớn, chúng ta cũng phải hộ tống nhân chứng về phủ.”',
      question: 'Mục tiêu quan trọng nhất của Lý Triêu Tu trong đêm mưa là gì?',
      correctOption: 'Hộ tống nhân chứng áp giải trở về phủ nha an toàn',
      distractors: [
        'Đợi tạnh mưa rồi mới mở cửa trà quán',
        'Gửi mật thư cho Hồ Hồng Nhung ở đầu ngõ',
        'Đóng cửa toàn bộ Tây Thị suốt ba ngày',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn nhấn mạnh rằng ngoài chứng cứ giấy tờ ra, còn có cả lời khai nhân chứng:',
      correctHanzi: '除了书面证据以外，还有目击证人的口供。',
      pinyin: 'Chúle shūmiàn zhèngjù yǐwài, hái yǒu mùjī zhèngrén de kǒugòng.',
      vi: 'Ngoài chứng cứ bằng văn bản ra, còn có lời khai của nhân chứng tận mắt thấy.',
      distractors: [
        '即使没有书面证据，所以大家都回家了。',
        '目击证人把书房比昨天更亮。',
        '因为口供很便宜，所以我买两份。',
      ],
    },
  },
  {
    hoi: 9,
    hskLevel: 5,
    examType: 'giua_ky',
    title: 'Hồi 9: Nghệ Thuật Biện Luận Nơi Nghị Sự Đường',
    setting: 'Đại sảnh nghị sự Trường An với văn võ bá quan',
    themeTopic: 'Khẩu khí chính luận 宁可…也不…, 固然…但是… & từ vựng HSK 5',
    princeArc:
      'Tại phiên nghị sự lớn, phe cánh đứng sau vụ ngân khố tìm cách đổ tội cho thư lại cấp dưới. Lý Triêu Tu cùng Thẩm Thanh Loan trình bày chuỗi lập luận chặt chẽ, lật ngược thế cờ bằng lý lẽ không thể bác bỏ.',
    sideStories: [
      {
        id: 'ss-h9-1',
        title: 'Bản tấu chương trước giờ lâm triều',
        companions: ['Thẩm Thanh Loan', 'Ngụy Đồng Trọng', 'Lâm An Nhược'],
        summary:
          'Lâm An Nhược thức trắng đêm sao lục đối chiếu từng con số; Lý Triêu Tu tuyên bố thà chịu áp lực chứ tuyệt đối không vu oan cho người vô tội.',
        keyLineHanzi: '我宁可承受非议，也绝不冤枉无辜之人。',
        keyLinePinyin: 'Wǒ nìngkě chéngshòu fēiyì, yě jué bù yuānwang wúgū zhī rén.',
        keyLineVi: 'Ta thà chịu lời dị nghị, cũng tuyệt đối không vu oan cho người vô tội.',
      },
    ],
    readingPassage: {
      hanzi: '议事堂上气氛紧张。有人主张草草结案，李兆修却从容陈词：“尽快平息风波固然重要，但如果因此掩盖真相，朝廷威信必将受损。臣宁可多费时日，也要查明幕后主使。”',
      pinyin:
        'Yìshìtáng shàng qìfēn jǐnzhāng. Yǒurén zhǔzhāng cǎocǎo jié’àn, Lǐ Zhàoxiū què cóngróng chéncí: “Jǐnkuài píngxī fēngbō gùrán zhòngyào, dàn rúguǒ yīncǐ yǎngài zhēnxiàng, cháotíng wēixìn bìjiāng shòusǔn. Chén nìngkě duō fèi shírì, yě yào chámíng mùhòu zhǔshǐ.”',
      vi: 'Không khí trên nghị sự đường vô cùng căng thẳng. Có kẻ chủ trương khép án qua loa, nhưng Lý Triêu Tu ung dung trình bày: “Sớm dập tắt sóng gió cố nhiên quan trọng, nhưng nếu vì thế mà che giấu sự thật thì uy tín triều đình tất sẽ tổn hại. Thần thà tốn thêm ngày giờ, cũng quyết tra rõ kẻ chủ mưu đứng sau.”',
      question: 'Quan điểm cốt lõi của Lý Triêu Tu tại phiên nghị sự là gì?',
      correctOption: 'Không thể khép án qua loa làm tổn hại uy tín triều đình, phải tra rõ chủ mưu',
      distractors: [
        'Nên nhanh chóng khép án để mọi người đỡ tốn thời gian',
        'Giao toàn bộ hồ sơ cho thương đội Tây Vực xử lý',
        'Tạm hoãn điều tra vô thời hạn để tránh tranh cãi',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn diễn đạt ý: tốc độ cố nhiên quan trọng, nhưng độ chính xác còn quan trọng hơn:',
      correctHanzi: '效率固然重要，但证据的准确更为关键。',
      pinyin: 'Xiàolǜ gùrán zhòngyào, dàn zhèngjù de zhǔnquè gèng wéi guānjiàn.',
      vi: 'Hiệu suất cố nhiên quan trọng, nhưng sự chính xác của chứng cứ còn then chốt hơn.',
      distractors: [
        '效率比证据更喜欢喝热茶。',
        '虽然没有效率，所以明天去档案库。',
        '宁可不要证据，也要早点睡觉。',
      ],
    },
  },
  {
    hoi: 10,
    hskLevel: 5,
    examType: 'cuoi_ky',
    title: 'Hồi 10: Bức Họa Cổ & Khúc Tỳ Bà Chứa Mật Ngữ',
    setting: 'Tửu lâu thưởng nguyệt bên hồ Khúc Giang',
    themeTopic: 'Lựa chọn 与其…不如…, thành ngữ 4 chữ & suy luận ngữ cảnh HSK 5',
    princeArc:
      'Tô Minh Nguyệt giải mã nhịp phách ẩn trong bản cổ cầm phổ, dẫn Lý Triêu Tu và Bùi Chiêu Ly đến mật thất dưới chân bảo tháp nơi lưu giữ danh sách quan lại cấu kết.',
    sideStories: [
      {
        id: 'ss-h10-1',
        title: 'Nốt nhạc lệch nhịp của Tô Minh Nguyệt',
        companions: ['Tô Minh Nguyệt', 'Bùi Chiêu Ly'],
        summary:
          'Thay vì đoán mò trong bóng tối, Tô Minh Nguyệt đối chiếu thi phổ với hoa văn ngọc bội, mở ra chìa khóa bước vào đại kết cục.',
        keyLineHanzi: '与其盲目猜测，不如从琴谱的节拍入手。',
        keyLinePinyin: 'Yǔqí mángmù cāicè, bùrú cóng qínpǔ de jiépāi rùshǒu.',
        keyLineVi: 'Thay vì phỏng đoán mù quáng, chi bằng bắt đầu từ nhịp phách của bản cầm phổ.',
      },
    ],
    readingPassage: {
      hanzi: '苏明月抚琴片刻，忽然停手道：“这首古曲表面婉转，实则暗藏暗号。与其在城中盲目搜寻，不如按曲谱标注的方位去曲江亭核实。”裴昭璃点头赞同，二人随即与李兆修一同动身。',
      pinyin:
        'Sū Míngyuè fǔqín piànkè, hūrán tíngshǒu dào: “Zhè shǒu gǔqǔ biǎomiàn wǎnzhuǎn, shízé àncáng ànhào. Yǔqí zài chéngzhōng mángmù sōuxún, bùrú àn qǔpǔ biāozhù de fāngwèi qù Qūjiāng tíng héshí.” Péi Zhāolí diǎntóu zàntóng, èrrén suíjí yǔ Lǐ Zhàoxiū yītóng dòngshēn.',
      vi: 'Tô Minh Nguyệt gảy đàn một lúc, bỗng dừng tay nói: “Bản cổ khúc này bề ngoài uyển chuyển, kỳ thực ẩn giấu mật hiệu. Thay vì lục soát mù quáng trong thành, chi bằng theo phương vị ghi trong nhạc phổ tới đình Khúc Giang xác minh.” Bùi Chiêu Ly gật đầu tán thành, cả nhóm lập tức cùng Lý Triêu Tu lên đường.',
      question: 'Tô Minh Nguyệt đề xuất phương án hành động nào?',
      correctOption: 'Dựa theo phương vị ẩn trong bản nhạc phổ để đến đình Khúc Giang xác minh',
      distractors: [
        'Huy động binh lính lục soát ngẫu nhiên khắp thành Trường An',
        'Đốt bỏ bản cổ khúc để tránh bị đối thủ phát hiện',
        'Ở lại tửu lâu chờ Hồ Hồng Nhung tự tới thú nhận',
      ],
    },
    speakingPrompt: {
      situation: 'Bạn muốn khuyên đồng đội thay vì tranh cãi suông thì hãy đi kiểm chứng thực tế ngay:',
      correctHanzi: '与其在这里空谈，不如立刻去现场核实。',
      pinyin: 'Yǔqí zài zhèlǐ kōngtán, bùrú lìkè qù xiànchǎng héshí.',
      vi: 'Thay vì nói suông ở đây, chi bằng lập tức tới hiện trường xác minh.',
      distractors: [
        '如果在这里空谈，所以现场没有茶。',
        '现场比空谈多三百两银子。',
        '因为立刻核实，因此昨天不去。',
      ],
    },
  },
  {
    hoi: 11,
    hskLevel: 6,
    examType: 'giua_ky',
    title: 'Hồi 11: Chân Tướng Ngọc Bội & Màn Đấu Trí Trước Điện',
    setting: 'Hành lang cung cấm Trường An trước giờ thiết triều',
    themeTopic: 'Văn phong trang trọng 鉴于, 以免, thành ngữ kinh điển HSK 6',
    princeArc:
      'Thân phận Hoàng tử xuyên không của Lý Triêu Tu dần hé lộ qua đôi ngọc bội hợp bích. Trước sức ép từ Hồ Hồng Nhung và phe đối lập, chàng vận dụng ngôn từ trang trọng, kín kẽ để khóa chặt mọi đường thoái thác của kẻ gian.',
    sideStories: [
      {
        id: 'ss-h11-1',
        title: 'Nước cờ cuối của Hồ Hồng Nhung',
        companions: ['Hồ Hồng Nhung', 'Lâm Văn Tuân', 'Bùi Chiêu Ly'],
        summary:
          'Lâm Văn Tuân làm nhân chứng lịch sử xác nhận nguồn gốc ngọc bội hoàng thất, khiến mọi lời ngụy biện của Hồ Hồng Nhung hoàn toàn sụp đổ.',
        keyLineHanzi: '鉴于事态重大，须妥善封存所有证物，以免节外生枝。',
        keyLinePinyin:
          'Jiànyú shìtài zhòngdà, xū tuǒshàn fēngcún suǒyǒu zhèngwù, yǐmiǎn jiéwài-shēngzhī.',
        keyLineVi:
          'Xét thấy tình thế hệ trọng, cần niêm phong cẩn thận mọi vật chứng để tránh nảy sinh biến cố ngoài ý muốn.',
      },
    ],
    readingPassage: {
      hanzi: '鉴于此案牵涉甚广，李兆修在入殿前已将物证分册封存，以免途中再生变故。面对胡红绒的步步紧逼，他不卑不亢，引经据典，将对方漏洞逐一剖析，令满座皆惊。',
      pinyin:
        'Jiànyú cǐ’àn qiānshè shènguǎng, Lǐ Zhàoxiū zài rùdiàn qián yǐ jiāng wùzhèng fēncè fēngcún, yǐmiǎn túzhōng zàishēng biàngù. Miànduì Hú Hóngróng de bùbù-jǐnbī, tā bùbēi-bùkàng, yǐnjīng-jùdiǎn, jiāng duìfāng lòudòng zhúyī pōuxī, lìng mǎnzuò jiējīng.',
      vi: 'Xét thấy vụ án này liên quan rất rộng, trước khi vào điện Lý Triêu Tu đã chia tập niêm phong vật chứng cẩn thận để tránh dọc đường nảy sinh biến cố. Trước sự ép sát từng bước của Hồ Hồng Nhung, chàng không kiêu không hèn, dẫn kinh điển sắc sảo phân tích từng sơ hở của đối phương khiến cả điện đều kinh ngạc.',
      question: 'Lý Triêu Tu đã chuẩn bị điều gì trước khi bước vào đại điện và vì sao?',
      correctOption: 'Chia tập niêm phong kỹ mọi vật chứng để tránh xảy ra biến cố dọc đường',
      distractors: [
        'Tạm giấu toàn bộ vật chứng ở trà quán để đánh lạc hướng',
        'Từ chối tranh luận với Hồ Hồng Nhung để giữ hòa khí',
        'Giao quyền phát biểu cho thư đồng Lâm Tuấn Minh',
      ],
    },
    speakingPrompt: {
      situation: 'Trong văn bản trình tấu trang trọng, bạn muốn nói “Xét thấy vụ án hệ trọng, cần bảo vệ nhân chứng kỹ càng kẻo phát sinh biến cố”:',
      correctHanzi: '鉴于案情重大，务必严密保护证人，以免发生变故。',
      pinyin: 'Jiànyú ànqíng zhòngdà, wùbì yánmì bǎohù zhèngrén, yǐmiǎn fāshēng biàngù.',
      vi: 'Xét thấy tình tiết vụ án trọng đại, nhất thiết phải bảo vệ nghiêm ngặt nhân chứng kẻo phát sinh biến cố.',
      distractors: [
        '因为案情很大，所以我们今天不喝热茶。',
        '证人比案情更喜欢去西市看书。',
        '虽然没有变故，但是昨天忘记登记。',
      ],
    },
  },
  {
    hoi: 12,
    hskLevel: 6,
    examType: 'cuoi_ky',
    title: 'Hồi 12: Đại Điển Phục Vị & Trường An Phong Hoa Lục',
    setting: 'Quảng trường Đại Minh Cung rực rỡ ánh đèn Trường An',
    themeTopic: 'Tổng hợp biện luận HSK 6: 纵然…仍…, 唯有…方能… & thành ngữ kinh điển',
    princeArc:
      'Chân tướng đại án hoàn toàn sáng tỏ. Hoàng tử Lý Triêu Tu được minh oan phục vị giữa tiếng chuông Trường An, sát cánh cùng Ngũ Mỹ Nhân và toàn bộ 12 nhân vật tuyến phụ mở ra thời kỳ thái bình thịnh trị.',
    sideStories: [
      {
        id: 'ss-h12-1',
        title: 'Tiệc mừng thái bình cùng toàn bộ cố nhân Trường An',
        companions: [
          'Thẩm Thanh Loan',
          'Bùi Chiêu Ly',
          'Tô Minh Nguyệt',
          'Diệp Thanh Dao',
          'Mộ Dung Sương',
          'Lâm Văn Tuân',
          'Trình Minh Hà',
        ],
        summary:
          'Từ thư đồng Lâm Tuấn Minh, tì nữ Lâm An Nhược, Lâm Tú Anh đến thủ thư Trình Nhật Linh, tiểu nhị Trương Phương Hà và lang y Ngụy Hồng Linh đều hội ngộ trong khúc khải hoàn.',
        keyLineHanzi: '纵然前路风云变幻，唯有坚守本心，方能不负长安岁月。',
        keyLinePinyin:
          'Zòngrán qiánlù fēngyún-biànhuàn, wéiyǒu jiānshǒu běnxīn, fāngnéng bùfù Cháng’ān suìyuè.',
        keyLineVi:
          'Dẫu đường phía trước phong vân biến ảo, chỉ có giữ vững sơ tâm mới không phụ những năm tháng Trường An.',
      },
    ],
    readingPassage: {
      hanzi: '沉冤终得昭雪，长安城万家灯火齐明。李兆修登楼远眺，对身旁诸位挚友说道：“纵然世事难料，唯有上下同心、明察秋毫，方能护得一方安宁。这段风雨同舟的情谊，永志不忘。”',
      pinyin:
        'Chényuān zhōng dé zhāoxuě, Cháng’ān chéng wànjiā-dēnghuǒ qímíng. Lǐ Zhàoxiū dēnglóu yuǎntiào, duì shēnpáng zhūwèi zhìyǒu shuōdào: “Zòngrán shìshì nánliào, wéiyǒu shàngxià tóngxīn, míngchá-qiūháo, fāngnéng hùdé yīfāng ānníng. Zhè duàn fēngyǔ-tóngzhōu de qíngyì, yǒngzhì bùwàng.”',
      vi: 'Nỗi oan sâu nặng rốt cuộc được rửa sạch, muôn nhà thành Trường An cùng thắp sáng ánh đèn. Lý Triêu Tu lên lầu nhìn xa, nói với các bậc tri kỷ bên cạnh: “Dẫu thế sự khó lường, chỉ có trên dưới đồng lòng, sáng suốt tinh tường mới giữ trọn được một phương yên bình. Nghĩa tình đồng cam cộng khổ này suốt đời không quên.”',
      question: 'Theo lời Lý Triêu Tu, điều kiện cốt lõi để giữ gìn sự yên bình cho Trường An là gì?',
      correctOption: 'Trên dưới đồng lòng và sáng suốt tinh tường (上下同心、明察秋毫)',
      distractors: [
        'Đóng kín mọi cửa thành và cấm thương nhân đi lại',
        'Rời bỏ chốn quan trường để ẩn cư một mình',
        'Thay đổi toàn bộ điển chế triều Đường trong một đêm',
      ],
    },
    speakingPrompt: {
      situation: 'Lời kết trang trọng nhất để khẳng định “Chỉ có giữ vững sơ tâm mới có thể không phụ lòng tin của mọi người”:',
      correctHanzi: '唯有坚守本心，方能不负众人所托。',
      pinyin: 'Wéiyǒu jiānshǒu běnxīn, fāngnéng bùfù zhòngrén suǒtuō.',
      vi: 'Chỉ có giữ vững sơ tâm, mới có thể không phụ sự ủy thác của mọi người.',
      distractors: [
        '因为众人所托，所以明天不下雨。',
        '本心比众人所托更便宜一点。',
        '除了本心以外，我也很想喝两杯茶。',
      ],
    },
  },
];

export const EXTRA_EXPANSION_BY_HOI: Record<number, CoreExpansionEntry> = {
  1: {
    extraVocab: [
      {
        id: 'v-h1-1',
        hanzi: '录事',
        pinyin: 'lùshì',
        meaning: 'Lục sự (chức quan ghi chép công văn)',
        example: '我是长安府衙的新录事。',
        examplePinyin: 'Wǒ shì Cháng’ān fǔyá de xīn lùshì.',
        exampleVi: 'Ta là Lục sự mới của phủ nha Trường An.',
        strokeHint: '录 (8 nét) + 事 (8 nét)',
        distractors: ['Thầy thuốc y quán', 'Chưởng quỹ tửu lâu', 'Thủ vệ cổng thành'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h1-2',
        hanzi: '玉佩',
        pinyin: 'yùpèi',
        meaning: 'Ngọc bội (tín vật đeo bên người)',
        example: '这块玉佩上有我的名字。',
        examplePinyin: 'Zhè kuài yùpèi shàng yǒu wǒ de míngzi.',
        exampleVi: 'Trên miếng ngọc bội này có khắc tên ta.',
        strokeHint: '玉 (5 nét: có chấm bên phải) + 佩 (8 nét)',
        distractors: ['Chiếc chén uống trà', 'Cuốn sổ điểm danh', 'Cây bút lông mực'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h1-3',
        hanzi: '认识',
        pinyin: 'rènshi',
        meaning: 'Quen biết, nhận biết',
        example: '很高兴认识沈姑娘。',
        examplePinyin: 'Hěn gāoxìng rènshi Shěn gūniang.',
        exampleVi: 'Rất vui được quen biết Thẩm cô nương.',
        strokeHint: '认 (4 nét: 讠+人) + 识 (7 nét: 讠+只)',
        distractors: ['Quên mất tên họ', 'Uống trà nóng', 'Rời khỏi thư phòng'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h1-1',
        pattern: 'A 是 B 吗？',
        pinyin: 'A shì B ma?',
        meaning: 'Câu hỏi xác nhận có/không (A có phải là B không?)',
        example: '你是新来的录事吗？',
        examplePinyin: 'Nǐ shì xīn lái de lùshì ma?',
        exampleVi: 'Huynh là Lục sự mới đến phải không?',
        distractors: [
          'So sánh hơn kém giữa hai sự vật',
          'Diễn tả hành động đã xảy ra trong quá khứ',
          'Nêu điều kiện cần và đủ ở văn viết',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  2: {
    extraVocab: [
      {
        id: 'v-h2-1',
        hanzi: '档案库',
        pinyin: 'dàng’ànkù',
        meaning: 'Kho lưu trữ hồ sơ công văn',
        example: '我们下午去档案库查记录。',
        examplePinyin: 'Wǒmen xiàwǔ qù dàng’ànkù chá jìlù.',
        exampleVi: 'Buổi chiều chúng ta sang kho lưu trữ tra sổ ghi chép.',
        strokeHint: '档 + 案 + 库 (bộ 广 che mái kho)',
        distractors: ['Sảnh đón khách trà quán', 'Phòng bào chế thảo dược', 'Cổng Tây Thị bán lụa'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h2-2',
        hanzi: '物证',
        pinyin: 'wùzhèng',
        meaning: 'Vật chứng, chứng vật vụ án',
        example: '玉簪是重要的物证。',
        examplePinyin: 'Yùzān shì zhòngyào de wùzhèng.',
        exampleVi: 'Chiếc trâm ngọc là vật chứng quan trọng.',
        strokeHint: '物 (8 nét) + 证 (7 nét: 讠+正)',
        distractors: ['Món điểm tâm buổi sáng', 'Tờ lịch xem ngày tháng', 'Bản nhạc gảy đàn tỳ bà'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h2-1',
        pattern: '先……，再……',
        pinyin: 'xiān ..., zài ...',
        meaning: 'Làm việc thứ nhất trước, rồi mới làm việc thứ hai',
        example: '先喝茶，再去档案库工作。',
        examplePinyin: 'Xiān hē chá, zài qù dàng’ànkù gōngzuò.',
        exampleVi: 'Uống trà trước, rồi mới sang kho lưu trữ làm việc.',
        distractors: [
          'Hai hành động xảy ra đối lập nhau',
          'Nhấn mạnh nguyên nhân và kết quả',
          'Biểu thị sự việc bị người khác tác động',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  3: {
    extraVocab: [
      {
        id: 'v-h3-1',
        hanzi: '热闹',
        pinyin: 'rènao',
        meaning: 'Náo nhiệt, đông vui sầm uất',
        example: '西市的茶馆非常热闹。',
        examplePinyin: 'Xīshì de cháguǎn fēicháng rènao.',
        exampleVi: 'Trà quán ở Tây Thị vô cùng náo nhiệt.',
        strokeHint: '热 (10 nét: có 灬 ở đáy) + 闹 (8 nét: 门+市)',
        distractors: ['Vắng vẻ lạnh lẽo', 'Nghiêm nghị trầm mặc', 'Cẩn trọng chậm rãi'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h3-2',
        hanzi: '消息',
        pinyin: 'xiāoxi',
        meaning: 'Tin tức, thông tin mới',
        example: '林秀英带来了西市的新消息。',
        examplePinyin: 'Lín Xiùyīng dàilái le Xīshì de xīn xiāoxi.',
        exampleVi: 'Lâm Tú Anh mang về tin tức mới ở Tây Thị.',
        strokeHint: '消 (10 nét: 氵+肖) + 息 (10 nét: 自+心)',
        distractors: ['Lễ vật mừng năm mới', 'Chiếc chìa khóa kho', 'Nén bạc trả tiền trà'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h3-1',
        pattern: 'A 比 B + Tính từ + 得多',
        pinyin: 'A bǐ B + Adj + de duō',
        meaning: 'So sánh hơn mức độ nhiều (A hơn B rất nhiều)',
        example: '茶馆比书房热闹得多。',
        examplePinyin: 'Cháguǎn bǐ shūfáng rènao de duō.',
        exampleVi: 'Trà quán náo nhiệt hơn thư phòng rất nhiều.',
        distractors: [
          'Hỏi thời điểm hành động bắt đầu',
          'Nêu thứ tự hai động tác liên tiếp',
          'Khẳng định cả hai bên hoàn toàn giống nhau',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  4: {
    extraVocab: [
      {
        id: 'v-h4-1',
        hanzi: '核对',
        pinyin: 'héduì',
        meaning: 'Đối chiếu, kiểm tra khớp số liệu',
        example: '我们必须重新核对这本账册。',
        examplePinyin: 'Wǒmen bìxū chóngxīn héduì zhè běn zhàngcè.',
        exampleVi: 'Chúng ta nhất định phải đối chiếu lại cuốn sổ sách này.',
        strokeHint: '核 (10 nét) + 对 (5 nét)',
        distractors: ['Gấp gọn đem cất đi', 'Mua bán trao đổi', 'Viết thơ tặng bạn'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h4-2',
        hanzi: '印章',
        pinyin: 'yìnzhāng',
        meaning: 'Con dấu, ấn triện',
        example: '这枚印章的刻痕很特别。',
        examplePinyin: 'Zhè méi yìnzhāng de kèhén hěn tèbié.',
        exampleVi: 'Nét khắc trên con dấu này rất đặc biệt.',
        strokeHint: '印 (5 nét) + 章 (11 nét: 立+早)',
        distractors: ['Tờ giấy biên nhận', 'Cây trâm cài tóc', 'Chén sứ pha trà'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h4-1',
        pattern: '因为……，所以……',
        pinyin: 'yīnwèi ..., suǒyǐ ...',
        meaning: 'Cấu trúc nguyên nhân – kết quả (Vì… nên…)',
        example: '因为银库少了银子，所以要仔细调查。',
        examplePinyin: 'Yīnwèi yínkù shǎo le yínzi, suǒyǐ yào zǐxì diàochá.',
        exampleVi: 'Vì ngân khố thiếu bạc, nên phải điều tra thật kỹ.',
        distractors: [
          'Biểu thị sự nhượng bộ trái chiều',
          'Nêu giả thiết không có thật',
          'Liệt kê loại trừ một thành phần',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  5: {
    extraVocab: [
      {
        id: 'v-h5-1',
        hanzi: '草药',
        pinyin: 'cǎoyào',
        meaning: 'Thảo dược, vị thuốc Đông y',
        example: '魏红灵正在辨认这味草药。',
        examplePinyin: 'Wèi Hónglíng zhèngzài biànrèn zhè wèi cǎoyào.',
        exampleVi: 'Ngụy Hồng Linh đang nhận diện vị thảo dược này.',
        strokeHint: '草 (9 nét: bộ 艹) + 药 (9 nét: bộ 艹)',
        distractors: ['Mực tàu viết sớ', 'Hương trầm đốt phòng', 'Lá trà xanh mùa xuân'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h5-2',
        hanzi: '仔细',
        pinyin: 'zǐxì',
        meaning: 'Cẩn thận, tỉ mỉ, kỹ lưỡng',
        example: '请你仔细看信纸上的字迹。',
        examplePinyin: 'Qǐng nǐ zǐxì kàn xìnzhǐ shàng de zìjì.',
        exampleVi: 'Xin hãy xem thật kỹ nét chữ trên giấy thư.',
        strokeHint: '仔 (5 nét) + 细 (8 nét: 纟+田)',
        distractors: ['Vội vàng hấp tấp', 'Náo nhiệt ồn ào', 'Thẳng thắn bộc trực'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h5-1',
        pattern: '把 + Tân ngữ + Động từ + Thành phần khác',
        pinyin: 'bǎ + O + V + Complement',
        meaning: 'Câu chữ 把 nhấn mạnh cách xử lý làm thay đổi vị trí/trạng thái của đối tượng',
        example: '他把密信放在茶杯上面熏了一下。',
        examplePinyin: 'Tā bǎ mìxìn fàng zài chábēi shàngmiàn xūn le yīxià.',
        exampleVi: 'Chàng đặt bức mật thư lên trên chén trà hơ một chút.',
        distractors: [
          'Nhấn mạnh chủ ngữ chịu tác động bị động',
          'So sánh mức độ giữa hai nhân vật',
          'Biểu thị điều kiện giả định tương lai',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  6: {
    extraVocab: [
      {
        id: 'v-h6-1',
        hanzi: '证明',
        pinyin: 'zhèngmíng',
        meaning: 'Chứng minh, bằng chứng xác thực',
        example: '礼单可以证明谁动过账本。',
        examplePinyin: 'Lǐdān kěyǐ zhèngmíng shéi dòngguo zhàngběn.',
        exampleVi: 'Danh sách lễ vật có thể chứng minh ai đã đụng vào sổ sách.',
        strokeHint: '证 (7 nét) + 明 (8 nét: 日+月)',
        distractors: ['Suy đoán mơ hồ', 'Che giấu sự việc', 'Từ chối trả lời'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h6-2',
        hanzi: '冷静',
        pinyin: 'lěngjìng',
        meaning: 'Bình tĩnh, điềm tĩnh',
        example: '面对质疑，李兆修非常冷静。',
        examplePinyin: 'Miànduì zhìyí, Lǐ Zhàoxiū fēicháng lěngjìng.',
        exampleVi: 'Đối mặt với sự chất vấn, Lý Triêu Tu vô cùng bình tĩnh.',
        strokeHint: '冷 (7 nét: bộ 冫) + 静 (14 nét: 青+争)',
        distractors: ['Hoảng hốt bối rối', 'Nóng vội tức giận', 'Mệt mỏi buồn ngủ'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h6-1',
        pattern: '只要……，就……',
        pinyin: 'zhǐyào ..., jiù ...',
        meaning: 'Điều kiện đủ (Chỉ cần… là sẽ…)',
        example: '只要核对礼单，就能查清真相。',
        examplePinyin: 'Zhǐyào héduì lǐdān, jiù néng cháqīng zhēnxiàng.',
        exampleVi: 'Chỉ cần đối chiếu danh sách lễ vật là có thể tra rõ chân tướng.',
        distractors: [
          'Điều kiện duy nhất bắt buộc (chỉ khi… mới…)',
          'Biểu thị sự tương phản ngược nghĩa',
          'Nêu nguyên nhân đã xảy ra trong quá khứ',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  7: {
    extraVocab: [
      {
        id: 'v-h7-1',
        hanzi: '确凿',
        pinyin: 'quèzáo',
        meaning: 'Xác thực, rõ ràng không thể chối cãi',
        example: '这份军粮记录的证据确凿。',
        examplePinyin: 'Zhè fèn jūnliáng jìlù de zhèngjù quèzáo.',
        exampleVi: 'Chứng cứ trong bản ghi chép quân lương này hoàn toàn xác thực.',
        strokeHint: '确 (12 nét: 石+角) + 凿 (12 nét)',
        distractors: ['Mơ hồ thiếu căn cứ', 'Vô tình sơ suất', 'Cũ kỹ phai màu'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h7-2',
        hanzi: '放弃',
        pinyin: 'fàngqì',
        meaning: 'Từ bỏ, buông xuôi',
        example: '无论多难，我们都不会放弃。',
        examplePinyin: 'Wúlùn duō nán, wǒmen dōu bù huì fàngqì.',
        exampleVi: 'Bất kể khó thế nào, chúng ta đều sẽ không từ bỏ.',
        strokeHint: '放 (8 nét) + 弃 (7 nét)',
        distractors: ['Kiên trì theo đuổi', 'Ghi chép cẩn thận', 'Sắp xếp chu đáo'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h7-1',
        pattern: '无论……，都……',
        pinyin: 'wúlùn ..., dōu ...',
        meaning: 'Bất kể điều kiện nào, kết quả vẫn không đổi',
        example: '无论查起来多困难，我们都不能放弃。',
        examplePinyin: 'Wúlùn chá qǐlái duō kùnnan, wǒmen dōu bù néng fàngqì.',
        exampleVi: 'Bất kể điều tra khó khăn đến đâu, chúng ta đều không thể từ bỏ.',
        distractors: [
          'Lựa chọn phương án tốt hơn giữa hai việc',
          'Phủ định cả nguyên nhân lẫn kết quả',
          'Hỏi tần suất lặp lại của một thói quen',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  8: {
    extraVocab: [
      {
        id: 'v-h8-1',
        hanzi: '撤离',
        pinyin: 'chèlí',
        meaning: 'Rút lui, sơ tán khỏi hiện trường',
        example: '其他人都已经安全撤离了。',
        examplePinyin: 'Qítā rén dōu yǐjīng ānquán chèlí le.',
        exampleVi: 'Những người khác đều đã rút lui an toàn rồi.',
        strokeHint: '撤 (15 nét: 扌+育+攵) + 离 (10 nét)',
        distractors: ['Tập trung lại đông đủ', 'Tranh luận gay gắt', 'Ngồi xuống thưởng trà'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h8-2',
        hanzi: '护送',
        pinyin: 'hùsòng',
        meaning: 'Hộ tống, bảo vệ đưa đi',
        example: '叶青瑶负责护送重要证人回府。',
        examplePinyin: 'Yè Qīngyáo fùzé hùsòng zhòngyào zhèngrén huí fǔ.',
        exampleVi: 'Diệp Thanh Dao phụ trách hộ tống nhân chứng quan trọng về phủ.',
        strokeHint: '护 (7 nét: 扌+户) + 送 (9 nét: 关+辶)',
        distractors: ['Ngăn cản không cho vào', 'Gửi thư qua bồ câu', 'Hỏi đường ra chợ'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h8-1',
        pattern: '除了……以外，还 / 都……',
        pinyin: 'chúle ... yǐwài, hái / dōu ...',
        meaning: 'Ngoài X ra, còn có Y / tất cả đều…',
        example: '除了假印章以外，我们还缴获了密信。',
        examplePinyin: 'Chúle jiǎ yìnzhāng yǐwài, wǒmen hái jiǎohuò le mìxìn.',
        exampleVi: 'Ngoài con dấu giả ra, chúng ta còn thu giữ được mật thư.',
        distractors: [
          'Nhấn mạnh hai việc xảy ra đồng thời lúc nói',
          'So sánh ngang bằng giữa hai đối tượng',
          'Biểu thị điều hối tiếc đã qua',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  9: {
    extraVocab: [
      {
        id: 'v-h9-1',
        hanzi: '从容',
        pinyin: 'cóngróng',
        meaning: 'Ung dung, điềm đạm tự tin',
        example: '李兆修在议事堂上从容陈词。',
        examplePinyin: 'Lǐ Zhàoxiū zài yìshìtáng shàng cóngróng chéncí.',
        exampleVi: 'Lý Triêu Tu ung dung trình bày trên nghị sự đường.',
        strokeHint: '从 (4 nét: 人+人) + 容 (10 nét: 宀+谷)',
        distractors: ['Lúng túng vội vã', 'Thô lỗ nóng nảy', 'Lo âu chần chừ'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h9-2',
        hanzi: '威信',
        pinyin: 'wēixìn',
        meaning: 'Uy tín, thanh danh tin cậy',
        example: '掩盖真相会损害朝廷的威信。',
        examplePinyin: 'Yǎngài zhēnxiàng huì sǔnhài cháotíng de wēixìn.',
        exampleVi: 'Che giấu sự thật sẽ làm tổn hại uy tín của triều đình.',
        strokeHint: '威 (9 nét) + 信 (9 nét: 亻+言)',
        distractors: ['Ngân sách chi tiêu', 'Lịch trình họp sáng', 'Phong cảnh thành cổ'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h9-1',
        pattern: '宁可……，也（不）……',
        pinyin: 'nìngkě ..., yě (bù) ...',
        meaning: 'Thà chấp nhận vế trước, cũng quyết (không) làm vế sau',
        example: '我宁可多费时日，也要查明真相。',
        examplePinyin: 'Wǒ nìngkě duō fèi shírì, yě yào chámíng zhēnxiàng.',
        exampleVi: 'Ta thà tốn thêm ngày giờ, cũng quyết tra rõ chân tướng.',
        distractors: [
          'Bày tỏ hai khả năng đều ngang nhau',
          'Nhấn mạnh sự việc diễn ra ngoài mong đợi',
          'Nêu mục đích để ngăn ngừa rủi ro',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  10: {
    extraVocab: [
      {
        id: 'v-h10-1',
        hanzi: '盲目',
        pinyin: 'mángmù',
        meaning: 'Mù quáng, thiếu phương hướng rõ ràng',
        example: '我们不能在城中盲目搜寻。',
        examplePinyin: 'Wǒmen bù néng zài chéngzhōng mángmù sōuxún.',
        exampleVi: 'Chúng ta không thể lục soát mù quáng trong thành.',
        strokeHint: '盲 (8 nét: 亡+目) + 目 (5 nét)',
        distractors: ['Tỉnh táo sáng suốt', 'Nhanh nhẹn chuẩn xác', 'Thong dong ung dung'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h10-2',
        hanzi: '核实',
        pinyin: 'héshí',
        meaning: 'Xác minh, kiểm chứng sự thật',
        example: '按曲谱标注的方位去曲江亭核实。',
        examplePinyin: 'Àn qǔpǔ biāozhù de fāngwèi qù Qūjiāng tíng héshí.',
        exampleVi: 'Theo phương vị đánh dấu trên nhạc phổ tới đình Khúc Giang xác minh.',
        strokeHint: '核 (10 nét) + 实 (8 nét: 宀+头)',
        distractors: ['Bỏ qua không xem xét', 'Thêu dệt thêm chuyện', 'Hoãn lại sang năm'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h10-1',
        pattern: '与其……，不如……',
        pinyin: 'yǔqí ..., bùrú ...',
        meaning: 'Thay vì chọn A, chi bằng chọn B (ưu tiên phương án sau)',
        example: '与其盲目猜测，不如从琴谱入手。',
        examplePinyin: 'Yǔqí mángmù cāicè, bùrú cóng qínpǔ rùshǒu.',
        exampleVi: 'Thay vì đoán mò mù quáng, chi bằng bắt đầu từ bản cầm phổ.',
        distractors: [
          'Cả hai phương án đều không thể thực hiện',
          'Nhấn mạnh kết quả tất yếu của nguyên nhân',
          'Mở rộng bổ sung thêm thông tin tương đồng',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  11: {
    extraVocab: [
      {
        id: 'v-h11-1',
        hanzi: '封存',
        pinyin: 'fēngcún',
        meaning: 'Niêm phong lưu giữ an toàn',
        example: '所有物证都已分册封存。',
        examplePinyin: 'Suǒyǒu wùzhèng dōu yǐ fēncè fēngcún.',
        exampleVi: 'Toàn bộ vật chứng đều đã được chia tập niêm phong lưu giữ.',
        strokeHint: '封 (9 nét: 圭+寸) + 存 (6 nét)',
        distractors: ['Phát tán rộng rãi', 'Hủy bỏ ngay lập tức', 'Đem bán ngoài chợ'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h11-2',
        hanzi: '不卑不亢',
        pinyin: 'bùbēi-bùkàng',
        meaning: 'Không tự ti cũng không kiêu ngạo (đĩnh đạc mực thước)',
        example: '面对强敌，他始终不卑不亢。',
        examplePinyin: 'Miànduì qiángdí, tā shǐzhōng bùbēi-bùkàng.',
        exampleVi: 'Trước đối thủ mạnh, chàng trước sau vẫn không hèn không kiêu.',
        strokeHint: '不 + 卑 (8 nét) + 不 + 亢 (4 nét)',
        distractors: ['Nửa vời thiếu quyết đoán', 'Ngạo mạn coi thường người', 'Sợ hãi rút lui ngay'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h11-1',
        pattern: '鉴于……，以免……',
        pinyin: 'jiànyú ..., yǐmiǎn ...',
        meaning: 'Xét thấy (bối cảnh/nguyên nhân trang trọng)…, để tránh (hậu quả xấu)…',
        example: '鉴于事态重大，须妥善封存证物，以免节外生枝。',
        examplePinyin: 'Jiànyú shìtài zhòngdà, xū tuǒshàn fēngcún zhèngwù, yǐmiǎn jiéwài-shēngzhī.',
        exampleVi: 'Xét thấy tình thế hệ trọng, cần niêm phong kỹ vật chứng để tránh nảy sinh biến cố.',
        distractors: [
          'Kể lại hai việc xảy ra tình cờ không liên quan',
          'Nhấn mạnh sự nhượng bộ trong khẩu ngữ thân mật',
          'Hỏi xin ý kiến theo cách nói thông thường',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
  12: {
    extraVocab: [
      {
        id: 'v-h12-1',
        hanzi: '明察秋毫',
        pinyin: 'míngchá-qiūháo',
        meaning: 'Sáng suốt tinh tường nhìn thấu chi tiết nhỏ nhất',
        example: '唯有多方核对、明察秋毫，方能断案如神。',
        examplePinyin: 'Wéiyǒu duōfāng héduì, míngchá-qiūháo, fāngnéng duàn’àn rúshén.',
        exampleVi: 'Chỉ có đối chiếu nhiều phía, sáng suốt tinh tường mới có thể phá án như thần.',
        strokeHint: '明 + 察 (14 nét) + 秋 + 毫 (11 nét)',
        distractors: ['Nhìn qua loa đại khái', 'Nghe lời đồn một phía', 'Do dự không dám quyết'],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'listening_match',
        masteredRequiredForExam: true,
      },
      {
        id: 'v-h12-2',
        hanzi: '风雨同舟',
        pinyin: 'fēngyǔ-tóngzhōu',
        meaning: 'Cùng chung con thuyền vượt sóng gió (đồng cam cộng khổ)',
        example: '这段风雨同舟的情谊永志不忘。',
        examplePinyin: 'Zhè duàn fēngyǔ-tóngzhōu de qíngyì yǒngzhì bùwàng.',
        exampleVi: 'Nghĩa tình đồng cam cộng khổ này mãi khắc ghi không quên.',
        strokeHint: '风 + 雨 + 同 + 舟 (6 nét: chiếc thuyền)',
        distractors: ['Mỗi người đi một ngả', 'Gặp khó liền tránh mặt', 'Tranh giành công lao riêng'],
        skills: ALL_FOUR_SKILLS,
        channel: 'mini_game',
        miniGameType: 'tone_duel',
        masteredRequiredForExam: true,
      },
    ],
    extraGrammar: [
      {
        id: 'g-h12-1',
        pattern: '唯有……，方能……',
        pinyin: 'wéiyǒu ..., fāngnéng ...',
        meaning: 'Văn phong trang trọng: Chỉ có (điều kiện duy nhất)…, mới có thể…',
        example: '唯有坚守本心，方能不负长安岁月。',
        examplePinyin: 'Wéiyǒu jiānshǒu běnxīn, fāngnéng bùfù Cháng’ān suìyuè.',
        exampleVi: 'Chỉ có giữ vững sơ tâm mới có thể không phụ năm tháng Trường An.',
        distractors: [
          'Bất kỳ điều kiện nào cũng mang lại cùng một kết quả',
          'So sánh ưu nhược điểm giữa hai địa điểm',
          'Mô tả hành động đang diễn ra tại thời điểm nói',
        ],
        skills: ALL_FOUR_SKILLS,
        channel: 'side_story',
        miniGameType: 'sentence_forge',
        masteredRequiredForExam: true,
      },
    ],
  },
};

export function buildFull12Chapters(): CoreFullChapter[] {
  return TRUONG_AN_BASE_12_HOI.map((base) => {
    const exp = EXTRA_EXPANSION_BY_HOI[base.hoi] ?? { extraVocab: [], extraGrammar: [] };
    return {
      ...base,
      extraVocab: exp.extraVocab,
      extraGrammar: exp.extraGrammar,
    };
  });
}

export const TRUONG_AN_FULL_12_CHAPTERS: CoreFullChapter[] = buildFull12Chapters();

export function getCoreChapterByHoi(hoi: number): CoreFullChapter {
  return TRUONG_AN_FULL_12_CHAPTERS.find((c) => c.hoi === hoi) ?? TRUONG_AN_FULL_12_CHAPTERS[0];
}

export function getCheckedHoisForExam(hoi: number): number[] {
  const safeHoi = Math.min(12, Math.max(1, hoi));
  return safeHoi % 2 === 1 ? [safeHoi] : [Math.max(1, safeHoi - 1), safeHoi];
}

export function evaluateChapterExamGate(
  hoi: number,
  completedSkillMap: CompletedSkillMap = {}
): ChapterExamGateResult {
  const chapter = getCoreChapterByHoi(hoi);
  const checkedHois = getCheckedHoisForExam(chapter.hoi);

  let totalCount = 0;
  let completedCount = 0;
  const quickReviewTargets: QuickReviewTarget[] = [];

  for (const targetHoi of checkedHois) {
    const ch = getCoreChapterByHoi(targetHoi);
    for (const v of ch.extraVocab) {
      if (!v.masteredRequiredForExam) continue;
      const doneMap = completedSkillMap[v.id] ?? {};
      const missingSkills: CoreSkill[] = [];
      const completedSkills: CoreSkill[] = [];
      for (const sk of v.skills) {
        totalCount += 1;
        if (doneMap[sk]) {
          completedCount += 1;
          completedSkills.push(sk);
        } else {
          missingSkills.push(sk);
        }
      }
      if (missingSkills.length > 0) {
        quickReviewTargets.push({
          hoi: targetHoi,
          itemId: v.id,
          itemType: 'vocab',
          label: v.hanzi,
          pinyin: v.pinyin,
          meaning: v.meaning,
          example: v.example,
          examplePinyin: v.examplePinyin,
          exampleVi: v.exampleVi,
          strokeHint: v.strokeHint,
          missingSkills,
          completedSkills,
          channel: v.channel,
          miniGameType: v.miniGameType,
        });
      }
    }

    for (const g of ch.extraGrammar) {
      if (!g.masteredRequiredForExam) continue;
      const doneMap = completedSkillMap[g.id] ?? {};
      const missingSkills: CoreSkill[] = [];
      const completedSkills: CoreSkill[] = [];
      for (const sk of g.skills) {
        totalCount += 1;
        if (doneMap[sk]) {
          completedCount += 1;
          completedSkills.push(sk);
        } else {
          missingSkills.push(sk);
        }
      }
      if (missingSkills.length > 0) {
        quickReviewTargets.push({
          hoi: targetHoi,
          itemId: g.id,
          itemType: 'grammar',
          label: g.pattern,
          pinyin: g.pinyin,
          meaning: g.meaning,
          example: g.example,
          examplePinyin: g.examplePinyin,
          exampleVi: g.exampleVi,
          missingSkills,
          completedSkills,
          channel: g.channel,
          miniGameType: g.miniGameType,
        });
      }
    }
  }

  const coveragePercent = totalCount === 0 ? 100 : Math.round((completedCount / totalCount) * 100);

  return {
    hoi: chapter.hoi,
    examType: chapter.examType,
    hskLevel: chapter.hskLevel,
    checkedHois,
    totalCount,
    completedCount,
    coveragePercent,
    unlocked: totalCount > 0 && completedCount === totalCount,
    quickReviewTargets,
  };
}

export function buildSixSectionQuestionsForChapter(chapter: CoreFullChapter): SixSectionQuestion[] {
  const v0 = chapter.extraVocab[0];
  const v1 = chapter.extraVocab[1] ?? chapter.extraVocab[0];
  const g0 = chapter.extraGrammar[0];

  const vocabQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-vocab`,
    hoi: chapter.hoi,
    section: 'vocab',
    prompt: `Trong bối cảnh Hồi ${chapter.hoi} (HSK ${chapter.hskLevel}), từ “${v0.hanzi}” (${v0.pinyin}) mang nghĩa nào đúng nhất?`,
    options: [v0.meaning, ...v0.distractors],
    answerIndex: 0,
    explanation: `“${v0.hanzi}” (${v0.pinyin}) nghĩa là: ${v0.meaning}. Ví dụ: ${v0.example} (${v0.exampleVi})`,
  };

  const grammarQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-grammar`,
    hoi: chapter.hoi,
    section: 'grammar',
    prompt: `Cấu trúc ngữ pháp “${g0.pattern}” (${g0.pinyin}) trong câu “${g0.example}” dùng để diễn đạt ý nào?`,
    options: [g0.meaning, ...g0.distractors],
    answerIndex: 0,
    explanation: `Mẫu câu “${g0.pattern}” biểu thị: ${g0.meaning}. Câu mẫu: ${g0.example} — ${g0.exampleVi}`,
  };

  const listenQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-listen`,
    hoi: chapter.hoi,
    section: 'listen',
    prompt: `Nghe câu thoại mẫu (zh-CN) của Hồi ${chapter.hoi} và chọn nghĩa tiếng Việt chính xác:`,
    audioText: v1.example,
    audioPinyin: v1.examplePinyin,
    options: [
      v1.exampleVi,
      `Không ai trong phủ nha biết nghĩa của “${v1.hanzi}”.`,
      `Chiều nay trời mưa nên hủy toàn bộ lịch trình ở Trường An.`,
      `Mọi người cùng ngồi uống trà lạnh rồi ra về ngay.`,
    ],
    answerIndex: 0,
    explanation: `Câu nghe được là: “${v1.example}” (${v1.examplePinyin}) → ${v1.exampleVi}`,
  };

  const speakQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-speak`,
    hoi: chapter.hoi,
    section: 'speak',
    prompt: chapter.speakingPrompt.situation,
    audioText: chapter.speakingPrompt.correctHanzi,
    audioPinyin: chapter.speakingPrompt.pinyin,
    options: [chapter.speakingPrompt.correctHanzi, ...chapter.speakingPrompt.distractors],
    answerIndex: 0,
    explanation: `Câu đáp chuẩn: ${chapter.speakingPrompt.correctHanzi} (${chapter.speakingPrompt.pinyin}) — ${chapter.speakingPrompt.vi}`,
  };

  const readQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-read`,
    hoi: chapter.hoi,
    section: 'read',
    prompt: chapter.readingPassage.question,
    passage: chapter.readingPassage.hanzi,
    passagePinyin: chapter.readingPassage.pinyin,
    passageVi: chapter.readingPassage.vi,
    options: [chapter.readingPassage.correctOption, ...chapter.readingPassage.distractors],
    answerIndex: 0,
    explanation: `Đáp án dựa trực tiếp trên đoạn đọc hiểu: ${chapter.readingPassage.correctOption}.`,
  };

  const writeQ: SixSectionQuestion = {
    id: `q-h${chapter.hoi}-write`,
    hoi: chapter.hoi,
    section: 'write',
    prompt: `Viết (gõ chữ Hán) hoặc chọn đúng chữ Hán cho nghĩa: “${v1.meaning}” (${v1.pinyin}) — Gợi ý nét: ${v1.strokeHint}`,
    options: [v1.hanzi, v0.hanzi === v1.hanzi ? '长安' : v0.hanzi, '茶馆', '书房'],
    answerIndex: 0,
    acceptedAnswers: [v1.hanzi, v1.pinyin],
    explanation: `Chữ Hán chính xác là “${v1.hanzi}” (${v1.pinyin}) — ${v1.meaning}.`,
  };

  return [vocabQ, grammarQ, listenQ, speakQ, readQ, writeQ];
}

function buildAll12Exams(): {
  midterm: CoreSixSectionExam[];
  final: CoreSixSectionExam[];
  all: CoreSixSectionExam[];
} {
  const midterm: CoreSixSectionExam[] = [];
  const final: CoreSixSectionExam[] = [];

  for (const ch of TRUONG_AN_FULL_12_CHAPTERS) {
    if (ch.hoi % 2 === 1) {
      midterm.push({
        examId: `exam-h${ch.hoi}-midterm`,
        hoi: ch.hoi,
        hskLevel: ch.hskLevel,
        examType: 'giua_ky',
        title: `Đề Giữa Kỳ Hồi ${ch.hoi} · HSK ${ch.hskLevel}`,
        subtitle: `Kiểm tra đủ 6 hợp phần cho Hồi ${ch.hoi}: ${ch.themeTopic}`,
        checkedHois: [ch.hoi],
        passThresholdPercent: 70,
        rewardReputation: 40 + ch.hskLevel * 10,
        questions: buildSixSectionQuestionsForChapter(ch),
      });
    } else {
      const prevChapter = getCoreChapterByHoi(ch.hoi - 1);
      final.push({
        examId: `exam-h${ch.hoi}-final`,
        hoi: ch.hoi,
        hskLevel: ch.hskLevel,
        examType: 'cuoi_ky',
        title: `Đề Cuối Kỳ HSK ${ch.hskLevel} (Hồi ${ch.hoi - 1}–${ch.hoi})`,
        subtitle: `Tổng hợp 12 câu đủ 6 hợp phần xuyên suốt Hồi ${ch.hoi - 1} & Hồi ${ch.hoi}`,
        checkedHois: [ch.hoi - 1, ch.hoi],
        passThresholdPercent: 70,
        rewardReputation: 60 + ch.hskLevel * 15,
        questions: [
          ...buildSixSectionQuestionsForChapter(prevChapter),
          ...buildSixSectionQuestionsForChapter(ch),
        ],
      });
    }
  }

  const all = [...midterm, ...final].sort((a, b) => a.hoi - b.hoi);
  return { midterm, final, all };
}

export const TRUONG_AN_12_FULL_EXAMS = buildAll12Exams();

export function getCoreExamByHoi(hoi: number): CoreSixSectionExam {
  return (
    TRUONG_AN_12_FULL_EXAMS.all.find((e) => e.hoi === hoi) ?? TRUONG_AN_12_FULL_EXAMS.all[0]
  );
}

function normalizeAnswerString(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, '');
}

export function gradeSixSectionExam(
  exam: CoreSixSectionExam,
  answers: Record<string, number | string>
): GradedExamResult {
  const sectionTotals: Record<ExamSectionKey, { correct: number; total: number }> = {
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    listen: { correct: 0, total: 0 },
    speak: { correct: 0, total: 0 },
    read: { correct: 0, total: 0 },
    write: { correct: 0, total: 0 },
  };

  let correctCount = 0;
  const questionResults: GradedExamResult['questionResults'] = {};

  for (const q of exam.questions) {
    sectionTotals[q.section].total += 1;
    const raw = answers[q.id];
    let isCorrect = false;

    if (typeof raw === 'number') {
      isCorrect = raw === q.answerIndex;
    } else if (typeof raw === 'string' && raw.trim().length > 0 && q.acceptedAnswers) {
      const normalized = normalizeAnswerString(raw);
      isCorrect = q.acceptedAnswers.some((acc) => normalizeAnswerString(acc) === normalized);
    }

    if (isCorrect) {
      correctCount += 1;
      sectionTotals[q.section].correct += 1;
    }

    questionResults[q.id] = {
      isCorrect,
      correctDisplay: q.options[q.answerIndex] ?? q.acceptedAnswers?.[0] ?? '',
      explanation: q.explanation,
    };
  }

  const totalCount = exam.questions.length;
  const scorePercent = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  const sectionOrder: ExamSectionKey[] = ['vocab', 'grammar', 'listen', 'speak', 'read', 'write'];
  const sectionBreakdown: GradedExamSectionStat[] = sectionOrder.map((sec) => {
    const stat = sectionTotals[sec];
    return {
      section: sec,
      correct: stat.correct,
      total: stat.total,
      percent: stat.total === 0 ? 100 : Math.round((stat.correct / stat.total) * 100),
    };
  });

  return {
    examId: exam.examId,
    hoi: exam.hoi,
    examType: exam.examType,
    hskLevel: exam.hskLevel,
    correctCount,
    totalCount,
    scorePercent,
    passed: scorePercent >= exam.passThresholdPercent,
    sectionBreakdown,
    questionResults,
  };
}

export function markAllChapterSkillsDone(
  hoi: number,
  prev: CompletedSkillMap
): CompletedSkillMap {
  const checkedHois = getCheckedHoisForExam(hoi);
  const next: CompletedSkillMap = { ...prev };
  for (const targetHoi of checkedHois) {
    const ch = getCoreChapterByHoi(targetHoi);
    for (const v of ch.extraVocab) {
      next[v.id] = { listen: true, speak: true, read: true, write: true };
    }
    for (const g of ch.extraGrammar) {
      next[g.id] = { listen: true, speak: true, read: true, write: true };
    }
  }
  return next;
}
