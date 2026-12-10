import { VN_DIALOGUE_STEPS, type VNDialogueStep } from './changanData';

export type HeroineId =
  | 'shen_qingluan'
  | 'pei_zhaoli'
  | 'su_mingyue'
  | 'murong_shuang'
  | 'ye_qingyao';

export const PROTAGONIST = {
  name: 'Lý Triêu Tu',
  hanzi: '李昭岫',
  courtesyName: 'Vô Trần',
  title: 'Tứ Hoàng tử Đại Đường (Ẩn danh)',
  heirloom: 'Nửa miếng ngọc bội khắc hoa văn mây rồng & cổ thư dẫn lối',
  portraitUrl: '/assets/aistudio/Nam_ch_nh_L__Tri_u_Tu_e8ec2e24.webp',
} as const;

export interface HeroineHeartToHeart {
  unlockBond: number;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  context: string;
}

export interface HeroineProfile {
  id: HeroineId;
  name: string;
  hanzi: string;
  role: string;
  hskScope: string;
  personality: string;
  specialty: string;
  clue: string;
  accentHex: string;
  portraitUrl: string;
  altPortraitUrl?: string;
  primaryOutfitLabel: string;
  altOutfitLabel?: string;
  unlockedInHsk1: boolean;
  unlockRequirementLabel: string;
  defaultBond: number;
  heartToHeart: HeroineHeartToHeart;
  dialogueSteps: VNDialogueStep[];
}

const PEI_ZHAOLI_STEPS: VNDialogueStep[] = [
  {
    id: 'pzl-1',
    speaker: 'Bùi Chiêu Ly',
    mood: 'Đài các · Tinh anh',
    line: 'Bùi Chiêu Ly khẽ nâng quạt lụa, ánh mắt sắc sảo nhìn Lý Triêu Tu: "Công tử Vô Trần tuy mặc áo vải Cửu phẩm, nhưng phong thái chẳng phải người thường. Xin hỏi công tử có phải Lục sự mới tới nhậm chức không?" — Hãy đáp bằng cấu trúc 是 / 不是 thật điềm tĩnh!',
    hanzi: '我是',
    pinyin: 'wǒ shì',
    vietnamese: 'Ta là',
    note: 'Cấu trúc khẳng định/phủ định HSK 1: A 是 B (A là B) · A 不是 B (A không phải B).',
    choices: [
      {
        id: 'pzl-c1',
        hanzi: '你好，裴小姐！我是新来的录事。',
        pinyin: 'Nǐ hǎo, Péi xiǎojiě! Wǒ shì xīn lái de lùshì.',
        vietnamese: 'Xin chào Bùi tiểu thư! Ta là Lục sự mới tới nhậm chức.',
        isCorrect: true,
        praiseReply: 'Ứng đối điềm tĩnh, giữ kín thân phận mà vẫn đủ lễ nghĩa! Bùi Chiêu Ly mỉm cười tán thưởng (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 1,
      },
      {
        id: 'pzl-c2',
        hanzi: '我不是你好，没有书。',
        pinyin: 'Wǒ bú shì nǐ hǎo, méiyǒu shū.',
        vietnamese: 'Ta không phải xin chào, không có sách.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Bùi Chiêu Ly khẽ nhíu mày suy tư: Chữ 是 (là) dùng để nối chủ ngữ với danh từ chỉ thân phận, không ghép trực tiếp với lời chào "你好" nhé công tử.',
        socraticHint2: 'Gợi ý bước 2: Hãy chào Bùi tiểu thư trước, rồi giới thiệu ngắn gọn "我是..." (Ta là Lục sự mới tới).',
        nextStepIndex: 1,
      },
    ],
  },
  {
    id: 'pzl-2',
    speaker: 'Bùi Chiêu Ly',
    mood: 'Tin cậy · Tâm giao',
    line: 'Danh gia họ Bùi có kho sách cổ quý giá. Khi nàng hỏi thời tiết kinh thành hôm nay thế nào để cùng bàn việc phủ nha, tiếng Trung dùng phó từ nào trước tính từ 好 (tốt)?',
    hanzi: '很好',
    pinyin: 'hěn hǎo',
    vietnamese: 'Rất tốt',
    note: 'Câu vị ngữ tính từ tiếng Trung thường thêm 很 (rất) thay vì dùng 是.',
    choices: [
      {
        id: 'pzl-c3',
        hanzi: '今天长安天气很好！',
        pinyin: "Jīntiān Cháng'ān tiānqì hěn hǎo!",
        vietnamese: 'Hôm nay thời tiết Trường An rất đẹp!',
        isCorrect: true,
        praiseReply: 'Rất chuẩn mực! Công tử tránh được lỗi hay gặp của người Việt là nói "是好" thay vì "很好" (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 2,
      },
      {
        id: 'pzl-c4',
        hanzi: '今天长安天气是好。',
        pinyin: "Jīntiān Cháng'ān tiānqì shì hǎo.",
        vietnamese: 'Hôm nay thời tiết Trường An là tốt.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Bùi Chiêu Ly đặt quạt lụa xuống bàn: Trong tiếng Trung, người ta không dùng chữ "是" nối trực tiếp với tính từ "好" đâu công tử.',
        socraticHint2: 'Gợi ý bước 2: Hãy nhìn cuộn thư bên trái — dùng chữ "很" (hěn) đặt ngay trước "好" nhé!',
        nextStepIndex: 2,
      },
    ],
  },
  {
    id: 'pzl-3',
    speaker: 'Bùi Chiêu Ly',
    mood: 'Thán phục · Tri kỷ',
    line: 'Đêm Trường An gió nhẹ, Bùi Chiêu Ly trao Lý Triêu Tu một quyển thư mục mật của phủ nha: "Đường về Đại Minh Cung còn dài, nhưng Chiêu Ly nguyện đồng hành cùng công tử từ những bước HSK 1 hôm nay."',
    hanzi: '平安',
    pinyin: "píng'ān",
    vietnamese: 'Bình an',
    note: 'Hoàn thành lượt đối thoại cùng Đệ nhất tri kỷ Bùi Chiêu Ly · Tâm Ý đã tăng đáng kể!',
  },
];

