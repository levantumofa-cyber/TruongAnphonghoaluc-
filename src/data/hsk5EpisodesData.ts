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
  getHsk5WordsForHoi12,
  HSK5_12HOI_FOUR_SKILL_PACKS,
} from './hsk5Complete600Data';
import { HSK5_SCRIPT_BIBLE } from './hsk5ScriptBible';

const HSK5_STROKE_HINTS: Record<string, StrokeHint> = {
  危: {
    char: '危',
    radicals: '⺈ (người cúi nhìn) + 厂 (vách đá cheo leo) + 卩 (quỳ giữ thăng bằng)',
    mnemonic: 'Người đứng trên mép vách đá phải giữ thăng bằng — cốt lõi của 危机 (nguy cơ) và 居安思危 (sống yên nghĩ nguy).',
    strokes: ['Phẩy đỉnh', 'Ngang phẩy', 'Ngang vách', 'Phẩy dài', 'Ngang gập móc', 'Sổ cong móc'],
    svgPaths: [
      'M 48 12 L 30 28',
      'M 36 22 L 62 22 L 48 36',
      'M 24 38 L 78 38',
      'M 26 38 Q 22 66 14 84',
      'M 38 50 L 70 50 L 68 72 L 58 66',
      'M 38 50 L 38 80 Q 38 86 58 86 L 82 86 L 80 74',
    ],
  },
  辩: {
    char: '辩',
    radicals: '辛 (cay đắng lý lẽ) + 讠 (ngôn từ) + 辛 (đối đáp hai bên)',
    mnemonic: 'Hai bên dùng lời lẽ (讠) đối chất sắc bén với nhau — cốt lõi của 雄辩 (hùng biện) và 辩驳 (tranh luận bác bỏ).',
    strokes: ['Chấm', 'Ngang', 'Chấm', 'Phẩy', 'Ngang', 'Ngang', 'Phẩy', 'Chấm ngôn', 'Gập hất', 'Chấm', 'Ngang', 'Chấm', 'Phẩy', 'Ngang', 'Sổ'],
    svgPaths: [
      'M 22 14 L 26 22',
      'M 12 28 L 36 28',
      'M 18 30 L 22 42',
      'M 30 30 L 26 42',
      'M 10 46 L 38 46',
      'M 14 60 L 34 60',
      'M 24 46 L 20 84',
      'M 46 22 L 52 32',
      'M 42 48 L 50 48 L 50 76 L 56 68',
      'M 76 14 L 80 22',
      'M 64 28 L 90 28',
      'M 70 30 L 74 42',
      'M 84 30 L 80 42',
      'M 62 46 L 92 46',
      'M 77 46 L 77 86',
    ],
  },
  势: {
    char: '势',
    radicals: '执 (nắm giữ thời cơ) + 力 (sức mạnh)',
    mnemonic: 'Tay nắm thế chủ động (执) kết hợp sức mạnh (力) tạo nên thế trận áp đảo — cốt lõi của 局势 (cục diện) và 势如破竹 (thế như chẻ tre).',
    strokes: ['Ngang', 'Sổ móc', 'Hất', 'Phẩy', 'Ngang cong móc', 'Chấm', 'Ngang gập móc', 'Phẩy dài'],
    svgPaths: [
      'M 16 28 L 42 28',
      'M 30 14 L 30 52 L 22 46',
      'M 14 44 L 44 36',
      'M 62 14 Q 60 36 46 50',
      'M 52 28 L 76 28 Q 74 48 86 48',
      'M 56 36 L 68 44',
      'M 24 64 L 74 64 Q 72 86 60 82',
      'M 50 54 Q 44 76 18 88',
    ],
  },
  庆: {
    char: '庆',
    radicals: '广 (mái điện rộng lớn) + 大 (đại lễ hân hoan)',
    mnemonic: 'Dưới mái điện rộng lớn (广) muôn người giang tay ăn mừng (大) — cốt lõi của 普天同庆 (khắp thiên hạ cùng mừng).',
    strokes: ['Chấm đỉnh', 'Ngang mái', 'Phẩy dài', 'Ngang giữa', 'Phẩy chân', 'Mác chân'],
    svgPaths: [
      'M 50 12 L 54 24',
      'M 22 26 L 84 26',
      'M 24 26 Q 22 60 12 84',
      'M 30 50 L 82 50',
      'M 54 32 Q 52 68 24 86',
      'M 54 54 Q 66 74 88 86',
    ],
  },
  兼: {
    char: '兼',
    radicals: '丷 (hai ngọn lúa) + 肀 (tay nắm giữ)',
    mnemonic: 'Một tay nắm giữ trọn vẹn hai bó lúa cùng lúc — cốt lõi của 兼顾 (chiếu cố cả hai mặt) và 才德兼备 (tài đức vẹn toàn).',
    strokes: ['Chấm trái', 'Phẩy phải', 'Ngang', 'Ngang gập', 'Ngang dài', 'Ngang giữa', 'Sổ trái', 'Sổ phải', 'Phẩy chân', 'Mác chân'],
    svgPaths: [
      'M 36 14 L 42 24',
      'M 64 12 L 56 24',
      'M 22 28 L 80 28',
      'M 26 40 L 74 40 L 72 60',
      'M 14 50 L 88 50',
      'M 26 60 L 72 60',
      'M 42 28 L 42 88',
      'M 58 28 L 58 88',
      'M 42 62 L 16 84',
      'M 58 62 L 86 84',
    ],
  },
  荣: {
    char: '荣',
    radicals: '艹 (hoa cỏ tươi tốt) + 冖 (vòng hào quang) + 木 (cây lớn vươn cành)',
    mnemonic: 'Cây lớn nở hoa rực rỡ dưới ánh mặt trời — cốt lõi của 荣耀 (vinh quang), 繁荣 (phồn vinh) và 欣欣向荣 (hưng thịnh).',
    strokes: ['Ngang thảo', 'Sổ trái', 'Sổ phải', 'Chấm mái', 'Ngang móc mái', 'Ngang cây', 'Sổ giữa', 'Phẩy chân', 'Mác chân'],
    svgPaths: [
      'M 18 22 L 82 22',
      'M 36 12 L 36 30',
      'M 64 12 L 64 30',
      'M 20 38 L 16 50',
      'M 20 38 L 82 38 L 76 48',
      'M 22 58 L 78 58',
      'M 50 42 L 50 88',
      'M 50 58 L 18 82',
      'M 50 58 L 84 82',
    ],
  },
};

