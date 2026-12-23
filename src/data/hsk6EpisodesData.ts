import type { ComicScene, Hsk1Episode, StrokeHint } from './changanData';
import {
  getHoi1SpeakerPortrait,
  type BubbleTailDirection,
  type ComposedComicLayout,
  type ComposedComicLayoutVariant,
  type Hoi1Challenge,
  type Hoi1ExtendedData,
  type Hoi1GrammarItem,
  type Hoi1GrammarSample,
  type Hoi1StoryPage,
  type Hoi1StoryPanel,
} from './hoi1ExtendedData';
import {
  getHsk6WordsForHoi12,
  HSK6_12HOI_FOUR_SKILL_PACKS,
} from './hsk6Complete600Data';
import { HSK6_SCRIPT_BIBLE } from './hsk6ScriptBible';

const HSK6_STROKE_HINTS: Record<string, StrokeHint> = {
  莫: {
    char: '莫',
    radicals: '艹 (cỏ xanh) + 日 (vầng thái dương) + 大 (đất trời rộng lớn)',
    mnemonic: 'Mặt trời khuất sau vòm cỏ trên cánh đồng lớn — mang nghĩa "không gì", dùng trong cấu trúc HSK 6 莫过于 (không gì sánh bằng).',
    strokes: ['Ngang thảo', 'Sổ trái', 'Sổ phải', 'Sổ hộp', 'Ngang gập', 'Ngang giữa', 'Ngang đáy', 'Ngang đại', 'Phẩy dài', 'Mác dài'],
    svgPaths: [
      'M 18 20 L 82 20',
      'M 36 10 L 36 28',
      'M 64 10 L 64 28',
      'M 28 34 L 28 60',
      'M 28 34 L 72 34 L 70 60',
      'M 30 47 L 70 47',
      'M 30 60 L 70 60',
      'M 14 72 L 86 72',
      'M 50 62 Q 44 78 16 90',
      'M 52 72 Q 66 84 88 90',
    ],
  },
  衡: {
    char: '衡',
    radicals: '彳 (bước đi chuẩn mực) + 鱼 (tính toán cân đo) + 大 + 亍 (cân đối hai bên)',
    mnemonic: 'Đặt cân tiểu ly cân đo ở giữa lối đi — cốt lõi của 权衡利弊 (cân nhắc thiệt hơn) và 平衡 (thăng bằng).',
    strokes: ['Phẩy trên', 'Phẩy dưới', 'Sổ trái', 'Phẩy đầu', 'Ngang phẩy', 'Sổ khung', 'Ngang gập', 'Sổ giữa', 'Ngang giữa', 'Ngang đáy', 'Ngang nhỏ', 'Phẩy nhỏ', 'Chấm', 'Ngang trên', 'Ngang dưới', 'Sổ móc'],
    svgPaths: [
      'M 28 16 L 14 34',
      'M 30 34 L 12 56',
      'M 22 46 L 22 86',
      'M 48 12 L 38 24',
      'M 48 16 L 60 16 L 52 26',
      'M 38 28 L 38 56',
      'M 38 28 L 62 28 L 60 56',
      'M 50 28 L 50 56',
      'M 39 42 L 60 42',
      'M 39 56 L 60 56',
      'M 36 68 L 64 68',
      'M 50 58 L 36 88',
      'M 52 72 L 64 84',
      'M 70 26 L 88 26',
      'M 68 46 L 90 46',
      'M 80 46 L 80 86 L 72 80',
    ],
  },
  采: {
    char: '采',
    radicals: '爫 (bàn tay hái lượm) + 木 (cành cây trĩu quả)',
    mnemonic: 'Bàn tay đưa xuống hái quả tinh túy từ cây — cốt lõi của 博采众长 (thu nạp tinh hoa muôn nhà) và 风采 (phong thái).',
    strokes: ['Phẩy mái', 'Chấm trái', 'Chấm giữa', 'Phẩy phải', 'Ngang cây', 'Sổ thẳng', 'Phẩy chân', 'Mác chân'],
    svgPaths: [
      'M 68 12 L 26 22',
      'M 26 28 L 32 38',
      'M 48 24 L 52 36',
      'M 76 22 L 64 38',
      'M 18 52 L 82 52',
      'M 50 38 L 50 90',
      'M 50 52 L 18 82',
      'M 50 52 L 84 82',
    ],
  },
  容: {
    char: '容',
    radicals: '宀 (mái nhà lớn) + 谷 (thung lũng rộng bao dung)',
    mnemonic: 'Mái nhà rộng như thung lũng đón trăm suối — cốt lõi của 兼容并包 (khoan dung tiếp nhận) và 宽容 (khoan dung).',
    strokes: ['Chấm đỉnh', 'Chấm trái', 'Ngang gập mái', 'Phẩy trái', 'Chấm phải', 'Phẩy nhân', 'Mác nhân', 'Sổ khẩu', 'Ngang gập khẩu', 'Ngang đáy khẩu'],
    svgPaths: [
      'M 50 10 L 52 20',
      'M 20 22 L 16 34',
      'M 20 22 L 82 22 L 76 34',
      'M 38 32 L 22 46',
      'M 62 32 L 78 46',
      'M 50 38 Q 34 54 14 66',
      'M 50 42 Q 68 56 86 66',
      'M 32 62 L 32 88',
      'M 32 62 L 68 62 L 66 88',
      'M 32 88 L 68 88',
    ],
  },
  源: {
    char: '源',
    radicals: '氵 (dòng nước) + 厂 (sườn núi) + 白 + 小 (mạch suối nguồn trong)',
    mnemonic: 'Dòng nước bắt nguồn từ khe suối trắng trong sườn núi — cốt lõi của 源远流长 (nguồn sâu chảy dài).',
    strokes: ['Chấm 1', 'Chấm 2', 'Hất thủy', 'Ngang vách', 'Phẩy vách', 'Phẩy bạch', 'Sổ bạch', 'Ngang gập', 'Ngang giữa', 'Ngang đáy', 'Sổ móc tiểu', 'Phẩy tiểu', 'Chấm tiểu'],
    svgPaths: [
      'M 18 20 L 24 28',
      'M 14 42 L 22 50',
      'M 14 80 L 24 62',
      'M 34 18 L 86 18',
      'M 36 18 Q 34 56 24 86',
      'M 60 20 L 54 30',
      'M 44 32 L 44 58',
      'M 44 32 L 80 32 L 78 58',
      'M 45 45 L 78 45',
      'M 45 58 L 78 58',
      'M 62 58 L 62 88 L 54 82',
      'M 48 68 L 36 82',
      'M 74 68 L 86 82',
    ],
  },
  熠: {
    char: '熠',
    radicals: '火 (ngọn lửa rực sáng) + 羽 (đôi cánh vươn cao) + 白 (ánh sáng tinh khiết)',
    mnemonic: 'Ánh lửa vút bay trên đôi cánh trắng — cốt lõi của 熠熠生辉 (tỏa sáng rực rỡ) trong bài ca tốt nghiệp HSK 1–6.',
    strokes: ['Chấm trái', 'Phẩy phải', 'Phẩy đứng', 'Chấm chân', 'Gập móc 1', 'Chấm 1', 'Hất 1', 'Gập móc 2', 'Chấm 2', 'Hất 2', 'Phẩy bạch', 'Sổ bạch', 'Ngang gập', 'Ngang giữa', 'Ngang đáy'],
    svgPaths: [
      'M 14 36 L 18 48',
      'M 34 32 L 28 46',
      'M 24 16 Q 24 58 12 86',
      'M 24 62 L 34 76',
      'M 38 18 L 56 18 L 56 46 L 48 40',
      'M 40 26 L 48 32',
      'M 38 40 L 50 34',
      'M 64 18 L 84 18 L 84 46 L 76 40',
      'M 66 26 L 74 32',
      'M 64 40 L 76 34',
      'M 60 48 L 54 56',
      'M 44 58 L 44 88',
      'M 44 58 L 80 58 L 78 88',
      'M 45 73 L 78 73',
      'M 45 88 L 78 88',
    ],
  },
};