const SU_MINGYUE_STEPS: VNDialogueStep[] = [
  {
    id: 'smy-1',
    speaker: 'Tô Minh Nguyệt',
    mood: 'Khéo léo · Sắc sảo',
    line: 'Giữa phiên chợ Tây Thị náo nhiệt, tiểu thư thương hội Tô Minh Nguyệt cầm sổ sách cười hỏi Lý Triêu Tu: "Vô Trần công tử muốn mua trà quý biếu đồng liêu sao? Vậy hỏi giá bằng tiếng Trung thế nào nhỉ?"',
    hanzi: '多少钱',
    pinyin: 'duōshao qián',
    vietnamese: 'Bao nhiêu tiền',
    note: 'Mẫu câu mua bán cốt lõi HSK 1–2: 这个多少钱？(Cái này bao nhiêu tiền?)',
    choices: [
      {
        id: 'smy-c1',
        hanzi: '请问，这个茶多少钱？',
        pinyin: 'Qǐng wèn, zhège chá duōshao qián?',
        vietnamese: 'Xin hỏi, loại trà này bao nhiêu tiền?',
        isCorrect: true,
        praiseReply: 'Gọn gàng và lịch sự lắm! Gặp thương nhân Tây Thị mà hỏi thế này chắc chắn không bị nói thách đâu (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 1,
      },
      {
        id: 'smy-c2',
        hanzi: '请问，这个茶几点？',
        pinyin: 'Qǐng wèn, zhège chá jǐ diǎn?',
        vietnamese: 'Xin hỏi, loại trà này mấy giờ?',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Tô Minh Nguyệt bật cười khẽ: "几点" dùng để hỏi giờ giấc rồi công tử ơi, ấm trà đâu có đeo đồng hồ đâu!',
        socraticHint2: 'Gợi ý bước 2: Nhìn cuộn thư bên trái nhé — cụm từ hỏi giá tiền gồm 3 chữ kết thúc bằng "钱" (tiền).',
        nextStepIndex: 1,
      },
    ],
  },
  {
    id: 'smy-2',
    speaker: 'Tô Minh Nguyệt',
    mood: 'Nhanh nhẹn · Tính toán',
    line: 'Tiếng chuông canh Tây Thị sắp vang lên báo giờ đóng cổng phường. Công tử muốn hỏi Tô Minh Nguyệt "Bây giờ mấy giờ rồi?" — chọn câu nào cho đúng?',
    hanzi: '现在几点',
    pinyin: 'xiànzài jǐ diǎn',
    vietnamese: 'Bây giờ mấy giờ',
    note: 'Biến điệu thanh 3: jǐ diǎn đọc mượt thành jí diǎn.',
    choices: [
      {
        id: 'smy-c3',
        hanzi: '明月姑娘，现在几点了？',
        pinyin: 'Míngyuè gūniang, xiànzài jǐ diǎn le?',
        vietnamese: 'Minh Nguyệt cô nương, bây giờ mấy giờ rồi?',
        isCorrect: true,
        praiseReply: 'Tuyệt vời! Nắm vững thời gian và tiền tệ là bước đầu để kiểm soát kinh tế Tây Thị đó công tử (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 2,
      },
      {
        id: 'smy-c4',
        hanzi: '明月姑娘，现在多少钱了？',
        pinyin: 'Míngyuè gūniang, xiànzài duōshao qián le?',
        vietnamese: 'Minh Nguyệt cô nương, bây giờ bao nhiêu tiền rồi?',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Tô Minh Nguyệt nghiêng đầu suy tư: "多少钱" là hỏi giá tiền, còn hỏi giờ giấc phải dùng chữ "点" (giờ).',
        socraticHint2: 'Gợi ý bước 2: Cụm hỏi giờ ngay trên cuộn thư: 现在 (bây giờ) + 几点 (mấy giờ)!',
        nextStepIndex: 2,
      },
    ],
  },
  {
    id: 'smy-3',
    speaker: 'Tô Minh Nguyệt',
    mood: 'Thán phục · Hài lòng',
    line: 'Tô Minh Nguyệt gói tặng Lý Triêu Tu một hộp trà thượng hạng: "Công tử học tính toán và thương ngữ nhanh đến bất ngờ. Hẹn gặp lại công tử ở Tây Thị mỗi buổi Bếp Trà 20 phút nhé!"',
    hanzi: '十块',
    pinyin: 'shí kuài',
    vietnamese: 'Mười đồng (tệ)',
    note: 'Hoàn thành lượt đối thoại Tây Thị cùng Tô Minh Nguyệt · Tâm Ý đã tăng!',
  },
];