const HSK5_SCENE_BACKDROPS: Record<number, [string, string]> = {
  1: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  2: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  3: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/changan/scene_winter_corridor_snow.jpg'],
  4: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  5: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  6: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
  7: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/changan/scene_snow_lanterns.jpg'],
  8: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  9: ['/assets/changan/scene_winter_corridor_snow.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  10: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  11: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
  12: ['/assets/manhua/hsk6_prosperous_changan_manhua.jpg', '/assets/manhua/hsk5_imperial_cabinet_manhua.jpg'],
};

const HSK5_SCENE_THEMES: Record<number, string> = {
  1: 'scene-hanyuan-night',
  2: 'scene-danchi-debate',
  3: 'scene-xuanwu-gate',
  4: 'scene-imperial-chamber',
  5: 'scene-taicang-market',
  6: 'scene-taiji-council',
  7: 'scene-coronation',
  8: 'scene-empress-canonize',
  9: 'scene-yanmen-diplomacy',
  10: 'scene-guozijian',
  11: 'scene-weishui-levee',
  12: 'scene-kaiyuan-dawn',
};

const HSK5_HOI_META: Record<
  number,
  {
    grammar: [Hoi1GrammarItem, Hoi1GrammarItem];
    grammarSamples: [Hoi1GrammarSample, Hoi1GrammarSample, Hoi1GrammarSample];
    challengeFormulaLabel: string;
    challenge: Hoi1Challenge;
    strokeKey: keyof typeof HSK5_STROKE_HINTS;
  }
> = {
  1: {
    strokeKey: '危',
    challengeFormulaLabel: 'Chủ ngữ + 之所以 + Kết quả，是因为 + Nguyên nhân sâu xa | 居安思危 · 未雨绸缪',
    grammar: [
      {
        title: '1. Truy nguyên nhân quả trang trọng 之所以…是因为…',
        formula: 'S + 之所以 + Kết quả，是因为 + Nguyên nhân sâu xa',
        note: 'Thường đặt kết quả lên trước để nhấn mạnh hành động, rồi mới giải thích lý do sâu xa phía sau bằng 是因为 (không lặp thêm 所以).',
      },
      {
        title: '2. Thành ngữ cảnh giác chiến lược 居安思危 & 未雨绸缪',
        formula: '越是 + Hoàn cảnh，越要 + 居安思危 / 幸亏 + 未雨绸缪',
        note: '居安思危 (lúc yên ổn vẫn nghĩ đến nguy cơ) và 未雨绸缪 (lo xa phòng trước khi biến cố ập tới) là bộ đôi thành ngữ cốt lõi HSK 5.',
      },
    ],
    grammarSamples: [
      { hanzi: '我们之所以连夜巡查，是因为含元殿外的局势暗藏隐患。', vi: 'Sở dĩ ta tuần tra suốt đêm là vì tình thế ngoài Điện Hàm Nguyên ẩn chứa họa ngầm.' },
      { hanzi: '幸亏大家未雨绸缪，提前识破了伪造的换防调令！', vi: 'May mà mọi người lo xa phòng trước, sớm nhận ra đạo lệnh đổi gác giả mạo!' },
      { hanzi: '越是生死关头，越要懂得居安思危、沉着冷静应对。', vi: 'Càng vào thời khắc sinh tử càng phải biết sống yên nghĩ nguy, điềm tĩnh ứng phó.' },
    ],
    challenge: {
      prompt: 'Tại Điện Hàm Nguyên (Cảnh 1), Lý Triêu Tu muốn giải thích lý do thức trắng tuần tra bằng cấu trúc 之所以…是因为… chuẩn HSK 5. Chọn câu đúng nhất:',
      options: [
        '我们之所以连夜巡查，是因为含元殿外暗藏隐患。',
        '我们之所以连夜巡查，所以含元殿外暗藏隐患。',
        '是因为我们连夜巡查，之所以含元殿外暗藏隐患。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp cố định chuẩn HSK 5 là 之所以 + [Kết quả]，是因为 + [Nguyên nhân], tuyệt đối không nối với 所以.',
        'Gợi ý 2: 之所以 luôn đứng ở vế 1 (nêu hành động tuần tra), 是因为 đứng ở vế 2 (nêu nguyên nhân).',
      ],
      successLine: 'Chuẩn mực Nhiếp chính! Nhận diện kịp lệnh đổi gác giả và kích hoạt tuyến phòng thủ Điện Hàm Nguyên (+35 Danh vọng)!',
    },
  },
  2: {
    strokeKey: '辩',
    challengeFormulaLabel: 'A + 并非 + B，而是 + C | 岂能 + Động từ (câu phản vấn hùng biện)',
    grammar: [
      {
        title: '1. Cấu trúc bác bỏ sắc bén 并非…而是… (Hoàn toàn không phải… mà là…)',
        formula: 'Chủ ngữ + 并非 + Nhận định sai，而是 + Bản chất thật',
        note: 'Mạnh hơn và trang trọng hơn 不是…而是… nhiều bậc; chuyên dùng trong tranh luận triều chính và bài đọc nghị luận HSK 5.',
      },
      {
        title: '2. Câu phản vấn hùng biện 岂能… (Lẽ nào lại có thể…)',
        formula: 'Chủ ngữ + 岂能 + Động từ / Cụm động từ？',
        note: 'Mang sắc thái phản bác đầy chính khí ("lẽ nào cam chịu... sao?"), giúp diễn thuyết thuyết phục cao độ.',
      },
    ],
    grammarSamples: [
      { hanzi: '这道诏书并非圣上亲笔，而是漏洞百出的伪造之物！', vi: 'Đạo chiếu thư này hoàn toàn không phải bút tích thánh thượng, mà là đồ giả trăm lỗ hổng!' },
      { hanzi: '大唐禁卫保家卫国，岂能沦为少数野心家的工具？', vi: 'Cấm vệ Đại Đường giữ nước, lẽ nào cam chịu làm công cụ cho vài kẻ dã tâm?' },
      { hanzi: '裴昭离一针见血地戳穿了叛党颠倒黑白的谎言。', vi: 'Bùi Chiêu Ly nói trúng huyệt vạch trần lời dối trá đảo lộn trắng đen của phe tạo phản.' },
    ],
    challenge: {
      prompt: 'Giữa vòng vây trên thềm rồng (Cảnh 2), Bùi Chiêu Ly bác bỏ tờ giả chiếu bằng cấu trúc 并非…而是… và thành ngữ 漏洞百出. Chọn câu chuẩn nhất:',
      options: [
        '这道诏书并非圣上亲笔，而是漏洞百出的伪造之物！',
        '这道诏书不是圣上亲笔，并非漏洞百出的伪造之物！',
        '并非这道诏书圣上亲笔，但是漏洞百出的伪造之物！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Với cùng chủ ngữ 道诏书, đặt 并非 ngay sau chủ ngữ để phủ định vế 1, rồi nối bằng 而是 để khẳng định sự thật.',
        'Gợi ý 2: Không dùng 但是 sau 并非 trong mẫu câu bác bỏ định nghĩa.',
      ],
      successLine: 'Hùng biện áp đảo! Lập luận sắc như dao làm phản quân dao động, Cấm vệ quay giáo hộ giá (+35 Danh vọng)!',
    },
  },
  3: {
    strokeKey: '势',
    challengeFormulaLabel: '除非 + Điều kiện duy nhất，否则 + Hậu quả | 哪怕 + Cực đoan，也 + Kiên định',
    grammar: [
      {
        title: '1. Câu điều kiện tối hậu 除非…否则… (Trừ phi… nếu không thì…)',
        formula: '除非 + Điều kiện bắt buộc duy nhất，否则 + Hậu quả nghiêm trọng',
        note: 'Nhấn mạnh chỉ có một lối thoát duy nhất; vế sau 否则 thường nêu nguy cơ nếu điều kiện đầu không đạt.',
      },
      {
        title: '2. Nhượng bộ ý chí thép 哪怕…也… (Dẫu cho… cũng…)',
        formula: '哪怕 + Tình huống bất lợi cực độ，(Chủ ngữ) + 也 + Quyết tâm không đổi',
        note: 'Mạnh hơn 即使…也…, thường đi với 绝不 / 依然 / 也要 để thể hiện dũng khí vượt mọi hiểm nguy.',
      },
    ],
    grammarSamples: [
      { hanzi: '除非半个时辰内打开玄武门，否则城外援军无法及时进宫！', vi: 'Trừ phi trong nửa canh giờ mở được Huyền Vũ Môn, nếu không viện quân ngoài thành chẳng kịp vào cung!' },
      { hanzi: '哪怕敌人兵多将广，本将军也绝不退让半步！', vi: 'Dẫu kẻ địch đông quân nhiều tướng, bản tướng quân cũng tuyệt không lùi nửa bước!' },
      { hanzi: '全城军民众志成城，铁骑势如破竹般平定了叛乱。', vi: 'Quân dân toàn thành đồng lòng như thành đồng, thiết kỵ như chẻ tre dẹp yên phản loạn.' },
    ],
    challenge: {
      prompt: 'Tại bước ngoặt Huyền Vũ Môn (Cảnh 2), Lý Triêu Tu chốt điều kiện sinh tử duy nhất để đón viện binh. Chọn câu chuẩn 除非…否则…:',
      options: [
        '除非半个时辰内打开玄武门，否则城外援军无法及时进宫！',
        '除非半个时辰内打开玄武门，所以城外援军无法及时进宫！',
        '尽管半个时辰内打开玄武门，否则城外援军无法及时进宫！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: 除非 luôn đi cặp cố định với 否则 (hoặc 不然), không đi với 所以.',
        'Gợi ý 2: 尽管 là câu nhượng bộ (đi với 可是/但是), không thể ghép với 否则.',
      ],
      successLine: 'Thiết kỵ khải hoàn! Đột phá Huyền Vũ Môn và dẹp tan binh biến trong một đêm (+35 Danh vọng)!',
    },
  },
  4: {
    strokeKey: '危',
    challengeFormulaLabel: 'Vế 1。不仅如此，Vế 2 | 甚至连 + Đối tượng cực đoan + 都 + V',
    grammar: [
      {
        title: '1. Chuyển mạch nâng cấp toàn diện 不仅如此 (Không chỉ có vậy)',
        formula: 'Câu 1。不仅如此，Câu 2 (nêu kết quả lớn hơn / bước tiến mới)',
        note: 'Khác với 不仅…而且… nằm trong một câu, 不仅如此 đứng đầu câu sau để nâng tầm toàn bộ ý vừa nói trước đó.',
      },
      {
        title: '2. Nhấn mạnh mức độ tột cùng 甚至连…都… (Thậm chí ngay cả… cũng…)',
        formula: '甚至连 + Chi tiết nhỏ/cực đoan + 都 / 也 + V (phủ định/khẳng định)',
        note: 'Dùng để nhấn mạnh một ví dụ cực đoan nhất nhằm chứng minh nhận định ở vế trước.',
      },
    ],
    grammarSamples: [
      { hanzi: '叶姑娘真是妙手回春！不仅如此，圣上的旧疾也一并缓解了！', vi: 'Diệp cô nương quả là diệu thủ hồi xuân! Không những thế, bệnh cũ của thánh thượng cũng dịu hẳn!' },
      { hanzi: '这迷香遇薄荷汤即散，甚至连半刻都撑不住！', vi: 'Mê hương gặp nước bạc hà là tan ngay, thậm chí nửa khắc cũng chẳng trụ nổi!' },
      { hanzi: '医者仁心，无论哪一方伤兵都一视同仁救治。', vi: 'Tấm lòng thầy thuốc nhân hậu, thương binh bên nào cũng đối đãi bình đẳng cứu chữa.' },
    ],
    challenge: {
      prompt: 'Khi Diệp Thanh Dao giải độc thành công trong tẩm điện (Cảnh 3), Ngụy Hồng Linh muốn diễn tả "không chỉ cứu tỉnh thánh giá mà bệnh cũ cũng thuyên giảm luôn". Chọn câu chuẩn:',
      options: [
        '她不仅护住了圣驾，不仅如此，圣上的旧疾也一并缓解了！',
        '她不仅护住了圣驾，不仅如此，从而圣上的旧疾缓解了！',
        '甚至连圣上的旧疾缓解了，不仅如此，护住了圣驾！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 不仅如此 dùng dấu phẩy rồi đưa ra mệnh đề bổ sung có phó từ 也 / 还.',
        'Gợi ý 2: Không đặt 从而 ngay sau 不仅如此 để tránh lặp chức năng liên từ.',
      ],
      successLine: 'Diệu thủ hồi xuân! Bảo vệ trọn vẹn thánh giá và hoàn thành cuộc trùng phùng sau 20 năm (+35 Danh vọng)!',
    },
  },
  5: {
    strokeKey: '势',
    challengeFormulaLabel: 'Hành động A，从而 + Kết quả B，进而 + Bước tiến C | 凡是 + Phạm vi + 都 + V',
    grammar: [
      {
        title: '1. Chuỗi kết quả nâng tầm 从而 (Qua đó) & 进而 (Từ đó tiến lên)',
        formula: 'Biện pháp A，从而 + Kết quả trực tiếp B | Bước 1，进而 + Bước cao hơn',
        note: '从而 thiên về hiệu quả tất yếu kéo theo; 进而 nhấn mạnh sự phát triển tiến thêm một nấc cao hơn.',
      },
      {
        title: '2. Bao quát tuyệt đối 凡是…都 / 一律… (Phàm hễ là… đều…)',
        formula: '凡是 + Danh từ / Cụm định ngữ，都 / 一律 + Xử lý',
        note: 'Dùng trong bố cáo chính lệnh, điều luật và lập luận chặt chẽ không chừa ngoại lệ.',
      },
    ],
    grammarSamples: [
      { hanzi: '把百零八坊存粮账目全部公开，从而彻底粉碎谣言！', vi: 'Công khai toàn bộ sổ tồn lương 108 phường, qua đó đập tan triệt để tin đồn!' },
      { hanzi: '只有先稳住百姓的米袋子，进而才能稳住天下人的心！', vi: 'Chỉ khi giữ vững túi gạo của dân trước, từ đó mới giữ vững được lòng người thiên hạ!' },
      { hanzi: '凡是趁乱囤积居奇的奸商，一律依法查封！', vi: 'Phàm những gian thương thừa loạn đầu cơ tích trữ đều bị niêm phong theo luật!' },
    ],
    challenge: {
      prompt: 'Trên bảng bố cáo Tây Thị (Cảnh 3), Trình Vân Lăng viết lệnh cấm đầu cơ tích trữ. Chọn câu chuẩn cấu trúc 凡是…一律…:',
      options: [
        '凡是趁乱囤积居奇的奸商，一律依法查封！',
        '凡是奸商趁乱囤积居奇，而且依法查封！',
        '由于趁乱囤积居奇的奸商，凡是一律查封！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 凡是 là cụm danh từ xác định đối tượng áp dụng (趁乱囤积居奇的奸商), rồi vế sau dùng 都 hoặc 一律.',
        'Gợi ý 2: Không nối 凡是 với 而且.',
      ],
      successLine: 'Lôi lệ phong hành! Bình ổn giá gạo toàn thành Trường An trong một ngày, thu trọn lòng dân (+35 Danh vọng)!',
    },
  },
  6: {
    strokeKey: '兼',
    challengeFormulaLabel: 'A + 固然 + Ưu điểm，但是 + Bổ sung | 与其 + Bị bỏ，倒不如 + Được chọn',
    grammar: [
      {
        title: '1. Nhượng bộ cân bằng 固然…但是… (Cố nhiên… nhưng…)',
        formula: 'Chủ đề + 固然 + Giá trị vốn có，但是 + Khía cạnh cần bổ sung/cải cách',
        note: 'Vừa tôn trọng nền tảng cũ (vế 固然) vừa khéo léo đưa ra đổi mới (vế 但是), rất hiệu quả khi thuyết phục phe bảo thủ.',
      },
      {
        title: '2. So sánh lựa chọn 与其…倒不如… (Thay vì… thà rằng…)',
        formula: '与其 + Phương án kém hơn，倒不如 + Phương án khôn ngoan hơn',
        note: '倒不如 mang sắc thái đề xuất sắc sảo hơn hẳn 不如 đơn thuần.',
      },
    ],
    grammarSamples: [
      { hanzi: '农桑固然是立国之本，但是通商惠民能让国库更加充盈！', vi: 'Nông tang cố nhiên là gốc dựng nước, nhưng thông thương lợi dân giúp quốc khố thêm dồi dào!' },
      { hanzi: '选拔人才应当实事求是，与其只看门第，倒不如考察真才实学！', vi: 'Tuyển chọn nhân tài nên thực sự cầu thị, thay vì chỉ nhìn gia thế thà khảo sát thực tài thực học!' },
      { hanzi: '盛世靠一代代人推陈出新，才能兼顾传统与未来。', vi: 'Thịnh thế nhờ từng thế hệ đổi cũ thay mới mới chiếu cố hài hòa cả truyền thống lẫn tương lai.' },
    ],
    challenge: {
      prompt: 'Tại Điện Thái Cực (Cảnh 2), Bùi Chiêu Ly thuyết phục các trưởng lão Tông thất nên tuyển quan dựa vào thực tài thay vì chỉ xem dòng dõi. Chọn câu chuẩn 与其…倒不如…:',
      options: [
        '与其只看门第，倒不如实事求是考察真才实学！',
        '与其考察真才实学，倒不如只看门第！',
        '固然只看门第，倒不如考察真才实学！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Phương án KHÔNG muốn chọn (只看门第) đặt sau 与其; phương án KHUYẾN NGHỊ (考察真才实学) đặt sau 倒不如.',
        'Gợi ý 2: Không trộn lẫn 固然 với 倒不如.',
      ],
      successLine: 'Vấn sách đại thắng! Toàn thể Tông thất tâm phục khẩu phục dâng biểu thỉnh cầu lên ngôi — Hoàn thành Quyển Thượng HSK 5 (+35 Danh vọng)!',
    },
  },
  7: {
    strokeKey: '庆',
    challengeFormulaLabel: '从昔日…到如今… | 从此 + Sứ mệnh | 毕竟 (Xét cho cùng)',
    grammar: [
      {
        title: '1. Khung thời gian sử thi 从昔日…到如今… & 从此',
        formula: '从昔日 + Xuất phát điểm，到如今 + Thành tựu | 从此 + Khởi đầu kỷ nguyên mới',
        note: 'Dùng trong diễn văn lễ điển, hồi tưởng và lời thề khai mở chặng đường mới.',
      },
      {
        title: '2. Phó từ nhấn mạnh bản chất 毕竟 (Xét cho cùng, rốt cuộc)',
        formula: 'Điều kiện bên ngoài，毕竟 + Sự thật cốt lõi không đổi',
        note: 'Nhắc nhở bản chất chân thực ẩn sau vinh hoa hoặc thử thách.',
      },
    ],
    grammarSamples: [
      { hanzi: '从昔日九品录事到如今登基大典，幸得诸位生死相随！', vi: 'Từ Cửu phẩm Lục sự năm xưa tới đại lễ đăng cơ hôm nay, may nhờ chư vị sinh tử tương tùy!' },
      { hanzi: '朕宣誓：从此以百姓冷暖为念，与天下万众一心！', vi: 'Trẫm tuyên thệ: từ nay lấy ấm lạnh bách tính làm đầu, cùng thiên hạ vạn người một lòng!' },
      { hanzi: '皇位再崇高，毕竟只是服务百姓的沉重责任。', vi: 'Ngôi báu có cao sang đến đâu, xét cho cùng cũng chỉ là trách nhiệm nặng nề phục vụ dân lành.' },
    ],
    challenge: {
      prompt: 'Trên 99 bậc ngọc Điện Hàm Nguyên (Cảnh 4), Tân Hoàng đế Lý Triêu Tu đọc lời thề mở kỷ nguyên mới. Chọn câu dùng đúng 从此 và 毕竟:',
      options: [
        '皇位再高毕竟只是重担，从此朕将以百姓冷暖为念！',
        '皇位再高从此只是重担，毕竟朕将以百姓冷暖为念！',
        '从此以前皇位只是重担，毕竟昨天百姓冷暖！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: 毕竟 nghĩa là "xét cho cùng" (nêu bản chất ngôi báu là trọng trách), còn 从此 nghĩa là "từ nay trở đi" (nêu lời thề tương lai).',
        'Gợi ý 2: Từ 从此 luôn hướng về hiện tại – tương lai, không dùng cho quá khứ.',
      ],
      successLine: 'Cửu Ngũ Chí Tôn đăng cơ! Hoàn thành Hồi 7 mở màn Quyển Hạ HSK 5 trong tiếng reo hò khắp 108 phường (+35 Danh vọng)!',
    },
  },
  8: {
    strokeKey: '荣',
    challengeFormulaLabel: '与其说 + A，不如说 + B | 堪称 / 当之无愧 · 巾帼不让须眉',
    grammar: [
      {
        title: '1. Cân đo góc nhìn tinh tế 与其说…不如说… (Thay vì nói… chi bằng nói…)',
        formula: '与其说 + Nhận xét bề mặt，不如说 + Ý nghĩa sâu sắc hơn',
        note: 'Khác với 与其…不如… chọn hành động, 与其说…不如说… chọn cách diễn đạt chính xác hơn về mặt ý nghĩa.',
      },
      {
        title: '2. Cụm tôn vinh chuẩn mực 堪称 & 当之无愧',
        formula: 'Danh từ + 堪称 + Danh hiệu | Đóng góp + 实乃 + 当之无愧',
        note: '堪称 (xứng đáng được gọi là) đứng trước danh từ/cụm; 当之无愧 (hoàn toàn xứng đáng) làm vị ngữ chốt câu.',
      },
    ],
    grammarSamples: [
      { hanzi: '与其说这是无上荣耀，不如说是一份并肩治国的重任！', vi: 'Thay vì nói đây là vinh quang tột bậc, chi bằng nói đó là trọng trách kề vai trị quốc!' },
      { hanzi: '裴昭璃才德兼备，册封大唐皇后，实乃当之无愧！', vi: 'Bùi Chiêu Ly tài đức vẹn toàn, sắc phong Hoàng hậu Đại Đường thật hoàn toàn xứng đáng!' },
      { hanzi: '五位姐妹建功立业，堪称巾帼不让须眉的典范！', vi: 'Năm tỷ muội lập công hiển hách, xứng đáng là tấm gương nữ kiệt chẳng kém mày râu!' },
    ],
    challenge: {
      prompt: 'Tại Điện Lân Đức (Cảnh 2), Hoàng hậu Bùi Chiêu Ly đáp từ trước kim sách phong hậu. Chọn câu dùng đúng 与其说…不如说…:',
      options: [
        '与其说这是无上荣耀，不如说是一份与陛下并肩治国的重任！',
        '不如说这是无上荣耀，与其说是一份并肩治国的重任！',
        '虽然说这是无上荣耀，不如说是一份治国重任！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cách nhìn nhận sâu sắc hơn ("trọng trách kề vai trị quốc") phải đặt ở vế sau sau 不如说.',
        'Gợi ý 2: Cặp cố định là 与其说…不如说…, không mở đầu bằng 虽然说.',
      ],
      successLine: 'Mẫu nghi thiên hạ & Ngũ Đại Công Thần hội tụ vinh quang! Mở khóa mật báo biên cương Bắc tuần Hồi 9 (+35 Danh vọng)!',
    },
  },
  9: {
    strokeKey: '兼',
    challengeFormulaLabel: '既要 + Mặt A，更要 + Mặt B | Vế 1，免得 + Hậu quả xấu',
    grammar: [
      {
        title: '1. Sách lược song hành tiến cấp 既要…更要…',
        formula: 'Xử lý vấn đề，既要 + Yếu tố nền tảng，更要 + Yếu tố mục tiêu cao hơn',
        note: 'Diễn đạt tư duy đa chiều trong ngoại giao và quản trị: không phiến diện chỉ dùng vũ lực hay chỉ nhân nhượng.',
      },
      {
        title: '2. Liên từ phòng ngừa 免得 (Kẻo mà, tránh để)',
        formula: 'Nên làm V1，免得 + Tình huống xấu xảy ra',
        note: 'Đặt ngay giữa hai mệnh đề để chỉ rõ hệ lụy muốn tránh nếu không hành động kịp thời.',
      },
    ],
    grammarSamples: [
      { hanzi: '应对边患，既要展示大唐军威，更要谋求长久和平！', vi: 'Ứng phó biến động biên cương, vừa phải thể hiện quân uy vừa phải mưu cầu hòa bình lâu dài!' },
      { hanzi: '不如早日化干戈为玉帛，免得两族百姓饱受战火之苦！', vi: 'Chi bằng sớm biến đao binh thành lụa ngọc, tránh để dân hai tộc chịu khổ vì khói lửa chiến tranh!' },
      { hanzi: '以丝茶互市加上草药诚意，实现了不战而屈人之兵。', vi: 'Dùng chợ biên mậu tơ trà cùng thành ý thảo dược đạt được kỳ tích không đánh mà thắng.' },
    ],
    challenge: {
      prompt: 'Trong lều hội đàm Nhạn Môn Quan (Cảnh 2), Hoàng hậu Bùi Chiêu Ly đề nghị ký hòa ước sớm để dân hai tộc tránh cảnh lưỡng bại câu thương. Chọn câu chuẩn với 免得:',
      options: [
        '不如早日化干戈为玉帛，免得两族百姓饱受战火之苦！',
        '免得早日化干戈为玉帛，不如两族百姓饱受战火之苦！',
        '既要早日化干戈为玉帛，免得两族百姓享受和平！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 免得 luôn là kết quả XẤU muốn phòng tránh (两族百姓饱受战火之苦).',
        'Gợi ý 2: Không đặt việc tốt (享受和平) ở phía sau 免得.',
      ],
      successLine: 'Bất chiến nhi khuất nhân chi binh! Ký minh ước hòa bình mười năm mở rộng Con đường Tơ lụa phương Bắc (+35 Danh vọng)!',
    },
  },
  10: {
    strokeKey: '辩',
    challengeFormulaLabel: '归根结底 (Quy cho cùng) | Hành động，以免 + Rủi ro | 无论…还是…',
    grammar: [
      {
        title: '1. Tổng kết cốt lõi 归根结底 & Thành ngữ 百年树人 / 脱颖而出',
        formula: 'Hiện tượng，归根结底 + Nguyên lý gốc rễ | 脱颖而出 (tỏa sáng vượt trội)',
        note: '归根结底 giúp chốt lại luận điểm trọng tâm từ hàng loạt sự kiện bề nổi.',
      },
      {
        title: '2. Liên từ mục đích phòng tránh trang trọng 以免 (Để tránh)',
        formula: 'Biện pháp phòng ngừa，以免 + Sai sót / Rủi ro không mong muốn',
        note: 'Trang trọng hơn 免得 nhiều, cực kỳ hay dùng trong văn bản nội quy, quy chế thi cử và pháp luật HSK 5.',
      },
    ],
    grammarSamples: [
      { hanzi: '国家强盛归根结底靠的是人才，十年树木，百年树人！', vi: 'Đất nước hùng mạnh quy cho cùng nhờ vào nhân tài, mười năm trồng cây, trăm năm trồng người!' },
      { hanzi: '所有试卷一律糊名誊录，以免考官偏心，确保绝对公平！', vi: 'Tất cả bài thi đều rọc phách chép lại, để tránh giám khảo thiên vị, bảo đảm công bằng tuyệt đối!' },
      { hanzi: '无论男子还是女子，只要勤奋都能在长安脱颖而出！', vi: 'Dù nam hay nữ, chỉ cần chăm chỉ đều có thể tỏa sáng nổi bật tại Trường An!' },
    ],
    challenge: {
      prompt: 'Khi cải tổ khoa cử Quốc Tử Giám (Cảnh 3), Lâm Văn Tuân giải thích tác dụng của chế độ rọc phách giấu tên. Chọn câu chuẩn với 以免:',
      options: [
        '所有试卷一律糊名誊录，以免考官偏心！',
        '以免所有试卷糊名誊录，考官就偏心！',
        '所有试卷一律糊名誊录，从而考官偏心！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Đặt biện pháp kiểm soát (糊名誊录) ở vế trước, rồi nối ด้วย 以免 + điều xấu muốn ngăn chặn (考官偏心).',
        'Gợi ý 2: Nếu dùng 从而 sẽ biến "giám khảo thiên vị" thành kết quả đạt được — sai ngược nghĩa!',
      ],
      successLine: 'Hưng học thành công! Mở Nữ học viện & phát hiện vụ rút ruột đê Quan Trung qua bài thi thẳng thắn (+35 Danh vọng)!',
    },
  },
  11: {
    strokeKey: '危',
    challengeFormulaLabel: '一旦 + Điều kiện kích hoạt，就 + Hệ quả tất yếu | 大公无私 · 防微杜渐',
    grammar: [
      {
        title: '1. Quy tắc cảnh báo tất yếu 一旦…就… (Một khi… thì liền…)',
        formula: 'Chủ đề + 一旦 + Biến cố / Sai phạm xảy ra，就 + Hậu quả / Xử lý',
        note: 'Cảnh báo tính nghiêm trọng tức thì khi một điều kiện ngưỡng bị vượt qua.',
      },
      {
        title: '2. Thành ngữ pháp trị 大公无私 & 防微杜渐',
        formula: '铁面法度 + 大公无私 (chí công vô tư) | 制度 + 防微杜渐 (ngăn họa từ mầm)',
        note: 'Kết hợp xử nghiêm (đặc trị ngọn) và lập quy chế minh bạch (ngăn từ gốc).',
      },
    ],
    grammarSamples: [
      { hanzi: '堤坝工程一旦偷工减料，暴雨来临时就会危及两岸百姓！', vi: 'Công trình đê điều một khi bị rút ruột bớt xén, mưa bão kéo tới sẽ đe dọa bách tính đôi bờ!' },
      { hanzi: '每段堤石都刻上监造官姓名，才能防微杜渐、百年稳固！', vi: 'Mỗi đoạn đá đê đều khắc tên quan giám tạo mới phòng họa từ lúc mới chớm, vững bền trăm năm!' },
      { hanzi: '王子犯法与庶民同罪，陛下大公无私实乃天下表率！', vi: 'Hoàng tử phạm pháp cũng chịu tội như thứ dân, Bệ hạ đại công vô tư thật là tấm gương thiên hạ!' },
    ],
    challenge: {
      prompt: 'Bên bờ sông Vị Thủy trong mưa bụi (Cảnh 1), Lý Triêu Tu cảnh báo hậu quả nếu công trình đê bị bớt xén vật liệu. Chọn câu chuẩn 一旦…就…:',
      options: [
        '堤坝工程一旦偷工减料，暴雨来临时就会危及百姓！',
        '堤坝工程一旦偷工减料，但是暴雨来临时危及百姓！',
        '即使堤坝工程偷工减料，暴雨来临时就危及百姓！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cấu trúc cảnh báo điều kiện giả định ở HSK 5 là 一旦…就…, không dùng 但是.',
        'Gợi ý 2: 即使 mang nghĩa nhượng bộ ("cho dù bị hỏng vẫn..."), không hợp cảnh báo nguy cơ.',
      ],
      successLine: 'Thiết diện pháp độ! Phá tan án bớt xén đá đê Vị Thủy, ban Luật Khắc Tên giúp Quan Trung đại thắng mùa lũ (+35 Danh vọng)!',
    },
  },
  12: {
    strokeKey: '荣',
    challengeFormulaLabel: '总而言之 (Nói tóm lại) | 承上启下 · 政通人和 · 欣欣向荣',
    grammar: [
      {
        title: '1. Tổng kết toàn văn 总而言之 & Định vị 承上启下',
        formula: '总而言之，Kết luận cô đọng | Tác phẩm + 承上启下 + Ý nghĩa lịch sử',
        note: 'Bộ đôi từ nối cấu trúc kinh điển cho bài thuyết trình, tiểu luận tổng kết và đọc hiểu HSK 5.',
      },
      {
        title: '2. Bộ tứ thành ngữ Thịnh Thế 政通人和 · 欣欣向荣 · 国泰民安 · 名副其实',
        formula: '政通人和 (chính thông nhân hòa) + 欣欣向荣 (phồn vinh) + 名副其实 (danh xứng thực)',
        note: 'Hoàn thiện vốn thành ngữ 4 chữ cao cấp chuẩn bị bước thẳng vào đỉnh cao HSK 6.',
      },
    ],
    grammarSamples: [
      { hanzi: '总而言之，只要我们齐心协力，就没有跨不过去的难关！', vi: 'Nói tóm lại, chỉ cần ta đồng tâm hiệp lực thì chẳng có cửa ải nào không vượt qua được!' },
      { hanzi: '这部《安民策》承上启下，为大唐百年繁荣奠定了根基！', vi: 'Bộ "An Dân Sách" này nối trước mở sau, đặt nền móng cho trăm năm phồn vinh Đại Đường!' },
      { hanzi: '看这万家灯火、政通人和，长安已成为名副其实的世界中心！', vi: 'Nhìn muôn nhà đèn hoa, chính thông nhân hòa thế này, Trường An đã là trung tâm thế giới danh xứng với thực!' },
    ],
    challenge: {
      prompt: 'Tổng kết Thiên 5 dưới vườn mẫu đơn Ngự hoa viên (Cảnh 3), Thẩm Thanh Loan muốn nói "Nói tóm lại, chỉ cần đồng tâm hiệp lực thì chẳng cửa ải nào không vượt qua". Chọn câu đúng nhất:',
      options: [
        '总而言之，只要我们齐心协力，就没有跨不过的难关！',
        '总而言之，只有我们齐心协力，就没有跨不过的难关！',
        '承上启下，只要我们齐心协力，总而言之没有难关！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Mở đầu câu kết bằng 总而言之, sau đó dùng đúng cặp điều kiện đủ 只要…就….',
        'Gợi ý 2: 只有 đi với 才 chứ không đi với 就.',
      ],
      successLine: 'Viên mãn Cửu Ngũ Chí Tôn! Chinh phục trọn vẹn 12 Hồi HSK 5 (600 từ mới · 1.800 từ tích lũy) và mở ra Thiên 6: Thịnh Thế Trường An (+35 Danh vọng)!',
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

const HSK5_CAST_REACTIONS: Record<
  string,
  { hanzi: string; pinyin: string; vi: string; pose: string }
> = {
  'Lý Triêu Tu': {
    hanzi: '既要居安思危、防微杜渐，更要以百姓冷暖为念，方能政通人和！',
    pinyin: 'Jìyào jū\'ān-sīwēi, fángwēi-dùjiàn, gèngyào yǐ bǎixìng lěngnuǎn wéi niàn, fāngnéng zhèngtōng-rénhé!',
    vi: 'Vừa phải sống yên nghĩ nguy, phòng họa từ mầm, càng phải lấy ấm lạnh bách tính làm đầu mới mong chính thông nhân hòa!',
    pose: 'Cửu Ngũ Chí Tôn · Khí độ minh quân định giang sơn',
  },
  'Bùi Chiêu Ly': {
    hanzi: '所有策问与法度条文皆已斟酌周全，与其说荣光，不如说是千秋之责。',
    pinyin: 'Suǒyǒu cèwèn yǔ fǎdù tiáowén jiē yǐ zhēnzhuó zhōuquán, yǔqí shuō róngguāng, bùrú shuō shì qiānqiū zhī zé.',
    vi: 'Toàn bộ sách lược và điều luật đều đã cân nhắc chu toàn, thay vì nói vinh quang chi bằng nói đó là trách nhiệm ngàn thu.',
    pose: 'Hoàng hậu Mẫu nghi · Trí tuệ uy nghi đối đáp triều đình',
  },
  'Mộ Dung Sương': {
    hanzi: '哪怕风雪再大、敌势再盛，大唐铁骑也寸土不让，护驾誓保大局！',
    pinyin: 'Nǎpà fēngxuě zài dà, díshì zài shèng, Dàtáng tiěqí yě cùntǔ-búràng, hùjià shìbǎo dàjú!',
    vi: 'Dẫu gió tuyết lớn đến đâu, thế địch mạnh thế nào, thiết kỵ Đại Đường cũng một tấc không nhường, thề bảo vệ đại cục!',
    pose: 'Trấn Tây Đại Tướng Quân · Giáp bạc cầm thương oai phong',
  },
  'Tô Minh Nguyệt': {
    hanzi: '太仓粮仓透明放粮、边关互市连通丝路，万商云集自会欣欣向荣！',
    pinyin: 'Tàicāng liángcāng tòumíng fàngliáng, biānguān hùshì liántōng sīlù, wànshāng-yúnjí zìhuì xīnxīn-xiàngróng!',
    vi: 'Kho Thái Thương minh bạch xuất lương, chợ biên ải nối thông Tơ lụa, muôn thương tụ hội ắt sẽ phồn vinh hưng thịnh!',
    pose: 'Quốc khố Thương lộ Đại sứ · Thần thái sắc sảo kinh bang tế thế',
  },
  'Diệp Thanh Dao': {
    hanzi: '医者仁心一视同仁，从太医院到惠民药坊，定要让万家远离疫病之苦！',
    pinyin: 'Yīzhě rénxīn yíshì-tóngrén, cóng Tàiyīyuàn dào huìmín yàofāng, dìngyào ràng wànjiā yuǎnlí yìbìng zhī kǔ!',
    vi: 'Tấm lòng thầy thuốc đối đãi bình đẳng, từ Thái y viện tới dược phòng bình dân, quyết giúp muôn nhà xa lìa nỗi khổ dịch bệnh!',
    pose: 'Thái y viện Viện trưởng · Nhẹ nhàng nhân hậu điều chế linh dược',
  },
  'Thẩm Thanh Loan': {
    hanzi: '内阁玉玺、藏书阁典籍与《安民策》校注皆已稳妥归档，绝无疏忽！',
    pinyin: 'Nèigé yùxǐ, Cángshūgé diǎnjí yǔ "Ānmíncè" jiàozhù jiē yǐ wěntuǒ guīdàng, juéwú shūhu!',
    vi: 'Ngọc tỷ Nội các, điển tịch Tàng Thư Các và bản chú giải "An Dân Sách" đều đã lưu trữ ổn thỏa, tuyệt không sơ suất!',
    pose: 'Nội các Chưởng ấn Nữ học sĩ · Năng động chuẩn xác',
  },
  'Tào Mạnh Linh': {
    hanzi: '百零八坊账目与河堤青石发票已逐一核对，任何虚报都逃不过我的审查！',
    pinyin: 'Bǎilíngbā fāng zhàngmù yǔ hédī qīngshí fāpiào yǐ zhúyī héduì, rènhé xūbào dōu táobuguò wǒ de shěnchá!',
    vi: 'Sổ sách 108 phường cùng hóa đơn đá xanh đê sông đều đã đối chiếu từng khoản, mọi khai khống chẳng thoát nổi mắt ta!',
    pose: 'Chủ bộ Hộ Bộ · Cầm sổ kiểm toán quyết liệt không khoan nhượng',
  },
  'Ngụy Đồng Trọng': {
    hanzi: '王子犯法与庶民同罪，有陛下大公无私作表率，大唐法度必将威震四方！',
    pinyin: 'Wángzǐ fànfǎ yǔ shùmín tóngzuì, yǒu Bìxià dàgōng-wúsī zuò biǎoshuài, Dàtáng fǎdù bìjiāng wēizhèn-sìfāng!',
    vi: 'Hoàng tử phạm pháp cũng đồng tội thứ dân, có Bệ hạ chí công vô tư làm gương, pháp độ Đại Đường ắt vang danh bốn phương!',
    pose: 'Đại thần Pháp trị · Khẳng khái nghiêm minh giữ kỷ cương',
  },
  'Lâm Văn Tuân': {
    hanzi: '十年树木，百年树人！推行糊名誊录新科举，真才实学之士必将脱颖而出！',
    pinyin: 'Shínián-shùmù, bǎinián-shùrén! Tuīxíng húmíng ténglù xīnkējǔ, zhēncái-shíxué zhī shì bìjiāng tuōyǐng-érchū!',
    vi: 'Mười năm trồng cây, trăm năm trồng người! Thi hành rọc phách chép bài khoa cử mới, bậc thực tài ắt tỏa sáng vượt lên!',
    pose: 'Thái phó Hàn Lâm · Chủ trì khoa cử công tâm mẫu mực',
  },
  'Trình Vân Lăng': {
    hanzi: '凡是哄抬物价的奸商一律依法查封，让长安西市重现秩序井然的繁华！',
    pinyin: 'Fánshì hōngtái wùjià de jiānshāng yílǜ yīfǎ cháfēng, ràng Cháng\'ān Xīshì chóngxiàn zhìxù-jǐngrán de fánhuá!',
    vi: 'Phàm gian thương thổi giá đều bị niêm phong theo luật, giúp Tây Thị Trường An hiện lại vẻ phồn hoa ngăn nắp!',
    pose: 'Chưởng quỹ Thương hội · Hào hiệp bảo vệ dân sinh',
  },
  'Ngụy Hồng Linh': {
    hanzi: '不仅护住了圣驾，而且配出惠及边关牧民的抗疫良方，真是妙手回春！',
    pinyin: 'Bùjǐn hùzhù le shèngjià, érqiě pèichū huìjí biānguān mùmín de kàngyì liángfāng, zhēn shì miàoshǒu-huíchūn!',
    vi: 'Không chỉ bảo vệ thánh giá mà còn điều chế phương thuốc chống dịch cứu dân biên ải, quả là diệu thủ hồi xuân!',
    pose: 'Thái y dày dạn · Hợp sức mở rộng y quán khắp châu quận',
  },
  'Trình Minh Hà': {
    hanzi: '二十年骨肉离散今日终于团聚，见大唐迎来开元盛世，老身此生再无遗憾！',
    pinyin: 'Èrshí nián gǔròu lísàn jīnrì zhōngyú tuánjù, jiàn Dàtáng yínglái Kāiyuán shèngshì, lǎoshēn cǐshēng zàiwú yíhàn!',
    vi: 'Hai mươi năm cốt nhục ly tán hôm nay rốt cuộc đoàn tụ, thấy Đại Đường đón Thịnh thế Khai Nguyên, lão thân đời này mãn nguyện rồi!',
    pose: 'Lão phu nhân nhân hậu · Chứng nhân lịch sử hoàng thất',
  },
  'Lâm An Nhược': {
    hanzi: '女学院让千千万万女子有机会读书学艺，大家必将勤奋钻研、学以致用！',
    pinyin: 'Nǚxuéyuàn ràng qiānqiān-wànwàn nǚzǐ yǒu jīhuì dúshū xuéyì, dàjiā bìjiāng qínfèn zuānyán, xuéyǐ-zhìyòng!',
    vi: 'Nữ học viện giúp hàng vạn nữ tử có cơ hội đọc sách học nghề, mọi người ắt chăm chỉ nghiên cứu, học đi đôi với hành!',
    pose: 'Nữ học sinh ưu tú · Sôi nổi ghi chép tri thức mới',
  },
  'Lâm Tuấn Minh': {
    hanzi: '只要改良水利水车模型，哪怕高坡农田也能浇灌丰收、安居乐业！',
    pinyin: 'Zhǐyào gǎiliáng shuǐlì shuǐchē móxíng, nǎpà gāopō nóngtián yě néng jiāoguàn fēngshōu, ānjū-lèyè!',
    vi: 'Chỉ cần cải tiến mô hình guồng nước thủy lợi, dẫu ruộng bậc cao cũng tưới tiêu bội thu, an cư lạc nghiệp!',
    pose: 'Thiếu niên sáng tạo · Trình bày mô hình kỹ thuật trước điện',
  },
  'Trương Phương Hà': {
    hanzi: '得民心者得天下！全城百姓众志成城，这新修的青石大堤纹丝不动！',
    pinyin: 'Démínxīnzhě-détiānxià! Quánchéng bǎixìng zhòngzhì-chéngchéng, zhè xīnxiū de qīngshí dàdī wénsī-búdòng!',
    vi: 'Được lòng dân ắt được thiên hạ! Bách tính toàn thành đồng lòng như thành đồng, bờ đê đá xanh mới vững như bàn thạch!',
    pose: 'Đại diện dân binh Trường An · Nhiệt huyết hào sảng',
  },
  'Lâm Tú Anh': {
    hanzi: '万家灯火花灯闪亮，全长安百零八坊都在欢呼普天同庆呢！',
    pinyin: 'Wànjiā dēnghuǒ huādēng shǎnliàng, quán Cháng\'ān bǎilíngbā fāng dōu zài huānhū pǔtiān-tóngqìng ne!',
    vi: 'Muôn nhà đèn hoa đăng rực sáng, cả 108 phường Trường An đang reo hò khắp thiên hạ cùng vui đấy ạ!',
    pose: 'Sứ giả phố thị rạng rỡ · Đem hơi thở lễ hội vào từng khung tranh',
  },
};

function pickSupportingSpeaker(cast: string[], leadSpeaker: string, indexOffset: number): string {
  const candidates = cast.filter((name) => !leadSpeaker.includes(name) && !name.includes(leadSpeaker));
  if (candidates.length === 0) return leadSpeaker === 'Lý Triêu Tu' ? 'Bùi Chiêu Ly' : 'Lý Triêu Tu';
  return candidates[indexOffset % candidates.length];
}

function getHsk5ReactionForSpeaker(speaker: string) {
  for (const key of Object.keys(HSK5_CAST_REACTIONS)) {
    if (speaker.includes(key) || key.includes(speaker)) {
      return HSK5_CAST_REACTIONS[key];
    }
  }
  return HSK5_CAST_REACTIONS['Bùi Chiêu Ly'];
}

function buildHsk5ComposedLayoutForScene(
  hoi: number,
  sceneNumber: number,
  cast: string[],
  leadSpeaker: string,
  title: string
): ComposedComicLayout {
  const [bgPrimary, bgSecondary] = HSK5_SCENE_BACKDROPS[hoi] ?? HSK5_SCENE_BACKDROPS[1];
  const variant = COMPOSED_VARIANTS[(sceneNumber - 1) % COMPOSED_VARIANTS.length];
  const leadPortrait = getHoi1SpeakerPortrait(leadSpeaker);
  const co1 = pickSupportingSpeaker(cast, leadSpeaker, 0);
  const co2 = pickSupportingSpeaker(cast, leadSpeaker, 1);

  return {
    variant,
    cells: [
      {
        imageUrl: sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
        alt: `${title} — Bối cảnh Thiên 5 Hoàng Cung Trường An`,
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

export const HSK5_CAST_POSTER_URL = '/assets/hsk5-hoi1/tao-hinh-nhan-vat.webp';

export interface Hsk5BespokeSceneConfig {
  image: string;
  bubbleAnchors?: [
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
  ];
}

export const HSK5_BESPOKE_SCENES: Record<number, Record<number, Hsk5BespokeSceneConfig>> = {
  1: {
    1: {
      image: '/assets/hsk5-hoi1/canh-1.webp',
      bubbleAnchors: [
        { left: 30, top: 53, maxWidth: 21, tail: 'left' },
        { left: 55, top: 8, maxWidth: 35, tail: 'bottom-left' },
        { left: 76, top: 80, maxWidth: 22, tail: 'top-left' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi1/canh-2.webp',
      bubbleAnchors: [
        { left: 4, top: 47, maxWidth: 20, tail: 'right' },
        { left: 47, top: 46, maxWidth: 22, tail: 'bottom-right' },
        { left: 76, top: 46, maxWidth: 21, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi1/canh-3.webp',
      bubbleAnchors: [
        { left: 6, top: 7, maxWidth: 22, tail: 'right' },
        { left: 52, top: 7, maxWidth: 21, tail: 'right' },
        { left: 76, top: 53, maxWidth: 21, tail: 'bottom-left' },
      ],
    },
    4: { image: '/assets/hsk5-hoi1/canh-4.webp' },
    5: { image: '/assets/hsk5-hoi1/canh-5.webp' },
    6: { image: '/assets/hsk5-hoi1/canh-6.webp' },
  },
  2: {
    1: { image: '/assets/hsk5-hoi2/canh-1.webp' },
    2: { image: '/assets/hsk5-hoi2/canh-2.webp' },
    3: { image: '/assets/hsk5-hoi2/canh-3.webp' },
    4: { image: '/assets/hsk5-hoi2/canh-4.webp' },
    5: { image: '/assets/hsk5-hoi2/canh-5.webp' },
    6: { image: '/assets/hsk5-hoi2/canh-6.webp' },
  },
  3: {
    1: { image: '/assets/hsk5-hoi3/canh-1.webp' },
    2: { image: '/assets/hsk5-hoi3/canh-2.webp' },
    3: { image: '/assets/hsk5-hoi3/canh-3.webp' },
    4: { image: '/assets/hsk5-hoi3/canh-4.webp' },
    5: { image: '/assets/hsk5-hoi3/canh-5.webp' },
    6: { image: '/assets/hsk5-hoi3/canh-6.webp' },
  },
  4: {
    1: {
      image: '/assets/hsk5-hoi4/canh-1.webp',
      bubbleAnchors: [
        { left: 6, top: 7, maxWidth: 27, tail: 'bottom-right' },
        { left: 68, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 52, top: 52, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi4/canh-2.webp',
      bubbleAnchors: [
        { left: 52, top: 52, maxWidth: 24, tail: 'bottom-right' },
        { left: 52, top: 6, maxWidth: 24, tail: 'right' },
        { left: 6, top: 6, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi4/canh-3.webp',
      bubbleAnchors: [
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 6, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 52, top: 52, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi4/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 7, maxWidth: 27, tail: 'bottom-right' },
        { left: 52, top: 7, maxWidth: 25, tail: 'bottom-right' },
        { left: 70, top: 7, maxWidth: 24, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi4/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 45, maxWidth: 25, tail: 'bottom-right' },
        { left: 66, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 45, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi4/canh-6.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 25, tail: 'bottom-right' },
        { left: 48, top: 46, maxWidth: 24, tail: 'right' },
        { left: 32, top: 55, maxWidth: 23, tail: 'left' },
      ],
    },
  },
  5: {
    1: {
      image: '/assets/hsk5-hoi5/canh-1.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi5/canh-2.webp',
      bubbleAnchors: [
        { left: 26, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 56, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 52, top: 49, maxWidth: 25, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi5/canh-3.webp',
      bubbleAnchors: [
        { left: 5, top: 54, maxWidth: 25, tail: 'bottom-right' },
        { left: 26, top: 6, maxWidth: 25, tail: 'bottom-left' },
        { left: 54, top: 48, maxWidth: 26, tail: 'right' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi5/canh-4.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 38, top: 47, maxWidth: 26, tail: 'right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi5/canh-5.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 37, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi5/canh-6.webp',
      bubbleAnchors: [
        { left: 40, top: 7, maxWidth: 24, tail: 'bottom-left' },
        { left: 66, top: 7, maxWidth: 25, tail: 'bottom-right' },
        { left: 41, top: 64, maxWidth: 24, tail: 'bottom-left' },
      ],
    },
  },
  6: {
    1: {
      image: '/assets/hsk5-hoi6/canh-1.webp',
      bubbleAnchors: [
        { left: 60, top: 7, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 51, top: 64, maxWidth: 25, tail: 'right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi6/canh-2.webp',
      bubbleAnchors: [
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 42, top: 10, maxWidth: 25, tail: 'bottom-right' },
        { left: 6, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi6/canh-3.webp',
      bubbleAnchors: [
        { left: 5, top: 34, maxWidth: 24, tail: 'bottom-right' },
        { left: 36, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi6/canh-4.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 37, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi6/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 44, top: 7, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 58, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi6/canh-6.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
  },
  7: {
    1: {
      image: '/assets/hsk5-hoi7/canh-1.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 25, tail: 'right' },
        { left: 43, top: 61, maxWidth: 24, tail: 'right' },
        { left: 47, top: 18, maxWidth: 26, tail: 'right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi7/canh-2.webp',
      bubbleAnchors: [
        { left: 73, top: 20, maxWidth: 23, tail: 'bottom-right' },
        { left: 5, top: 7, maxWidth: 25, tail: 'bottom-left' },
        { left: 50, top: 21, maxWidth: 22, tail: 'bottom-right' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi7/canh-3.webp',
      bubbleAnchors: [
        { left: 58, top: 47, maxWidth: 25, tail: 'bottom-left' },
        { left: 26, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 56, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi7/canh-4.webp',
      bubbleAnchors: [
        { left: 20, top: 5, maxWidth: 27, tail: 'bottom-right' },
        { left: 53, top: 5, maxWidth: 27, tail: 'bottom-left' },
        { left: 32, top: 78, maxWidth: 26, tail: 'top-left' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi7/canh-5.webp',
      bubbleAnchors: [
        { left: 10, top: 5, maxWidth: 27, tail: 'bottom-left' },
        { left: 56, top: 5, maxWidth: 27, tail: 'bottom-left' },
        { left: 48, top: 36, maxWidth: 24, tail: 'right' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi7/canh-6.webp',
      bubbleAnchors: [
        { left: 14, top: 9, maxWidth: 27, tail: 'bottom-left' },
        { left: 40, top: 38, maxWidth: 26, tail: 'left' },
        { left: 12, top: 70, maxWidth: 24, tail: 'right' },
      ],
    },
  },
  8: {
    1: {
      image: '/assets/hsk5-hoi8/canh-1.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 26, tail: 'right' },
        { left: 44, top: 8, maxWidth: 27, tail: 'bottom-left' },
        { left: 44, top: 76, maxWidth: 26, tail: 'right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi8/canh-2.webp',
      bubbleAnchors: [
        { left: 65, top: 6, maxWidth: 28, tail: 'left' },
        { left: 10, top: 6, maxWidth: 28, tail: 'right' },
        { left: 65, top: 65, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi8/canh-3.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 28, tail: 'bottom-right' },
        { left: 66, top: 6, maxWidth: 28, tail: 'bottom-left' },
        { left: 36, top: 64, maxWidth: 28, tail: 'top-left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi8/canh-4.webp',
      bubbleAnchors: [
        { left: 6, top: 8, maxWidth: 27, tail: 'bottom-right' },
        { left: 67, top: 8, maxWidth: 27, tail: 'bottom-left' },
        { left: 40, top: 53, maxWidth: 23, tail: 'right' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi8/canh-5.webp',
      bubbleAnchors: [
        { left: 6, top: 6, maxWidth: 28, tail: 'bottom-right' },
        { left: 49, top: 6, maxWidth: 25, tail: 'bottom-left' },
        { left: 5, top: 82, maxWidth: 26, tail: 'top-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi8/canh-6.webp',
      bubbleAnchors: [
        { left: 44, top: 67, maxWidth: 28, tail: 'left' },
        { left: 6, top: 37, maxWidth: 28, tail: 'right' },
        { left: 67, top: 37, maxWidth: 27, tail: 'left' },
      ],
    },
  },
  9: {
    1: {
      image: '/assets/hsk5-hoi9/canh-1.webp',
      bubbleAnchors: [
        { left: 28, top: 10, maxWidth: 26, tail: 'bottom-right' },
        { left: 56, top: 5, maxWidth: 23, tail: 'right' },
        { left: 67, top: 75, maxWidth: 27, tail: 'top-left' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi9/canh-2.webp',
      bubbleAnchors: [
        { left: 51, top: 6, maxWidth: 24, tail: 'right' },
        { left: 52, top: 78, maxWidth: 26, tail: 'top-left' },
        { left: 26, top: 76, maxWidth: 23, tail: 'left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi9/canh-3.webp',
      bubbleAnchors: [
        { left: 7, top: 7, maxWidth: 28, tail: 'bottom-left' },
        { left: 71, top: 44, maxWidth: 24, tail: 'bottom-right' },
        { left: 58, top: 77, maxWidth: 28, tail: 'top-left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi9/canh-4.webp',
      bubbleAnchors: [
        { left: 7, top: 7, maxWidth: 28, tail: 'bottom-right' },
        { left: 66, top: 51, maxWidth: 27, tail: 'bottom-left' },
        { left: 73, top: 7, maxWidth: 22, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi9/canh-5.webp',
      bubbleAnchors: [
        { left: 61, top: 7, maxWidth: 28, tail: 'left' },
        { left: 37, top: 68, maxWidth: 26, tail: 'right' },
        { left: 69, top: 53, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi9/canh-6.webp',
      bubbleAnchors: [
        { left: 53, top: 6, maxWidth: 24, tail: 'right' },
        { left: 26, top: 43, maxWidth: 24, tail: 'bottom-left' },
        { left: 4, top: 79, maxWidth: 25, tail: 'top-left' },
      ],
    },
  },
  10: {
    1: {
      image: '/assets/hsk5-hoi10/canh-1.webp',
      bubbleAnchors: [
        { left: 4, top: 5, maxWidth: 26, tail: 'bottom-right' },
        { left: 34, top: 76, maxWidth: 24, tail: 'right' },
        { left: 37, top: 6, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi10/canh-2.webp',
      bubbleAnchors: [
        { left: 34, top: 6, maxWidth: 28, tail: 'bottom-left' },
        { left: 26, top: 77, maxWidth: 28, tail: 'right' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi10/canh-3.webp',
      bubbleAnchors: [
        { left: 20, top: 5, maxWidth: 27, tail: 'bottom-left' },
        { left: 69, top: 58, maxWidth: 26, tail: 'bottom-right' },
        { left: 56, top: 5, maxWidth: 27, tail: 'bottom-left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi10/canh-4.webp',
      bubbleAnchors: [
        { left: 32, top: 6, maxWidth: 28, tail: 'bottom-left' },
        { left: 36, top: 47, maxWidth: 25, tail: 'left' },
        { left: 5, top: 73, maxWidth: 26, tail: 'right' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi10/canh-5.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 27, tail: 'bottom-right' },
        { left: 37, top: 6, maxWidth: 27, tail: 'bottom-left' },
        { left: 68, top: 6, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi10/canh-6.webp',
      bubbleAnchors: [
        { left: 5, top: 5, maxWidth: 26, tail: 'bottom-right' },
        { left: 40, top: 5, maxWidth: 27, tail: 'bottom-left' },
        { left: 40, top: 73, maxWidth: 27, tail: 'right' },
      ],
    },
  },
  11: {
    1: {
      image: '/assets/hsk5-hoi11/canh-1.webp',
      bubbleAnchors: [
        { left: 5, top: 7, maxWidth: 28, tail: 'bottom-right' },
        { left: 44, top: 74, maxWidth: 26, tail: 'right' },
        { left: 67, top: 53, maxWidth: 27, tail: 'bottom-right' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi11/canh-2.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 30, tail: 'bottom-left' },
        { left: 68, top: 43, maxWidth: 27, tail: 'bottom-right' },
        { left: 58, top: 7, maxWidth: 32, tail: 'bottom-left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi11/canh-3.webp',
      bubbleAnchors: [
        { left: 32, top: 6, maxWidth: 24, tail: 'left' },
        { left: 28, top: 61, maxWidth: 26, tail: 'left' },
        { left: 73, top: 7, maxWidth: 23, tail: 'left' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi11/canh-4.webp',
      bubbleAnchors: [
        { left: 4, top: 14, maxWidth: 23, tail: 'bottom-right' },
        { left: 53, top: 8, maxWidth: 26, tail: 'bottom-right' },
        { left: 29, top: 5, maxWidth: 21, tail: 'bottom-right' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi11/canh-5.webp',
      bubbleAnchors: [
        { left: 29, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 43, top: 20, maxWidth: 25, tail: 'bottom-left' },
        { left: 71, top: 24, maxWidth: 25, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi11/canh-6.webp',
      bubbleAnchors: [
        { left: 4, top: 76, maxWidth: 24, tail: 'top-left' },
        { left: 72, top: 44, maxWidth: 24, tail: 'bottom-right' },
        { left: 51, top: 50, maxWidth: 21, tail: 'bottom-right' },
      ],
    },
  },
  12: {
    1: {
      image: '/assets/hsk5-hoi12/canh-1.webp',
      bubbleAnchors: [
        { left: 36, top: 6, maxWidth: 26, tail: 'bottom-left' },
        { left: 68, top: 32, maxWidth: 26, tail: 'bottom-right' },
        { left: 68, top: 78, maxWidth: 27, tail: 'top-left' },
      ],
    },
    2: {
      image: '/assets/hsk5-hoi12/canh-2.webp',
      bubbleAnchors: [
        { left: 58, top: 10, maxWidth: 26, tail: 'bottom-right' },
        { left: 8, top: 11, maxWidth: 28, tail: 'bottom-left' },
        { left: 71, top: 56, maxWidth: 24, tail: 'top-left' },
      ],
    },
    3: {
      image: '/assets/hsk5-hoi12/canh-3.webp',
      bubbleAnchors: [
        { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        { left: 69, top: 14, maxWidth: 26, tail: 'bottom-left' },
        { left: 37, top: 5, maxWidth: 27, tail: 'bottom-right' },
      ],
    },
    4: {
      image: '/assets/hsk5-hoi12/canh-4.webp',
      bubbleAnchors: [
        { left: 45, top: 4, maxWidth: 26, tail: 'bottom-left' },
        { left: 47, top: 77, maxWidth: 26, tail: 'top-left' },
        { left: 18, top: 4, maxWidth: 24, tail: 'bottom-left' },
      ],
    },
    5: {
      image: '/assets/hsk5-hoi12/canh-5.webp',
      bubbleAnchors: [
        { left: 64, top: 12, maxWidth: 28, tail: 'left' },
        { left: 6, top: 34, maxWidth: 27, tail: 'top-left' },
        { left: 42, top: 47, maxWidth: 26, tail: 'bottom-left' },
      ],
    },
    6: {
      image: '/assets/hsk5-hoi12/canh-6.webp',
      bubbleAnchors: [
        { left: 36, top: 7, maxWidth: 27, tail: 'bottom-left' },
        { left: 66, top: 12, maxWidth: 27, tail: 'bottom-left' },
        { left: 6, top: 10, maxWidth: 26, tail: 'bottom-right' },
      ],
    },
  },
};

function buildHsk5ExtendedLesson(hoi: number): Hoi1ExtendedData {
  const bible = HSK5_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK5_HOI_META[hoi];
  const masterWords = getHsk5WordsForHoi12(hoi);
  const storyWords = masterWords.filter((w) => w.tier === 'story');
  const vocab12 = (storyWords.length >= 12 ? storyWords.slice(0, 12) : masterWords.slice(0, 12)).map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    tip: w.tip,
  }));
  const [bgPrimary, bgSecondary] = HSK5_SCENE_BACKDROPS[hoi] ?? HSK5_SCENE_BACKDROPS[1];

  const storyPages: Hoi1StoryPage[] = bible.scenes.map((scene, idx) => {
    const bespoke = HSK5_BESPOKE_SCENES[hoi]?.[scene.sceneNumber];
    const anchors = bespoke?.bubbleAnchors ?? PANEL_ANCHOR_SETS[(hoi + idx) % PANEL_ANCHOR_SETS.length];
    const leadSpeaker = scene.dialogue.speaker;
    const replySpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 0);
    const thirdSpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 1);
    const replyLine = getHsk5ReactionForSpeaker(replySpeaker);
    const thirdLine =
      thirdSpeaker !== replySpeaker
        ? getHsk5ReactionForSpeaker(thirdSpeaker)
        : {
            hanzi: meta.grammarSamples[idx % meta.grammarSamples.length].hanzi,
            pinyin: scene.dialogue.pinyin,
            vi: meta.grammarSamples[idx % meta.grammarSamples.length].vi,
            pose: 'Chốt nhịp trọng điểm ngữ pháp & thành ngữ HSK 5',
          };

    const panels: Hoi1StoryPanel[] = [
      {
        panelId: `hsk5-${hoi}-${scene.sceneNumber}-1`,
        speaker: leadSpeaker,
        pose: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
        hanzi: scene.dialogue.hanzi,
        pinyin: scene.dialogue.pinyin,
        vi: scene.dialogue.vi,
        bubbleAnchor: anchors[0],
      },
      {
        panelId: `hsk5-${hoi}-${scene.sceneNumber}-2`,
        speaker: replySpeaker,
        pose: replyLine.pose,
        hanzi: replyLine.hanzi,
        pinyin: replyLine.pinyin,
        vi: replyLine.vi,
        bubbleAnchor: anchors[1],
      },
      {
        panelId: `hsk5-${hoi}-${scene.sceneNumber}-3`,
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
      sceneKey: `hsk5-h${hoi}-canh-${scene.sceneNumber}`,
      title: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
      image: bespoke ? bespoke.image : scene.sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
      frameStyle: scene.artDirection,
      narration: `${scene.beat}${scene.sceneNumber === 6 ? ` ${bible.cliffhanger}` : ''}`,
      vocabFocus: sceneVocabFocus.length > 0 ? sceneVocabFocus : bible.keyVocab.slice(0, 4),
      artPrompt: scene.artDirection,
      composedLayout: bespoke
        ? undefined
        : buildHsk5ComposedLayoutForScene(
            hoi,
            scene.sceneNumber,
            scene.cast,
            leadSpeaker,
            scene.title
          ),
      panels,
    };
  });

  return {
    id: `hsk5-hoi-${hoi}`,
    number: hoi,
    hskLevel: 5,
    examRole: hoi <= 6 ? 'midterm' : 'final',
    title: `Hồi ${hoi}: ${bible.title}`,
    theme: `${hoi <= 6 ? 'Quyển Thượng' : 'Quyển Hạ'} (Hồi ${hoi}/12) · ${bible.grammarFocus}`,
    sceneTheme: HSK5_SCENE_THEMES[hoi] ?? 'scene-hanyuan-night',
    sceneLabel: `${bible.chineseTitle} · 6 Cảnh`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: bible.featuredCast.filter((name) => name !== 'Lý Triêu Tu'),
    vocab12,
    masterWords,
    fourSkillPack: HSK5_12HOI_FOUR_SKILL_PACKS[hoi],
    grammar: meta.grammar,
    grammarSamples: meta.grammarSamples,
    grammarScenePage: 2,
    challengeFormulaLabel: meta.challengeFormulaLabel,
    storyPages,
    challenge: meta.challenge,
  };
}

export const HSK5_EXTENDED_LESSONS: Record<number, Hoi1ExtendedData> = {
  1: buildHsk5ExtendedLesson(1),
  2: buildHsk5ExtendedLesson(2),
  3: buildHsk5ExtendedLesson(3),
  4: buildHsk5ExtendedLesson(4),
  5: buildHsk5ExtendedLesson(5),
  6: buildHsk5ExtendedLesson(6),
  7: buildHsk5ExtendedLesson(7),
  8: buildHsk5ExtendedLesson(8),
  9: buildHsk5ExtendedLesson(9),
  10: buildHsk5ExtendedLesson(10),
  11: buildHsk5ExtendedLesson(11),
  12: buildHsk5ExtendedLesson(12),
};

function makeHsk5EpisodeScenes(hoi: number): ComicScene[] {
  const bible = HSK5_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK5_HOI_META[hoi];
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
    strokeHint: HSK5_STROKE_HINTS[meta.strokeKey],
  }));
}

export const HSK5_EPISODES: Hsk1Episode[] = HSK5_SCRIPT_BIBLE.map((bible) => {
  const hoi = bible.hoiNumber;
  const words = getHsk5WordsForHoi12(hoi);
  return {
    id: 48 + hoi,
    phase: hoi <= 6 ? 'half1' : 'half2',
    title: `Hồi ${hoi}: ${bible.title}`,
    subtitle: `${bible.chineseTitle} · 50 từ HSK 5 + 4 kỹ năng & 6 cảnh tương tác`,
    grammarFocus: bible.grammarFocus,
    vocabFocus: words
      .slice(0, 12)
      .map((w) => w.hanzi)
      .join(', '),
    milestoneTag:
      hoi === 6
        ? 'Giữa kỳ HSK 5 · Quyển Thượng'
        : hoi === 12
          ? 'Đích đến HSK 5 · Cửu Ngũ Chí Tôn'
          : undefined,
    scenes: makeHsk5EpisodeScenes(hoi),
  };
});

export function getHsk5ExtendedForEpisodeId(episodeId: number): Hoi1ExtendedData | null {
  if (episodeId < 49 || episodeId > 60) return null;
  return HSK5_EXTENDED_LESSONS[episodeId - 48] ?? null;
}

export function getHsk5MetaForHoi(hoi: number) {
  return HSK5_HOI_META[hoi] ?? HSK5_HOI_META[1];
}