const HSK6_SCENE_BACKDROPS: Record<number, [string, string]> = {
  1: ['/assets/manhua/hsk6_prosperous_changan_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  2: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
  3: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/manhua/hsk6_prosperous_changan_manhua.jpg'],
  4: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  5: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  6: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/manhua/hsk6_prosperous_changan_manhua.jpg'],
  7: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/changan/scene_snow_lanterns.jpg'],
  8: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  9: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk6_prosperous_changan_manhua.jpg'],
  10: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  11: ['/assets/manhua/hsk6_prosperous_changan_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  12: ['/assets/manhua/hsk6_prosperous_changan_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
};

const HSK6_SCENE_THEMES: Record<number, string> = {
  1: 'scene-zhuque-summit',
  2: 'scene-silk-customs',
  3: 'scene-guanzhong-canal',
  4: 'scene-observatory-herb',
  5: 'scene-court-philosophy',
  6: 'scene-maritime-blueprint',
  7: 'scene-nanhai-fleet',
  8: 'scene-dunhuang-oasis',
  9: 'scene-peace-treaty',
  10: 'scene-kaiyuan-canon',
  11: 'scene-westgate-reunion',
  12: 'scene-eternal-changan',
};

const HSK6_HOI_META: Record<
  number,
  {
    grammar: [Hoi1GrammarItem, Hoi1GrammarItem];
    grammarSamples: [Hoi1GrammarSample, Hoi1GrammarSample, Hoi1GrammarSample];
    challengeFormulaLabel: string;
    challenge: Hoi1Challenge;
    strokeKey: keyof typeof HSK6_STROKE_HINTS;
  }
> = {
  1: {
    strokeKey: '莫',
    challengeFormulaLabel: 'Chủ ngữ + 莫过于 + Điều tuyệt nhất | 以 + Nguyên tắc + 为 + Nền tảng · 兼容并包',
    grammar: [
      {
        title: '1. Cấu trúc tôn vinh đỉnh cao 莫过于… (Không gì bằng / Không gì hơn…)',
        formula: 'A + 最 + Danh từ / Tính từ + 的，莫过于 + B',
        note: 'Dùng để khẳng định B là điều tiêu biểu, xứng đáng hoặc xuất sắc nhất trong số A — đặc trưng văn phong chính luận và lễ nghi HSK 6.',
      },
      {
        title: '2. Khung định vị tôn chỉ trang trọng 以…为… & Thành ngữ 兼容并包',
        formula: 'Chủ thể + 以 + Tư tưởng / Nguyên tắc + 为 + 气度 / 原则 / 根本',
        note: '以兼容并包为气度 ("lấy tinh thần khoan dung dung nạp làm khí độ") rút gọn hơn hẳn văn nói thông thường.',
      },
    ],
    grammarSamples: [
      { hanzi: '长安最动人之景，莫过于万国使节共赴盛会、文明彼此辉映！', vi: 'Cảnh tượng lay động lòng người nhất ở Trường An không gì sánh bằng sứ tiết muôn nước cùng dự thịnh hội, văn minh tỏa sáng!' },
      { hanzi: '大唐历来以兼容并包为气度，愿与四海宾朋互学互鉴！', vi: 'Đại Đường xưa nay lấy tinh thần khoan dung tiếp nhận làm khí độ, nguyện cùng bạn hữu bốn biển học hỏi lẫn nhau!' },
      { hanzi: '丝绸之路不仅促进贸易繁荣，更为沿线各国带来文化融汇的契机。', vi: 'Con đường Tơ lụa không chỉ thúc đẩy thương mại phồn vinh mà còn mang lại thời cơ giao hòa văn hóa cho các nước dọc tuyến.' },
    ],
    challenge: {
      prompt: 'Tại Đại lộ Chu Tước đón 36 sứ đoàn (Cảnh 1), Hoàng đế Lý Triêu Tu muốn khen "Cảnh tượng lay động lòng người nhất ở Trường An không gì sánh bằng muôn nước cùng tụ hội". Chọn câu chuẩn 莫过于:',
      options: [
        '长安最动人之景，莫过于万国使节共赴盛会！',
        '莫过于长安最动人之景，从而万国使节共赴盛会！',
        '长安以万国使节为动人，莫过于盛会了！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Chủ thể được so sánh đặt ở vế đầu (长安最动人之景), sau dấu phẩy dùng 莫过于 + ví dụ xuất sắc nhất.',
        'Gợi ý 2: Không đặt 莫过于 lên đầu câu trước chủ thể cần nhấn mạnh.',
      ],
      successLine: 'Khí độ Thiên tử! Khai mạc Đại hội Con đường Tơ lụa với 36 sứ đoàn trong niềm kính phục của bốn phương (+40 Danh vọng)!',
    },
  },
  2: {
    strokeKey: '衡',
    challengeFormulaLabel: '倘若 + Giả thiết，便 + Hệ quả | 权衡利弊 (cân nhắc thiệt hơn) · 互利共赢',
    grammar: [
      {
        title: '1. Điều kiện văn ngôn trang trọng 倘若…便… (Nếu như… thì liền…)',
        formula: '倘若 + Giả thiết sắc bén，(Chủ ngữ) + 便会 / 便 + Hệ quả tất yếu',
        note: 'Nâng cấp từ 如果…就… lên tầng diễn đạt nghị luận cao cấp, thường gặp trong văn bản luật lệ, kinh tế và ngoại giao HSK 6.',
      },
      {
        title: '2. Tổ hợp cân đo chiến lược 权衡利弊 & 互利共赢',
        formula: '权衡利弊之后，采取 + Phương án + 实现 + 互利共赢',
        note: 'Nhấn mạnh quá trình phân tích thiệt hơn đa chiều (权衡利弊) trước khi chốt giải pháp đôi bên cùng thắng (互利共赢).',
      },
    ],
    grammarSamples: [
      { hanzi: '倘若各关口重复征税，商路成本便会翻倍，最终两败俱伤！', vi: 'Nếu các cửa ải thu thuế chồng chéo, chi phí thương lộ sẽ tăng gấp đôi, rốt cuộc đôi bên cùng thiệt!' },
      { hanzi: '推行“一关完税、沿途通验”的新章程，正是权衡利弊后的最优解！', vi: 'Thi hành quy chế mới "nộp thuế một cửa, thông hành suốt tuyến" chính là lời giải tối ưu sau khi cân nhắc thiệt hơn!' },
      { hanzi: '规则明晰则争端自息，互利共赢才是丝路长盛不衰的秘诀！', vi: 'Quy tắc minh bạch thì tranh chấp tự lắng, đôi bên cùng thắng mới là bí quyết giúp Con đường Tơ lụa hưng thịnh mãi mãi!' },
    ],
    challenge: {
      prompt: 'Tại hội trường Thương viện Tây Thị (Cảnh 2), Tào Mạnh Linh cảnh báo hệ quả nếu các cửa ải cứ tiếp tục đánh thuế chồng chéo. Chọn câu chuẩn 倘若…便…:',
      options: [
        '倘若各关口重复征税，商路成本便会翻倍！',
        '各关口重复征税，倘若商路成本翻倍便！',
        '尽管各关口重复征税，便商路成本翻倍！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Giả thiết đặt sau 倘若 (nếu như), kết quả đặt ở vế hai bắt đầu bằng phó từ 便 / 便会.',
        'Gợi ý 2: 尽管 là nhượng bộ ("mặc dù"), không thể đi cùng 便 để nêu điều kiện giả thiết.',
      ],
      successLine: 'Ký kết Hiến chương Thương lộ 12 thương bang! Mở thông một cửa toàn tuyến & lập Viện Trọng tài Thương sự Trường An (+40 Danh vọng)!',
    },
  },
  3: {
    strokeKey: '源',
    challengeFormulaLabel: 'A 与 B 相辅相成 | 集思广益 · 刻不容缓 | Phân biệt 缓解 vs 根治',
    grammar: [
      {
        title: '1. Quan hệ hỗ trợ không thể tách rời 相辅相成',
        formula: 'Yếu tố A + 与 / 和 + Yếu tố B + 相辅相成 (缺一不可)',
        note: 'Diễn tả hai mặt bổ trợ và thúc đẩy lẫn nhau tạo hiệu quả toàn diện, cực kỳ hay dùng trong đề viết luận HSK 6.',
      },
      {
        title: '2. Phân biệt cận nghĩa HSK 6: 缓解 (giảm dịu tức thời) vs 根治 (trị tận gốc)',
        formula: '既要 + 缓解 + Tình thế trước mắt，更要 + 根治 + Gốc rễ lâu dài',
        note: '缓解 chỉ làm giảm nhẹ mức độ căng thẳng tạm thời; 根治 mang nghĩa giải quyết triệt để tận căn nguyên.',
      },
    ],
    grammarSamples: [
      { hanzi: '引水抗旱与洁水防疫相辅相成，绝不能让大旱之后再生瘟疫！', vi: 'Dẫn nước chống hạn và lọc nước phòng dịch hỗ trợ lẫn nhau, tuyệt không để sau đại hạn lại nảy sinh dịch bệnh!' },
      { hanzi: '结合阶梯水车与清渠工程，既能缓解旱情，又能长远根治旱患！', vi: 'Kết hợp guồng nước bậc thang và công trình kênh sạch, vừa giảm nhẹ hạn hán vừa trị tận gốc nạn hạn về lâu dài!' },
      { hanzi: '抗旱救灾刻不容缓，朝廷集思广益汇聚了农人与学者的智慧。', vi: 'Chống hạn cứu thiên tai không chậm một khắc, triều đình tập hợp trí tuệ cả nông dân lẫn học giả.' },
    ],
    challenge: {
      prompt: 'Tại trạm y tế Quan Trung (Cảnh 4), Diệp Thanh Dao muốn nhấn mạnh việc dẫn nước và lọc nước phòng dịch phải song hành bổ trợ nhau. Chọn câu chuẩn 相辅相成:',
      options: [
        '引水抗旱与洁水防疫相辅相成，缺一不可！',
        '引水抗旱相辅相成，而且不需洁水防疫！',
        '虽然引水抗旱与洁水防疫，但是相辅相成！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: 相辅相成 luôn nối hai đối tượng ngang hàng bằng 与 / 和 rồi đứng làm vị ngữ ở cuối cụm.',
        'Gợi ý 2: Đã là 相辅相成 thì hai bên đều thiết yếu (缺一不可), không bao giờ phủ định một bên.',
      ],
      successLine: 'Dẫn nước hồi sinh đồng ruộng Quan Trung và lập hệ thống lọc nước ngăn tuyệt dịch bệnh mùa khô (+40 Danh vọng)!',
    },
  },
  4: {
    strokeKey: '采',
    challengeFormulaLabel: '博采众长 · 去粗取精 · 殊途同归 | Phân biệt 探索 vs 钻研',
    grammar: [
      {
        title: '1. Bộ ba thành ngữ học thuật HSK 6: 博采众长 · 去粗取精 · 殊途同归',
        formula: '唯有 + 博采众长 + 并 + 去粗取精，方能 + 创新 | 殊途同归 (cùng đích)',
        note: '博采众长 = tiếp nhận ưu điểm mọi nơi; 去粗取精 = loại bỏ thô tạp giữ tinh hoa; 殊途同归 = khác đường mà cùng một mục tiêu.',
      },
      {
        title: '2. Phân biệt cận nghĩa 探索 (khám phá cái mới) vs 钻研 (nghiên cứu sâu chuyên môn)',
        formula: '探索 + 未知领域 (lĩnh vực chưa biết) | 钻研 + 专业典籍 / 技术',
        note: '探索 nhấn mạnh mở lối tìm hiểu điều mới lạ (như thiên văn); 钻研 nhấn mạnh đào sâu mài giũa tri thức chuyên ngành.',
      },
    ],
    grammarSamples: [
      { hanzi: '东西方医道虽各具特色，却殊途同归，皆以救死扶伤为本！', vi: 'Y đạo Đông Tây tuy mỗi nơi có nét đặc sắc, nhưng khác lối cùng đích, đều lấy cứu người giúp đời làm gốc!' },
      { hanzi: '科学探索贵在严谨求真，唯有博采众长，方能制定最精准的新历！', vi: 'Khám phá khoa học quý ở sự nghiêm cẩn cầu chân, chỉ khi thu nạp tinh hoa muôn nhà mới lập được bộ lịch chuẩn xác nhất!' },
      { hanzi: '译书既要忠于原意，必须去粗取精、潜心钻研每个术语。', vi: 'Dịch sách muốn trung thành nguyên nghĩa ắt phải gạn đục khơi trong, chuyên tâm nghiên cứu từng thuật ngữ.' },
    ],
    challenge: {
      prompt: 'Tại hội thảo Thái Y Viện (Cảnh 1), Diệp Thanh Dao nhận xét về điểm chung tối cao giữa y học Đông phương và Tây Vực. Chọn câu chuẩn 虽…却殊途同归:',
      options: [
        '东西方医道虽各具特色，却殊途同归，皆以救人为本！',
        '东西方医道殊途同归，所以各具特色且互相排斥！',
        '尽管东西方医道以救人为本，而且各自没有特色！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp 虽…却… (tuy… nhưng…) kết nối sự khác biệt phương pháp ở vế 1 với 殊途同归 (cùng chung mục đích) ở vế 2.',
        'Gợi ý 2: 殊途同归 mang nghĩa tích cực hướng về chung đích, không đi với 互相排斥.',
      ],
      successLine: 'Hoàn thành bộ Đại Đường Tân Tu Bản Thảo & lịch pháp chính xác bằng in khắc mộc bản lan tỏa bốn phương (+40 Danh vọng)!',
    },
  },
  5: {
    strokeKey: '容',
    challengeFormulaLabel: '若 + Hành động sai，岂非 + Phản vấn？ | 海纳百川 · Phân biệt 汲取 vs 盲从',
    grammar: [
      {
        title: '1. Câu phản vấn sắc bén 岂非… (Há chẳng phải… sao?)',
        formula: '倘若 / 若是 + Cách làm bảo thủ，岂非 + Hậu quả vô lý？',
        note: 'Bậc cao hơn 难道…吗?, dùng để bóc trần mâu thuẫn trong lập luận đối phương một cách lịch lãm nhưng đanh thép.',
      },
      {
        title: '2. Phân biệt 汲取 (chắt lọc tiếp thu) ≠ 盲从 (a dua mù quáng) & 固步自封 ≠ 海纳百川',
        formula: '汲取他国精华 ≠ 盲从 | 杜绝固步自封，秉持海纳百川之格局',
        note: '汲取 luôn đi với vật tốt (精华, 教训, 灵感); 盲从 mang nghĩa xấu chạy theo không suy xét.',
      },
    ],
    grammarSamples: [
      { hanzi: '汲取他国精华绝非盲从，唯有守住自身底蕴，方能越交流越丰厚！', vi: 'Tiếp thu tinh hoa nước bạn tuyệt không phải mù quáng chạy theo; chỉ khi giữ vững nội lực bản thân mới càng giao lưu càng giàu mạnh!' },
      { hanzi: '海纳百川，有容乃大！倘若闭门自守，岂非自断生机？', vi: 'Biển rộng dung trăm sông, có lòng bao dung mới thành vĩ đại! Nếu đóng cửa tự giữ, há chẳng phải tự cắt sức sống ư?' },
      { hanzi: '若是当年固步自封，今日长安哪来丝竹琵琶与西市繁华？', vi: 'Nếu năm xưa khép kín bảo thủ, Trường An hôm nay lấy đâu ra tiếng đàn tỳ bà cùng vẻ phồn hoa nơi Tây Thị?' },
    ],
    challenge: {
      prompt: 'Giữa phiên đại triều Đại Minh Cung (Cảnh 4), Lý Triêu Tu dùng cấu trúc 倘若…岂非… bác bỏ tư tưởng đóng cửa bảo thủ. Chọn câu chuẩn nhất:',
      options: [
        '倘若因噎废食、闭门自守，岂非自断生机？',
        '倘若海纳百川、开放交流，岂非自断生机？',
        '既然因噎废食、闭门自守，但是岂非自断生机？',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 倘若 là hành động sai cần phê phán (因噎废食, 闭门自守 — vì sợ nghẹn bỏ ăn, đóng cửa giữ mình).',
        'Gợi ý 2: Không nối 倘若…岂非 với 但是.',
      ],
      successLine: 'Đạt đồng thuận toàn triều giữa truyền thống và khai phóng! Thông qua song hành Viện Cổ Lễ & Viện Giao Lưu Quốc Tế (+40 Danh vọng)!',
    },
  },
  6: {
    strokeKey: '莫',
    challengeFormulaLabel: '纵观 + Toàn cục，成效有目共睹 | 固然…但唯有…才能… | 显著 vs 卓著',
    grammar: [
      {
        title: '1. Tổng quan báo cáo vĩ mô 纵观… & Thành ngữ 有目共睹',
        formula: '纵观 + Khoảng thời gian / Lĩnh vực，成果 + 有目共睹',
        note: '纵观 (nhìn bao quát từ trên cao xuống toàn cục) là từ mở đầu vàng cho báo cáo ngũ niên và bài nghị luận tổng kết HSK 6.',
      },
      {
        title: '2. Phân biệt cận nghĩa 显著 (rõ rệt nổi bật) vs 卓著 (xuất sắc trác tuyệt)',
        formula: '成绩 / 成效 + 显著 (có thể định lượng) | 功勋 / 贡献 / 声誉 + 卓著',
        note: '显著 hay đi với hiệu quả, biến đổi (成效显著); 卓著 thiên về công lao, đóng góp lớn lao (功勋卓著).',
      },
    ],
    grammarSamples: [
      { hanzi: '纵观五年政绩，百姓富足、文教昌盛，成效有目共睹、功勋卓著！', vi: 'Nhìn bao quát chính tích năm năm, bách tính sung túc, văn giáo xương thịnh, hiệu quả ai cũng thấy rõ, công huân trác tuyệt!' },
      { hanzi: '成绩固然显著，但唯有正视尚存的弊端、不断完善制度，盛世才能续航！', vi: 'Thành tích tuy rất rõ rệt, nhưng chỉ khi nhìn thẳng vào bất cập còn tồn tại và không ngừng hoàn thiện chế độ thì thịnh thế mới bền lâu!' },
      { hanzi: '开辟海上丝绸之路，将让大唐商贸与邦交实现历史性跨越！', vi: 'Mở Con đường Tơ lụa trên biển sẽ giúp thương mại và bang giao Đại Đường thực hiện bước nhảy vọt lịch sử!' },
    ],
    challenge: {
      prompt: 'Tại Hội nghị đánh giá ngũ niên Kết Quyển Thượng (Cảnh 2), Lý Triêu Tu nhắc nhở triều đình không được tự mãn trước thành tựu. Chọn câu chuẩn 固然…但唯有…才能…:',
      options: [
        '成绩固然显著，但唯有正视弊端、完善制度，盛世才能长久续航！',
        '成绩固然显著，只要无视弊端，盛世就能长久续航！',
        '纵观成绩显著，莫过于存在弊端所以盛世续航！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp nhượng bộ tăng tiến 固然…但… thừa nhận thành tích ở vế 1, rồi dùng 唯有…才能… chốt điều kiện "nhìn thẳng bất cập, hoàn thiện chế độ" ở vế 2.',
        'Gợi ý 2: Lờ đi thiếu sót (无视弊端) đi ngược hoàn toàn tinh thần tự soi sáng của Lý Triêu Tu.',
      ],
      successLine: 'Thông qua Hải Đồ Hải Lục & Khởi hành Nam tuần — Hoàn thành trọn vẹn Quyển Thượng HSK 6 (+40 Danh vọng)!',
    },
  },
  7: {
    strokeKey: '衡',
    challengeFormulaLabel: '表面上看…，实质上是… | 乘风破浪 · 标本兼治',
    grammar: [
      {
        title: '1. Bóc tách hiện tượng và bản chất 表面上…实质上…',
        formula: '表面上看 + Hiện tượng bề nổi，实质上 + Nguyên nhân cốt lõi bên trong',
        note: 'Cặp liên từ sắc sảo bậc nhất HSK 6 giúp phân tích đa tầng các sự kiện xã hội, kinh tế, tâm lý.',
      },
      {
        title: '2. Thành ngữ quản trị gốc rễ 标本兼治 & Ý chí 乘风破浪',
        formula: '严惩首恶（治标）+ 解决生计（治本）= 标本兼治',
        note: '治标 là xử lý phần ngọn (trấn áp); 治本 là giải quyết phần gốc (tạo kế sinh nhai); gộp lại gọi là 标本兼治.',
      },
    ],
    grammarSamples: [
      { hanzi: '表面上看是海盗肆虐，实质上是渔民因灾失去生计、被逼无奈！', vi: 'Nhìn bề ngoài là hải tặc hoành hành, nhưng thực chất là ngư dân mất kế sinh nhai vì bão nên bị ép vào bước đường cùng!' },
      { hanzi: '大唐水师乘风破浪，封锁海湾出口，只擒首恶、不伤无辜！', vi: 'Thủy sư Đại Đường cưỡi gió rẽ sóng, phong tỏa lối ra vịnh biển, chỉ bắt đầu sỏ, không hại người vô tội!' },
      { hanzi: '严惩首恶并招抚渔民担任领航员，此举真正做到了标本兼治！', vi: 'Trừng trị nghiêm kẻ cầm đầu và thu dụng ngư dân làm hoa tiêu dẫn tàu, nước đi này thực sự trị cả ngọn lẫn gốc!' },
    ],
    challenge: {
      prompt: 'Trên boong kỳ hạm Nam Hải (Cảnh 3), Lý Triêu Tu phân tích nguyên nhân sâu xa vụ hải tặc Quảng Châu. Chọn câu chuẩn 表面上看…，实质上是…:',
      options: [
        '表面上看是海盗肆虐，实质上是渔民失去生计、被逼无奈！',
        '实质上看是海盗肆虐，表面上是渔民失去生计、被逼无奈！',
        '虽然表面上是海盗肆虐，从而实质上是渔民失去生计！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Hiện tượng dễ thấy bên ngoài (hải tặc quấy nhiễu) luôn đi sau 表面上看; sự thật sâu xa (ngư dân mất kế sinh nhai) đi sau 实质上是.',
        'Gợi ý 2: Không ghép 从而 vào giữa cặp tương phản 表面上…实质上.',
      ],
      successLine: 'Bình định hải lộ Nam Hải bằng sách lược Tiêu Bản Kiêm Trị & thắp sáng ngọn hải đăng đầu tiên mở đường nhận mật thư Hồi 8 (+40 Danh vọng)!',
    },
  },
  8: {
    strokeKey: '容',
    challengeFormulaLabel: '纵然 + Bất đồng quá khứ，必当/仍 + Hành động hiện tại | 冰释前嫌 · Phân biệt 宽容 vs 纵容',
    grammar: [
      {
        title: '1. Nhượng bộ cao thượng 纵然…仍/必当… & Thành ngữ 冰释前嫌 · 不计前嫌',
        formula: '纵然 + Quá khứ nhiều khúc mắc，当前 + 仍/必当 + 不计前嫌',
        note: '纵然 trang trọng hơn 即使; 冰释前嫌 tả cảnh mâu thuẫn tan chảy như băng mùa xuân khi hai bên mở lòng hóa giải.',
      },
      {
        title: '2. Phân biệt cận nghĩa 宽容 (bao dung có nguyên tắc) ≠ 纵容 (dung túng sai trái)',
        formula: '宽容他人的悔改 (tích cực) ≠ 纵容恶行蔓延 (tiêu cực)',
        note: '宽容 là rộng lượng với người biết sửa sai; 纵容 là làm ngơ dung dưỡng khiến lỗi lầm thêm trầm trọng.',
      },
    ],
    grammarSamples: [
      { hanzi: '纵然昔日有所纠葛，大灾当前人命关天，大唐必当不计前嫌、全力驰援！', vi: 'Dẫu năm xưa có nhiều ân oán, nhưng trước đại nạn tính mạng là trên hết, Đại Đường ắt gác bỏ hiềm khích dốc sức chi viện!' },
      { hanzi: '多谢陛下与叶院长宽容大度！如今我只想尽微薄之力救人赎罪。', vi: 'Đa tạ Bệ hạ và Diệp Viện trưởng bao dung rộng lượng! Nay ta chỉ muốn góp sức mọn cứu người chuộc lỗi.' },
      { hanzi: '往事如沙随风去，冰释前嫌之后，愿你在绿洲守护更多平安！', vi: 'Chuyện cũ như cát bay theo gió, sau khi hóa giải hiềm khích, chúc nàng nơi ốc đảo giữ gìn thêm nhiều bình an!' },
    ],
    challenge: {
      prompt: 'Nhận thư cầu cứu dịch bệnh từ Hồ Hồng Nhung (Cảnh 1), Lý Triêu Tu quyết định cử Thái y viện chi viện không màng ân oán xưa. Chọn câu chuẩn 纵然…仍/必当…:',
      options: [
        '纵然昔日有所纠葛，人命关天之际，大唐必当不计前嫌驰援！',
        '如果昔日不计前嫌，大唐必当纵容瘟疫蔓延绿洲！',
        '虽然昔日宽容大度，所以人命关天冰释前嫌！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Đặt quá khứ khúc mắc sau 纵然 ("dẫu cho năm xưa..."), và hành động nghĩa hiệp sau 必当 ("ắt phải...").',
        'Gợi ý 2: Tránh nhầm 纵容 (dung túng điều xấu) với 宽容 (khoan dung rộng lượng).',
      ],
      successLine: 'Y tâm vượt biên giới! Dập tắt dịch sốt Tây Vực & hóa giải hoàn toàn ân oán nhiều năm bên hồ Nguyệt Nha Tuyền (+40 Danh vọng)!',
    },
  },
  9: {
    strokeKey: '莫',
    challengeFormulaLabel: '秉承 + Nguyên tắc，致力于 + Sứ mệnh | 求同存异 · 和而不同 · 休戚与共',
    grammar: [
      {
        title: '1. Cú pháp văn kiện ngoại giao HSK 6: 秉承…原则，致力于…',
        formula: '各方 + 秉承 + Nguyên tắc cốt lõi，致力于 + Mục tiêu dài hạn',
        note: 'Cặp động từ ngoại giao kinh điển: 秉承 (tiếp nối giữ vững tôn chỉ) kết hợp 致力于 (cống hiến hết sức vì sự nghiệp chung).',
      },
      {
        title: '2. Bộ ba triết lý bang giao 求同存异 · 和而不同 · 休戚与共',
        formula: '求同存异 (tìm điểm chung giữ nét riêng) | 休戚与共 (vui buồn có nhau, chung vận mệnh)',
        note: 'Thể hiện trình độ diễn đạt tư tưởng chính trị – văn hóa đỉnh cao trong mọi đề thi HSK 6.',
      },
    ],
    grammarSamples: [
      { hanzi: '各方秉承平等互信原则，致力于共同守护这条繁荣与和平之路！', vi: 'Các bên giữ vững nguyên tắc bình đẳng tin cậy, dốc sức cùng bảo vệ con đường phồn vinh và hòa bình này!' },
      { hanzi: '国无大小，皆以礼相待；唯有求同存异、和而不同，方能长治久安！', vi: 'Nước không phân lớn nhỏ, đều lấy lễ đối đãi; chỉ khi tìm điểm chung giữ nét riêng, hòa mà không đồng nhất mới thái bình dài lâu!' },
      { hanzi: '四海休戚与共，愿今日之欢歌化作世代相传的和平佳话！', vi: 'Bốn biển gắn bó chung vận mệnh, nguyện khúc hoan ca hôm nay hóa thành giai thoại hòa bình truyền mãi muôn đời!' },
    ],
    challenge: {
      prompt: 'Tại Thượng đỉnh 36 nước Điện Lân Đức (Cảnh 2), Hoàng hậu Bùi Chiêu Ly tuyên đọc nguyên tắc cốt lõi của Hiệp ước Hòa bình. Chọn câu chuẩn 秉承…致力于…:',
      options: [
        '各方秉承平等互信原则，致力于共同守护和平繁荣之路！',
        '各方致力于平等互信，莫过于秉承不与他国往来！',
        '尽管各方秉承平等互信，但是各自闭门自守！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 秉承 là danh từ chỉ nguyên tắc (平等互信原则); sau 致力于 là mục tiêu hành động tích cực (共同守护...).',
        'Gợi ý 2: Tuyệt đối tránh vế chứa ý đóng cửa bảo thủ (不与他国往来 / 闭门自守).',
      ],
      successLine: 'Ký kết Hiệp Ước Hòa Bình Vạn Quốc 36 nước trên cuộn lụa hoàng kim — đặt nền tảng cho Đại Đường Khai Nguyên Điển (+40 Danh vọng)!',
    },
  },
  10: {
    strokeKey: '采',
    challengeFormulaLabel: '无论…，都不应 + 铭记初心 | 薪火相传 · 继往开来 · 蔚然成风',
    grammar: [
      {
        title: '1. Bộ thành ngữ kế thừa lịch sử 薪火相传 · 继往开来 · 蔚然成风',
        formula: '前辈筑基，晚辈 + 继往开来 + 让文脉 + 薪火相传 | 好学之风 + 蔚然成风',
        note: '薪火相传 lấy hình ảnh lửa truyền từ bó đuốc này sang bó đuốc khác không bao giờ tắt; 蔚然成风 mô tả thói quen tốt lan rộng thành nếp văn hóa đẹp.',
      },
      {
        title: '2. Phân biệt cận nghĩa 铭记 (khắc ghi trong tim) vs 缅怀 (tưởng nhớ người/thời đã qua)',
        formula: '铭记 + 初心 / 教诲 / 历史 (hướng hành động hiện tại) | 缅怀 + 先贤 / 往昔',
        note: 'Với lời dạy và sơ tâm cần giữ gìn suốt đời, luôn dùng động từ 铭记 (khắc cốt ghi tâm).',
      },
    ],
    grammarSamples: [
      { hanzi: '晚辈定当铭记陛下与皇后教诲，继往开来，让大唐文脉绵延不绝！', vi: 'Hậu bối nhất định khắc ghi lời dạy của Bệ hạ và Hoàng hậu, kế thừa mở lối, để mạch văn hóa Đại Đường nối dài bất tận!' },
      { hanzi: '无论站得多高，都不应忘记当年初到长安西门时的那份初心！', vi: 'Dù đứng ở vị trí cao đến đâu cũng không bao giờ được quên tấm lòng thuở ban đầu ngày mới tới Cổng Tây Trường An!' },
      { hanzi: '如今读书明理在长安蔚然成风，优秀传统正潜移默化地薪火相传！', vi: 'Nay phong trào đọc sách hiểu đạo lan rộng khắp Trường An, truyền thống tốt đẹp đang thấm nhuần truyền lửa nối đời!' },
    ],
    challenge: {
      prompt: 'Tại Quốc Tử Giám (Cảnh 2), Lâm An Nhược đại diện thế hệ trẻ tuyên thệ trước bộ Khai Nguyên Đại Điển. Chọn câu dùng chuẩn 铭记 & 继往开来:',
      options: [
        '晚辈定当铭记教诲、继往开来，让文脉薪火相传！',
        '晚辈定当缅怀教诲，从此忘记先辈传统不再传承！',
        '虽然晚辈铭记初心，但是绝不继往开来！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Với lời dạy còn giá trị dẫn đường (教诲), dùng 铭记 (khắc ghi), đi cùng cặp tích cực 继往开来 và 薪火相传.',
        'Gợi ý 2: Loại phương án phủ nhận truyền thống (不再传承) hoặc mâu thuẫn ý.',
      ],
      successLine: 'Hoàn thành 60 quyển Đại Đường Khai Nguyên Điển & trao ấn kế thừa thế hệ trẻ — lên đường vi hành Cửa Tây Hồi 11 (+40 Danh vọng)!',
    },
  },
  11: {
    strokeKey: '源',
    challengeFormulaLabel: '恍如昨日 · 历历在目 · 莫逆之交 | Phân biệt 感慨 vs 欣慰',
    grammar: [
      {
        title: '1. Thành ngữ hồi ức giàu chất văn học: 恍如昨日 & 历历在目',
        formula: '当年 + Kỷ niệm xưa，如今想起还 + 恍如昨日 / 至今仍 + 历历在目',
        note: '恍如昨日 = ngỡ như mới hôm qua; 历历在目 = từng chi tiết rõ mồn một ngay trước mắt — cặp đôi cực đắt trong văn tự sự HSK 6.',
      },
      {
        title: '2. Phân biệt sắc thái cảm xúc 感慨 (xúc động bùi ngùi trước đổi thay) vs 欣慰 (an lòng mãn nguyện)',
        formula: '岁月流转令人 + 感慨万千 | 见故人安好使人 + 倍感欣慰',
        note: '感慨 nghiêng về bâng khuâng trước dòng thời gian; 欣慰 là niềm vui nhẹ nhõm tự hào khi thấy thành quả tốt đẹp.',
      },
    ],
    grammarSamples: [
      { hanzi: '当年您在西门问“这是哪里”的情景，如今想起来还恍如昨日呢！', vi: 'Cảnh năm xưa ngài đứng trước Cửa Tây hỏi "Đây là đâu", giờ nhớ lại vẫn ngỡ như mới hôm qua vậy!' },
      { hanzi: '当初撞掉公文卷、一句“没关系”结下的缘分，至今历历在目！', vi: 'Mối duyên từ cú va rơi cuộn công văn cùng câu "không sao đâu" thuở ấy tới nay vẫn rõ mồn một!' },
      { hanzi: '看到边关无战事、百姓安然乐业，昔日莫逆之交重逢茶馆，倍感欣慰！', vi: 'Thấy biên ải không chiến sự, bách tính an vui lạc nghiệp, bạn tâm giao năm xưa trùng phùng quán trà, vô cùng mãn nguyện!' },
    ],
    challenge: {
      prompt: 'Tại quán trà cũ Cửa Tây (Cảnh 2), Thẩm Thanh Loan xúc động nhắc lại cú va rơi công văn Hồi 1 HSK 1. Chọn câu dùng đúng 恍如昨日 / 历历在目:',
      options: [
        '当初一句“没关系”结下的缘分，至今依然历历在目、恍如昨日！',
        '当初一句“没关系”结下的缘分，早已遗忘不再历历在目！',
        '虽然至今历历在目，所以早已记不得当年情景！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cả 历历在目 và 恍如昨日 đều diễn tả ký ức sống động như vừa mới xảy ra.',
        'Gợi ý 2: Không thể ghép 历历在目 (rõ mồn một) với 早已遗忘 / 记不得 (đã quên mất).',
      ],
      successLine: 'Chén trà tri âm hội tụ đầy đủ 17 nhân vật suốt 6 Thiên trong tiếng cười ấm áp — bước thẳng tới Đại Kết Cục Hoa Đăng Hồi 12 (+40 Danh vọng)!',
    },
  },
  12: {
    strokeKey: '熠',
    challengeFormulaLabel: '终究 + Kết quả tất yếu | 源远流长 · 熠熠生辉 · 前程似锦',
    grammar: [
      {
        title: '1. Phó từ đúc kết chân lý 终究 (Rốt cuộc, sau cùng tất yếu)',
        formula: 'Từ Hồi 1 -> Hồi 72，Thành tựu lớn + 终究 + 由坚持与智慧铸就',
        note: 'Khẳng định kết quả lớn lao cuối cùng luôn thuộc về người kiên trì bền bỉ từ những bước nhỏ nhất.',
      },
      {
        title: '2. Bộ ba lời chúc tốt nghiệp HSK 1–6: 源远流长 · 熠熠生辉 · 前程似锦',
        formula: '知识如长河 + 源远流长 | 每一句汉语 + 熠熠生辉 | 祝你 + 前程似锦',
        note: 'Khép lại hoàn mỹ toàn bộ 2.400 từ vựng HSK 1–6 bằng thông điệp truyền cảm hứng vượt thời gian.',
      },
    ],
    grammarSamples: [
      { hanzi: '从九品录事到盛世天子，这段长安传奇终究由坚持与智慧铸就！', vi: 'Từ Cửu phẩm Lục sự tới Thiên tử thịnh thế, truyền kỳ Trường An này rốt cuộc được hun đúc từ sự kiên trì và trí tuệ!' },
      { hanzi: '六篇风华圆满落幕，每一句汉语都已成为你心中熠熠生辉的宝藏！', vi: 'Sáu thiên phong hoa khép lại viên mãn, mỗi câu tiếng Hán đều đã trở thành kho báu tỏa sáng rực rỡ trong lòng bạn!' },
      { hanzi: '中华文脉源远流长，愿你带着这份智慧走出书卷，从此一路前程似锦！', vi: 'Mạch văn hóa nguồn sâu chảy dài, chúc bạn mang theo trí tuệ này bước ra trang sách, từ nay tiền đồ rực rỡ như gấm!' },
    ],
    challenge: {
      prompt: 'Khoảnh khắc Đại Đoàn Viên Hồi 12 dưới biển đèn hoa đăng Trường An (Cảnh 6), Hoàng đế Lý Triêu Tu tổng kết hành trình 72 Hồi HSK 1–6. Chọn câu chuẩn 终究 & 源远流长 / 熠熠生辉:',
      options: [
        '六篇传奇终究由坚持铸就，愿汉语之美在你心中源远流长、熠熠生辉！',
        '六篇传奇虽然落幕，但是愿汉语之美终究不再熠熠生辉！',
        '此卷终究源远流长，所以前程似锦没有新篇方启！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Phó từ 终究 khẳng định thành quả tất yếu do sự kiên trì tạo nên (由坚持铸就), tiếp theo là lời chúc 源远流长 và 熠熠生辉.',
        'Gợi ý 2: Loại mọi phương án phủ nhận ánh sáng tri thức hoặc mâu thuẫn với thông điệp "新篇方启" (trang mới vừa mở ra).',
      ],
      successLine: 'Hoàn thành Đại Kết Cục Trường An Phong Hoa Lục (72 Hồi · 432 Cảnh · 2.400 từ vựng HSK 1–6)! Sẵn sàng dự Đại Khảo Thiên Tử HSK 6 (+40 Danh vọng)!',
    },
  },
};

const COMPOSED_VARIANTS: ComposedComicLayoutVariant[] = [
  'slanted-4',
  'panoramic-5',
  'directions-4',
  'identity-3',
  'alley-4',
  'group-4',
];

const PANEL_ANCHOR_SETS: Array<
  [
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
  ]
> = [
  [
    { left: 6, top: 8, maxWidth: 44, tail: 'bottom-left' },
    { left: 53, top: 34, maxWidth: 40, tail: 'top-left' },
    { left: 8, top: 75, maxWidth: 44, tail: 'top-left' },
  ],
  [
    { left: 50, top: 8, maxWidth: 42, tail: 'bottom-right' },
    { left: 6, top: 44, maxWidth: 42, tail: 'right' },
    { left: 52, top: 76, maxWidth: 40, tail: 'top-left' },
  ],
  [
    { left: 8, top: 10, maxWidth: 42, tail: 'bottom-left' },
    { left: 55, top: 33, maxWidth: 38, tail: 'top-left' },
    { left: 6, top: 76, maxWidth: 43, tail: 'top-left' },
  ],
];

const HSK6_CAST_REACTIONS: Record<
  string,
  { hanzi: string; pinyin: string; vi: string; pose: string }
> = {
  'Lý Triêu Tu': {
    hanzi: '海纳百川方成盛世，唯愿万国休戚与共、长安初心永不磨灭！',
    pinyin: 'Hǎinàbǎichuān fāngchéng shèngshì, wéiyuàn wànguó xiūqīyǔgòng, Cháng\'ān chūxīn yǒngbù mómiè!',
    vi: 'Biển rộng dung trăm sông mới thành thịnh thế, chỉ mong muôn nước chung vận mệnh, sơ tâm Trường An mãi không phai mờ!',
    pose: 'Thiên tử Đại Đường · Tầm nhìn bao dung bốn biển',
  },
  'Bùi Chiêu Ly': {
    hanzi: '兼容并包而守其本心，求同存异且惠及民生，此乃万世和平之基。',
    pinyin: 'Jiānróngbìngbāo ér shǒu qí běnxīn, qiútóngcúnyì qiě huìjí mínshēng, cǐnǎi wànshì hépíng zhī jī.',
    vi: 'Khoan dung tiếp nhận mà giữ vững bản tâm, tìm điểm chung giữ nét riêng để lợi dân, ấy là nền móng hòa bình muôn đời.',
    pose: 'Hoàng hậu Đại Đường · Phong thái ung dung bác học',
  },
  'Tô Minh Nguyệt': {
    hanzi: '陆海丝路纵横相连，规则明晰、互利共赢，天下商旅自然欣然来朝！',
    pinyin: 'Lùhǎi sīlù zònghéng xiānglián, guīzé míngxī, hùlìgòngyíng, tiānxià shānglǚ zìrán xīnrán láicháo!',
    vi: 'Tơ lụa trên bộ trên biển nối liền ngang dọc, quy tắc minh bạch cùng có lợi, thương lữ thiên hạ ắt hân hoan tìm về!',
    pose: 'Nữ chủ Thương viện · Khí chất quốc tế dẫn đầu hải trình',
  },
  'Diệp Thanh Dao': {
    hanzi: '医心本无疆界，唯愿本草智慧随风飘散四方，守护人间安康！',
    pinyin: 'Yīxīn běnwú jiāngjiè, wéiyuàn běncǎo zhìhuì suífēng piāosàn sìfāng, shǒuhù rénjiān ānkāng!',
    vi: 'Y tâm vốn chẳng biên giới, mong trí tuệ bản thảo theo gió lan bốn phương, che chở bình an chốn nhân gian!',
    pose: 'Đại y Thái y viện · Nhân hậu mang thuốc vượt sa mạc',
  },
  'Mộ Dung Sương': {
    hanzi: '护航商船于沧海、保卫水渠于关中，盛世安宁是我此生最大欣慰！',
    pinyin: 'Hùháng shāngchuán yú cānghǎi, bǎowèi shuǐqú yú Guānzhōng, shèngshì ānníng shì wǒ cǐshēng zuìdà xīnwèi!',
    vi: 'Hộ tống thương thuyền ngoài biển khơi, giữ yên kênh thủy Quan Trung, bình yên thịnh thế là mãn nguyện lớn nhất đời ta!',
    pose: 'Thủy Lục Tổng Đô Đốc · Uy dũng mà thanh thản thời bình',
  },
  'Thẩm Thanh Loan': {
    hanzi: '从译书馆到《开元大典》，每一个汉字都在诉说这段熠熠生辉的传奇！',
    pinyin: 'Cóng yìshūguǎn dào "Kāiyuán Dàdiǎn", měi yí gè Hànzì dōu zài sùshuō zhè duàn yìyìshēnghuī de chuánqí!',
    vi: 'Từ Học viện Dịch thuật tới "Khai Nguyên Đại Điển", mỗi chữ Hán đều kể lại truyền kỳ tỏa sáng rực rỡ này!',
    pose: 'Chủ biên Đại Điển · Nhiệt huyết lưu giữ tri thức',
  },
  'Tào Mạnh Linh': {
    hanzi: '公开汇率与透明关税章程一旦落实，丝路百货流通顺畅如流水！',
    pinyin: 'Gōngkāi huìlǜ yǔ tòumíng guānshuì zhāngchéng yídàn luòshí, sīlù bǎihuò liútōng shùnchàng rú liúshuǐ!',
    vi: 'Tỷ giá công khai và quy chế thuế quan minh bạch một khi thực thi, trăm hàng Tơ lụa lưu thông trôi chảy như dòng nước!',
    pose: 'Đại thần Độ chi · Nghiêm cẩn giữ chuẩn công bình',
  },
  'Ngụy Đồng Trọng': {
    hanzi: '纵观十载盛世风华，制度日臻完善，百姓丰衣足食，实乃千古罕见！',
    pinyin: 'Zòngguān shízǎi shèngshì fēnghuá, zhìdù rìzhēn wánshàn, bǎixìng fēngyīzúshí, shínǎi qiāngǔ hǎnjiàn!',
    vi: 'Nhìn bao quát mười năm thịnh thế phong hoa, chế độ ngày càng hoàn thiện, dân ấm no đủ đầy, thật hiếm có ngàn thu!',
    pose: 'Nguyên lão Triều đình · Trang nghiêm chứng kiến đại nghiệp',
  },
  'Lâm Văn Tuân': {
    hanzi: '传道授业六十卷成，见年轻一辈继往开来、薪火相传，吾愿已足！',
    pinyin: 'Chuándào shòuyè liùshí juàn chéng, jiàn niánqīng yíbèi jìwǎngkāilái, xīnhuǒxiāngchuán, wúyuàn yǐ zú!',
    vi: 'Truyền đạo sáu mươi quyển đã thành, thấy thế hệ trẻ kế thừa mở lối truyền lửa nối đời, tâm nguyện ta trọn vẹn rồi!',
    pose: 'Thái phó Quốc Tử Giám · Mãn nguyện trước hàng hậu bối',
  },
  'Trình Vân Lăng': {
    hanzi: '既有“一关完税”护航，各地商帮再无争端，大家齐心开拓海外新市！',
    pinyin: 'Jìyǒu "yìguān wánshuì" hùháng, gèdì shāngbāng zàiwú zhēngduān, dàjiā qíxīn kāituò hǎiwài xīnshì!',
    vi: 'Đã có "thuế một cửa" bảo trợ, thương bang khắp nơi hết tranh chấp, cùng chung sức mở thị trường mới vượt biển!',
    pose: 'Thủ lĩnh Liên minh Thương hội · Phóng khoáng hào sảng',
  },
  'Trình Nhật Linh': {
    hanzi: '雕版刻下的不止是药方与诗卷，更是文化博采众长、去粗取精的结晶！',
    pinyin: 'Diāobǎn kèxià de bùzhǐ shì yàofāng yǔ shījuàn, gèngshì wénhuà bócǎizhòngcháng, qùcūqǔjīng de jiéjīng!',
    vi: 'Bản khắc gỗ lưu giữ không chỉ bài thuốc và thi tập, mà là kết tinh văn hóa thu nạp tinh hoa, gạn đục khơi trong!',
    pose: 'Bậc thầy Ấn loát · Tỉ mỉ nhân rộng ánh sáng tri thức',
  },
  'Ngụy Hồng Linh': {
    hanzi: '绿洲虽远，只要有清泉、草药与医者仁心，便没有跨不过去的病灾！',
    pinyin: 'Lǜzhōu suī yuǎn, zhǐyào yǒu qīngquán, cǎoyào yǔ yīzhě rénxīn, biàn méiyǒu kuàbuguò qù de bìngzāi!',
    vi: 'Ốc đảo tuy xa, chỉ cần có nước sạch, thảo dược và lòng nhân thầy thuốc thì chẳng có bệnh tật nào không vượt qua nổi!',
    pose: 'Thái y kỳ cựu · Kiên định chữa dịch giữa gió cát',
  },
  'Hồ Hồng Nhung': {
    hanzi: '昔日执迷今已觉醒，唯愿余生守在丝路绿洲，以医药报答宽容之恩。',
    pinyin: 'Xīrì zhímí jīn yǐ juéxǐng, wéiyuàn yúshēng shǒuzài sīlù lǜzhōu, yǐ yīyào bàodá kuānróng zhī ēn.',
    vi: 'Năm xưa u mê nay đã tỉnh ngộ, chỉ mong phần đời còn lại gắn bó nơi ốc đảo Tơ lụa, lấy y dược báo đáp ân khoan dung.',
    pose: 'Lương y Ốc đảo Đôn Hoàng · Thanh thản chuộc lỗi xưa',
  },
  'Trương Phương Hà': {
    hanzi: '不管风云如何变幻，西门老茶馆永远留着一壶热茶，迎故人安然归来！',
    pinyin: 'Bùguǎn fēngyún rúhé biànhuàn, Xīmén lǎocháguǎn yǒngyuǎn liúzhe yì hú rèchá, yíng gùrén ānrán guīlái!',
    vi: 'Dù phong vân đổi dời ra sao, quán trà cũ Cửa Tây mãi giữ sẵn một ấm trà nóng đón cố nhân bình an trở về!',
    pose: 'Chưởng quỹ Trà lâu Cửa Tây · Đậm tình tri âm qua 6 Thiên',
  },
  'Lâm An Nhược': {
    hanzi: '女学与译书馆遍布长安，我们这代学子必将铭记嘱托、勇挑大梁！',
    pinyin: 'Nǚxué yǔ yìshūguǎn biànbù Cháng\'ān, wǒmen zhè dài xuézǐ bìjiāng míngjì zhǔtuō, yǒngtiāo dàliáng!',
    vi: 'Nữ học và dịch quán phủ khắp Trường An, thế hệ học trò bọn con ắt ghi nhớ lời dặn, dũng cảm gánh vác trọng trách!',
    pose: 'Nữ học sĩ Biên tập trẻ · Tự tin tiếp lửa văn hiến',
  },
  'Lâm Tuấn Minh': {
    hanzi: '阶梯水车连灌千顷田，看着青渠重新流进老农手里，比封官还高兴！',
    pinyin: 'Jiētī shuǐchē liánguàn qiānqǐng tián, kànzhe qīngqú chóngxīn liújìn lǎonóng shǒulǐ, bǐ fēngguān hái gāoxìng!',
    vi: 'Guồng nước bậc thang tưới liền ngàn mẫu ruộng, nhìn dòng kênh xanh chảy lại tới tay lão nông còn vui hơn được phong quan!',
    pose: 'Kỹ sư Thủy lợi trẻ · Sáng tạo thực tiễn vì dân',
  },
  'Lâm Tú Anh': {
    hanzi: '万盏花灯照亮了古道新程，咱们长安的明天一定会更璀璨！',
    pinyin: 'Wànzhǎn huādēng zhàoliàng le gǔdào xīnchéng, zánmen Cháng\'ān de míngtiān yídìng huì gèng cuǐcàn!',
    vi: 'Muôn ngọn hoa đăng thắp sáng dặm đường xưa lối mới, ngày mai của Trường An chúng ta chắc chắn sẽ càng rực rỡ!',
    pose: 'Nữ quản sự Thương hội trẻ · Rạng rỡ giữa đêm hội',
  },
  'Trình Minh Hà': {
    hanzi: '十载风云化作眼前灯火安澜，望诸位莫忘初衷、前程似锦！',
    pinyin: 'Shízǎi fēngyún huàzuò yǎnqián dēnghuǒ ānlán, wàng zhūwèi mòwàng chūzhōng, qiánchéngsìjǐn!',
    vi: 'Mười năm phong ba hóa thành ánh đèn bình yên trước mắt, mong chư vị đừng quên sơ tâm, tiền đồ rực rỡ như gấm!',
    pose: 'Lão phu nhân Tôn kính · Chứng nhân 6 Thiên đoàn viên',
  },
};

function pickSupportingSpeaker(cast: string[], leadSpeaker: string, indexOffset: number): string {
  const candidates = cast.filter((name) => !leadSpeaker.includes(name) && !name.includes(leadSpeaker));
  if (candidates.length === 0) return leadSpeaker === 'Lý Triêu Tu' ? 'Bùi Chiêu Ly' : 'Lý Triêu Tu';
  return candidates[indexOffset % candidates.length];
}

function getHsk6ReactionForSpeaker(speaker: string) {
  for (const key of Object.keys(HSK6_CAST_REACTIONS)) {
    if (speaker.includes(key) || key.includes(speaker)) {
      return HSK6_CAST_REACTIONS[key];
    }
  }
  return HSK6_CAST_REACTIONS['Bùi Chiêu Ly'];
}

function buildHsk6ComposedLayoutForScene(
  hoi: number,
  sceneNumber: number,
  cast: string[],
  leadSpeaker: string,
  title: string
): ComposedComicLayout {
  const [bgPrimary, bgSecondary] = HSK6_SCENE_BACKDROPS[hoi] ?? HSK6_SCENE_BACKDROPS[1];
  const variant = COMPOSED_VARIANTS[(sceneNumber - 1) % COMPOSED_VARIANTS.length];
  const leadPortrait = getHoi1SpeakerPortrait(leadSpeaker);
  const co1 = pickSupportingSpeaker(cast, leadSpeaker, 0);
  const co2 = pickSupportingSpeaker(cast, leadSpeaker, 1);

  return {
    variant,
    cells: [
      {
        imageUrl: sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
        alt: `${title} — Bối cảnh Thiên 6 Thịnh Thế Trường An`,
        objectPosition: '50% 45%',
        toneFilter: 'contrast(1.06) saturate(1.1)',
      },
      {
        imageUrl: leadPortrait,
        alt: `${leadSpeaker} — Nhân vật chính cảnh ${sceneNumber}`,
        objectPosition: '50% 20%',
      },
      {
        imageUrl: getHoi1SpeakerPortrait(co1),
        alt: `${co1} — Đồng hành cảnh ${sceneNumber}`,
        objectPosition: '50% 20%',
      },
      {
        imageUrl: co2 !== co1 ? getHoi1SpeakerPortrait(co2) : sceneNumber % 2 === 1 ? bgSecondary : bgPrimary,
        alt: `${co2 !== co1 ? co2 : title} — Khung kết cảnh ${sceneNumber}`,
        objectPosition: co2 !== co1 ? '50% 22%' : '50% 50%',
      },
    ],
  };
}

interface Hsk6BubbleAnchor {
  left: number;
  top: number;
  maxWidth: number;
  tail: BubbleTailDirection;
}

interface Hsk6BespokeSceneConfig {
  image: string;
  bubbleAnchors?: [Hsk6BubbleAnchor, Hsk6BubbleAnchor, Hsk6BubbleAnchor];
}

export const HSK6_BESPOKE_SCENES: Record<number, Record<number, Hsk6BespokeSceneConfig>> = {
  1: {
    1: {
      image: '/assets/hsk6-hoi1/canh-1.webp',
      bubbleAnchors: [
        { left: 38, top: 14, maxWidth: 25, tail: 'bottom-right' },
        { left: 66, top: 15, maxWidth: 26, tail: 'bottom-left' },
        { left: 70, top: 77, maxWidth: 25, tail: 'top-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi1/canh-2.webp',
      bubbleAnchors: [
        { left: 37, top: 10, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 20, maxWidth: 24, tail: 'bottom-left' },
        { left: 70, top: 20, maxWidth: 24, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi1/canh-3.webp',
      bubbleAnchors: [
        { left: 7, top: 41, maxWidth: 28, tail: 'bottom-right' },
        { left: 36, top: 6, maxWidth: 25, tail: 'bottom-left' },
        { left: 70, top: 41, maxWidth: 24, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi1/canh-4.webp',
      bubbleAnchors: [
        { left: 6, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 36, top: 79, maxWidth: 26, tail: 'top-left' },
        { left: 68, top: 7, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi1/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 35, top: 6, maxWidth: 24, tail: 'bottom-right' },
        { left: 65, top: 7, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi1/canh-6.webp',
      bubbleAnchors: [
        { left: 26, top: 51, maxWidth: 23, tail: 'bottom-left' },
        { left: 53, top: 6, maxWidth: 27, tail: 'left' },
        { left: 5, top: 6, maxWidth: 24, tail: 'right' },
      ],
    },
  },
  2: {
    1: {
      image: '/assets/hsk6-hoi2/canh-1.webp',
      bubbleAnchors: [
        { left: 52, top: 6, maxWidth: 27, tail: 'left' },
        { left: 52, top: 53, maxWidth: 24, tail: 'right' },
        { left: 24, top: 52, maxWidth: 24, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi2/canh-2.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 52, top: 52, maxWidth: 25, tail: 'bottom-right' },
        { left: 66, top: 6, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi2/canh-3.webp',
      bubbleAnchors: [
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 36, top: 68, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi2/canh-4.webp',
      bubbleAnchors: [
        { left: 35, top: 5, maxWidth: 24, tail: 'bottom-left' },
        { left: 36, top: 53, maxWidth: 26, tail: 'top-left' },
        { left: 5, top: 53, maxWidth: 24, tail: 'top-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi2/canh-5.webp',
      bubbleAnchors: [
        { left: 18, top: 38, maxWidth: 26, tail: 'bottom-right' },
        { left: 53, top: 38, maxWidth: 26, tail: 'bottom-right' },
        { left: 36, top: 79, maxWidth: 26, tail: 'top-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi2/canh-6.webp',
      bubbleAnchors: [
        { left: 31, top: 39, maxWidth: 24, tail: 'bottom-left' },
        { left: 50, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 5, top: 8, maxWidth: 22, tail: 'bottom-left' },
      ],
    },
  },
  3: {
    1: {
      image: '/assets/hsk6-hoi3/canh-1.webp',
      bubbleAnchors: [
        { left: 42, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 25, tail: 'bottom-right' },
        { left: 5, top: 58, maxWidth: 23, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi3/canh-2.webp',
      bubbleAnchors: [
        { left: 36, top: 38, maxWidth: 27, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi3/canh-3.webp',
      bubbleAnchors: [
        { left: 69, top: 42, maxWidth: 26, tail: 'left' },
        { left: 5, top: 76, maxWidth: 27, tail: 'top-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi3/canh-4.webp',
      bubbleAnchors: [
        { left: 56, top: 6, maxWidth: 25, tail: 'bottom-right' },
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 5, top: 52, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi3/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 47, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 46, maxWidth: 26, tail: 'bottom-left' },
        { left: 51, top: 6, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi3/canh-6.webp',
      bubbleAnchors: [
        { left: 5, top: 52, maxWidth: 26, tail: 'bottom-right' },
        { left: 40, top: 52, maxWidth: 26, tail: 'bottom-right' },
        { left: 56, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
  },
  4: {
    1: {
      image: '/assets/hsk6-hoi4/canh-1.webp',
      bubbleAnchors: [
        { left: 5, top: 52, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 52, maxWidth: 26, tail: 'bottom-left' },
        { left: 52, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi4/canh-2.webp',
      bubbleAnchors: [
        { left: 26, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 56, top: 52, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi4/canh-3.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 68, top: 52, maxWidth: 26, tail: 'bottom-left' },
        { left: 52, top: 6, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi4/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 36, top: 52, maxWidth: 27, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi4/canh-5.webp',
      bubbleAnchors: [
        { left: 26, top: 27, maxWidth: 25, tail: 'bottom-right' },
        { left: 48, top: 76, maxWidth: 25, tail: 'top-left' },
        { left: 52, top: 27, maxWidth: 23, tail: 'bottom-right' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi4/canh-6.webp',
      bubbleAnchors: [
        { left: 40, top: 38, maxWidth: 25, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 7, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
  },
  5: {
    1: {
      image: '/assets/hsk6-hoi5/canh-1.webp',
      bubbleAnchors: [
        { left: 53, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 5, top: 8, maxWidth: 25, tail: 'bottom-left' },
        { left: 35, top: 8, maxWidth: 16, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi5/canh-2.webp',
      bubbleAnchors: [
        { left: 37, top: 8, maxWidth: 26, tail: 'bottom-right' },
        { left: 67, top: 8, maxWidth: 26, tail: 'bottom-right' },
        { left: 6, top: 8, maxWidth: 24, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi5/canh-3.webp',
      bubbleAnchors: [
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 28, top: 6, maxWidth: 22, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi5/canh-4.webp',
      bubbleAnchors: [
        { left: 37, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 7, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi5/canh-5.webp',
      bubbleAnchors: [
        { left: 36, top: 5, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 64, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi5/canh-6.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 22, tail: 'bottom-left' },
      ],
    },
  },
  6: {
    1: {
      image: '/assets/hsk6-hoi6/canh-1.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 36, top: 45, maxWidth: 26, tail: 'bottom-right' },
        { left: 5, top: 45, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi6/canh-2.webp',
      bubbleAnchors: [
        { left: 53, top: 39, maxWidth: 26, tail: 'bottom-right' },
        { left: 6, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 53, top: 6, maxWidth: 24, tail: 'right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi6/canh-3.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 40, top: 46, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 46, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi6/canh-4.webp',
      bubbleAnchors: [
        { left: 47, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 5, top: 53, maxWidth: 24, tail: 'bottom-right' },
        { left: 5, top: 6, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi6/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 36, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi6/canh-6.webp',
      bubbleAnchors: [
        { left: 26, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 22, tail: 'bottom-right' },
        { left: 56, top: 8, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
  },
  7: {
    1: {
      image: '/assets/hsk6-hoi7/canh-1.webp',
      bubbleAnchors: [
        { left: 14, top: 41, maxWidth: 26, tail: 'bottom-left' },
        { left: 32, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 66, top: 6, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi7/canh-2.webp',
      bubbleAnchors: [
        { left: 52, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 26, top: 37, maxWidth: 23, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi7/canh-3.webp',
      bubbleAnchors: [
        { left: 52, top: 37, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 51, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi7/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 65, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 66, top: 53, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi7/canh-5.webp',
      bubbleAnchors: [
        { left: 68, top: 44, maxWidth: 26, tail: 'bottom-left' },
        { left: 42, top: 44, maxWidth: 24, tail: 'bottom-right' },
        { left: 5, top: 51, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi7/canh-6.webp',
      bubbleAnchors: [
        { left: 40, top: 46, maxWidth: 25, tail: 'bottom-right' },
        { left: 68, top: 46, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 46, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
  },
  8: {
    1: {
      image: '/assets/hsk6-hoi8/canh-1.webp',
      bubbleAnchors: [
        { left: 68, top: 64, maxWidth: 26, tail: 'left' },
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi8/canh-2.webp',
      bubbleAnchors: [
        { left: 64, top: 7, maxWidth: 28, tail: 'bottom-left' },
        { left: 38, top: 7, maxWidth: 24, tail: 'bottom-left' },
        { left: 6, top: 7, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi8/canh-3.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 37, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi8/canh-4.webp',
      bubbleAnchors: [
        { left: 32, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 64, top: 10, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 10, maxWidth: 24, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi8/canh-5.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 37, top: 10, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi8/canh-6.webp',
      bubbleAnchors: [
        { left: 62, top: 8, maxWidth: 27, tail: 'bottom-left' },
        { left: 5, top: 78, maxWidth: 26, tail: 'right' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
  },
  9: {
    1: {
      image: '/assets/hsk6-hoi9/canh-1.webp',
      bubbleAnchors: [
        { left: 37, top: 27, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 51, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi9/canh-2.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi9/canh-3.webp',
      bubbleAnchors: [
        { left: 6, top: 11, maxWidth: 25, tail: 'bottom-right' },
        { left: 36, top: 11, maxWidth: 25, tail: 'bottom-left' },
        { left: 68, top: 11, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi9/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 44, maxWidth: 26, tail: 'bottom-right' },
        { left: 35, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 66, top: 6, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi9/canh-5.webp',
      bubbleAnchors: [
        { left: 38, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi9/canh-6.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 36, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 66, top: 6, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
  },
  10: {
    1: {
      image: '/assets/hsk6-hoi10/canh-1.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi10/canh-2.webp',
      bubbleAnchors: [
        { left: 35, top: 42, maxWidth: 26, tail: 'bottom-left' },
        { left: 66, top: 42, maxWidth: 27, tail: 'bottom-left' },
        { left: 5, top: 42, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi10/canh-3.webp',
      bubbleAnchors: [
        { left: 62, top: 44, maxWidth: 26, tail: 'bottom-right' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 36, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi10/canh-4.webp',
      bubbleAnchors: [
        { left: 6, top: 7, maxWidth: 28, tail: 'bottom-right' },
        { left: 49, top: 41, maxWidth: 24, tail: 'bottom-right' },
        { left: 73, top: 41, maxWidth: 22, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi10/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 44, maxWidth: 27, tail: 'bottom-right' },
        { left: 67, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 44, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi10/canh-6.webp',
      bubbleAnchors: [
        { left: 36, top: 22, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 10, maxWidth: 26, tail: 'bottom-right' },
        { left: 66, top: 10, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
  },
  11: {
    1: {
      image: '/assets/hsk6-hoi11/canh-1.webp',
      bubbleAnchors: [
        { left: 5, top: 44, maxWidth: 27, tail: 'bottom-right' },
        { left: 36, top: 44, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 44, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi11/canh-2.webp',
      bubbleAnchors: [
        { left: 10, top: 48, maxWidth: 25, tail: 'bottom-right' },
        { left: 37, top: 48, maxWidth: 25, tail: 'bottom-right' },
        { left: 68, top: 48, maxWidth: 25, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi11/canh-3.webp',
      bubbleAnchors: [
        { left: 36, top: 24, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 7, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi11/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 34, top: 6, maxWidth: 25, tail: 'bottom-left' },
        { left: 62, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi11/canh-5.webp',
      bubbleAnchors: [
        { left: 10, top: 7, maxWidth: 27, tail: 'bottom-right' },
        { left: 54, top: 7, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 76, maxWidth: 26, tail: 'top-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi11/canh-6.webp',
      bubbleAnchors: [
        { left: 46, top: 10, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 78, maxWidth: 26, tail: 'top-left' },
      ],
    },
  },
  12: {
    1: {
      image: '/assets/hsk6-hoi12/canh-1.webp',
      bubbleAnchors: [
        { left: 12, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 42, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 69, top: 6, maxWidth: 25, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk6-hoi12/canh-2.webp',
      bubbleAnchors: [
        { left: 66, top: 7, maxWidth: 27, tail: 'bottom-left' },
        { left: 5, top: 68, maxWidth: 26, tail: 'bottom-right' },
        { left: 46, top: 7, maxWidth: 24, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk6-hoi12/canh-3.webp',
      bubbleAnchors: [
        { left: 6, top: 42, maxWidth: 27, tail: 'bottom-right' },
        { left: 37, top: 42, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 42, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk6-hoi12/canh-4.webp',
      bubbleAnchors: [
        { left: 26, top: 6, maxWidth: 24, tail: 'bottom-right' },
        { left: 52, top: 7, maxWidth: 25, tail: 'bottom-right' },
        { left: 69, top: 7, maxWidth: 25, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk6-hoi12/canh-5.webp',
      bubbleAnchors: [
        { left: 52, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 24, top: 51, maxWidth: 25, tail: 'bottom-left' },
        { left: 69, top: 7, maxWidth: 25, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk6-hoi12/canh-6.webp',
      bubbleAnchors: [
        { left: 36, top: 36, maxWidth: 26, tail: 'bottom-left' },
        { left: 66, top: 36, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 36, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
  },
};

function buildHsk6ExtendedLesson(hoi: number): Hoi1ExtendedData {
  const bible = HSK6_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK6_HOI_META[hoi];
  const masterWords = getHsk6WordsForHoi12(hoi);
  const storyWords = masterWords.filter((w) => w.tier === 'story');
  const vocab12 = (storyWords.length >= 12 ? storyWords.slice(0, 12) : masterWords.slice(0, 12)).map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    tip: w.tip,
  }));
  const [bgPrimary, bgSecondary] = HSK6_SCENE_BACKDROPS[hoi] ?? HSK6_SCENE_BACKDROPS[1];

  const storyPages: Hoi1StoryPage[] = bible.scenes.map((scene, idx) => {
    const bespoke = HSK6_BESPOKE_SCENES[hoi]?.[scene.sceneNumber];
    const anchors = bespoke?.bubbleAnchors ?? PANEL_ANCHOR_SETS[(hoi + idx) % PANEL_ANCHOR_SETS.length];
    const leadSpeaker = scene.dialogue.speaker;
    const replySpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 0);
    const thirdSpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 1);
    const replyLine = getHsk6ReactionForSpeaker(replySpeaker);
    const thirdLine =
      thirdSpeaker !== replySpeaker
        ? getHsk6ReactionForSpeaker(thirdSpeaker)
        : {
            hanzi: meta.grammarSamples[idx % meta.grammarSamples.length].hanzi,
            pinyin: scene.dialogue.pinyin,
            vi: meta.grammarSamples[idx % meta.grammarSamples.length].vi,
            pose: 'Chốt nhịp trọng điểm ngữ pháp & sắc thái HSK 6',
          };

    const panels: Hoi1StoryPanel[] = [
      {
        panelId: `hsk6-${hoi}-${scene.sceneNumber}-1`,
        speaker: leadSpeaker,
        pose: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
        hanzi: scene.dialogue.hanzi,
        pinyin: scene.dialogue.pinyin,
        vi: scene.dialogue.vi,
        bubbleAnchor: anchors[0],
      },
      {
        panelId: `hsk6-${hoi}-${scene.sceneNumber}-2`,
        speaker: replySpeaker,
        pose: replyLine.pose,
        hanzi: replyLine.hanzi,
        pinyin: replyLine.pinyin,
        vi: replyLine.vi,
        bubbleAnchor: anchors[1],
      },
      {
        panelId: `hsk6-${hoi}-${scene.sceneNumber}-3`,
        speaker: thirdSpeaker !== replySpeaker ? thirdSpeaker : leadSpeaker,
        pose: thirdLine.pose,
        hanzi: thirdLine.hanzi,
        pinyin: thirdLine.pinyin,
        vi: thirdLine.vi,
        bubbleAnchor: anchors[2],
      },
    ];

    const sceneVocabFocus = vocab12
      .slice((idx * 2) % vocab12.length, ((idx * 2) % vocab12.length) + 4)
      .map((v) => v.hanzi);

    return {
      page: scene.sceneNumber,
      sceneKey: `hsk6-h${hoi}-canh-${scene.sceneNumber}`,
      title: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
      image: bespoke ? bespoke.image : scene.sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
      frameStyle: scene.artDirection,
      narration: `${scene.beat}${scene.sceneNumber === 6 ? ` ${bible.cliffhanger}` : ''}`,
      vocabFocus: sceneVocabFocus.length > 0 ? sceneVocabFocus : bible.keyVocab.slice(0, 4),
      artPrompt: scene.artDirection,
      ...(bespoke
        ? {}
        : {
            composedLayout: buildHsk6ComposedLayoutForScene(
              hoi,
              scene.sceneNumber,
              scene.cast,
              leadSpeaker,
              scene.title
            ),
          }),
      panels,
    };
  });

  return {
    id: `hsk6-hoi-${hoi}`,
    number: hoi,
    hskLevel: 6,
    examRole: hoi <= 6 ? 'midterm' : 'final',
    title: `Hồi ${hoi}: ${bible.title}`,
    theme: `${hoi <= 6 ? 'Quyển Thượng' : 'Quyển Hạ'} (Hồi ${hoi}/12) · ${bible.grammarFocus}`,
    sceneTheme: HSK6_SCENE_THEMES[hoi] ?? 'scene-zhuque-summit',
    sceneLabel: `${bible.chineseTitle} · 6 Cảnh`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: bible.featuredCast.filter((name) => name !== 'Lý Triêu Tu'),
    vocab12,
    masterWords,
    fourSkillPack: HSK6_12HOI_FOUR_SKILL_PACKS[hoi],
    grammar: meta.grammar,
    grammarSamples: meta.grammarSamples,
    grammarScenePage: 2,
    challengeFormulaLabel: meta.challengeFormulaLabel,
    storyPages,
    challenge: meta.challenge,
  };
}

export const HSK6_EXTENDED_LESSONS: Record<number, Hoi1ExtendedData> = {
  1: buildHsk6ExtendedLesson(1),
  2: buildHsk6ExtendedLesson(2),
  3: buildHsk6ExtendedLesson(3),
  4: buildHsk6ExtendedLesson(4),
  5: buildHsk6ExtendedLesson(5),
  6: buildHsk6ExtendedLesson(6),
  7: buildHsk6ExtendedLesson(7),
  8: buildHsk6ExtendedLesson(8),
  9: buildHsk6ExtendedLesson(9),
  10: buildHsk6ExtendedLesson(10),
  11: buildHsk6ExtendedLesson(11),
  12: buildHsk6ExtendedLesson(12),
};

function makeHsk6EpisodeScenes(hoi: number): ComicScene[] {
  const bible = HSK6_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK6_HOI_META[hoi];
  const cameras = [
    'scale-100 translate-x-0 translate-y-0',
    'scale-[1.03] translate-x-[1%] translate-y-[1%]',
    'scale-[1.03] -translate-x-[1%] translate-y-[1%]',
    'scale-[1.02] translate-x-0 -translate-y-[1%]',
  ];

  return bible.scenes.slice(0, 4).map((scene, idx) => ({
    id: idx + 1,
    label: `Cảnh ${idx + 1}`,
    title: scene.title,
    progressStart: idx * 25,
    progressEnd: (idx + 1) * 25,
    hanzi: scene.dialogue.hanzi,
    pinyin: scene.dialogue.pinyin,
    vietnamese: scene.dialogue.vi,
    englishHint: `${bible.chineseTitle} · Scene ${idx + 1}`,
    speakerQuote: `${scene.dialogue.speaker}: ${scene.dialogue.hanzi} (${scene.dialogue.vi})`,
    narration: scene.beat,
    toneRule: meta.grammar[idx % 2].formula,
    cameraClass: cameras[idx] ?? cameras[0],
    hotspotLabel: meta.grammar[idx % 2].title.replace(/^\d+\.\s*/, ''),
    strokeHint: HSK6_STROKE_HINTS[meta.strokeKey],
  }));
}

export const HSK6_EPISODES: Hsk1Episode[] = HSK6_SCRIPT_BIBLE.map((bible) => {
  const hoi = bible.hoiNumber;
  const words = getHsk6WordsForHoi12(hoi);
  return {
    id: 60 + hoi,
    phase: hoi <= 6 ? 'half1' : 'half2',
    title: `Hồi ${hoi}: ${bible.title}`,
    subtitle: `${bible.chineseTitle} · 50 từ HSK 6 + 4 kỹ năng & 6 cảnh tương tác`,
    grammarFocus: bible.grammarFocus,
    vocabFocus: words
      .slice(0, 12)
      .map((w) => w.hanzi)
      .join(', '),
    milestoneTag:
      hoi === 6
        ? 'Giữa kỳ HSK 6 · Quyển Thượng'
        : hoi === 12
          ? 'Đích đến HSK 6 · Thiên Tử Đại Đường'
          : undefined,
    scenes: makeHsk6EpisodeScenes(hoi),
  };
});

export function getHsk6ExtendedForEpisodeId(episodeId: number): Hoi1ExtendedData | null {
  if (episodeId < 61 || episodeId > 72) return null;
  return HSK6_EXTENDED_LESSONS[episodeId - 60] ?? null;
}

export function getHsk6MetaForHoi(hoi: number) {
  return HSK6_HOI_META[hoi] ?? HSK6_HOI_META[1];
}