const YE_QINGYAO_STEPS: VNDialogueStep[] = [
  {
    id: 'yqy-1',
    speaker: 'Diệp Thanh Dao',
    mood: 'Ôn nhu · Tỉ mỉ',
    line: 'Trong dược viện thoang thoảng hương thảo mộc, thần y Diệp Thanh Dao khuấy nhẹ chén thuốc dưỡng thần rồi dịu dàng hỏi Lý Triêu Tu: "Hôm nay gió Trường An trở lạnh, công tử thấy sức khỏe ra sao?" — Hãy đáp tự nhiên bằng tiếng Trung nhé!',
    hanzi: '身体很好',
    pinyin: 'shēntǐ hěn hǎo',
    vietnamese: 'Sức khỏe rất tốt',
    note: 'Mẫu câu hỏi thăm sức khỏe HSK 1: 你身体怎么样？(Sức khỏe bạn thế nào?) → 我身体很好。',
    choices: [
      {
        id: 'yqy-c1',
        hanzi: '谢谢叶姑娘，我身体很好！',
        pinyin: 'Xièxie Yè gūniang, wǒ shēntǐ hěn hǎo!',
        vietnamese: 'Cảm ơn Diệp cô nương, sức khỏe ta rất tốt!',
        isCorrect: true,
        praiseReply: 'Diệp Thanh Dao mỉm cười nhẹ nhõm: Công tử dùng "身体很好" rất tự nhiên, nhớ giữ ấm trong đêm gió nhé (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 1,
      },
      {
        id: 'yqy-c2',
        hanzi: '谢谢叶姑娘，我身体是好。',
        pinyin: 'Xièxie Yè gūniang, wǒ shēntǐ shì hǎo.',
        vietnamese: 'Cảm ơn Diệp cô nương, sức khỏe ta là tốt.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Diệp Thanh Dao đặt chén thuốc xuống khẽ nhắc: Không dùng "是" đứng trước tính từ "好" đâu công tử nhé.',
        socraticHint2: 'Gợi ý bước 2: Hãy nhìn cuộn thư bên trái — dùng phó từ "很" đặt trước "好" (身体很好).',
        nextStepIndex: 1,
      },
    ],
  },
  {
    id: 'yqy-2',
    speaker: 'Diệp Thanh Dao',
    mood: 'Ân cần · Sâu sắc',
    line: 'Nàng đưa chén trà thảo mộc ấm tay: "Trà dược này nóng ấm vừa độ. Công tử muốn cảm thán \'Chén trà này tuyệt quá rồi!\' bằng cấu trúc 太...了 thì nói thế nào?"',
    hanzi: '太好了',
    pinyin: 'tài hǎo le',
    vietnamese: 'Tuyệt quá rồi',
    note: 'Cấu trúc cảm thán HSK 1: 太 + Tính từ + 了！(Quá ... rồi!).',
    choices: [
      {
        id: 'yqy-c3',
        hanzi: '这杯茶太好了，我很喜欢！',
        pinyin: 'Zhè bēi chá tài hǎo le, wǒ hěn xǐhuan!',
        vietnamese: 'Chén trà này tuyệt quá rồi, ta rất thích!',
        isCorrect: true,
        praiseReply: 'Tuyệt lắm! Cấu trúc "太 + Tính từ + 了" giúp lời nói của công tử giàu cảm xúc hơn hẳn (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 2,
      },
      {
        id: 'yqy-c4',
        hanzi: '这杯茶是太好。',
        pinyin: 'Zhè bēi chá shì tài hǎo.',
        vietnamese: 'Chén trà này là quá tốt.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Diệp Thanh Dao khẽ lắc đầu mỉm cười: Cấu trúc cảm thán với "太" không dùng "是", và cần chữ "了" khóa cuối cụm nhé.',
        socraticHint2: 'Gợi ý bước 2: Ghép trọn cụm trên cuộn thư bên trái: 太好了!',
        nextStepIndex: 2,
      },
    ],
  },
  {
    id: 'yqy-3',
    speaker: 'Diệp Thanh Dao',
    mood: 'Thán phục · Tri âm',
    line: 'Diệp Thanh Dao gói thêm túi hương thảo dược trao Lý Triêu Tu: "Hồ sơ độc dược năm xưa vẫn còn dấu vết ở Thái y viện. Khi công tử bước sang Thiên 2 (HSK 2), Thanh Dao sẽ cùng chàng giải mã."',
    hanzi: '安康',
    pinyin: 'ānkāng',
    vietnamese: 'An khang · Bình an',
    note: 'Hoàn thành lượt đối thoại dược viện cùng Thần y Diệp Thanh Dao · Tâm Ý đã tăng!',
  },
];

const MURONG_SHUANG_STEPS: VNDialogueStep[] = [
  {
    id: 'mrs-1',
    speaker: 'Mộ Dung Sương',
    mood: 'Hào sảng · Kiên nghị',
    line: 'Nơi cổng thành biên ải nắng vàng rực rỡ, nữ tướng quân Mộ Dung Sương tay nắm chuôi kiếm, ánh mắt sắc lạnh hỏi Lý Triêu Tu: "Lý công tử! Khi trinh sát báo mật thư ở trên mặt bàn trong trướng, nói tiếng Trung thế nào cho chuẩn quân lệnh?"',
    hanzi: '桌子上面',
    pinyin: 'zhuōzi shàngmiàn',
    vietnamese: 'Trên mặt bàn',
    note: 'Phương vị từ (上/下/里/前面/后面) luôn đứng SAU danh từ trong tiếng Trung.',
    choices: [
      {
        id: 'mrs-c1',
        hanzi: '密信在桌子上面！',
        pinyin: 'Mìxìn zài zhuōzi shàngmiàn!',
        vietnamese: 'Mật thư ở trên mặt bàn!',
        isCorrect: true,
        praiseReply: 'Gọn gàng, chính xác như quân lệnh! Mộ Dung Sương bật cười hài lòng vỗ nhẹ chuôi kiếm (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 1,
      },
      {
        id: 'mrs-c2',
        hanzi: '密信在上面桌子！',
        pinyin: 'Mìxìn zài shàngmiàn zhuōzi!',
        vietnamese: 'Mật thư ở trên bàn (sai trật tự).',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Mộ Dung Sương chau mày nhắc: Khác với tiếng Việt, trong tiếng Trung phương vị từ "上面" (ở trên) phải đặt SAU danh từ "桌子" (bàn)!',
        socraticHint2: 'Gợi ý bước 2: Nhìn cuộn thư bên trái nhé — đặt "桌子" trước rồi mới tới "上面"!',
        nextStepIndex: 1,
      },
    ],
  },
  {
    id: 'mrs-2',
    speaker: 'Mộ Dung Sương',
    mood: 'Cảnh giác · Tin cậy',
    line: 'Nàng chỉ tay về hướng cổng thành: "Nếu có kẻ tình nghi đứng phía trước cửa chứ không phải phía sau bàn, công tử báo vị trí bằng tiếng Trung thế nào?"',
    hanzi: '门前面',
    pinyin: 'mén qiánmiàn',
    vietnamese: 'Phía trước cửa',
    note: 'Dùng 在 + Danh từ + 前面 (ở phía trước...) · Phủ định dùng 不在.',
    choices: [
      {
        id: 'mrs-c3',
        hanzi: '他在门前面，不在桌子后面！',
        pinyin: 'Tā zài mén qiánmiàn, bú zài zhuōzi hòumiàn!',
        vietnamese: 'Hắn ở phía trước cửa, không ở phía sau bàn!',
        isCorrect: true,
        praiseReply: 'Rất bén! Phân biệt 前面 (phía trước) và 后面 (phía sau) rõ ràng thế này thì thích khách khó lòng thoát được (+20 Danh vọng · +15 Tâm Ý).',
        socraticHint1: '',
        socraticHint2: '',
        nextStepIndex: 2,
      },
      {
        id: 'mrs-c4',
        hanzi: '他是前面门，没有后面桌子。',
        pinyin: 'Tā shì qiánmiàn mén, méiyǒu hòumiàn zhuōzi.',
        vietnamese: 'Hắn là trước cửa, không có sau bàn.',
        isCorrect: false,
        praiseReply: '',
        socraticHint1: 'Mộ Dung Sương nhắc nhanh: Xác định vị trí phải dùng động từ "在 / 不在", không dùng "是" hay "没有"!',
        socraticHint2: 'Gợi ý bước 2: Nhớ trật tự "Danh từ + Phương vị từ" → 门前面 (trước cửa) và 桌子后面 (sau bàn).',
        nextStepIndex: 2,
      },
    ],
  },
  {
    id: 'mrs-3',
    speaker: 'Mộ Dung Sương',
    mood: 'Thán phục · Hộ giá',
    line: 'Mộ Dung Sương chắp tay bái kiến đầy khí phách: "Binh phù biên phòng vẫn còn đây. Mai này công tử tây hành phá án ở HSK 3, phía sau chàng đã có thanh kiếm của Mộ Dung Sương!"',
    hanzi: '一起走',
    pinyin: 'yìqǐ zǒu',
    vietnamese: 'Cùng nhau đi',
    note: 'Hoàn thành lượt đối thoại biên ải cùng Nữ tướng quân Mộ Dung Sương · Tâm Ý đã tăng!',
  },
];

export const HEROINES: HeroineProfile[] = [
  {
    id: 'pei_zhaoli',
    name: 'Bùi Chiêu Ly',
    hanzi: '裴昭璃',
    role: 'Đệ nhất tri kỷ danh môn Trường An · Hoàng hậu tương lai',
    hskScope: 'HSK 1 → HSK 6',
    personality: 'Đài các, thâm trầm, tinh thông thư tịch & lễ nghi triều đình',
    specialty: 'Lễ nghi triều đình, cấu trúc 是 / 很, đối đáp chính sự',
    clue: 'Nắm giữ thư tịch cổ & gia phả mật ghi chép biến cố cung đình năm xưa.',
    accentHex: '#B84233',
    portraitUrl: '/assets/aistudio/B_i_Chi_u_Ly_ch_nh_5433e4ad.webp',
    altPortraitUrl: '/assets/aistudio/B_i_Chi_u_Ly_54d39c23.webp',
    primaryOutfitLabel: 'Thịnh Đường (Chính)',
    altOutfitLabel: 'Nhã thanh (Thường phục)',
    unlockedInHsk1: true,
    unlockRequirementLabel: 'Đồng hành từ HSK 1 (Hồi 1 → Mẫu nghi thiên hạ)',
    defaultBond: 20,
    heartToHeart: {
      unlockBond: 30,
      hanzi: '无论前路多难，我都陪你回长安。',
      pinyin: "Wúlùn qiánlù duō nán, wǒ dōu péi nǐ huí Cháng'ān.",
      vietnamese: 'Dù đường phía trước gian nan thế nào, thiếp đều đồng hành cùng chàng trở về Trường An.',
      context: 'Hội thoại tâm tình dưới ánh đèn lồng phủ nha cùng Lý Triêu Tu.',
    },
    dialogueSteps: PEI_ZHAOLI_STEPS,
  },
  {
    id: 'shen_qingluan',
    name: 'Thẩm Thanh Loan',
    hanzi: '沈清鸾',
    role: 'Nữ quan giữ kho công văn phủ nha',
    hskScope: 'HSK 1 (Hồi 1–12)',
    personality: 'Lanh lợi, tinh nghịch, sắc sảo và đầy sức hút',
    specialty: 'Chào hỏi cơ bản, 有 / 没有, vị trí 在 & nhịp học 20 phút/ngày',
    clue: 'Quản lý hồ sơ công văn mật, sổ sách & lối rẽ bí mật trong nha môn.',
    accentHex: '#C88A2E',
    portraitUrl: '/assets/aistudio/Th_m_Thanh_Loan_ch_nh_aa752634.webp',
    altPortraitUrl: '/assets/aistudio/Th_m_Thanh_Loan_4ed952a0.webp',
    primaryOutfitLabel: 'Thịnh Đường (Chính)',
    altOutfitLabel: 'Công vụ Phủ nha',
    unlockedInHsk1: true,
    unlockRequirementLabel: 'Đồng hành sát cánh ngay từ HSK 1 (Hồi 1)',
    defaultBond: 25,
    heartToHeart: {
      unlockBond: 30,
      hanzi: '公子每天学二十分钟，茶香未散，功力已深！',
      pinyin: 'Gōngzǐ měitiān xué èrshí fēnzhōng, cháxiāng wèi sàn, gōnglì yǐ shēn!',
      vietnamese: 'Công tử mỗi ngày học 20 phút, hương trà chưa tan mà công lực đã sâu dày rồi!',
      context: 'Lời khích lệ riêng bên bếp trà sau khi công tử vượt qua khảo hạch HSK 1.',
    },
    dialogueSteps: VN_DIALOGUE_STEPS,
  },
  {
    id: 'su_mingyue',
    name: 'Tô Minh Nguyệt',
    hanzi: '苏明月',
    role: 'Tiểu thư thương hội lớn nhất chợ Tây Thị',
    hskScope: 'HSK 1 (Hồi 5) – HSK 2',
    personality: 'Khéo léo, giỏi tính toán, am hiểu nhân tình thế thái',
    specialty: 'Con số, tiền tệ (多少钱), giờ giấc (几点), lượng từ & phân biệt 两 / 二',
    clue: 'Nắm luồng tin tức thương lộ, ngân lượng & vật phẩm giao thương Tây Thị.',
    accentHex: '#2E6F65',
    portraitUrl: '/assets/aistudio/T__Minh_Nguy_t_ch_nh_c724ca86.webp',
    altPortraitUrl: '/assets/aistudio/T__Minh_Nguy_t_72df3356.webp',
    primaryOutfitLabel: 'Thịnh Đường (Chính)',
    altOutfitLabel: 'Thương hội Tây Thị',
    unlockedInHsk1: true,
    unlockRequirementLabel: 'Xuất hiện từ HSK 1 (Hồi 5 · Phiên Chợ Tây Thị)',
    defaultBond: 15,
    heartToHeart: {
      unlockBond: 30,
      hanzi: '西市的账我都会算，唯有对公子的心意算不清。',
      pinyin: 'Xīshì de zhàng wǒ dōu huì suàn, wéiyǒu duì gōngzǐ de xīnyì suàn bù qīng.',
      vietnamese: 'Sổ sách chợ Tây Thị thiếp đều tính rành mạch, duy chỉ tâm ý dành cho công tử là chẳng thể đong đếm.',
      context: 'Tâm tình bên tiếng đàn cổ cầm tại trà lâu Tây Thị.',
    },
    dialogueSteps: SU_MINGYUE_STEPS,
  },
  {
    id: 'ye_qingyao',
    name: 'Diệp Thanh Dao',
    hanzi: '叶青瑶',
    role: 'Thần y Thái y viện · Y nữ dược phòng',
    hskScope: 'HSK 2 & HSK 4',
    personality: 'Nhẹ nhàng, dịu dàng, tinh thông dược lý & giải độc',
    specialty: 'Sức khỏe (身体), cảm thán (太...了) & suy luận nguyên nhân – kết quả',
    clue: 'Am hiểu dược lý, độc dược cung đình & dấu vết sức khỏe quanh các vụ án.',
    accentHex: '#5F7A61',
    portraitUrl: '/assets/aistudio/Di_p_Thanh_Dao_ch_nh_af40ad32.webp',
    altPortraitUrl: '/assets/aistudio/Di_p_Thanh_Dao_a74288a8.webp',
    primaryOutfitLabel: 'Thịnh Đường (Chính)',
    altOutfitLabel: 'Y quán Dược phòng',
    unlockedInHsk1: true,
    unlockRequirementLabel: 'Tuyến chính Thiên 2 (HSK 2) · Đã mở đối thoại 1:1',
    defaultBond: 15,
    heartToHeart: {
      unlockBond: 30,
      hanzi: '因为你在乎天下，所以我更在乎你的安康。',
      pinyin: 'Yīnwèi nǐ zàihu tiānxià, suǒyǐ wǒ gèng zàihu nǐ de ānkāng.',
      vietnamese: 'Bởi vì chàng lo cho thiên hạ, nên thiếp càng lo cho sức khỏe bình an của chàng.',
      context: 'Lời dặn dò ấm áp tại dược phòng (mẫu câu 因为...所以... chuẩn HSK 2).',
    },
    dialogueSteps: YE_QINGYAO_STEPS,
  },
  {
    id: 'murong_shuang',
    name: 'Mộ Dung Sương',
    hanzi: '慕容霜',
    role: 'Nữ tướng quân hào sảng biên ải',
    hskScope: 'HSK 3 → HSK 6',
    personality: 'Hào sảng, võ nghệ cao cường, ngoài lạnh trong nóng',
    specialty: 'Phương hướng (前面 / 后面), định vị (在) & phá giải phục kích',
    clue: 'Nắm binh mã, hộ vệ & manh mối quân sự ở chặng biến cố biên ải HSK 3.',
    accentHex: '#7D3C2E',
    portraitUrl: '/assets/aistudio/M__Dung_S__ng_547d0b40.webp',
    primaryOutfitLabel: 'Giáp trụ Biên ải',
    unlockedInHsk1: true,
    unlockRequirementLabel: 'Tuyến chính Thiên 3 (HSK 3) · Đã mở đối thoại 1:1',
    defaultBond: 15,
    heartToHeart: {
      unlockBond: 30,
      hanzi: '把背后交给我，你只管向前走。',
      pinyin: 'Bǎ bèihòu jiāo gěi wǒ, nǐ zhǐguǎn xiàng qián zǒu.',
      vietnamese: 'Hãy giao phía sau cho ta, chàng cứ yên tâm tiến về phía trước.',
      context: 'Lời hẹn hộ giá trên tuyến thương lộ Tây Hành (mẫu câu chữ 把 chuẩn HSK 3).',
    },
    dialogueSteps: MURONG_SHUANG_STEPS,
  },
];

export const DEFAULT_HEROINE_BONDS: Record<HeroineId, number> = {
  pei_zhaoli: 20,
  shen_qingluan: 25,
  su_mingyue: 15,
  ye_qingyao: 15,
  murong_shuang: 15,
};

export function getHeroineById(id: HeroineId): HeroineProfile {
  return HEROINES.find((h) => h.id === id) ?? HEROINES[1];
}
