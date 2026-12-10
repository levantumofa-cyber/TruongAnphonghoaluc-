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
  getHsk4WordsForHoi12,
  HSK4_12HOI_FOUR_SKILL_PACKS,
} from './hsk4Complete600Data';
import { HSK4_SCRIPT_BIBLE } from './hsk4ScriptBible';

const HSK4_STROKE_HINTS: Record<string, StrokeHint> = {
  既: {
    char: '既',
    radicals: '艮 (bát cơm đã xong) + 旡 (người quay đầu)',
    mnemonic: 'Cơm đã ăn xong, sự việc đã rồi — cốt lõi cấu trúc suy luận 既然…就… trong đối đáp ngoại giao.',
    strokes: ['Ngang gập', 'Ngang giữa', 'Ngang dưới', 'Sổ hất', 'Chấm phải', 'Ngang trên', 'Phẩy cong', 'Ngang giữa', 'Sổ cong móc'],
    svgPaths: [
      'M 18 22 L 44 22 L 42 46',
      'M 18 34 L 42 34',
      'M 18 46 L 42 46',
      'M 18 22 L 18 78 L 40 66',
      'M 34 56 L 44 68',
      'M 52 24 L 84 24',
      'M 56 24 L 52 46',
      'M 48 46 L 86 46',
      'M 68 24 Q 62 64 46 84',
      'M 68 50 L 68 78 Q 68 84 82 84 L 88 84 L 86 72',
    ],
  },
  虽: {
    char: '虽',
    radicals: '口 (miệng nói) + 虫 (côn trùng nhỏ)',
    mnemonic: 'Miệng (口) tuy thừa nhận thực tế trước mắt nhưng vẫn mở đường phản biện — dùng trong 虽然/虽…但是/可是….',
    strokes: ['Sổ trái', 'Ngang gập', 'Ngang đóng', 'Sổ trái', 'Ngang gập', 'Ngang đóng', 'Sổ giữa', 'Hất dài', 'Chấm phải'],
    svgPaths: [
      'M 30 16 L 30 38',
      'M 30 16 L 70 16 L 68 38',
      'M 30 38 L 68 38',
      'M 26 52 L 26 70',
      'M 26 52 L 74 52 L 72 70',
      'M 26 70 L 72 70',
      'M 50 38 L 50 82',
      'M 20 84 L 76 76',
      'M 72 70 L 84 86',
    ],
  },
  宁: {
    char: '宁',
    radicals: '宀 (mái nhà bình an) + 丁 (đinh vững chắc)',
    mnemonic: 'Dưới mái nhà yên ổn (宀) đóng chốt vững chắc (丁) — khí tiết kiên định 宁可…也不….',
    strokes: ['Chấm đỉnh', 'Chấm trái', 'Ngang móc mái', 'Ngang dưới', 'Sổ móc'],
    svgPaths: [
      'M 50 12 L 50 26',
      'M 20 28 L 16 42',
      'M 20 28 L 82 28 L 76 40',
      'M 18 52 L 84 52',
      'M 52 52 L 52 84 L 38 76',
    ],
  },
  证: {
    char: '证',
    radicals: '讠 (ngôn từ) + 正 (chính trực, đúng đắn)',
    mnemonic: 'Lời nói (讠) đứng trên lẽ chính trực (正) mới tạo nên chứng cứ thép (证明 · 证据) giữa triều đường.',
    strokes: ['Chấm ngôn', 'Ngang gập hất', 'Ngang trên', 'Sổ dài', 'Ngang phải', 'Sổ trái', 'Ngang đáy'],
    svgPaths: [
      'M 26 18 L 32 28',
      'M 16 44 L 32 44 L 32 76 L 42 66',
      'M 46 24 L 86 24',
      'M 66 24 L 66 80',
      'M 66 50 L 84 50',
      'M 52 46 L 52 80',
      'M 42 80 L 88 80',
    ],
  },
  议: {
    char: '议',
    radicals: '讠 (lời nói) + 义 (đạo nghĩa)',
    mnemonic: 'Bàn bạc bằng lời lẽ (讠) vì đại nghĩa (义) — nền tảng của 议论 (nghị luận) và 协议 (hiệp nghị).',
    strokes: ['Chấm ngôn', 'Ngang gập hất', 'Chấm đầu', 'Phẩy dài', 'Mác dài'],
    svgPaths: [
      'M 26 18 L 32 28',
      'M 16 44 L 32 44 L 32 76 L 42 66',
      'M 60 18 L 68 30',
      'M 78 30 Q 64 62 42 84',
      'M 48 34 Q 64 64 88 84',
    ],
  },
  和: {
    char: '和',
    radicals: '禾 (cây lúa) + 口 (miệng ăn đủ đầy)',
    mnemonic: 'Mọi nhà có lúa (禾) no miệng (口) thì thiên hạ thái bình — Hòa bình (和平) và Hợp tác bang giao.',
    strokes: ['Phẩy đỉnh', 'Ngang', 'Sổ giữa', 'Phẩy trái', 'Chấm phải', 'Sổ khẩu', 'Ngang gập', 'Ngang đáy'],
    svgPaths: [
      'M 46 16 L 20 26',
      'M 14 44 L 50 44',
      'M 34 22 L 34 86',
      'M 34 44 L 14 72',
      'M 34 52 L 48 64',
      'M 58 34 L 58 76',
      'M 58 34 L 84 34 L 82 74',
      'M 58 74 L 82 74',
    ],
  },
};

const HSK4_SCENE_BACKDROPS: Record<number, [string, string]> = {
  1: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  2: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk2_west_market_manhua.jpg'],
  3: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/changan/scene_office_night.jpg'],
  4: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/changan/scene_autumn_pavilion.jpg'],
  5: ['/assets/changan/scene_snow_lanterns.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  6: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk4_palace_banquet_manhua.jpg'],
  7: ['/assets/changan/scene_winter_corridor_snow.jpg', '/assets/changan/scene_snow_lanterns.jpg'],
  8: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/changan/scene_winter_corridor_snow.jpg'],
  9: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/changan/scene_tea_pavilion_dusk.jpg'],
  10: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/changan/scene_office_night.jpg'],
  11: ['/assets/manhua/hsk5_imperial_cabinet_manhua.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  12: ['/assets/manhua/hsk4_palace_banquet_manhua.jpg', '/assets/manhua/hsk6_prosperous_changan_manhua.jpg'],
};

const HSK4_SCENE_THEMES: Record<number, string> = {
  1: 'scene-honglu',
  2: 'scene-hubu',
  3: 'scene-taiyi',
  4: 'scene-cangshu',
  5: 'scene-banquet',
  6: 'scene-courtdebate',
  7: 'scene-jade',
  8: 'scene-ambush',
  9: 'scene-go-board',
  10: 'scene-rally',
  11: 'scene-impeach',
  12: 'scene-regent',
};

const HSK4_HOI_META: Record<
  number,
  {
    grammar: [Hoi1GrammarItem, Hoi1GrammarItem];
    grammarSamples: [Hoi1GrammarSample, Hoi1GrammarSample, Hoi1GrammarSample];
    challengeFormulaLabel: string;
    challenge: Hoi1Challenge;
    strokeKey: keyof typeof HSK4_STROKE_HINTS;
  }
> = {
  1: {
    strokeKey: '既',
    challengeFormulaLabel: '既然 + Sự thật đã rõ，就 + Suy luận / Hành động | 不仅 + A，而且 / 还 + B',
    grammar: [
      {
        title: '1. Câu nhân quả suy luận 既然…就… (Đã… thì…)',
        formula: '既然 + Tiền đề đã xác định，就 + Kết luận / Kiến nghị',
        note: 'Khác với 因为…所以… (kể nguyên nhân khách quan), 既然…就… dựa trên sự thật hai bên đều biết để đưa ra lập luận sắc bén.',
      },
      {
        title: '2. Câu tăng tiến 不仅…而且 / 还… (Không chỉ… mà còn…)',
        formula: 'Chủ ngữ + 不仅 + Vế 1，而且 / 还 + Vế 2 (mức độ sâu hơn)',
        note: 'Khi cùng một chủ ngữ, 不仅 đặt sau chủ ngữ (这份条约不仅损害关税，而且暗中打听银库虚实).',
      },
    ],
    grammarSamples: [
      { hanzi: '既然贵使远道而来参加国宴，就请按大唐礼制互相尊重。', vi: 'Đã là quý sứ đường xa tới dự Quốc yến, vậy xin theo lễ chế Đại Đường tôn trọng lẫn nhau.' },
      { hanzi: '这份条约不仅损害关税，而且暗中打听户部银库虚实。', vi: 'Bản điều ước này không chỉ gây hại thuế quan mà còn ngầm dò la thực hư ngân khố Hộ Bộ.' },
      { hanzi: '既然双方都希望长久友好，我们就把条款细细商量清楚。', vi: 'Đã là hai bên đều mong hữu hảo lâu dài, ta hãy bàn kỹ từng điều khoản cho rõ.' },
    ],
    challenge: {
      prompt:
        'Tại Hồng Lô Tự (Cảnh 1), Phó sứ ngoại bang muốn bỏ qua lễ nghi Đại Đường. Hãy giúp Lý Triêu Tu dùng cấu trúc 既然…就… chuẩn HSK 4 để đáp trả điềm tĩnh mà kiên quyết:',
      options: [
        '既然贵使正式来访大唐，就请按照大唐礼制互相尊重。',
        '既然贵使正式来访大唐，但是按照大唐礼制互相尊重。',
        '虽然贵使正式来访大唐，就请按照大唐礼制互相尊重。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp liên từ suy luận chuẩn HSK 4 là 既然…就…, không ghép với 但是.',
        'Gợi ý 2: 虽然 đi với 但是/可是 (tương phản), không đi cặp với 就.',
      ],
      successLine:
        'Khí độ Thượng thư! Hoàn thành Hồi 1/12 HSK 4 — hóa giải màn dò xét tại Hồng Lô Tự và phát hiện trâm bạc Hộ Bộ (+30 Danh vọng)!',
    },
  },
  2: {
    strokeKey: '议',
    challengeFormulaLabel: '无论 + Điều kiện bao quát，都 + Kết quả | 由于 + Nguyên nhân trang trọng，因此 + Kết quả',
    grammar: [
      {
        title: '1. Cấu trúc bao quát 无论…都… (Bất luận… đều…)',
        formula: '无论 + Đại từ nghi vấn (谁/怎么/多么) / A还是B，都 + Kết quả bất biến',
        note: 'Mức độ trang trọng cao hơn 不管…都…, rất phổ biến trong văn bản chính luận và đề thi đọc hiểu HSK 4.',
      },
      {
        title: '2. Nhân quả văn viết 由于…因此… (Do… cho nên…)',
        formula: '由于 + Nguyên nhân khách quan，因此 + Hậu quả / Biện pháp',
        note: 'Trang trọng hơn 因为…所以…. Lưu ý 由于 luôn đứng ở vế đầu (trước nguyên nhân), không đặt ở vế sau.',
      },
    ],
    grammarSamples: [
      { hanzi: '由于有人散播封关谣言，因此今天丝绸价格暴涨了三倍。', vi: 'Do có kẻ tung tin đồn đóng cửa ải, cho nên hôm nay giá tơ lụa tăng vọt gấp ba lần.' },
      { hanzi: '无论他们换多少个商号名字，资金来源都指向同一家钱庄。', vi: 'Bất luận chúng đổi bao nhiêu tên thương hiệu, nguồn tiền đều trỏ về cùng một tiền trang.' },
      { hanzi: '无论对方背景多深，敢动国库根基的人我都绝不姑息。', vi: 'Bất luận đối phương hậu thuẫn sâu tới đâu, kẻ dám động gốc rễ quốc khố ta đều không dung thứ.' },
    ],
    challenge: {
      prompt:
        'Giữa cơn bão đầu cơ tơ lụa chợ Tây (Cảnh 2), Tào Mạnh Linh muốn khẳng định dù kẻ đầu cơ đổi bao nhiêu tên thương hiệu thì dòng tiền vẫn quy về một tiền trang duy nhất. Chọn câu chuẩn 无论…都…:',
      options: [
        '无论他们换多少个商号名字，资金来源都指向同一家钱庄。',
        '无论他们换一个商号名字，资金来源就指向同一家钱庄。',
        '因为他们无论换名字，因此资金来源指向钱庄。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Sau 无论 phải là thành phần có tính lựa chọn/nghi vấn (多少, 怎么, 谁, A还是B), không dùng một trường hợp đơn lẻ như 一个.',
        'Gợi ý 2: Vế kết quả đi kèm 无论 phải dùng 都 (hoặc 也), không dùng 就.',
      ],
      successLine:
        'Tuyệt đỉnh thương chiến! Bình ổn giá lụa Trường An trong 24 giờ, lần ra manh mối Ngự tửu Quốc yến (+30 Danh vọng)!',
    },
  },
  3: {
    strokeKey: '虽',
    challengeFormulaLabel: '即使 + Giả định cực đoan，也 + Lập trường | 尽管 + Thực tế，可是 / 但是 + Chuyển ngoặt',
    grammar: [
      {
        title: '1. Nhượng bộ giả định 即使…也… (Cho dù… cũng…)',
        formula: '即使 + Tình huống giả thiết / chưa xảy ra，(主语) + 也 + Lập trường không đổi',
        note: 'Phân biệt rõ với 虽然/尽管: 即使 dùng cho điều giả định (即使试验再困难，我也绝不放弃).',
      },
      {
        title: '2. Nhượng bộ thực tế 尽管…可是 / 但是… (Mặc dù… nhưng…)',
        formula: '尽管 + Sự thật đã có，可是 / 但是 / 还是 + Kết quả trái ngược',
        note: 'Biểu thị mức độ tương phản mạnh và trang trọng hơn 虽然…但是… trong HSK 4.',
      },
    ],
    grammarSamples: [
      { hanzi: '尽管银针没有变黑，可是这两种药材合在一起毒性极强。', vi: 'Mặc dù ngân châm không hóa đen, nhưng hai vị dược liệu này gộp lại độc tính cực mạnh.' },
      { hanzi: '即使试验再困难，我也绝不会在国宴前放弃。', vi: 'Cho dù thử nghiệm có khó khăn đến đâu, thiếp cũng tuyệt đối không bỏ cuộc trước Quốc yến.' },
      { hanzi: '一旦茶和酒同时饮用，半个时辰就会发作。', vi: 'Một khi trà và rượu uống cùng lúc, nửa canh giờ sẽ phát tác.' },
    ],
    challenge: {
      prompt:
        'Tại Thái Y Viện lúc nửa đêm (Cảnh 3), Diệp Thanh Dao quyết tâm điều chế thuốc giải trước giờ Quốc yến dù thử nghiệm có gian nan tới đâu. Chọn câu dùng 即使…也… chuẩn nhất:',
      options: [
        '即使试验再困难、时间再紧迫，我也绝不会在国宴前放弃！',
        '即使试验很困难，可是我也绝不会在国宴前放弃！',
        '尽管试验明天可能困难，我就绝不放弃！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp liên từ chuẩn của giả định nhượng bộ là 即使…也…, tuyệt đối không chèn 可是/但是 vào vế sau.',
        'Gợi ý 2: 尽管 chỉ sự thật đã xảy ra chứ không ghép với 就.',
      ],
      successLine:
        'Diệu thủ hồi xuân! Diệp Thanh Dao phá giải thành công Độc Song Sinh và mở đường vào Tàng Thư Các (+30 Danh vọng)!',
    },
  },
  4: {
    strokeKey: '证',
    challengeFormulaLabel: '不但没 + A，反而 + B | 连 + Thành phần nhấn mạnh + 都 / 也 + V',
    grammar: [
      {
        title: '1. Chuyển ngoặt trái kỳ vọng 不但…反而… (Không những không… trái lại còn…)',
        formula: '不但没(有) + Kết quả mong đợi，反而 + Kết quả ngược lại',
        note: 'Phó từ 反而 nhấn mạnh kết quả đi ngược hoàn toàn dự đoán ban đầu (不但没解开，反而越译越糊涂).',
      },
      {
        title: '2. Câu nhấn mạnh cực độ 连…都 / 也… (Ngay cả… cũng…)',
        formula: '连 + Đối tượng tiêu biểu nhất + 都 / 也 + Động từ / Tính từ',
        note: 'Đặt trước ví dụ cực đoan để làm nổi bật mức độ: 连尚书大人都很少进来, 连先皇后的暗号都敢盗用.',
      },
    ],
    grammarSamples: [
      { hanzi: '按普通译法不但没解开，反而越译越糊涂，一定另有暗号。', vi: 'Theo cách dịch thường không những không giải ra, trái lại càng dịch càng rối, ắt có mật mã khác.' },
      { hanzi: '这层古籍非常珍贵，平时连尚书大人都很少进来查阅。', vi: 'Tầng cổ thư này vô cùng quý giá, ngày thường ngay cả Thượng thư đại nhân cũng hiếm khi vào tra.' },
      { hanzi: '他们连先皇后的旧暗号都敢盗用，野心实在太大了。', vi: 'Chúng ngay cả mật hiệu cũ của Cố Hoàng hậu cũng dám đánh cắp dùng, dã tâm thật quá lớn.' },
    ],
    challenge: {
      prompt:
        'Trong Tàng Thư Các (Cảnh 2), Lý Triêu Tu nhận ra càng dịch theo cách thường thì mật thư không những không sáng tỏ mà trái lại càng rối rắm hơn. Chọn câu dùng 不但…反而… chuẩn HSK 4:',
      options: [
        '按普通译法不但没解开密信，反而越译越糊涂了。',
        '按普通译法不但解开密信，而且反而越译越糊涂了。',
        '按普通译法虽然没解开密信，但是越译越反而糊涂了。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Với kết quả trái ngược kỳ vọng, mẫu chuẩn là 不但没 + A，反而 + B.',
        'Gợi ý 2: 反而 là phó từ đứng trước vị ngữ vế hai, không dùng cùng 而且 và không kẹp vào giữa 越…越….',
      ],
      successLine:
        'Trí tuệ Tàng Thư Các! Giải mã thành công mật thư tàng đầu thi và phát hiện manh mối Song Ngọc (+30 Danh vọng)!',
    },
  },
  5: {
    strokeKey: '宁',
    challengeFormulaLabel: '难道 + Câu phản vấn + 吗？ | 宁可 + Lựa chọn kiên định，也不 + Nhượng bộ',
    grammar: [
      {
        title: '1. Câu phản vấn đanh thép 难道…吗？ (Chẳng lẽ… sao?)',
        formula: '难道 + (Mệnh đề khẳng định → ý phủ định / Mệnh đề phủ định → ý khẳng định) + 吗？',
        note: 'Rất giàu sức nặng hùng biện: 难道不是早就排练好的吗？ = Chẳng lẽ không phải đã tập dượt từ trước sao? (= Rõ ràng là đã tập dượt rồi!).',
      },
      {
        title: '2. Khí tiết lựa chọn 宁可…也不… (Thà… chứ quyết không…)',
        formula: 'Chủ ngữ + 宁可 + Chấp nhận gian khó A，也(绝)不 + Làm điều trái nguyên tắc B',
        note: 'Đặt lựa chọn mình CHẤP NHẬN ngay sau 宁可, và đặt điều mình TỪ CHỐI sau 也不.',
      },
    ],
    grammarSamples: [
      { hanzi: '副使大人还没喝几口就喊中毒，难道不是早就排练好的吗？', vi: 'Phó sứ đại nhân chưa uống mấy ngụm đã hô trúng độc, chẳng lẽ không phải tập dượt từ trước sao?' },
      { hanzi: '大唐宁可坦荡应战，也绝不接受这种卑鄙的诬陷。', vi: 'Đại Đường thà đường hoàng ứng chiến, chứ tuyệt không chấp nhận trò vu khống hèn hạ này.' },
      { hanzi: '这才是原本被下了双生毒的酒，我们已经提前换成了平安酒。', vi: 'Đây mới là vò rượu vốn bị hạ Độc Song Sinh, ta đã đổi trước thành rượu bình an rồi.' },
    ],
    challenge: {
      prompt:
        'Giữa Quốc yến Đại Minh Cung (Cảnh 4), Bùi Chiêu Ly muốn khẳng định khí tiết Đại Đường: thà đường hoàng ứng chiến chứ tuyệt đối không chấp nhận trò vu khống hèn hạ. Chọn câu 宁可…也不… chuẩn:',
      options: [
        '大唐宁可坦荡应战，也绝不接受这种卑鄙的诬陷！',
        '大唐宁可接受诬陷，也不坦荡应战！',
        '大唐难道坦荡应战，也绝不接受诬陷吗？',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Trong 宁可 A，也不 B: A là lựa chọn kiên cường được CHỌN, B là điều bị TỪ CHỐI.',
        'Gợi ý 2: Đọc kỹ thứ tự vế để tránh đảo ngược ý nghĩa!',
      ],
      successLine:
        'Quốc yến đại thắng! Lật tẩy âm mưu Độc Song Sinh trước văn võ bá quan và tống giam Phó sứ (+30 Danh vọng)!',
    },
  },
  6: {
    strokeKey: '议',
    challengeFormulaLabel: '与其 + A (bỏ)，不如 + B (chọn) | 以 + Căn cứ + 为 + Tiêu chuẩn',
    grammar: [
      {
        title: '1. So sánh lựa chọn 与其…不如… (Thay vì… chi bằng…)',
        formula: '与其 + Cách làm kém tối ưu A，不如 + Cách làm hay hơn B',
        note: 'Ngược vị trí chọn với 宁可…也不…! Ở 与其 A，不如 B, người nói BỎ A và CHỌN B (与其空谈资历，不如看实绩).',
      },
      {
        title: '2. Khuôn mẫu nghị sự 以…为… & 按照… (Lấy… làm… / Theo đúng…)',
        formula: '以 + Căn cứ + 为 + Tiêu chuẩn (以功绩为标准) | 按照 + Quy định + V',
        note: 'Cặp cấu trúc văn viết đắc lực trong báo cáo công vụ, biện luận triều đường và bài đọc HSK 4.',
      },
    ],
    grammarSamples: [
      { hanzi: '各位大人与其怀疑微臣资历尚浅，不如先看微臣交出的三份实绩。', vi: 'Các vị đại nhân thay vì nghi ngờ thâm niên còn non, chi bằng hãy xem ba bản thực tích trước đã.' },
      { hanzi: '选拔官员应当以功绩和民心为标准，而不是只看年龄。', vi: 'Tuyển chọn quan lại nên lấy công tích và lòng dân làm tiêu chuẩn, không phải chỉ nhìn tuổi tác.' },
      { hanzi: '一切都按照朝廷律法办理，公平公正，绝无私心。', vi: 'Mọi việc đều làm theo đúng luật pháp triều đình, công bằng ngay thẳng, tuyệt không tư tâm.' },
    ],
    challenge: {
      prompt:
        'Vòng Khảo Hạch Giữa Kỳ HSK 4 giữa sớm triều (Cảnh 1–2): Lý Triêu Tu muốn nói "Thay vì nghi ngờ thâm niên còn non, chi bằng lấy công tích thực tế làm tiêu chuẩn". Chọn câu đúng ngữ pháp 与其…不如… và 以…为…:',
      options: [
        '与其怀疑微臣资历尚浅，不如以实际功绩和民心为标准！',
        '与其以实际功绩为标准，不如怀疑微臣资历尚浅！',
        '宁可以实际功绩为标准，不如怀疑微臣资历尚浅！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Trong 与其 A，不如 B, vế A là điều nên BỎ (nghi ngờ thâm niên), vế B là điều nên CHỌN (lấy công tích làm tiêu chuẩn).',
        'Gợi ý 2: Không trộn lẫn 宁可 với 不如.',
      ],
      successLine:
        'Xuất sắc vượt ải Giữa Kỳ HSK 4 (Quyển Thượng)! Hoàng đế phê "Ưu Tú", mở khóa Quyển Hạ HSK 4 (+30 Danh vọng)!',
    },
  },
  7: {
    strokeKey: '证',
    challengeFormulaLabel: '原来 + Chân tướng bất ngờ | 一直 + V + 着 | 终于 + Kết quả mong đợi + 了',
    grammar: [
      {
        title: '1. Bật mí sự thật với 原来 (Hóa ra / Vốn dĩ)',
        formula: '原来 + Sự thật vừa ngộ ra (thường đi với 才 / 一直)',
        note: 'Dùng khi phát hiện chân tướng trước đây chưa biết: 原来母妃当年为了保护我，才把玉佩一分为二！',
      },
      {
        title: '2. Nhấn mạnh bền bỉ 一直 + V + 着 & kết quả 终于…了',
        formula: 'Chủ ngữ + 一直 + Hành động duy trì + 着 | 经过…，终于 + Kết quả + 了',
        note: 'Tạo độ sâu cảm xúc khi kể lại hành trình dài 20 năm tìm lại thân thế Tứ Hoàng tử.',
      },
    ],
    grammarSamples: [
      { hanzi: '原来母妃当年为了保护我，才忍痛把龙云玉佩一分为二。', vi: 'Hóa ra mẫu phi năm xưa vì bảo vệ ta mới nén đau bẻ đôi Ngọc Bội Mây Rồng.' },
      { hanzi: '二十年的谜团，今晚终于要彻底揭晓了。', vi: 'Bí ẩn suốt hai mươi năm, đêm nay cuối cùng sắp sáng tỏ hoàn toàn rồi.' },
      { hanzi: '无论你是九品录事还是四皇子，我永远站在你身边。', vi: 'Bất luận chàng là Cửu phẩm Lục sự hay Tứ Hoàng tử, thiếp mãi đứng bên cạnh chàng.' },
    ],
    challenge: {
      prompt:
        'Tại điện cổ Tây Uyển khi đọc Di chiếu Cố Hoàng hậu (Cảnh 1), Lý Triêu Tu bàng hoàng ngộ ra lý do mẫu phi bẻ đôi Ngọc Bội năm xưa. Chọn câu dùng 原来…才… tự nhiên nhất:',
      options: [
        '原来母妃当年为了保护我，才忍痛把龙云玉佩一分为二！',
        '原来母妃当年因为保护我，所以终于把玉佩一分为二！',
        '虽然原来母妃保护我，但是把玉佩一分为二！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cấu trúc "hóa ra vì mục đích X mới làm Y" rất chuẩn mực là 原来…为了…，才….',
        'Gợi ý 2: Không nhồi nhét thừa 虽然/但是 cùng 原来 khi câu đang kể chân tướng.',
      ],
      successLine:
        'Song Ngọc Hợp Bích! Chính thức mở khóa thân phận Tứ Hoàng tử và tiến vào đêm truy sát Tây Uyển ở Hồi 8 (+30 Danh vọng)!',
    },
  },
  8: {
    strokeKey: '宁',
    challengeFormulaLabel: 'Chủ ngữ + 一 + Hành động 1，就 + Hành động 2 tức thì | 刚 + V1，就 + V2',
    grammar: [
      {
        title: '1. Hành động nối tiếp tức thì 一…就… (Vừa… liền…)',
        formula: 'Chủ ngữ 1 + 一 + Hành động 1，(Chủ ngữ 2) + 就 + Phản ứng ngay lập tức',
        note: 'Rất đắt giá trong cảnh hành động và chỉ huy khẩn cấp: 我一挥剑，你们就往东廊冲！',
      },
      {
        title: '2. Tình huống nối tiếp sát nút 刚…就… & 千万别…',
        formula: '刚 + Vừa mới xảy ra，就 + Xảy ra tiếp | 千万别 + Hành động cần tuyệt đối tránh',
        note: '千万 nhấn mạnh lời căn dặn khẩn thiết ("vạn lần đừng / tuyệt đối đừng").',
      },
    ],
    grammarSamples: [
      { hanzi: '我一挥剑，你们就往太液池东廊冲，千万别回头！', vi: 'Ta vừa vung kiếm, các người lập tức lao về hành lang Đông hồ Thái Dịch, tuyệt đối đừng ngoái lại!' },
      { hanzi: '外头那些坏人一进门，我就把他们引去西街。', vi: 'Đám kẻ xấu ngoài kia vừa bước vào, tiểu nhân liền dụ chúng sang phố Tây.' },
      { hanzi: '与其被动防守，不如主动出击，天亮前召集所有关键证人！', vi: 'Thay vì phòng thủ bị động, chi bằng chủ động xuất kích, triệu tập nhân chứng trước bình minh!' },
    ],
    challenge: {
      prompt:
        'Giữa mê cung hành lang Tây Uyển bị ám vệ bủa vây (Cảnh 1), Mộ Dung Sương ra hiệu cho nhóm rút ngay khi nàng vung kiếm mở đường. Chọn câu dùng 一…就… và 千万别 chuẩn xác:',
      options: [
        '我一挥剑打开缺口，你们就往东廊冲，千万别回头！',
        '我挥剑一打开缺口，你们才往东廊冲，千万不回头！',
        '我刚一挥剑，你们可是往东廊冲，千万没回头！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: 一 đứng TRƯỚC động từ 1 (一挥剑) và 就 đứng TRƯỚC động từ 2 (就往东廊冲).',
        'Gợi ý 2: Lời khuyên ngăn khẩn thiết dùng 千万别 / 千万不要, không dùng 千万没.',
      ],
      successLine:
        'Phá vây Tây Uyển ngoạn mục! Thu được đoản đao khắc dấu phủ Tể tướng và mở ván cờ đỉnh cao ở Hồi 9 (+30 Danh vọng)!',
    },
  },
  9: {
    strokeKey: '既',
    challengeFormulaLabel: '不是 + A，而是 + B | 无论如何 + 都 / 也 + V',
    grammar: [
      {
        title: '1. Phủ định A khẳng định B: 不是…而是… (Không phải… mà là…)',
        formula: 'Chủ ngữ + 不是 + Giả thuyết sai A，而是 + Bản chất thật B',
        note: 'Vũ khí phân tích tâm lý sắc bén: 宰相从来不是真正信任你，而是把你当成棋子！',
      },
      {
        title: '2. Thành ngữ liên kết 无论如何 (Dù thế nào đi nữa)',
        formula: '无论如何，Chủ ngữ + 都 / 也 + Kết luận chắc chắn',
        note: 'Có thể dùng ở đầu câu hoặc sau chủ ngữ: 宰相无论如何都无法再狡辩了。',
      },
    ],
    grammarSamples: [
      { hanzi: '宰相从来不是真正信任你，而是把你当成随时可以丢弃的棋子。', vi: 'Tể tướng xưa nay không phải thật lòng tin cô, mà coi cô như quân cờ có thể vứt bỏ bất cứ lúc nào.' },
      { hanzi: '有了这盒亲笔铁证，宰相无论如何都无法再狡辩了。', vi: 'Có hộp chứng cứ viết tay này, Tể tướng dù thế nào đi nữa cũng không thể chối cãi nổi.' },
      { hanzi: '没想到最后救我一命的，竟然是我一直作对的李大人。', vi: 'Không ngờ người cứu ta một mạng cuối cùng lại chính là Lý đại nhân mà ta luôn đối đầu.' },
    ],
    challenge: {
      prompt:
        'Bên bàn cờ vây Thủy Các (Cảnh 2), Lý Triêu Tu muốn thức tỉnh Hồ Hồng Nhung rằng Tể tướng không hề tin cậy nàng mà chỉ lợi dụng nàng như quân cờ. Chọn câu dùng 不是…而是… đúng nhất:',
      options: [
        '宰相从来不是真正信任你，而是把你当成随时可以丢弃的棋子。',
        '宰相从来不是真正信任你，但是把你当成棋子。',
        '宰相从来没有信任你，而且而是把你当成棋子。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp phủ định — khẳng định bản chất chuẩn HSK 4 là 不是 A，而是 B.',
        'Gợi ý 2: Không ghép 不是…但是… hay viết thừa 而且而是.',
      ],
      successLine:
        'Ván cờ Thủy Các thắng trọn nhân tâm! Hồ Hồng Nhung giao hộp thư mật viết tay của Tể tướng (+30 Danh vọng)!',
    },
  },
  10: {
    strokeKey: '议',
    challengeFormulaLabel: '不仅…更… (Không chỉ… càng/hơn thế nữa…) | 一旦 + Tình huống，就 / 立刻 + Đối sách',
    grammar: [
      {
        title: '1. Tăng tiến nhấn mạnh 不仅…更… (Không chỉ… mà càng…)',
        formula: '不仅 + Ý nghĩa cấp 1，更 + Ý nghĩa sâu rộng hơn nhiều',
        note: 'Mạnh mẽ và hào sảng hơn 不仅…而且… khi phát biểu tuyên thệ hoặc động viên đồng đội.',
      },
      {
        title: '2. Giả thiết cấp bách 一旦…就 / 立刻… (Một khi… lập tức…)',
        formula: '一旦 + Biến cố bất ngờ xảy ra，就 / 立刻 + Phương án phản ứng',
        note: 'Chuyên dùng trong kế hoạch quân sự, phòng vệ và xử lý khủng hoảng ở trình độ HSK 4.',
      },
    ],
    grammarSamples: [
      { hanzi: '明日不仅关系到真相，更关系到长安百万百姓的和平！', vi: 'Ngày mai không chỉ liên quan tới chân tướng, mà còn liên quan tới hòa bình trăm vạn dân Trường An!' },
      { hanzi: '四座宫门已全部安排妥当，一旦有异动，立刻合围！', vi: 'Bốn cửa cung đã bố trí ổn thỏa, hễ có động tĩnh lạ là lập tức khép vòng vây!' },
      { hanzi: '三份副本分别藏在府衙、藏书阁和商会，绝对万无一失。', vi: 'Ba bản sao cất riêng ở Phủ nha, Tàng Thư Các và Thương hội, tuyệt đối vạn vô nhất thất.' },
    ],
    challenge: {
      prompt:
        'Trong đêm hội nghị toàn thành trước buổi sớm triều (Cảnh 1–2), Mộ Dung Sương báo cáo phương án phòng thủ bốn cửa cung: một khi tư binh có dị động thì lập tức hợp vây. Chọn câu chuẩn 一旦…立刻…:',
      options: [
        '四座宫门已经安排妥当，一旦发现私兵异动，禁卫军立刻合围！',
        '四座宫门已经安排妥当，虽然发现异动，立刻合围！',
        '四座宫门已经安排妥当，既然发现异动，才合围！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Để nêu tình huống giả định khẩn cấp "một khi xảy ra X thì lập tức làm Y", dùng 一旦…就/立刻….',
        'Gợi ý 2: 既然 dùng cho sự thật ĐÃ xảy ra, không dùng cho tình huống giả định chưa xảy ra.',
      ],
      successLine:
        'Thế trận toàn thành đã hoàn tất! Chuông canh năm điểm — bước lên Điện Hàm Nguyên luận tội quyền thần ở Hồi 11 (+30 Danh vọng)!',
    },
  },
  11: {
    strokeKey: '证',
    challengeFormulaLabel: 'Hùng biện đa tầng HSK 4: 事实面前 + Phản vấn 难道…吗 + Tăng tiến 不仅…更…',
    grammar: [
      {
        title: '1. Lập luận công đường: 在…面前 / 以…为证 (Trước… / Lấy… làm chứng)',
        formula: '在 + Sự thật/Chứng cứ + 面前，… | 以 + Vật chứng + 为证',
        note: 'Tạo sắc thái hùng biện trang nghiêm như phiên đại triều: 事实面前你还能怎么狡辩？ / 先皇后遗诏为证！',
      },
      {
        title: '2. Câu bị động xác quyết 早就 + 被 + … + 住了 (Sớm đã bị khống chế hoàn toàn)',
        formula: 'Chủ ngữ + 早就 + 被 + Tác nhân + Động từ + 住 / 了',
        note: 'Kết hợp phó từ 早就 với bổ ngữ kết quả 住 (chặt, giữ vững) để dập tắt hoàn toàn đường lui đối thủ.',
      },
    ],
    grammarSamples: [
      { hanzi: '亲笔密信、暗卫短刀全在此处，事实面前你还能怎么狡辩？', vi: 'Thư mật viết tay và đoản đao ám vệ đều ở đây, trước sự thật ngươi còn chối cãi thế nào được?' },
      { hanzi: '儿臣今日不仅为母妃申冤，更愿与父皇共守万里河山！', vi: 'Nhi thần hôm nay không chỉ minh oan cho mẫu phi, mà còn nguyện cùng Phụ hoàng giữ vạn dặm giang sơn!' },
      { hanzi: '你的私兵早就被我们全部控制住了！', vi: 'Tư binh của ngươi sớm đã bị chúng ta khống chế sạch cả rồi!' },
    ],
    challenge: {
      prompt:
        'Giữa Điện Hàm Nguyên lúc phụ tử trùng phùng (Cảnh 4), Lý Triêu Tu tuyên thệ trước Hoàng đế: "Hôm nay nhi thần không chỉ minh oan cho mẫu phi, mà còn nguyện cùng Phụ hoàng giữ vững giang sơn". Chọn câu chuẩn 不仅…更…:',
      options: [
        '儿臣今日不仅为母妃申冤，更愿与父皇共守万里河山！',
        '儿臣今日不仅为母妃申冤，反而愿与父皇共守万里河山！',
        '儿臣今日宁可为母妃申冤，也不愿共守万里河山！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Khi hai vế bổ sung tăng tiến cùng chiều tích cực, dùng 不仅…更… (hoặc 不仅…而且…).',
        'Gợi ý 2: 反而 chỉ chiều trái ngược, còn 宁可…也不… lại mang nghĩa từ chối vế hai!',
      ],
      successLine:
        'Đại điện chấn động! Tể tướng bị áp giải, Tứ Hoàng tử trùng phùng Phụ hoàng — tiến vào Đại Lễ Sắc Phong Hồi 12 (+30 Danh vọng)!',
    },
  },
  12: {
    strokeKey: '和',
    challengeFormulaLabel: 'Tổng kết chuẩn đầu ra HSK 4: 无论…只要…就… | 从…到… | 永远不会忘记',
    grammar: [
      {
        title: '1. Câu phức đa tầng HSK 4: 无论…，只要…，就一定…',
        formula: '无论 + Thử thách bất kỳ，只要 + Điều kiện cốt lõi，就一定 + Thành công',
        note: 'Kết hợp nhuần nhuyễn hai mệnh đề điều kiện bao quát và điều kiện đủ — đỉnh cao diễn đạt viết & nói HSK 4.',
      },
      {
        title: '2. Khép mở hành trình: 从…到… (Từ… đến…) & 顺利 (Thuận lợi)',
        formula: '从 + Điểm xuất phát + 到 + Đỉnh cao mới，Chủ ngữ + 永远不会忘记…',
        note: 'Gắn kết liền mạch toàn bộ chặng đường 1.200 từ HSK 1–4 và chuẩn bị bước vào thành ngữ 4 chữ HSK 5.',
      },
    ],
    grammarSamples: [
      { hanzi: '从九品录事到一品摄政，我永远不会忘记在长安街头许下的初心！', vi: 'Từ Cửu phẩm Lục sự đến Nhất phẩm Nhiếp chính, ta mãi không quên tâm nguyện nơi phố nhỏ Trường An!' },
      { hanzi: '这份平等商约一签，丝绸之路的商队就能顺顺利利通往四方了。', vi: 'Bản thương ước bình đẳng này vừa ký, thương đoàn Con đường Tơ lụa sẽ thuận lợi đi khắp bốn phương.' },
      { hanzi: '无论未来还有多少考验，只要我们同心协力，就一定能迎来盛世！', vi: 'Bất luận tương lai còn bao thử thách, chỉ cần ta đồng lòng hiệp lực, nhất định đón chào thịnh thế!' },
    ],
    challenge: {
      prompt:
        'Tổng duyệt Đại Kết Cục HSK 4 dưới pháo hoa Hồ Thái Dịch (Cảnh 4): Chọn câu phức đa tầng hoàn chỉnh nhất khẳng định dù tương lai còn bao thử thách, chỉ cần đồng lòng hiệp lực thì nhất định đón thịnh thế:',
      options: [
        '无论未来还有多少考验，只要我们同心协力，就一定能迎来盛世！',
        '无论未来还有多少考验，只有我们同心协力，就一定能迎来盛世！',
        '既然未来还有多少考验，虽然我们同心协力，就一定能迎来盛世！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp liên từ điều kiện đủ chuẩn xác là 只要…就… (còn 只有 phải đi với 才, không đi với 就).',
        'Gợi ý 2: 无论 đi với đại từ nghi vấn 多少 để bao quát mọi thử thách tương lai.',
      ],
      successLine:
        'Vinh quang Nhất Phẩm Nhiếp Chính! Hoàn tất trọn bộ 12 Hồi HSK 4 (600 từ mới · 1.200 từ tích lũy HSK 1–4) (+30 Danh vọng)!',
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

const HSK4_CAST_REACTIONS: Record<
  string,
  { hanzi: string; pinyin: string; vi: string; pose: string }
> = {
  'Lý Triêu Tu': {
    hanzi: '既然局势已经明朗，我们就按照既定计划步步为营，绝不给对手留任何破绽！',
    pinyin: 'Jìrán júshì yǐjīng mínglǎng, wǒmen jiù ànzhào jìdìng jìhuà bùbùwéiyíng, jué bù gěi duìshǒu liú rènhé pòzhàn!',
    vi: 'Đã thấy rõ cục diện rồi, ta cứ theo đúng kế hoạch tiến từng bước vững chắc, tuyệt không để đối thủ có sơ hở!',
    pose: 'Phong thái Tam phẩm Thượng thư · Điềm tĩnh định cục',
  },
  'Bùi Chiêu Ly': {
    hanzi: '所有密信与公文我都逐字核对清楚了，无论对方怎么狡辩，事实都无可辩驳。',
    pinyin: 'Suǒyǒu mìxìn yǔ gōngwén wǒ dōu zhúzì héduì qīngchu le, wúlùn duìfāng zěnme jiǎobiàn, shìshí dōu wúkěbiànbó.',
    vi: 'Toàn bộ mật thư và công văn thiếp đã đối chiếu từng chữ rõ ràng, bất luận đối phương chối cãi thế nào sự thật vẫn không thể bác bỏ.',
    pose: 'Trí tuệ sắc bén · Cầm cuộn tấu chương phân tích',
  },
  'Mộ Dung Sương': {
    hanzi: '宫门与各处要道皆已布防严密，一旦有半点异动，我立刻率禁卫军拿下！',
    pinyin: 'Gōngmén yǔ gèchù yàodào jiē yǐ bùfáng yánmì, yídàn yǒu bàndiǎn yìdòng, wǒ lìkè shuài jìnwèijūn náxià!',
    vi: 'Cửa cung cùng mọi yếu đạo đều đã bố phòng chặt chẽ, một khi có nửa phần dị động ta lập tức dẫn Cấm vệ quân tóm gọn!',
    pose: 'Áo giáp lẫm liệt · Bảo vệ hoàng cung & triều đường',
  },
  'Tô Minh Nguyệt': {
    hanzi: '京城商会与户部账目已经全部打通，只要供给稳定，任何谣言都会不攻自破。',
    pinyin: 'Jīngchéng shānghuì yǔ Hùbù zhàngmù yǐjīng quánbù dǎtōng, zhǐyào gōngjǐ wěndìng, rènhé yáoyán dōu huì bùgōngzìpò.',
    vi: 'Thương hội kinh thành và sổ sách Hộ Bộ đã nối thông hoàn toàn, chỉ cần nguồn cung ổn định mọi tin đồn sẽ tự tan vỡ.',
    pose: 'Điềm đạm sắc sảo · Điều phối thương chiến kinh thành',
  },
  'Diệp Thanh Dao': {
    hanzi: '尽管对方用毒阴险，可是我已经配好解药，绝不会让大家在朝堂之上受半点伤害。',
    pinyin: 'Jǐnguǎn duìfāng yòngdú yīnxiǎn, kěshì wǒ yǐjīng pèihǎo jiěyào, jué búhuì ràng dàjiā zài cháotáng zhīshàng shòu bàndiǎn shānghài.',
    vi: 'Mặc dù kẻ thù hạ độc thâm hiểm, nhưng thiếp đã điều chế đủ thuốc giải, tuyệt không để ai chịu nửa phần tổn hại giữa triều.',
    pose: 'Ôn nhu kiên nghị · Hòm dược Thái Y Viện sẵn sàng',
  },
  'Thẩm Thanh Loan': {
    hanzi: '内廷暗廊路线和三份证物副本我都整理妥当了，关键时刻一定派上用场！',
    pinyin: 'Nèitíng ànláng lùxiàn hé sānfèn zhèngwù fùběn wǒ dōu zhěnglǐ tuǒdang le, guānjiàn shíkè yídìng pàishàng yòngchǎng!',
    vi: 'Sơ đồ hành lang kín nội đình và ba bản sao tang vật muội đều thu xếp ổn thỏa cả rồi, lúc then chốt chắc chắn phát huy tác dụng!',
    pose: 'Nhanh trí cẩn trọng · Giữ chìa khóa đường rút lui',
  },
  'Hồ Hồng Nhung': {
    hanzi: '李尚书果然滴水不漏，但这大明宫里的棋局，不到最后一步谁能说赢？',
    pinyin: 'Lǐ Shàngshū guǒrán dīshuǐbúlòu, dàn zhè Dàmínggōng lǐ de qíjú, búdào zuìhòu yíbù shéi néng shuō yíng?',
    vi: 'Lý Thượng thư quả nhiên kín kẽ không một kẽ hở, nhưng ván cờ trong Đại Minh Cung này chưa tới nước cuối ai dám chắc thắng?',
    pose: 'Phượng bào đỏ tía · Mỉm cười đối trọng cân não',
  },
  'Tào Mạnh Linh': {
    hanzi: '这帮贪官的暗账我一眼就看穿了，无论怎么藏匿，差额都逃不过我的算盘！',
    pinyin: 'Zhè bāng tānguān de ànzhàng wǒ yìyǎn jiù kànchuān le, wúlùn zěnme cángnì, chā\'é dōu táobuguò wǒ de suànpán!',
    vi: 'Mật sổ đám tham quan này ta liếc mắt là nhìn thấu, bất luận giấu kiểu gì số chênh lệch cũng không thoát khỏi bàn tính của ta!',
    pose: 'Gảy bàn tính nhanh như chớp · Truy vết dòng tiền',
  },
  'Lâm Văn Tuân': {
    hanzi: '老臣在朝数十载，深知清正之臣难得，无论风浪多大，老夫定为你作证！',
    pinyin: 'Lǎochén zài cháo shùshí zǎi, shēnzhī qīngzhèng zhī chén nándé, wúlùn fēnglàng duō dà, lǎofū dìng wèi nǐ zuòzhèng!',
    vi: 'Lão thần ở triều mấy chục năm, hiểu rõ trung thần khó tìm, bất luận sóng gió lớn đến đâu lão phu nhất định làm chứng cho con!',
    pose: 'Lão thần uy vọng · Bảo chứng chính nghĩa giữa triều',
  },
  'Ngụy Đồng Trọng': {
    hanzi: '长安府衙与京城百姓都站在正义一边，请尚书放心秉公彻查！',
    pinyin: 'Cháng\'ān fǔyá yǔ jīngchéng bǎixìng dōu zhàn zài zhèngyì yìbiān, qǐng Shàngshū fàngxīn bǐnggōng chèchá!',
    vi: 'Phủ nha Trường An cùng bách tính kinh thành đều đứng về phía chính nghĩa, xin Thượng thư cứ yên tâm công minh điều tra!',
    pose: 'Phủ Doãn Trường An · Hậu thuẫn pháp lý vững chắc',
  },
  'Trình Vân Lăng': {
    hanzi: '西市各家商铺我都招呼好了，绝不让谣言扰乱长安的安稳日子！',
    pinyin: 'Xīshì gèjiā shāngpù wǒ dōu zhāohu hǎo le, jué búràng yáoyán rǎoluàn Cháng\'ān de ānwěn rìzi!',
    vi: 'Các cửa tiệm Tây Thị ta đều đã dặn dò ổn thỏa, tuyệt không để tin đồn làm loạn đời sống yên bình ở Trường An!',
    pose: 'Trượng nghĩa sôi nổi · Giữ nhịp ổn định phố thị',
  },
  'Trình Nhật Linh': {
    hanzi: '藏书阁里的每一卷古籍我都熟记位置，一定帮大人尽快找到关键译本！',
    pinyin: 'Cángshūgé lǐ de měi yí juàn gǔjí wǒ dōu shújì wèizhì, yídìng bāng dàrén jǐnkuài zhǎodào guānjiàn yìběn!',
    vi: 'Từng cuộn cổ thư trong Tàng Thư Các ta đều thuộc lòng vị trí, nhất định giúp đại nhân tìm ra bản dịch mấu chốt sớm nhất!',
    pose: 'Thủ thư Tàng Thư Các · Cầm đèn tra cứu cổ tịch',
  },
  'Ngụy Hồng Linh': {
    hanzi: '虽然这双生毒极为罕见，但只要我们反复对照医案，总能找到克制之法！',
    pinyin: 'Suīrán zhè shuāngshēngdú jíwéi hǎnjiàn, dàn zhǐyào wǒmen fǎnfù duìzhào yī\'àn, zǒng néng zhǎodào kèzhì zhī fǎ!',
    vi: 'Tuy Độc Song Sinh này cực kỳ hiếm gặp, nhưng chỉ cần ta đối chiếu y án nhiều lần ắt sẽ tìm ra cách khắc chế!',
    pose: 'Lang y Thái Y Viện · Kiên trì thử nghiệm dược lý',
  },
  'Trình Minh Hà': {
    hanzi: '这只檀木盒老身守了整整二十年，今日终于能亲手交还给真正的殿下了！',
    pinyin: 'Zhè zhī tánmùhé lǎoshēn shǒu le zhěngzhěng èrshí nián, jīnrì zhōngyú néng qīnshǒu jiāohuán gěi zhēnzhèng de diànxià le!',
    vi: 'Chiếc hộp đàn hương này lão thân giữ gìn tròn hai mươi năm, hôm nay cuối cùng có thể tận tay trao lại cho điện hạ thật sự!',
    pose: 'Lão phu nhân nhân từ · Bảo vệ bí mật hoàng thất',
  },
  'Lâm An Nhược': {
    hanzi: '茶已经温好了，各位大人先润润嗓子，古诗藏头谜底就快浮出水面了！',
    pinyin: 'Chá yǐjīng wēnhǎo le, gèwèi dàrén xiān rùnrun sǎngzi, gǔshī cángtóu mídǐ jiù kuài fúchū shuǐmiàn le!',
    vi: 'Trà đã ủ ấm rồi, các vị đại nhân thấm giọng trước đi, lời giải mật mã thơ cổ sắp lộ diện rồi!',
    pose: 'Nhã nhặn tinh tế · Tiếp sức nghiên cứu đêm khuya',
  },
  'Trương Phương Hà': {
    hanzi: '有我在茶楼门口顶着，那些黑衣人休想踏进后院半步！',
    pinyin: 'Yǒu wǒ zài chálóu ménkǒu dǐngzhe, nàxiē hēiyīrén xiūxiǎng tàjìn hòuyuàn bànbù!',
    vi: 'Có tiểu nhân đứng chắn trước cửa trà lâu, đám áo đen đó đừng hòng bước vào hậu viện nửa bước!',
    pose: 'Khí khái dân gian · Che chở đồng minh lúc hiểm nguy',
  },
  'Lâm Tú Anh': {
    hanzi: '放心吧大人，我跑得最快，保证把消息准时送到每条街巷！',
    pinyin: 'Fàngxīn ba dàrén, wǒ pǎo de zuì kuài, bǎozhèng bǎ xiāoxi zhǔnshí sòngdào měi tiáo jiēxiàng!',
    vi: 'Đại nhân yên tâm, cháu chạy nhanh nhất vùng, bảo đảm đưa tin đúng giờ tới từng ngõ phố!',
    pose: 'Lanh lợi nhanh nhẹn · Liên lạc viên phố thị Trường An',
  },
};

function pickSupportingSpeaker(cast: string[], leadSpeaker: string, indexOffset: number): string {
  const candidates = cast.filter((name) => !leadSpeaker.includes(name) && !name.includes(leadSpeaker));
  if (candidates.length === 0) return leadSpeaker === 'Lý Triêu Tu' ? 'Bùi Chiêu Ly' : 'Lý Triêu Tu';
  return candidates[indexOffset % candidates.length];
}

function getReactionForSpeaker(speaker: string) {
  for (const key of Object.keys(HSK4_CAST_REACTIONS)) {
    if (speaker.includes(key) || key.includes(speaker)) {
      return HSK4_CAST_REACTIONS[key];
    }
  }
  return HSK4_CAST_REACTIONS['Bùi Chiêu Ly'];
}

function buildComposedLayoutForScene(
  hoi: number,
  sceneNumber: number,
  cast: string[],
  leadSpeaker: string,
  title: string
): ComposedComicLayout {
  const [bgPrimary, bgSecondary] = HSK4_SCENE_BACKDROPS[hoi] ?? HSK4_SCENE_BACKDROPS[1];
  const variant = COMPOSED_VARIANTS[(sceneNumber - 1) % COMPOSED_VARIANTS.length];
  const leadPortrait = getHoi1SpeakerPortrait(leadSpeaker);
  const co1 = pickSupportingSpeaker(cast, leadSpeaker, 0);
  const co2 = pickSupportingSpeaker(cast, leadSpeaker, 1);

  return {
    variant,
    cells: [
      {
        imageUrl: sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
        alt: `${title} — Bối cảnh Đại Minh Cung`,
        objectPosition: '50% 45%',
        toneFilter: 'contrast(1.05) saturate(1.08)',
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

export interface Hsk4BespokeSceneConfig {
  image: string;
  panels?: Array<{
    speaker: string;
    pose: string;
    hanzi: string;
    pinyin: string;
    vi: string;
    bubbleAnchor: { left: number; top: number; maxWidth: number; tail: BubbleTailDirection };
  }>;
}

/**
 * Kho lưu tranh vẽ riêng tỷ lệ 4:3 cho HSK 4 (khi bạn gửi ảnh từng Hồi sẽ gắn trực tiếp vào đây để hiển thị full-page art).
 */
export const HSK4_BESPOKE_SCENES: Record<number, Record<number, Hsk4BespokeSceneConfig>> = {
  1: {
    1: {
      image: '/assets/aistudio/H_i_1_C_nh_1_0da319a3.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Sảnh Hồng Lô Tự trang nghiêm, khoác triều phục Tam phẩm tím sẫm chắp tay đón tiếp sứ đoàn cùng Lâm Văn Tuân và Bùi Chiêu Ly',
          hanzi: '既然贵使远道而来参加国宴，就请按大唐礼制互相尊重！',
          pinyin: 'Jìrán guìshǐ yuǎndào érlái cānjiā guóyàn, jiù qǐng àn Dàtáng lǐzhì hùxiāng zūnzhòng!',
          vi: 'Đã là quý sứ đường xa tới dự Quốc yến, vậy xin theo lễ chế Đại Đường tôn trọng lẫn nhau!',
          bubbleAnchor: { left: 42, top: 8, maxWidth: 32, tail: 'left' },
        },
        {
          speaker: 'Phó Sứ Ngoại Bang',
          pose: 'Khung dưới trái · Ngồi khoanh tay nhếch mép kiêu ngạo gõ tay về phía bàn trà, cố tình thử thách thái độ quan Đại Đường',
          hanzi: '大唐的规矩未免太多了，难道连商量条件都要先讲半天礼貌吗？',
          pinyin: 'Dàtáng de guīju wèimiǎn tài duō le, nándào lián shāngliang tiáojiàn dōu yào xiān jiǎng bàntiān lǐmào ma?',
          vi: 'Quy củ Đại Đường chẳng phải hơi rườm rà quá sao, chẳng lẽ ngay cả bàn điều kiện cũng phải nói lễ nghi cả buổi ư?',
          bubbleAnchor: { left: 23, top: 53, maxWidth: 25, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Giữ nụ cười ngoại giao điềm tĩnh, khẽ cúi lễ ung dung giữa nắng sớm xuyên qua khung cửa gỗ',
          hanzi: '礼貌是正式交流的基础，只有互相尊重，两国才能留下好印象。',
          pinyin: 'Lǐmào shì zhèngshì jiāoliú de jīchǔ, zhǐyǒu hùxiāng zūnzhòng, liǎngguó cái néng liúxià hǎo yìnxiàng.',
          vi: 'Lễ phép là nền tảng của giao lưu chính thức, chỉ có tôn trọng lẫn nhau thì hai nước mới lưu lại ấn tượng tốt.',
          bubbleAnchor: { left: 52, top: 80, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_1_C_nh_2_80b70c40.webp',
      panels: [
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên trái · Vận lễ phục gấm đỏ tía thêu phượng Tây Vực viền lông chồn bước qua cửa son Hồng Lô Tự, tay nâng chén ngọc mỉm cười sắc sảo',
          hanzi: '李尚书别来无恙？我这次不仅代表使团，还带来了西域的新提案！',
          pinyin: 'Lǐ Shàngshū biélái wúyàng? Wǒ zhè cì bùjǐn dàibiǎo shǐtuán, hái dàilái le Xīyù de xīn tí\'àn!',
          vi: 'Lý Thượng thư vẫn bình an chứ? Lần này ta không chỉ đại diện sứ đoàn mà còn mang tới đề nghị mới của Tây Vực!',
          bubbleAnchor: { left: 6, top: 36, maxWidth: 41, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Đứng cạnh Lý Triêu Tu và Lâm Văn Tuân, ánh mắt lập tức cảnh giác cao độ trước thân phận mới của Hồ Hồng Nhung',
          hanzi: '小心！她借着外交顾问的身份进京，态度客气背后肯定别有目的！',
          pinyin: 'Xiǎoxīn! Tā jièzhe wàijiāo gùwèn de shēnfèn jìnjīng, tàidù kèqi bèihòu kěndìng bié yǒu mùdì!',
          vi: 'Cẩn thận! Ả mượn thân phận cố vấn ngoại giao vào kinh, đằng sau thái độ khách sáo chắc chắn có mưu đồ khác!',
          bubbleAnchor: { left: 52, top: 36, maxWidth: 40, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Đối mặt bình thản bên án tiệc khi Hồ Hồng Nhung nâng chén khiêu chiến giữa sảnh đèn lồng',
          hanzi: '既然胡顾问以正式代表身份来访，本官自然按国礼相待，请坐吧！',
          pinyin: 'Jìrán Hú gùwèn yǐ zhèngshì dàibiǎo shēnfèn láifǎng, běnguān zìrán àn guólǐ xiāngdài, qǐngzuò ba!',
          vi: 'Đã là Hồ cố vấn tới thăm với thân phận đại diện chính thức, bản quan đương nhiên tiếp đãi theo quốc lễ, mời ngồi!',
          bubbleAnchor: { left: 38, top: 53, maxWidth: 29, tail: 'right' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_1_C_nh_3_75850c18.webp',
      panels: [
        {
          speaker: 'Phó Sứ Ngoại Bang',
          pose: 'Khung trên trái · Trải rộng cuộn điều ước thương mại đóng dấu sáp vàng lên án gỗ trước mặt Lý Triêu Tu và Bùi Chiêu Ly',
          hanzi: '只要大唐答应免除关口关税并开放户部查账，西域立刻签下和平协议！',
          pinyin: 'Zhǐyào Dàtáng dāying miǎnchú guānkǒu guānshuì bìng kāifàng Hùbù cházhàng, Xīyù lìkè qiānxià hépíng xiéyì!',
          vi: 'Chỉ cần Đại Đường đồng ý miễn thuế cửa ải và mở quyền kiểm tra sổ sách Hộ Bộ, Tây Vực lập tức ký hiệp ước hòa bình!',
          bubbleAnchor: { left: 6, top: 37, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên phải · Nhíu mày chỉ thẳng ngón tay vào dòng điều khoản ẩn gài bẫy trong cuộn điều ước',
          hanzi: '这几行小字太刁钻了！表面讲互利，实际全在占大唐商路的便宜！',
          pinyin: 'Zhè jǐ háng xiǎozì tài diāozuān le! Biǎomiàn jiǎng hùlì, shíjì quán zài zhàn Dàtáng shānglù de piányi!',
          vi: 'Mấy dòng chữ nhỏ này xảo quyệt quá! Bề ngoài nói đôi bên cùng có lợi, thực tế toàn chiếm lợi từ thương lộ Đại Đường!',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 25, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Trao ánh mắt cảnh báo sắc bén cho Lý Triêu Tu dưới sự quan sát lạnh lùng của Hồ Hồng Nhung sau cánh quạt',
          hanzi: '这份条约不仅损害关税，而且暗中打听户部银库虚实！',
          pinyin: 'Zhè fèn tiáoyuē bùjǐn sǔnhài guānshuì, érqiě ànzhōng dǎting Hùbù yínkù xūshí!',
          vi: 'Bản điều ước này không chỉ gây hại thuế quan mà còn ngầm dò la thực hư ngân khố Hộ Bộ!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 41, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_1_C_nh_4_ed935057.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Ung dung thu cuộn điều ước lại giữa ánh nắng chiều, giữ vững lễ nghi và thế chủ động trước sứ đoàn',
          hanzi: '交流贵在诚意，既然双方都希望长久友好，我们就把条款细细商量清楚！',
          pinyin: 'Jiāoliú guì zài chéngyì, jìrán shuāngfāng dōu xīwàng chángjiǔ yǒuhǎo, wǒmen jiù bǎ tiáokuǎn xìxì shāngliang qīngchu!',
          vi: 'Giao lưu quý ở thành ý, đã là hai bên đều mong hữu hảo lâu dài thì ta cứ bàn thật kỹ từng điều khoản!',
          bubbleAnchor: { left: 42, top: 8, maxWidth: 31, tail: 'left' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung dưới trái · Cùng Phủ Doãn Ngụy Đồng Trọng gật gù tán thưởng bản lĩnh ngoại giao bình tĩnh của Lý Triêu Tu',
          hanzi: '不卑不亢、冷静从容，既守住了国体又争取了调查时间，好样的！',
          pinyin: 'Bùbēi bùkàng, lěngjìng cóngróng, jì shǒuzhù le guótǐ yòu zhēngqǔ le diàochá shíjiān, hǎoyàng de!',
          vi: 'Không tự ti cũng chẳng kiêu ngạo, điềm tĩnh ung dung, vừa giữ được quốc thể vừa kéo thêm thời gian điều tra, rất khá!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung dưới phải · Khẽ hạ quạt lụa ánh mắt sâu thẳm bên cạnh Phó sứ đang sững sờ vì màn ứng đối mềm mà cứng',
          hanzi: '看来这位新任李尚书比在西域时更加冷静难缠，我们得走下一步棋了。',
          pinyin: 'Kànlái zhè wèi xīnrèn Lǐ Shàngshū bǐ zài Xīyù shí gèngjiā lěngjìng nánchán, wǒmen děi zǒu xià yí bù qí le.',
          vi: 'Xem ra vị Lý Thượng thư tân nhiệm này còn điềm tĩnh khó đối phó hơn hồi ở Tây Vực, ta phải đi nước cờ tiếp theo thôi.',
          bubbleAnchor: { left: 53, top: 80, maxWidth: 39, tail: 'right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_1_C_nh_5_b6a1bd65.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái & phải · Sảnh tiệc vừa vãn khách, cúi nhặt chiếc trâm bạc lấp lánh dưới gầm bàn sứ giả và soi kỹ dưới ánh nến',
          hanzi: '使团才刚进京，怎么会对户部机密库的编号这么熟悉？',
          pinyin: 'Shǐtuán cái gāng jìnjīng, zěnme huì duì Hùbù jīmìkù de biānhào zhème shúxi?',
          vi: 'Sứ đoàn mới vừa vào kinh, sao lại rành mã số kho cơ mật Hộ Bộ đến thế?',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 33, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Nghiêng người bên ánh nến quan sát hoa văn mật mã khắc trên thân trâm bạc, sắc mặt trở nên nghiêm trọng',
          hanzi: '这枚银簪上的暗记只有户部内部官员才认识，朝中果然有内应！',
          pinyin: 'Zhè méi yínzān shang de ànjì zhǐyǒu Hùbù nèibù guānyuán cái rènshi, cháozhōng guǒrán yǒu nèiyìng!',
          vi: 'Ký hiệu ngầm trên chiếc trâm bạc này chỉ quan nội bộ Hộ Bộ mới biết, trong triều quả nhiên có nội ứng!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Khẽ giật mình lo lắng khi thấy ký hiệu kho mật Hộ Bộ xuất hiện ngay sau tiệc đón sứ',
          hanzi: '如果内奸已经把户部账目透给使团，明天长安城里一定会出大事！',
          pinyin: 'Rúguǒ nèijiān yǐjīng bǎ Hùbù zhàngmù tòu gěi shǐtuán, míngtiān Cháng\'ān chéng lǐ yídìng huì chū dàshì!',
          vi: 'Nếu nội gián đã tiết lộ sổ sách Hộ Bộ cho sứ đoàn, ngày mai trong thành Trường An nhất định sẽ xảy ra chuyện lớn!',
          bubbleAnchor: { left: 54, top: 80, maxWidth: 39, tail: 'right' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_1_C_nh_6_49199ee4.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Toàn cảnh Hộ Bộ uy nghiêm dưới vầng trăng khuyết lạnh lẽo, đèn lồng đỏ hắt sáng khắp hành lang đêm',
          hanzi: '夜色已深，户部灯火却还亮着，看来这场暗战今晚就要开始了！',
          pinyin: 'Yèsè yǐ shēn, Hùbù dēnghuǒ què hái liàngzhe, kànlái zhè chǎng ànzhàn jīnwǎn jiù yào kāishǐ le!',
          vi: 'Đêm đã khuya mà đèn đuốc Hộ Bộ vẫn sáng trưng, xem ra cuộc ám chiến này tối nay sẽ khai màn rồi!',
          bubbleAnchor: { left: 5, top: 8, maxWidth: 37, tail: 'bottom-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới trái · Vội vã cầm mật báo cùng Tào Mạnh Linh ôm chồng sổ dày chạy lên bậc thềm báo tin khẩn cho Lý Triêu Tu',
          hanzi: '西市今晚突然有人疯狂收购官银和丝绸，商战已经打响了！',
          pinyin: 'Xīshì jīnwǎn tūrán yǒu rén fēngkuáng shōugòu guānyín hé sīchóu, shāngzhàn yǐjīng dǎxiǎng le!',
          vi: 'Tây Thị tối nay đột nhiên có kẻ điên cuồng thu gom bạc công và tơ lụa, thương chiến đã nổ ra rồi!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Tào Mạnh Linh',
          pose: 'Khung dưới phải · Chợ đêm Tây Thị náo loạn dưới ánh đèn lồng, thương nhân tấp nập khiêng rương lụa và đếm thỏi bạc trắng',
          hanzi: '所有钱庄的银票流水我都带齐了，大人，我们立刻查清幕后资金！',
          pinyin: 'Suǒyǒu qiánzhuāng de yínpiào liúshuǐ wǒ dōu dàiqí le, dàrén, wǒmen lìkè cháqīng mùhòu zījīn!',
          vi: 'Toàn bộ sổ dòng tiền ngân phiếu các tiền trang hạ quan đã mang đủ, đại nhân, ta lập tức truy rõ nguồn vốn phía sau!',
          bubbleAnchor: { left: 52, top: 53, maxWidth: 40, tail: 'bottom-right' },
        },
      ],
    },
  },
  3: {
    1: {
      image: '/assets/aistudio/H_i_3_C_nh_1_2ee52e31.webp',
      panels: [
        {
          speaker: 'Ngụy Hồng Linh',
          pose: 'Khung cửa tròn trái & cuộn tranh ngân châm · Cùng Diệp Thanh Dao thử ngân châm vào chén rượu đêm khuya tại Thái Y Viện, ngân châm vẫn sáng bóng không hóa đen',
          hanzi: '尽管银针没有变黑，可是这两种药材合在一起毒性极强！',
          pinyin: 'Jǐnguǎn yínzhēn méiyǒu biànhēi, kěshì zhè liǎng zhǒng yàocái hé zài yìqǐ dúxìng jíqiáng!',
          vi: 'Mặc dù ngân châm không hóa đen, nhưng hai vị dược liệu này gộp lại thì độc tính cực mạnh!',
          bubbleAnchor: { left: 10, top: 10, maxWidth: 39, tail: 'bottom-right' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung cửa tròn trái · Tập trung nhỏ từng giọt dược dịch vào chén sứ kiểm tra cơ chế kỳ độc không màu không mùi',
          hanzi: '我仔细查了原因，这种奇毒无色无味，普通验毒方法根本查不出来！',
          pinyin: 'Wǒ zǐxì chá le yuányīn, zhè zhǒng qídú wúsè wúwèi, pǔtōng yàndú fāngfǎ gēnběn chábuchūlái!',
          vi: 'Thiếp đã tra kỹ nguyên nhân, loại kỳ độc này không màu không mùi, cách thử độc thông thường căn bản không phát hiện nổi!',
          bubbleAnchor: { left: 10, top: 79, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Khoác triều phục tím đứng cạnh Ngụy Hồng Linh và Diệp Thanh Dao kiểm tra hai lọ mẫu dược dưới ánh nến',
          hanzi: '御酒坊里的酒马上就要端上国宴了，我们必须尽快找出破解的方法！',
          pinyin: 'Yùjiǔfāng lǐ de jiǔ mǎshàng jiù yào duānshàng guóyàn le, wǒmen bìxū jǐnkuài zhǎochū pòjiě de fāngfǎ!',
          vi: 'Rượu trong Ngự Tửu Phường sắp được dâng lên Quốc yến rồi, ta phải nhanh chóng tìm ra cách hóa giải!',
          bubbleAnchor: { left: 56, top: 79, maxWidth: 38, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_3_C_nh_2_87c26247.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Hai khung trên & vòng tròn trung tâm · Rót riêng trà xanh và rượu vàng lên cánh hoa trắng đều vô hại, nhưng đổ chung lập tức khiến cánh hoa héo tím bốc khói',
          hanzi: '茶和酒分开看都没问题，一旦同时饮用，半个时辰就会发作！',
          pinyin: 'Chá hé jiǔ fēnkāi kàn dōu méi wèntí, yídàn tóngshí yǐnyòng, bàn gè shíchén jiù huì fāzuò!',
          vi: 'Trà và rượu nhìn riêng đều không có vấn đề, một khi uống cùng lúc thì nửa canh giờ sẽ phát tác!',
          bubbleAnchor: { left: 60, top: 78, maxWidth: 34, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới giữa · Sửng sốt nhìn bát cánh hoa hóa tím đen ngay trước mắt giữa phòng thí nghiệm Thái Y Viện',
          hanzi: '居然把剧毒藏在茶与酒的组合里，难怪宫里所有验毒官都没发现！',
          pinyin: 'Jūrán bǎ jùdú cáng zài chá yǔ jiǔ de zǔhé lǐ, nánguài gōnglǐ suǒyǒu yàndúguān dōu méi fāxiàn!',
          vi: 'Lại giấu kịch độc trong sự kết hợp giữa trà và rượu, thảo nào toàn bộ quan thử độc trong cung đều không phát hiện!',
          bubbleAnchor: { left: 51, top: 7, maxWidth: 30, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Biến sắc trầm trọng khi nhận ra âm mưu tinh vi nhắm thẳng vào yến tiệc Hoàng cung',
          hanzi: '太危险了！如果不提前换掉御酒，国宴上定会酿成大祸！',
          pinyin: 'Tài wēixiǎn le! Rúguǒ bù tíqián huàndiào yùjiǔ, guóyàn shàng dìng huì niàngchéng dàhuò!',
          vi: 'Quá nguy hiểm! Nếu không đổi ngự tửu từ trước, trên Quốc yến nhất định sẽ gây ra đại họa!',
          bubbleAnchor: { left: 6, top: 78, maxWidth: 34, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_3_C_nh_3_18465210.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung hình quạt trên trái · Ngồi bên bếp than quạt lửa sắc thuốc thâu đêm phụ giúp Diệp Thanh Dao điều chế thuốc giải',
          hanzi: '炉火我一直帮你仔细盯着，可你已经熬了一整夜，身体撑得住吗？',
          pinyin: 'Lúhuǒ wǒ yìzhí bāng nǐ zǐxì dīngzhe, kě nǐ yǐjīng áo le yì zhěngyè, shēntǐ chēngdezhù ma?',
          vi: 'Lửa lò muội vẫn luôn canh kỹ giúp tỷ, nhưng tỷ đã thức trắng cả đêm rồi, sức khỏe chịu nổi không?',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 28, tail: 'top-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Ba khung xéo trên phải & khung dưới · Miệt mài giã thuốc, lau mồ hôi thử hết phương này tới phương khác tới rạng sáng',
          hanzi: '即使试验再困难，我也绝不会在国宴前放弃！',
          pinyin: 'Jíshǐ shìyàn zài kùnnan, wǒ yě jué búhuì zài guóyàn qián fàngqì!',
          vi: 'Cho dù thử nghiệm có khó khăn đến đâu, thiếp cũng tuyệt đối không bỏ cuộc trước Quốc yến!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 36, tail: 'top-left' },
        },
        {
          speaker: 'Ngụy Hồng Linh',
          pose: 'Khung dưới phải · Rạng sáng ánh nắng chiếu qua song cửa, mỉm cười xúc động cùng Thẩm Thanh Loan khi nhỏ thuốc giải khiến cánh hoa tím nở trắng rạng rỡ',
          hanzi: '成功了！紫花重新绽放成洁白莲花，这服解药的效果真是太惊人了！',
          pinyin: 'Chénggōng le! Zǐhuā chóngxīn zhànfàng chéng jiébái liánhuā, zhè fú jiěyào de xiàoguǒ zhēnshì tài jīngrén le!',
          vi: 'Thành công rồi! Cánh hoa tím nở bừng trở lại thành sen trắng tinh khiết, hiệu quả thang thuốc giải này thật đáng kinh ngạc!',
          bubbleAnchor: { left: 58, top: 79, maxWidth: 36, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_3_C_nh_5_039a678a.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dọc trái · Khoác chiến giáp đỏ đặt tay lên chuôi kiếm cảnh giới dọc hành lang hầm đá Ngự Tửu Phường rực ánh đuốc',
          hanzi: '地窖通道我已仔细把守，周围绝无闲杂人等，你们放心查验！',
          pinyin: 'Dìjiào tōngdào wǒ yǐ zǐxì bǎshǒu, zhōuwéi juéwú xiánzá rénděng, nǐmen fàngxīn cháyàn!',
          vi: 'Lối vào hầm rượu ta đã canh gác kỹ lưỡng, xung quanh tuyệt không có người ngoài, hai vị cứ yên tâm kiểm tra!',
          bubbleAnchor: { left: 12, top: 8, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên phải · Dưới ánh đèn lồng của Lý Triêu Tu, khẽ chạm ngón tay phát hiện dấu sáp niêm phong đỏ trên miệng vò rượu đã bị động tới',
          hanzi: '这几坛专供御案和使节的酒，蜡封果然被人动过手脚！',
          pinyin: 'Zhè jǐ tán zhuāngōng yù\'àn hé shǐjié de jiǔ, làfēng guǒrán bèi rén dòngguò shǒujiǎo!',
          vi: 'Mấy vò rượu dành riêng cho ngự án và sứ tiết này, niêm phong sáp quả nhiên đã bị kẻ khác động tay chân!',
          bubbleAnchor: { left: 52, top: 36, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cùng Thẩm Thanh Loan lặng lẽ tráo những vò rượu dính độc bằng vò rượu bình an dưới ánh đuốc hầm sâu',
          hanzi: '我们悄悄把问题酒坛换掉，别打草惊蛇，等幕后黑手自己现身！',
          pinyin: 'Wǒmen qiāoqiāo bǎ wèntí jiǔtán huàndiào, bié dǎcǎojīngshé, děng mùhòu hēishǒu zìjǐ xiànshēn!',
          vi: 'Ta lặng lẽ đổi những vò rượu có vấn đề đi, đừng đánh rắn động cỏ, đợi kẻ chủ mưu tự lộ diện!',
          bubbleAnchor: { left: 48, top: 79, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_3_C_nh_6_b92cacca.webp',
      panels: [
        {
          speaker: 'Ngụy Hồng Linh',
          pose: 'Khung trên trái & cuộn mật thư · Cạy đáy giả chiếc hộp thảo dược tiến cung, kinh ngạc phát hiện phong mật thư viết mật tự Tây Vực',
          hanzi: '药箱夹层里竟然藏着一封密信，上面写满了西域密字！',
          pinyin: 'Yàoxiāng jiācéng lǐ jìngrán cángzhe yì fēng mìxìn, shàngmiàn xiěmǎn le Xīyù mìzì!',
          vi: 'Trong ngăn kẹp đáy hộp thuốc lại giấu một phong mật thư, bên trên viết đầy mật tự Tây Vực!',
          bubbleAnchor: { left: 6, top: 46, maxWidth: 30, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Cầm tờ mật thư đọc dưới ánh đèn bàn, ánh mắt sắc lạnh khi nhìn thấu âm mưu châm ngòi chiến tranh biên giới',
          hanzi: '好毒的计谋！他们想借国宴中毒嫁祸大唐，挑起边关战火！',
          pinyin: 'Hǎo dú de jìmóu! Tāmen xiǎng jiè guóyàn zhòngdú jiàhuò Dàtáng, tiǎoqǐ biānguān zhànhuǒ!',
          vi: 'Mưu kế thật thâm độc! Bọn chúng muốn mượn vụ trúng độc Quốc yến đổ vạ cho Đại Đường, châm ngòi chiến hỏa biên cương!',
          bubbleAnchor: { left: 6, top: 78, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Ghé sát bên Bùi Chiêu Ly siết chặt tay lên mặt bàn khi bóng kỵ binh biên ải hiện lên đầy uy hiếp phía sau',
          hanzi: '尽管密字极难破译，可是只要去藏书阁查古译本，我们一定能查清真相！',
          pinyin: 'Jǐnguǎn mìzì jínán pòyì, kěshì zhǐyào qù Cángshūgé chá gǔ yìběn, wǒmen yídìng néng cháqīng zhēnxiàng!',
          vi: 'Mặc dù mật tự cực khó giải mã, nhưng chỉ cần tới Tàng Thư Các tra bản dịch cổ, ta nhất định sẽ làm rõ chân tướng!',
          bubbleAnchor: { left: 62, top: 78, maxWidth: 32, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_3_C_nh_6_ef6bc04e.webp',
      panels: [
        {
          speaker: 'Trình Nhật Linh',
          pose: 'Khung chính giữa · Thủ thư áo xanh cầm đèn lồng mở rộng cánh cửa son chạm rồng vàng của Tàng Thư Các đón Lý Triêu Tu và Bùi Chiêu Ly giữa đêm trăng',
          hanzi: '请随我进藏书阁，三楼藏着最全的西域古译卷！',
          pinyin: 'Qǐng suí wǒ jìn Cángshūgé, sānlóu cángzhe zuì quán de Xīyù gǔ yìjuàn!',
          vi: 'Mời theo hạ quan vào Tàng Thư Các, tầng ba lưu giữ bộ dịch cổ Tây Vực đầy đủ nhất!',
          bubbleAnchor: { left: 6, top: 32, maxWidth: 24, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung chính & khung tròn dưới phải · Hai tay nâng chìa khóa ngọc bích cùng phong mật thư bước qua ngưỡng cửa hoàng cung chạy đua với thời gian',
          hanzi: '即使通宵不睡，也要在国宴前把密信解开！',
          pinyin: 'Jíshǐ tōngxiāo bú shuì, yě yào zài guóyàn qián bǎ mìxìn jiěkāi!',
          vi: 'Cho dù thức trắng suốt đêm, cũng nhất định phải giải mã mật thư trước giờ Quốc yến!',
          bubbleAnchor: { left: 71, top: 26, maxWidth: 23, tail: 'bottom-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung tròn dưới trái · Ánh mắt sắc sảo dưới ánh nến đêm, tự tin bước vào Tàng Thư Các mở màn cuộc giải mã ở Hồi 4',
          hanzi: '只要在藏书阁找到西域古译本，明早就能把整封密信彻底破译！',
          pinyin: 'Zhǐyào zài Cángshūgé zhǎodào Xīyù gǔ yìběn, míngzǎo jiù néng bǎ zhěng fēng mìxìn chèdǐ pòyì!',
          vi: 'Chỉ cần tìm được bản dịch cổ Tây Vực trong Tàng Thư Các, sáng mai sẽ giải mã triệt để toàn bộ mật thư!',
          bubbleAnchor: { left: 36, top: 73, maxWidth: 28, tail: 'left' },
        },
      ],
    },
  },
  4: {
    1: {
      image: '/assets/aistudio/H_i_4_C_nh_1_68b88757.webp',
      panels: [
        {
          speaker: 'Trình Nhật Linh',
          pose: 'Khung dưới phải · Cầm đèn lồng dẫn Lý Triêu Tu và Bùi Chiêu Ly bước lên cầu thang gỗ giữa Tàng Thư Các ba tầng rực ánh đèn',
          hanzi: '这层古籍非常珍贵，平时连尚书大人都很少进来查阅！',
          pinyin: 'Zhè céng gǔjí fēicháng zhēnguì, píngshí lián Shàngshū dàrén dōu hěnshǎo jìnlái cháyuè!',
          vi: 'Tầng cổ thư này vô cùng quý giá, ngày thường ngay cả Thượng thư đại nhân cũng hiếm khi vào tra cứu!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Bước theo ánh đèn hướng lên tầng ba cổ thư, ánh mắt chăm chú quan sát các giá sách bang giao Tây Vực',
          hanzi: '这次线索事关国宴安危，我们必须仔细查阅西域邦交记录！',
          pinyin: 'Zhè cì xiànsuǒ shìguān guóyàn ānwēi, wǒmen bìxū zǐxì cháyuè Xīyù bāngjiāo jìlù!',
          vi: 'Manh mối lần này liên quan đến an nguy Quốc yến, chúng ta phải tra cứu thật kỹ hồ sơ bang giao Tây Vực!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 38, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải & khung bát giác trên phải · Chỉ hướng lên ngăn cổ thư đặt cuộn thơ gấm và ngọc trấn giấy hình rồng',
          hanzi: '看那架上的旧诗卷和玉镇纸，里面一定藏着破解密信的秘密！',
          pinyin: 'Kàn nà jià shàng de jiù shījuàn hé yù zhènzhǐ, lǐmiàn yídìng cángzhe pòjiě mìxìn de mìmì!',
          vi: 'Nhìn cuộn thơ cổ và ngọc trấn giấy trên giá kia kìa, bên trong nhất định cất giấu bí mật giải mã mật thư!',
          bubbleAnchor: { left: 52, top: 79, maxWidth: 41, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_4_C_nh_2_6b2df2e9.webp',
      panels: [
        {
          speaker: 'Lâm An Nhược',
          pose: 'Khung trên trái · Dưới ánh trăng ngoài song cửa, bưng ấm trà nóng rót ra chén đặt bên án sách cho Lý Triêu Tu và Bùi Chiêu Ly',
          hanzi: '两位先喝口热茶休息一下吧，这封密信连老学者都翻译不出来呢。',
          pinyin: 'Liǎngwèi xiān hē kǒu rèchá xiūxi yíxià ba, zhè fēng mìxìn lián lǎo xuézhě dōu fānyì bù chūlái ne.',
          vi: 'Hai vị uống ngụm trà nóng nghỉ chút đã, bức mật thư này ngay cả lão học giả cũng không dịch nổi đâu.',
          bubbleAnchor: { left: 6, top: 36, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Cau mày chống trán gõ nhẹ lên hàng thẻ chữ gỗ xếp kín mặt bàn sau khi thử dịch theo lối thông thường',
          hanzi: '按普通译法不但没解开，反而越译越糊涂，一定另有暗号！',
          pinyin: 'Àn pǔtōng yìfǎ búdàn méi jiěkāi, fǎn\'ér yuè yì yuè hútu, yídìng lìng yǒu ànhào!',
          vi: 'Theo cách dịch thông thường không những không giải ra, trái lại càng dịch càng rối, ắt có mật mã khác!',
          bubbleAnchor: { left: 12, top: 79, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Chống cằm trầm ngâm nhìn dãy thẻ gỗ xếp đối xứng, ánh mắt chợt lóe tia linh cảm về bài thơ cổ',
          hanzi: '别急，我刚才排字牌时忽然想起一首旧诗，让我再耐心对照一遍！',
          pinyin: 'Bié jí, wǒ gāngcái pái zìpái shí hūrán xiǎngqǐ yì shǒu jiùshī, ràng wǒ zài nàixīn duìzhào yíbiàn!',
          vi: 'Đừng vội, lúc nãy xếp thẻ chữ thiếp chợt nhớ tới một bài thơ cũ, để thiếp kiên nhẫn đối chiếu lại một lượt!',
          bubbleAnchor: { left: 53, top: 79, maxWidth: 38, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_4_C_nh_3_1f10ff04.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái & vòng tròn trung tâm · Bừng sáng trí tuệ khi áp tập thơ lụa cổ cạnh mật thư, ánh sáng vàng nối chữ đầu từng dòng thành câu',
          hanzi: '解开了！原来每一行第一个字连起来，才是真正的密令！',
          pinyin: 'Jiěkāi le! Yuánlái měi yì háng dì-yī gè zì lián qǐlái, cái shì zhēnzhèng de mìlìng!',
          vi: 'Giải ra rồi! Hóa ra chữ đầu tiên mỗi dòng nối lại với nhau mới là mật lệnh thật sự!',
          bubbleAnchor: { left: 6, top: 44, maxWidth: 30, tail: 'top-left' },
        },
        {
          speaker: 'Trình Nhật Linh',
          pose: 'Khung trên phải · Chống tay lên bàn kinh ngạc nhìn dòng chữ ẩn hiện ra dưới ánh sáng đối chiếu từ tập thơ cổ',
          hanzi: '竟然是二十年前先皇后流传的藏头诗暗号，裴姑娘真是太聪明了！',
          pinyin: 'Jìngrán shì èrshí nián qián xiānhuánghòu liúchuán de cángtóushī ànhào, Péi gūniang zhēn shì tài cōngming le!',
          vi: 'Hóa ra là mật hiệu thơ tàng đầu lưu truyền từ Cố Hoàng hậu hai mươi năm trước, Bùi cô nương thật quá thông minh!',
          bubbleAnchor: { left: 65, top: 44, maxWidth: 29, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Cầm bút lông mài mực chép gấp từng chữ mật lệnh dưới sự chỉ dẫn của Bùi Chiêu Ly bên cạnh Trình Nhật Linh và Lâm An Nhược',
          hanzi: '我立刻逐字记录下来，把这封密令的真相一字不差地译出来！',
          pinyin: 'Wǒ lìkè zhúzì jìlù xiàlái, bǎ zhè fēng mìlìng de zhēnxiàng yízì bùchā de yì chūlái!',
          vi: 'Ta lập tức ghi chép từng chữ lại, dịch trọn vẹn chân tướng mật lệnh này không sai một chữ!',
          bubbleAnchor: { left: 26, top: 79, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_4_C_nh_4_2eb1e9be.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên trái · Cầm bản dịch mật thư đọc bằng sắc mặt trầm trọng bên cạnh Bùi Chiêu Ly và Lý Triêu Tu chống tay giận dữ',
          hanzi: '他们连先皇后的旧暗号都敢盗用，野心实在太大了！',
          pinyin: 'Tāmen lián xiānhuánghòu de jiù ànhào dōu gǎn dàoyòng, yěxīn shízài tài dà le!',
          vi: 'Chúng ngay cả mật hiệu cũ của Cố Hoàng hậu cũng dám đánh cắp dùng, dã tâm thật quá lớn!',
          bubbleAnchor: { left: 6, top: 50, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Hình dung âm mưu quyền thần bắt tay Phó sứ ngoại bang trên tấm bản đồ rách và hổ phù vàng trong làn khói tối',
          hanzi: '权臣勾结外邦副使，竟想借国宴逼迫朝廷割让商路、夺取虎符兵权！',
          pinyin: 'Quánchén gōujié wàibāng fùshǐ, jìng xiǎng jiè guóyàn bīpò cháotíng gēràng shānglù, duóqǔ hǔfú bīngquán!',
          vi: 'Quyền thần câu kết Phó sứ ngoại bang, lại dám mượn Quốc yến ép triều đình nhượng thương lộ và đoạt binh quyền hổ phù!',
          bubbleAnchor: { left: 55, top: 7, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Cận cảnh ánh mắt rực lửa kiên định khi lão quan Lâm Văn Tuân đặt tay lên vai động viên',
          hanzi: '我怀疑幕后主使早已布好杀局，但这一次，我们绝不让他们得逞！',
          pinyin: 'Wǒ huáiyí mùhòu zhǔshǐ zǎoyǐ bùhǎo shājú, dàn zhè yí cì, wǒmen jué bù ràng tāmen déchěng!',
          vi: 'Ta nghi kẻ chủ mưu phía sau đã giăng sẵn sát cục, nhưng lần này ta tuyệt đối không để chúng toại nguyện!',
          bubbleAnchor: { left: 6, top: 73, maxWidth: 31, tail: 'right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_4_C_nh_5_9cc857a3.webp',
      panels: [
        {
          speaker: 'Lâm An Nhược',
          pose: 'Khung trên trái · Vô tình chạm vào gáy tập cổ thư rỗng làm rơi ra bức họa nhỏ vẽ chiếc Ngọc Bội Mây Rồng trọn vẹn',
          hanzi: '咦？书脊夹层里怎么掉出一张旧画，上面画着一块龙云玉佩！',
          pinyin: 'Yí? Shūjǐ jiācéng lǐ zěnme diàochū yì zhāng jiùhuà, shàngmiàn huàzhe yí kuài lóngyún yùpèi!',
          vi: 'Ủa? Trong lớp kẹp gáy sách sao rơi ra một bức họa cổ, trên đó vẽ miếng Ngọc Bội Mây Rồng kìa!',
          bubbleAnchor: { left: 6, top: 34, maxWidth: 28, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Vòng tròn trung tâm & khung dưới · Đặt nửa mảnh Ngọc Bội bên mình cạnh bức họa cổ — hoa văn rồng mây khớp khít hoàn hảo',
          hanzi: '这块完整的龙云玉佩……怎么跟我身上戴的这一半一模一样？',
          pinyin: 'Zhè kuài wánzhěng de lóngyún yùpèi…… zěnme gēn wǒ shēnshang dài de zhè yíbàn yìmúyíyàng?',
          vi: 'Miếng Ngọc Bội Mây Rồng trọn vẹn này… sao lại giống hệt nửa mảnh ta đeo trên người thế này?',
          bubbleAnchor: { left: 6, top: 77, maxWidth: 33, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Che miệng sửng sốt trước phát hiện chấn động về tín vật hoàng tộc hai mươi năm trước',
          hanzi: '天哪！这竟然是二十年前皇家失散信物的记录，你的身世果然不简单！',
          pinyin: 'Tiān na! Zhè jìngrán shì èrshí nián qián huángjiā shīsàn xìnwù de jìlù, nǐ de shēnshì guǒrán bù jiǎndān!',
          vi: 'Trời ơi! Đây lại là ghi chép tín vật hoàng tộc thất lạc hai mươi năm trước, thân thế chàng quả nhiên không đơn giản!',
          bubbleAnchor: { left: 66, top: 68, maxWidth: 28, tail: 'left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_4_C_nh_6_7b1d1356.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên trái & khung dưới · Đứng bên hành lang đêm nhìn Cấm vệ tuần tra và cung nhân giăng trướng chuẩn bị cho Quốc yến ngày mai',
          hanzi: '宫禁森严、大宴将启，今晚我们已把密信与解药全部部署妥当。',
          pinyin: 'Gōngjìn sēnyán, dàyàn jiāng qǐ, jīnwǎn wǒmen yǐ bǎ mìxìn yǔ jiěyào quánbù bùshǔ tuǒdàng.',
          vi: 'Cung cấm nghiêm ngặt, đại yến sắp khai màn, tối nay ta đã bố trí ổn thỏa cả mật thư lẫn thuốc giải rồi.',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 26, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Ôm chặt cuộn mật thư và bức họa dưới vầng trăng tròn vằng vặc trên mái cong Đại Minh Cung',
          hanzi: '明日国宴，我们不仅要保大家平安，还要把真相公之于众！',
          pinyin: 'Míngrì guóyàn, wǒmen bùjǐn yào bǎo dàjiā píng\'ān, hái yào bǎ zhēnxiàng gōngzhīyúzhòng!',
          vi: 'Quốc yến ngày mai, ta không chỉ bảo vệ mọi người bình an, mà còn phơi bày chân tướng trước thiên hạ!',
          bubbleAnchor: { left: 63, top: 53, maxWidth: 31, tail: 'left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Đặt tay lên lan can gỗ hướng mắt về đại điện rực ánh đuốc, sát cánh cùng Lý Triêu Tu đón trận chiến lớn',
          hanzi: '无论明天的国宴暗藏多少风暴，我都陪你一起迎战，绝不退缩！',
          pinyin: 'Wúlùn míngtiān de guóyàn àncáng duōshǎo fēngbào, wǒ dōu péi nǐ yìqǐ yíngzhàn, jué bù tuìsuō!',
          vi: 'Bất luận Quốc yến ngày mai ẩn giấu bao nhiêu sóng gió, thiếp đều sát cánh cùng chàng nghênh chiến, tuyệt không lùi bước!',
          bubbleAnchor: { left: 60, top: 78, maxWidth: 34, tail: 'top-left' },
        },
      ],
    },
  },
  5: {
    1: {
      image: '/assets/aistudio/H_i_5_C_nh_1_6e34f39d.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Quốc yến Đại Minh Cung rực đèn cung đình cùng nhạc vũ huy hoàng, khoác triều phục tím sẫm nâng chén ngọc phát sáng mời sứ đoàn',
          hanzi: '今日大明国宴，请诸位细细品尝大唐的美酒与礼仪！',
          pinyin: 'Jīnrì Dàmíng guóyàn, qǐng zhūwèi xìxì pǐncháng Dàtáng de měijiǔ yǔ lǐyí!',
          vi: 'Quốc yến Đại Minh hôm nay, mời chư vị thưởng thức kỹ mỹ tửu và lễ nghi Đại Đường!',
          bubbleAnchor: { left: 54, top: 8, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Vận lễ phục đỏ vàng ngồi cạnh Tô Minh Nguyệt khẽ trao đổi ánh mắt cảnh giác giữa sảnh tiệc đông đúc',
          hanzi: '气氛表面上十分热闹，其实每一杯御酒都暗藏杀机！',
          pinyin: 'Qìfēn biǎomiàn shàng shífēn rènào, qíshí měi yì bēi yùjiǔ dōu àncáng shājī!',
          vi: 'Không khí bề ngoài vô cùng náo nhiệt, thực ra mỗi chén ngự tửu đều ẩn giấu sát cơ!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới trái · Vận váy đào viền lông mềm ghé sát Bùi Chiêu Ly trấn an với nụ cười tự tin',
          hanzi: '放心吧，清瑶已经悄悄换过酒了，就看他们怎么演戏！',
          pinyin: 'Fàngxīn ba, Qīngyáo yǐjīng qiāoqiāo huànguò jiǔ le, jiù kàn tāmen zěnme yǎnxì!',
          vi: 'Yên tâm đi, Thanh Dao đã lặng lẽ đổi rượu rồi, cứ xem chúng diễn trò ra sao!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_5_C_nh_2_e886d355.webp',
      panels: [
        {
          speaker: 'Phó Sứ Ngoại Bang',
          pose: 'Khung trái · Giả vờ ôm ngực quỵ xuống án tiệc, cố tình đánh đổ chén rượu đỏ sẫm hòng đổ vạ Đại Đường hạ độc',
          hanzi: '啊——好痛！这御酒里有毒！大唐竟然敢谋害使节！',
          pinyin: 'À——hǎo tòng! Zhè yùjiǔ lǐ yǒudú! Dàtáng jìngrán gǎn móuhài shǐjié!',
          vi: 'Á—đau quá! Ngự tửu này có độc! Đại Đường lại dám mưu hại sứ tiết!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 29, tail: 'bottom-left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên giữa · Nâng chén ngọc bốc khói mỉm cười lạnh lùng trong chiếc áo choàng đỏ viền lông chồn',
          hanzi: '呵呵，这杯酒才刚入口，大唐今日该如何向各国交代呢？',
          pinyin: 'Hēhē, zhè bēi jiǔ cái gāng rùkǒu, Dàtáng jīnrì gāi rúhé xiàng gèguó jiāodài ne?',
          vi: 'Khà khà, chén rượu này mới vừa nhấp môi, Đại Đường hôm nay biết ăn nói thế nào với các nước đây?',
          bubbleAnchor: { left: 61, top: 8, maxWidth: 32, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Đứng bật dậy chỉ thẳng mặt Phó sứ phản vấn đanh thép bên cạnh Diệp Thanh Dao điềm tĩnh giữ mâm bạc',
          hanzi: '副使大人还没喝下几口就喊中毒，难道不是早就排练好的吗？',
          pinyin: 'Fùshǐ dàrén hái méi hēxià jǐ kǒu jiù hǎn zhòngdú, nándào búshì zǎo jiù páiliàn hǎo de ma?',
          vi: 'Phó sứ đại nhân còn chưa uống mấy ngụm đã hô trúng độc, chẳng lẽ không phải đã tập dượt từ trước sao?',
          bubbleAnchor: { left: 45, top: 79, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_5_C_nh_3_6785d21b.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên trái & vòng tròn trung tâm · Bưng vò rượu gốc bước dọc thảm đỏ, nhỏ rượu trộn trà lên cánh hoa trắng khiến cánh hoa lập tức hóa tím bốc khói',
          hanzi: '陛下请看！这才是原本被下了双生毒的酒，我们已经提前换成了平安酒！',
          pinyin: 'Bìxià qǐng kàn! Zhè cái shì yuánběn bèi xià le shuāngshēngdú de jiǔ, wǒmen yǐjīng tíqián huànchéng le píng\'ānjiǔ!',
          vi: 'Xin Bệ hạ xem! Đây mới là vò rượu vốn bị hạ Độc Song Sinh, thần nữ đã đổi trước thành rượu bình an rồi!',
          bubbleAnchor: { left: 6, top: 33, maxWidth: 27, tail: 'top-left' },
        },
        {
          speaker: 'Phó Sứ Ngoại Bang',
          pose: 'Khung dưới phải · Kinh hãi thất sắc khi thấy thí nghiệm Độc Song Sinh chứng minh rõ mồn một trước bá quan',
          hanzi: '不可能！花瓣怎么一遇茶水就发紫了……难道你们早就发现了？',
          pinyin: 'Bù kěnéng! Huābàn zěnme yí yù cháshuǐ jiù fāzǐ le…… nándào nǐmen zǎo jiù fāxiàn le?',
          vi: 'Không thể nào! Sao cánh hoa vừa gặp nước trà đã hóa tím… chẳng lẽ các ngươi sớm phát hiện rồi sao?',
          bubbleAnchor: { left: 64, top: 78, maxWidth: 30, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Sánh vai cùng Bùi Chiêu Ly mỉm cười ung dung nhìn thế cờ hoàn toàn đảo ngược giữa đại điện',
          hanzi: '茶酒同饮方显剧毒，铁证如山，现在真相终于证明清楚了！',
          pinyin: 'Chájiǔ tóngyǐn fāng xiǎn jùdú, tiězhèng rúshān, xiànzài zhēnxiàng zhōngyú zhèngmíng qīngchu le!',
          vi: 'Trà và rượu uống chung mới hiện kịch độc, thiết chứng như núi, giờ chân tướng cuối cùng đã chứng minh rõ ràng!',
          bubbleAnchor: { left: 6, top: 78, maxWidth: 39, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_5_C_nh_4_6e3d3bff.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trái · Hiên ngang sải bước giữa thảm son giơ cao cuộn bản dịch mật thư ngoại giao trước toàn thể văn võ bá quan',
          hanzi: '大唐宁可坦荡应战，也绝不接受这种卑鄙的诬陷！',
          pinyin: 'Dàtáng nìngkě tǎndàng yìngzhàn, yě jué bù jiēshòu zhè zhǒng bēibǐ de wūxiàn!',
          vi: 'Đại Đường thà đường hoàng ứng chiến, chứ tuyệt đối không chấp nhận trò vu khống hèn hạ này!',
          bubbleAnchor: { left: 6, top: 78, maxWidth: 37, tail: 'top-left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên phải · Chống tay lên án tiệc, sắc mặt lần đầu hốt hoảng tái nhợt khi bản dịch mật thư bị công bố',
          hanzi: '怎么会……连藏头密信的译文都被他们提前拿到手了！',
          pinyin: 'Zěnme huì…… lián cángtóu mìxìn de yìwén dōu bèi tāmen tíqián nádào shǒu le!',
          vi: 'Sao có thể… ngay cả bản dịch mật thư tàng đầu thi cũng bị bọn họ nắm trong tay từ trước!',
          bubbleAnchor: { left: 53, top: 38, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Đứng nghiêm trang trước long ỷ Hoàng đế trong khi Phó sứ cúi rạp cầu xin giữa đại điện',
          hanzi: '启禀陛下，密信与毒酒互相印证，请下旨彻查负责此事的幕后主使！',
          pinyin: 'Qǐbǐng Bìxià, mìxìn yǔ dújiǔ hùxiāng yìnzhèng, qǐng xiàzhǐ chèchá fùzé cǐshì de mùhòu zhǔshǐ!',
          vi: 'Khởi bẩm Bệ hạ, mật thư và rượu độc khớp nhau hoàn toàn, xin hạ chỉ điều tra triệt để kẻ chủ mưu đứng sau!',
          bubbleAnchor: { left: 52, top: 79, maxWidth: 41, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_5_C_nh_5_ae01271c.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Khoác chiến giáp đỏ rực tung cánh cửa điện, dẫn Cấm vệ quân tuốt kiếm xung phong phong tỏa toàn bộ Quốc yến',
          hanzi: '禁卫军已封锁全殿，今日谁也别想破坏大唐国宴！',
          pinyin: 'Jìnwèijūn yǐ fēngsuǒ quándiàn, jīnrì shéi yě bié xiǎng pòhuài Dàtáng guóyàn!',
          vi: 'Cấm vệ quân đã phong tỏa toàn điện, hôm nay không ai được phép phá hoại Quốc yến Đại Đường!',
          bubbleAnchor: { left: 58, top: 8, maxWidth: 35, tail: 'left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung dưới trái · Giơ hai tay đầu hàng trước mũi kiếm sắc lạnh của Mộ Dung Sương khi binh sĩ khóa tay Phó sứ dưới sàn',
          hanzi: '别动手……我愿意配合调查，请将军手下留情！',
          pinyin: 'Bié dòngshǒu…… wǒ yuànyì pèihé diàochá, qǐng jiāngjūn shǒuxià liúqíng!',
          vi: 'Khoan động thủ… ta nguyện phối hợp điều tra, xin tướng quân nương tay!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cùng Ngũ Mỹ Nhân chỉnh tề chắp tay hành lễ nhận lời biểu dương của Hoàng đế trên long ỷ',
          hanzi: '多谢陛下表扬！保护大唐尊严与百姓安全，本就是微臣的责任！',
          pinyin: 'Duōxiè Bìxià biǎoyáng! Bǎohù Dàtáng zūnyán yǔ bǎixìng ānquán, běn jiùshì wēichén de zérèn!',
          vi: 'Đa tạ Bệ hạ biểu dương! Bảo vệ tôn nghiêm Đại Đường và sự bình an của bách tính vốn là trách nhiệm của vi thần!',
          bubbleAnchor: { left: 53, top: 43, maxWidth: 40, tail: 'bottom-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_5_C_nh_6_7148ee33.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Cận cảnh ánh mắt sắc bén quét ngang sảnh tiệc nhận ra luồng sát khí ẩn sau hàng cột',
          hanzi: '外患虽除，可朝堂里那只真正的幕后黑手，终于坐不住了！',
          pinyin: 'Wàihuàn suī chú, kě cháotáng lǐ nà zhī zhēnzhèng de mùhòu hēishǒu, zhōngyú zuòbuzhù le!',
          vi: 'Ngoại họa tuy trừ, nhưng bàn tay đen thật sự trong triều đường cuối cùng cũng không ngồi yên nổi nữa rồi!',
          bubbleAnchor: { left: 42, top: 8, maxWidth: 24, tail: 'left' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung dưới trái · Hành lang đêm trăng tròn thanh vắng, đi cạnh Lý Triêu Tu ôm cuộn mật thư và Bùi Chiêu Ly khẽ dặn dò',
          hanzi: '今夜虽成功化解危机，但明天早朝他们一定会联合反对你，千万坚持住！',
          pinyin: 'Jīnyè suī chénggōng huàjiě wēijī, dàn míngtiān zǎocháo tāmen yídìng huì liánhé fǎnduì nǐ, qiānwàn jiānchí zhù!',
          vi: 'Đêm nay tuy hóa giải nguy cơ thành công, nhưng sớm triều mai chúng ắt liên kết phản đối con, nhất định phải kiên trì!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Quyền Thần Áo Tím',
          pose: 'Khung dọc phải · Nấp trong bóng tối sau cột son, ánh mắt âm trầm lạnh lẽo cùng nắm tay siết chặt đầy sát ý',
          hanzi: '哼，区区年轻尚书竟敢坏我大事？明日朝堂，我定让你再无翻身之日！',
          pinyin: 'Hēng, qūqū niánqīng shàngshū jìnggǎn huài wǒ dàshì? Míngrì cháotáng, wǒ dìng ràng nǐ zài wú fānshēn zhī rì!',
          vi: 'Hừ, một tên Thượng thư trẻ tuổi mà dám phá đại sự của ta? Sớm triều mai ta quyết khiến ngươi vĩnh viễn không ngóc đầu lên nổi!',
          bubbleAnchor: { left: 68, top: 72, maxWidth: 27, tail: 'top-left' },
        },
      ],
    },
  },
  6: {
    1: {
      image: '/assets/aistudio/H_i_6_C_nh_1_831f2077.webp',
      panels: [
        {
          speaker: 'Quyền Thần Phe Bảo Thủ',
          pose: 'Khung trên trái · Nhóm quan lại bảo thủ đồng loạt giơ hốt chỉ tay phản đối kịch liệt giữa đại điện sớm triều',
          hanzi: '李朝修年纪轻轻就掌大权，老臣坚决反对！',
          pinyin: 'Lǐ Cháoxiū niánjì qīngqīng jiù zhǎng dàquán, lǎochén jiānjué fǎnduì!',
          vi: 'Lý Triêu Tu tuổi đời còn trẻ mà đã nắm đại quyền, lão thần kiên quyết phản đối!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Phe Quyền Thần',
          pose: 'Khung trên phải · Quan viên phe đối lập lớn tiếng phụ họa đòi thu hồi ấn Thượng thư',
          hanzi: '没有十年资历怎能服众？请陛下收回尚书印信！',
          pinyin: 'Méiyǒu shí nián zīlì zěn néng fúzhòng? Qǐng Bìxià shōuhuí Shàngshū yìnxìn!',
          vi: 'Không có mười năm thâm niên sao phục được chúng? Xin Bệ hạ thu hồi ấn tín Thượng thư!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 37, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung tam giác dưới · Khoác triều phục tím đứng hiên ngang cầm hốt ngọc giữa Lâm Văn Tuân và đồng liêu trung chính',
          hanzi: '各位大人与其怀疑微臣资历尚浅，不如先看微臣交出的三份实绩！',
          pinyin: 'Gèwèi dàrén yǔqí huáiyí wēichén zīlì shàngqiǎn, bùrú xiān kàn wēichén jiāochū de sānfèn shíjì!',
          vi: 'Các vị đại nhân thay vì nghi ngờ vi thần thâm niên còn non, chi bằng hãy xem ba bản thực tích vi thần dâng lên trước đã!',
          bubbleAnchor: { left: 66, top: 74, maxWidth: 28, tail: 'left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_6_C_nh_2_e91701c6.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới & ba bức cuộn thực tích · Bình tĩnh chỉ tay trình bày công trạng thu hồi ngân khố, khai thông Tây Vực và bảo toàn Quốc yến trước ngai vàng',
          hanzi: '选拔官员应当以功绩和民心为标准，而不是只看年龄！',
          pinyin: 'Xuǎnbá guānyuán yīngdāng yǐ gōngjì hé mínxīn wéi biāozhǔn, ér búshì zhǐ kàn niánlíng!',
          vi: 'Tuyển chọn quan lại nên lấy công tích và lòng dân làm tiêu chuẩn, chứ không phải chỉ nhìn tuổi tác!',
          bubbleAnchor: { left: 37, top: 12, maxWidth: 26, tail: 'bottom-left' },
        },
        {
          speaker: 'Tào Mạnh Linh',
          pose: 'Khung dưới trái · Ôm sổ sách đối chiếu minh bạch từng khoản bạc quốc khố theo đúng luật lệ triều đình',
          hanzi: '三份账册完全按照朝廷标准核对，笔笔清楚！',
          pinyin: 'Sānfèn zhàngcè wánquán ànzhào cháotíng biāozhǔn héduì, bǐbǐ qīngchu!',
          vi: 'Ba bộ sổ sách đều đối chiếu hoàn toàn theo tiêu chuẩn triều đình, từng khoản rành mạch!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 29, tail: 'right' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới phải · Nâng khay kim ấn thương hội Tây Thị chứng minh thuế thương lộ tăng gấp đôi khiến phe phản đối cứng họng',
          hanzi: '西域商路税收翻倍，这是最好的证明！',
          pinyin: 'Xīyù shānglù shuìshōu fānbèi, zhè shì zuìhǎo de zhèngmíng!',
          vi: 'Thuế thương lộ Tây Vực tăng gấp đôi, đây chính là bằng chứng thuyết phục nhất!',
          bubbleAnchor: { left: 69, top: 80, maxWidth: 25, tail: 'left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_6_C_nh_3_4ac6a55e.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên trái · Bậc lão thần chắp tay cúi mình bảo chứng nhân phẩm và tài năng của Lý Triêu Tu giữa đại điện',
          hanzi: '老臣愿以性命担保，李尚书忠心为国，完全通过中期考绩！',
          pinyin: 'Lǎochén yuàn yǐ xìngmìng dānbǎo, Lǐ Shàngshū zhōngxīn wèiguó, wánquán tōngguò zhōngqī kǎojì!',
          vi: 'Lão thần nguyện lấy tính mạng đảm bảo, Lý Thượng thư trung thành vì nước, hoàn toàn vượt qua khảo hạch giữa kỳ!',
          bubbleAnchor: { left: 29, top: 7, maxWidth: 26, tail: 'left' },
        },
        {
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung trên phải & khung tròn ấn chỉ đỏ · Phủ Doãn áo đỏ dâng bó đơn kiến nghị in dấu tay và triện đỏ của bách tính Trường An',
          hanzi: '长安百姓联名按印称赞李尚书处事公平，请陛下明察！',
          pinyin: 'Cháng\'ān bǎixìng liánmíng ànyìn chēngzàn Lǐ Shàngshū chǔshì gōngpíng, qǐng Bìxià míngchá!',
          vi: 'Bách tính Trường An đồng loạt điểm chỉ ca ngợi Lý Thượng thư xử sự công bằng, xin Bệ hạ minh xét!',
          bubbleAnchor: { left: 66, top: 36, maxWidth: 28, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Đứng bên hành lang cung điện mỉm cười tự tin khi nhìn thấy làn sóng đồng lòng áp đảo quyền thần',
          hanzi: '民心所向，朝堂意见早已一边倒，权臣这回无话可说了！',
          pinyin: 'Mínxīn suǒxiàng, cháotáng yìjiàn zǎoyǐ yìbiāndǎo, quánchén zhè huí wúhuàkěshuō le!',
          vi: 'Lòng dân hướng về, ý kiến triều đường đã nghiêng hẳn một phía, quyền thần phen này hết đường chối cãi rồi!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 33, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_6_C_nh_4_b25f9542.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên & khung tròn ngọc tỷ rồng · Quỳ nhận ngọc ấn phê chuẩn "Ưu Tú" cùng lệnh bài giám sát nội đình trước đại điện',
          hanzi: '微臣定不负陛下信任，坚决以公平为标准查清每一桩旧案！',
          pinyin: 'Wēichén dìng búfù Bìxià xìnrèn, jiānjué yǐ gōngpíng wéi biāozhǔn cháqīng měi yì zhuāng jiù\'àn!',
          vi: 'Vi thần quyết không phụ sự tin cậy của Bệ hạ, kiên quyết lấy công bằng làm chuẩn mực tra rõ từng vụ án cũ!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 42, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung sân điện dưới · Mỉm cười rạng rỡ sóng bước bên Lý Triêu Tu giữa nắng trưa khi chàng cầm chiếu chỉ và kim bài bước ra khỏi điện',
          hanzi: '大辩获胜，陛下还赐了内廷查卷之权，终于能追查二十年前的旧案了！',
          pinyin: 'Dàbiàn huòshèng, Bìxià hái cì le nèitíng chájuàn zhī quán, zhōngyú néng zhuīchá èrshí nián qián de jiù\'àn le!',
          vi: 'Đại biện toàn thắng, Bệ hạ còn ban quyền tra hồ sơ nội đình, cuối cùng có thể truy cứu vụ án hai mươi năm trước rồi!',
          bubbleAnchor: { left: 6, top: 75, maxWidth: 27, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung sân điện dưới phải · Khoác chiến giáp đỏ cười đầy khí khái đồng hành bảo vệ Lý Triêu Tu trên chặng đường tra án sắp tới',
          hanzi: '考绩评定优秀，今后内廷查案就交给我贴身护卫！',
          pinyin: 'Kǎojì píngdìng yōuxiù, jīnhòu nèitíng chá\'àn jiù jiāogěi wǒ tiēshēn hùwèi!',
          vi: 'Khảo hạch đạt Xuất sắc, từ nay việc tra án nội đình cứ giao ta hộ vệ sát bên!',
          bubbleAnchor: { left: 70, top: 76, maxWidth: 24, tail: 'left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_6_C_nh_5_2c5b8ee2.webp',
      panels: [
        {
          speaker: 'Trình Minh Hà',
          pose: 'Khung đình lá phong & khung dưới phải · Nắm chặt tay Lý Triêu Tu bên bàn trà đá, xúc động mở lời về thân thế bị giấu suốt hai mươi năm',
          hanzi: '孩子，你忍辱负重走到今天，是时候告诉你真正的身世了。',
          pinyin: 'Háizi, nǐ rěnrǔfùzhòng zǒudào jīntiān, shì shíhou gàosu nǐ zhēnzhèng de shēnshì le.',
          vi: 'Con à, con nhẫn nhục gánh vác đi tới ngày hôm nay, đã đến lúc kể cho con thân thế thật sự rồi.',
          bubbleAnchor: { left: 5, top: 7, maxWidth: 32, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung cổng trăng trên phải · Bước dọc lối đá phủ lá phong đỏ vào cố trạch lắng nghe hai vị trưởng bối',
          hanzi: '二老特地召我回故宅，莫非与我身世和那半块玉佩有关？',
          pinyin: 'Èrlǎo tèdì zhào wǒ huí gùzhái, mòfēi yǔ wǒ shēnshì hé nà bàn kuài yùpèi yǒuguān?',
          vi: 'Hai bậc trưởng bối đặc biệt gọi con về cố trạch, chẳng lẽ có liên quan tới thân thế và nửa mảnh ngọc bội ấy?',
          bubbleAnchor: { left: 64, top: 7, maxWidth: 30, tail: 'bottom-left' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung hồi ức dưới trái · Kể lại đêm hỏa hoạn hoàng cung năm xưa khi hai vợ chồng liều mình ôm hoàng tử nhỏ trốn ra dân gian',
          hanzi: '二十年前宫中大火，正是我们冒死将尚在襁褓中的你救了出来！',
          pinyin: 'Èrshí nián qián gōngzhōng dàhuǒ, zhèngshì wǒmen màosǐ jiāng shàngzài qiǎngbǎo zhōng de nǐ jiù le chūlái!',
          vi: 'Trận hỏa hoạn hoàng cung hai mươi năm trước, chính chúng ta đã liều chết cứu con khi còn trong tã lót ra ngoài!',
          bubbleAnchor: { left: 22, top: 51, maxWidth: 26, tail: 'bottom-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_6_C_nh_6_9219c358.webp',
      panels: [
        {
          speaker: 'Trình Minh Hà',
          pose: 'Khung trên trái & khung lục giác hộp đàn hương · Đặt hộp gỗ đàn hương chạm rồng lên bàn trà trao lại di chiếu và sơ đồ Tây Uyển',
          hanzi: '这只檀香木盒里藏着先皇后遗诏，还有另一半玉佩的下落。',
          pinyin: 'Zhè zhī tánxiāng mùhé lǐ cángzhe Xiānhuánghòu yízhào, háiyǒu lìng yíbàn yùpèi de xiàluò.',
          vi: 'Trong chiếc hộp gỗ đàn hương này giấu di chiếu Cố Hoàng hậu, cùng manh mối nửa mảnh ngọc bội còn lại.',
          bubbleAnchor: { left: 33, top: 8, maxWidth: 27, tail: 'left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Khẽ đặt tay lên vai Lý Triêu Tu giữa chiều thu lá phong bay, vững tin đồng hành mở Quyển Hạ HSK 4',
          hanzi: '盒中既有遗诏又有西苑古图，无论前路多险我都陪你去查！',
          pinyin: 'Hézhōng jì yǒu yízhào yòu yǒu Xīyuàn gǔtú, wúlùn qiánlù duō xiǎn wǒ dōu péi nǐ qù chá!',
          vi: 'Trong hộp vừa có di chiếu vừa có bản đồ cổ Tây Uyển, phía trước hiểm nguy đến đâu thiếp cũng cùng chàng đi tra rõ!',
          bubbleAnchor: { left: 66, top: 53, maxWidth: 28, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Cầm chắc cuộn di chiếu vàng ngắm hoàng hôn rực đỏ trên cổng thành Trường An, ánh mắt kiên nghị mở màn Quyển Hạ',
          hanzi: '二十年前的宫变真相，从今天起，我要一步步查个水落石出！',
          pinyin: 'Èrshí nián qián de gōngbiàn zhēnxiàng, cóng jīntiān qǐ, wǒ yào yíbùbù chá gè shuǐluòshíchū!',
          vi: 'Chân tướng cung biến hai mươi năm trước, từ hôm nay ta sẽ từng bước tra cho rõ ngọn ngành!',
          bubbleAnchor: { left: 57, top: 76, maxWidth: 37, tail: 'left' },
        },
      ],
    },
  },
  7: {
    1: {
      image: '/assets/aistudio/H_i_7_C_nh_1_ecd7939a.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung cuộn tranh dưới phải & mây hồi ức chén độc · Đặt tay lên vai Lý Triêu Tu kể lại đêm cung biến hai mươi năm trước',
          hanzi: '二十年前那杯毒酒夺走了先皇后，她临终前一直牵挂着你的安全！',
          pinyin: 'Èrshí nián qián nà bēi dújiǔ duózǒu le Xiānhuánghòu, tā línzhōng qián yìzhí qiānguàzhe nǐ de ānquán!',
          vi: 'Chén rượu độc hai mươi năm trước đã cướp đi Cố Hoàng hậu, lúc lâm chung người vẫn luôn đau đáu lo cho sự bình an của con!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Trình Minh Hà',
          pose: 'Khung cuộn tranh dưới trái · Ánh mắt rưng rưng đặt tay an ủi Lý Triêu Tu bên chiếc hộp gỗ cổ chứa di chiếu',
          hanzi: '好孩子，这份遗诏和秘密我们替先皇后守了整整二十年。',
          pinyin: 'Hǎo háizi, zhè fèn yízhào hé mìmì wǒmen tì Xiānhuánghòu shǒu le zhěngzhěng èrshí nián.',
          vi: 'Đứa trẻ ngoan, bản di chiếu và bí mật này chúng ta đã thay Cố Hoàng hậu giữ suốt tròn hai mươi năm.',
          bubbleAnchor: { left: 9, top: 75, maxWidth: 29, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung cuộn tranh trung tâm · Hai hàng nước mắt lăn dài khi nâng cuộn di chiếu lụa vàng trong tay',
          hanzi: '原来母妃当年为了保护我，才忍痛把龙云玉佩一分为二！',
          pinyin: 'Yuánlái mǔfēi dāngnián wèile bǎohù wǒ, cái rěntòng bǎ lóngyún yùpèi yìfēnwéi\'èr!',
          vi: 'Hóa ra mẫu phi năm xưa vì bảo vệ ta mới nén đau bẻ đôi miếng Ngọc Bội Mây Rồng!',
          bubbleAnchor: { left: 62, top: 75, maxWidth: 30, tail: 'left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_7_C_nh_2_e2a00458.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung cổng tròn ánh trăng bên trái · Xách đèn lồng dẫn Bùi Chiêu Ly và Diệp Thanh Dao bước vào cổ điện Tây Uyển rêu phong',
          hanzi: '这座荒废二十年的西苑古殿，一定还留着母妃藏下的线索！',
          pinyin: 'Zhè zuò huāngfèi èrshí nián de Xīyuàn gǔdiàn, yídìng hái liúzhe mǔfēi cángxià de xiànsuǒ!',
          vi: 'Ngôi cổ điện Tây Uyển bỏ hoang suốt hai mươi năm này nhất định vẫn còn lưu lại manh mối mẫu phi giấu năm xưa!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 39, tail: 'bottom-right' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên phải · Khẽ nhắm mắt cảm nhận làn hương tuyết liên thanh mát còn vương trên bệ đá rêu cổ',
          hanzi: '这股淡淡的雪莲药香，跟当年先皇后医案里记的一模一样！',
          pinyin: 'Zhè gǔ dàndàn de xuělián yàoxiāng, gēn dāngnián xiānhuánghòu yī\'àn lǐ jì de yìmúyíyàng!',
          vi: 'Mùi hương thuốc tuyết liên thoang thoảng này giống hệt ghi chép trong y án Cố Hoàng hậu năm xưa!',
          bubbleAnchor: { left: 52, top: 47, maxWidth: 23, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải & cổng trăng · Vén vạt váy phát hiện phiến gạch chạm hoa sen cổ nổi bật dưới nền đá điện Tây Uyển',
          hanzi: '快看脚下！这块石砖上刻着一朵完整的莲花机关！',
          pinyin: 'Kuài kàn jiǎoxià! Zhè kuài shízhuān shàng kèzhe yì duǒ wánzhěng de liánhuā jīguān!',
          vi: 'Mau nhìn dưới chân! Trên phiến gạch đá này có khắc một đóa hoa sen cơ quan nguyên vẹn!',
          bubbleAnchor: { left: 6, top: 79, maxWidth: 39, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_7_C_nh_3_35b90175.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung xéo bên trái · Đặt ngón tay ấn mạnh vào nhụy hoa sen trên bệ đá rêu khiến cơ quan ngầm trượt mở',
          hanzi: '按下去试试……石台里面真的藏着暗格！',
          pinyin: 'Àn xiàqù shìshi…… shítái lǐmiàn zhēnde cángzhe àngé!',
          vi: 'Ấn xuống thử xem… bên trong bệ đá quả nhiên có giấu ngăn bí mật!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 25, tail: 'top-left' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung hoa hải đường trung tâm · Chắp tay xúc động nhìn hộp ngọc trắng phát ánh sáng ôn nhuận từ lòng bệ đá',
          hanzi: '天佑大唐！另一半龙云玉佩果然一直完好地保存着！',
          pinyin: 'Tiānyòu Dàtáng! Lìng yíbàn lóngyún yùpèi guǒrán yìzhí wánhǎo de bǎocúnzhe!',
          vi: 'Trời phù hộ Đại Đường! Nửa mảnh Ngọc Bội Mây Rồng còn lại quả nhiên vẫn luôn được bảo tồn nguyên vẹn!',
          bubbleAnchor: { left: 5, top: 7, maxWidth: 29, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trung tâm & khung xéo phải · Nâng nửa mảnh ngọc bích tỏa sáng trao nhẹ vào lòng bàn tay Lý Triêu Tu',
          hanzi: '快合起来看看！二十年的谜团，今晚终于要揭晓了！',
          pinyin: 'Kuài hé qǐlái kànkan! Èrshí nián de mítuán, jīnwǎn zhōngyú yào jiēxiǎo le!',
          vi: 'Mau ghép lại xem! Bí ẩn suốt hai mươi năm, đêm nay cuối cùng sắp sáng tỏ rồi!',
          bubbleAnchor: { left: 67, top: 7, maxWidth: 28, tail: 'bottom-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_7_C_nh_4_2009e73f.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái, ngai vàng & khung tròn Song Ngọc · Hai nửa Ngọc Bội Mây Rồng khớp khít rực sáng hào quang, thức tỉnh trọn vẹn huyết thống Tứ Hoàng tử',
          hanzi: '双玉合璧……我不仅要替母妃洗清冤屈，更要守护整个大唐！',
          pinyin: 'Shuāngyù hébì…… wǒ bùjǐn yào tì mǔfēi xǐqīng yuānqū, gèng yào shǒuhù zhěnggè Dàtáng!',
          vi: 'Song ngọc hợp bích… ta không chỉ rửa sạch oan khuất cho mẫu phi, mà còn phải bảo vệ cả Đại Đường!',
          bubbleAnchor: { left: 52, top: 7, maxWidth: 40, tail: 'bottom-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Đôi mắt long lanh rưng rưng xúc động trước vầng hào quang ngọc bích thiêng liêng',
          hanzi: '两块玉佩严丝合缝，太让人感动了！',
          pinyin: 'Liǎng kuài yùpèi yánsī-héfèng, tài ràng rén gǎndòng le!',
          vi: 'Hai mảnh ngọc bội khớp khít không một kẽ hở, thật khiến người ta xúc động quá!',
          bubbleAnchor: { left: 26, top: 77, maxWidth: 23, tail: 'left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới phải · Đặt hai tay lên ngực đầy thành kính và tự hào khi chứng kiến chân tướng hai mươi năm',
          hanzi: '我真是太激动了，真相终于重见天日！',
          pinyin: 'Wǒ zhēnshì tài jīdòng le, zhēnxiàng zhōngyú chóngjiàn-tiānrì!',
          vi: 'Thiếp thật sự kích động quá, chân tướng cuối cùng cũng được thấy ánh mặt trời!',
          bubbleAnchor: { left: 51, top: 77, maxWidth: 23, tail: 'right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_7_C_nh_5_d3299776.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung cửa sổ trăng tròn & cận cảnh dưới trái · Ánh mắt dịu dàng sâu lắng nhìn Lý Triêu Tu dưới trăng bạc',
          hanzi: '无论你是九品录事还是四皇子，裴昭璃永远站在你身边！',
          pinyin: 'Wúlùn nǐ shì jiǔpǐn lùshì háishì Sìhuángzǐ, Péi Zhāolí yǒngyuǎn zhàn zài nǐ shēnbiān!',
          vi: 'Bất luận chàng là Cửu phẩm Lục sự hay Tứ Hoàng tử, Bùi Chiêu Ly mãi mãi đứng bên cạnh chàng!',
          bubbleAnchor: { left: 5, top: 24, maxWidth: 25, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trăng tròn & cận cảnh hai bàn tay nắm chặt Song Ngọc · Trân trọng siết tay Bùi Chiêu Ly cảm ơn tấm lòng son sắt',
          hanzi: '有你一直相信我、陪着我，再大的责任我也敢扛！',
          pinyin: 'Yǒu nǐ yìzhí xiāngxìn wǒ, péizhe wǒ, zài dà de zérèn wǒ yě gǎn káng!',
          vi: 'Có nàng luôn tin tưởng và kề bên, trách nhiệm lớn đến đâu ta cũng dám gánh vác!',
          bubbleAnchor: { left: 46, top: 7, maxWidth: 24, tail: 'bottom-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung cửa gỗ bên phải · Mỉm cười dịu dàng khẽ lùi ra ngoài hành lang nhường không gian bình yên cho hai người',
          hanzi: '我去外廊帮你们放哨，有动静立刻通知！',
          pinyin: 'Wǒ qù wàiláng bāng nǐmen fàngshào, yǒu dòngjìng lìkè tōngzhī!',
          vi: 'Thiếp ra hành lang ngoài canh chừng giúp hai vị, có động tĩnh sẽ báo ngay!',
          bubbleAnchor: { left: 72, top: 7, maxWidth: 23, tail: 'bottom-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_7_C_nh_6_ca9368d0.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Siết chặt Song Ngọc Hợp Bích vừa nghe tiếng ngói vỡ rầm rập trên mái điện Tây Uyển',
          hanzi: '不好！屋顶来了大批暗卫，看来权臣已经察觉双玉的秘密了！',
          pinyin: 'Bùhǎo! Wūdǐng lái le dàpī ànwèi, kànlái quánchén yǐjīng chájué shuāngyù de mìmì le!',
          vi: 'Nguy rồi! Trên mái kéo tới đông đảo ám vệ, xem ra quyền thần đã phát giác bí mật Song Ngọc rồi!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 34, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Kéo tay Lý Triêu Tu giữ bình tĩnh hướng về cửa sau điện cổ',
          hanzi: '快走！千万保护好刚合璧的龙云玉佩！',
          pinyin: 'Kuài zǒu! Qiānwàn bǎohù hǎo gāng hébì de lóngyún yùpèi!',
          vi: 'Đi mau! Tuyệt đối phải bảo vệ thật tốt Ngọc Bội Mây Rồng vừa hợp bích!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 25, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Vung kiếm sắc lạnh lao xuyên qua cánh cửa điện Tây Uyển chặn đường đám ám vệ áo đen',
          hanzi: '快带玉佩从后门撤！这些暗卫交给我挡住！',
          pinyin: 'Kuài dài yùpèi cóng hòumén chè! Zhèxiē ànwèi jiāogěi wǒ dǎngzhù!',
          vi: 'Mau mang ngọc bội rút lối cửa sau! Đám ám vệ này giao cho ta chặn lại!',
          bubbleAnchor: { left: 59, top: 76, maxWidth: 34, tail: 'top-left' },
        },
      ],
    },
  },
  8: {
    1: {
      image: '/assets/aistudio/H_i_8_C_nh_1_b7acf703.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên & khung trái · Nhất kiếm đương quan giữa cầu hành lang đêm trăng, vung kiếm chặn bốn ám vệ áo đen mở đường máu',
          hanzi: '我一挥剑，你们就往太液池东廊冲，千万别回头！',
          pinyin: 'Wǒ yì huījiàn, nǐmen jiù wǎng Tàiyèchí dōngláng chōng, qiānwàn bié huítóu!',
          vi: 'Ta vừa vung kiếm, các người lập tức lao về hành lang Đông hồ Thái Dịch, tuyệt đối đừng ngoái lại!',
          bubbleAnchor: { left: 61, top: 7, maxWidth: 33, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Cầm chặt tay Bùi Chiêu Ly băng nhanh dọc hành lang đèn lồng bên hồ Thái Dịch giữa vòng vây ám vệ',
          hanzi: '不好！暗卫全围上来了，我们刚拿回玉佩就被发现了！',
          pinyin: 'Bùhǎo! Ànwèi quán wéishànglái le, wǒmen gāng náhuí yùpèi jiù bèi fāxiàn le!',
          vi: 'Nguy rồi! Ám vệ ập tới vây kín rồi, ta vừa lấy lại ngọc bội đã bị phát hiện rồi!',
          bubbleAnchor: { left: 6, top: 75, maxWidth: 28, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Vén tà váy đỏ chạy sát bên Lý Triêu Tu, giữ bình tĩnh bảo vệ Song Ngọc Hợp Bích',
          hanzi: '别慌，先冷静下来，护好双玉要紧！',
          pinyin: 'Bié huāng, xiān lěngjìng xiàlái, hùhǎo shuāngyù yàojǐn!',
          vi: 'Đừng hoảng, bình tĩnh lại đã, bảo vệ Song Ngọc mới là quan trọng nhất!',
          bubbleAnchor: { left: 65, top: 75, maxWidth: 29, tail: 'left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_8_C_nh_2_b7acf703.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên & trái · Nhất kiếm đương quan giữa cầu hành lang đêm trăng, tia lửa thép bắn tung trước bốn ám vệ',
          hanzi: '想过这道长廊，先问过我手中长剑！你们只管快跑！',
          pinyin: 'Xiǎng guò zhè dào chángláng, xiān wènguò wǒ shǒuzhōng chángjiàn! Nǐmen zhǐguǎn kuàipǎo!',
          vi: 'Muốn qua hành lang này thì hỏi thanh trường kiếm trên tay ta trước! Các người cứ chạy mau đi!',
          bubbleAnchor: { left: 61, top: 7, maxWidth: 33, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Cầm chặt tay Bùi Chiêu Ly băng nhanh dọc hành lang đèn lồng bên hồ Thái Dịch',
          hanzi: '慕容将军太危险了！我们一冲出竹廊就去叫援兵！',
          pinyin: 'Mùróng jiāngjūn tài wēixiǎn le! Wǒmen yì chōngchū zhúláng jiù qù jiào yuánbīng!',
          vi: 'Mộ Dung tướng quân nguy hiểm quá! Ta vừa lao khỏi hành lang trúc sẽ lập tức gọi viện binh!',
          bubbleAnchor: { left: 6, top: 75, maxWidth: 28, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Vén tà váy đỏ chạy sát bên Lý Triêu Tu, dặn chàng giữ vững niềm tin vào đồng đội',
          hanzi: '相信她！只要配合默契，我们一定能安全躲开追兵！',
          pinyin: 'Xiāngxìn tā! Zhǐyào pèihé mòqì, wǒmen yídìng néng ānquán duǒkāi zhuībīng!',
          vi: 'Hãy tin tỷ ấy! Chỉ cần phối hợp ăn ý, chúng ta nhất định sẽ thoát khỏi truy binh an toàn!',
          bubbleAnchor: { left: 65, top: 75, maxWidth: 29, tail: 'left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_8_C_nh_3_22425bdd.webp',
      panels: [
        {
          speaker: 'Trương Phương Hà',
          pose: 'Khung trên · Tay cầm muôi gỗ đứng trước cửa quán trà khuya điềm tĩnh chỉ hướng ngược lại đánh lạc hướng ba ám vệ',
          hanzi: '大人快进后院歇着！外头那些坏人一进门，我就把他们引去西街！',
          pinyin: 'Dàrén kuài jìn hòuyuàn xiēzhe! Wàitou nàxiē huàirén yí jìnmén, wǒ jiù bǎ tāmen yǐnqù Xījiē!',
          vi: 'Đại nhân mau vào sân sau nghỉ! Đám kẻ xấu ngoài kia vừa bước vào, tiểu nhân sẽ dụ chúng sang phố Tây!',
          bubbleAnchor: { left: 55, top: 7, maxWidth: 38, tail: 'left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới · Ghé tai lắng nghe tiếng bước chân trên sàn gỗ trong căn hầm đựng vò trà tối đèn',
          hanzi: '嘘，别出声……脚步声越来越远，他们果然被引开了！',
          pinyin: 'Xū, bié chūshēng…… jiǎobùshēng yuèláiyuè yuǎn, tāmen guǒrán bèi yǐnkāi le!',
          vi: 'Suỵt, đừng lên tiếng… tiếng bước chân xa dần rồi, chúng quả nhiên bị đánh lạc hướng rồi!',
          bubbleAnchor: { left: 6, top: 56, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Đặt tay lên ngực thở phào khi nắm chặt ngọc bội trong lòng bàn tay giữa hầm trà an toàn',
          hanzi: '多亏张掌柜舍身相助，这份百姓的信任我绝不辜负！',
          pinyin: 'Duōkuī Zhāng zhǎngguì shěshēn xiāngzhù, zhè fèn bǎixìng de xìnrèn wǒ juébù gūfù!',
          vi: 'May nhờ Trương chưởng quỹ xả thân giúp đỡ, tấm lòng tin cậy này của bách tính ta quyết không phụ!',
          bubbleAnchor: { left: 6, top: 75, maxWidth: 30, tail: 'right' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_8_C_nh_4_b4cd0dfd.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung tròn trung tâm · Ân cần chấm thuốc mỡ bốc khói ấm và quấn băng lên vai trái bị thương cho Mộ Dung Sương',
          hanzi: '慕容将军太勇敢了，还好伤得不深，敷上金疮药很快就好！',
          pinyin: 'Mùróng jiāngjūn tài yǒnggǎn le, háihǎo shāng de bù shēn, fūshàng jīnchuāngyào hěn kuài jiù hǎo!',
          vi: 'Mộ Dung tướng quân dũng cảm quá, may mà vết thương không sâu, đắp kim sang dược sẽ mau lành thôi!',
          bubbleAnchor: { left: 56, top: 6, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung tròn trung tâm & góc trên trái · Vừa thoát khỏi bậc đá rừng trúc về hội quân, thản nhiên mỉm cười trước vết thương nhẹ',
          hanzi: '一点皮外伤不算什么，我一脱身就顺手夺了他们一把短刀！',
          pinyin: 'Yìdiǎn píwàishāng búsuàn shénme, wǒ yì tuōshēn jiù shùnshǒu duóle tāmen yì bǎ duǎndāo!',
          vi: 'Chút vết thương ngoài da chẳng đáng gì, ta vừa thoát vây liền tiện tay giật được một thanh đoản đao của chúng!',
          bubbleAnchor: { left: 5, top: 65, maxWidth: 29, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung cửa dưới phải · Bưng chén trà nóng bốc khói bước vào phòng thuốc, ánh mắt đầy cảm kích',
          hanzi: '快喝口热茶！幸好大家平安会合，一个都没少！',
          pinyin: 'Kuài hē kǒu rèchá! Xìnghǎo dàjiā píngān huìhé, yígè dōu méi shǎo!',
          vi: 'Mau uống ngụm trà nóng! May mà cả đội hội quân bình an, không thiếu một ai!',
          bubbleAnchor: { left: 66, top: 26, maxWidth: 29, tail: 'bottom-right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_8_C_nh_5_9a9cea07.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên trái · Vai còn quấn băng trắng, chỉ thẳng vào chuôi đoản đao đặt trên mặt bàn gỗ',
          hanzi: '你们看这刀柄末端的盘龙暗记，绝非普通刺客所有！',
          pinyin: 'Nǐmen kàn zhè dāobǐng mòduān de pánlóng ànjì, juéfēi pǔtōng cìkè suǒyǒu!',
          vi: 'Mọi người xem dấu rồng cuộn ở cuối chuôi đao này đi, tuyệt không phải thứ thích khách thường có được!',
          bubbleAnchor: { left: 28, top: 7, maxWidth: 22, tail: 'left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Kinh ngạc đưa tay che miệng khi nhận ra mật hiệu rèn binh khí của phủ Tể tướng',
          hanzi: '这把短刀的铭文正是宰相私府的暗记，他这次彻底暴露了！',
          pinyin: 'Zhè bǎ duǎndāo de míngwén zhèngshì Zǎixiàng sīfǔ de ànjì, tā zhè cì chèdǐ bàolù le!',
          vi: 'Dòng khắc trên chuôi đoản đao này chính là dấu ngầm phủ Tể tướng, lần này hắn lộ hoàn toàn rồi!',
          bubbleAnchor: { left: 52, top: 7, maxWidth: 21, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Ánh mắt sắc lạnh chăm chú nhìn thanh đoản đao bên ngọn đèn dầu, nắm chắc chứng cứ phản công',
          hanzi: '铁证到手！不仅能证明他私养死士，更足以一举定罪！',
          pinyin: 'Tiězhèng dàoshǒu! Bùjǐn néng zhèngmíng tā sīyǎng sǐshì, gèng zúyǐ yìjǔ dìngzuì!',
          vi: 'Bằng chứng thép đã vào tay! Không chỉ chứng minh hắn nuôi tư binh tử sĩ, mà còn đủ để định tội ngay lập tức!',
          bubbleAnchor: { left: 6, top: 71, maxWidth: 34, tail: 'right' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_8_C_nh_6_98c8c6f9.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung toàn cảnh trên · Đứng trên lầu gỗ ngắm bình minh vàng rực chiếu sáng kinh thành Trường An, tay nâng Song Ngọc tỏa sáng',
          hanzi: '与其被动防守，不如主动出击！天亮前把所有关键证人召集起来！',
          pinyin: 'Yǔqí bèidòng fángshǒu, bùrú zhǔdòng chūjī! Tiānliàng qián bǎ suǒyǒu guānjiàn zhèngrén zhàojí qǐlái!',
          vi: 'Thay vì phòng thủ bị động, chi bằng chủ động xuất kích! Trước lúc trời sáng hãy triệu tập toàn bộ nhân chứng then chốt!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 42, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Ánh mắt kiên định đón nắng sớm, sẵn sàng cùng Lý Triêu Tu lật ngược thế cờ triều đường',
          hanzi: '只要坚持真相，这一局我们定能成功！',
          pinyin: 'Zhǐyào jiānchí zhēnxiàng, zhè yì jú wǒmen dìng néng chénggōng!',
          vi: 'Chỉ cần kiên trì bảo vệ chân tướng, ván cờ này chúng ta nhất định thành công!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 26, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới giữa & phải · Nâng túi gấm ngân lượng và hồ sơ thương hội, kết nối chư tướng cùng đại thần trung nghĩa xuất phát',
          hanzi: '商会银钱与诸位忠臣证词都已备齐，只等大人一声令下！',
          pinyin: 'Shānghuì yínqián yǔ zhūwèi zhōngchén zhèngcí dōu yǐ bèiqí, zhǐ děng dàrén yì shēng lìngxià!',
          vi: 'Ngân lượng thương hội cùng lời khai các vị trung thần đều đã chuẩn bị đủ, chỉ chờ đại nhân hạ lệnh!',
          bubbleAnchor: { left: 65, top: 75, maxWidth: 29, tail: 'left' },
        },
      ],
    },
  },
  2: {
    1: { image: '/assets/hsk4-hoi2/canh-1.webp' },
    2: { image: '/assets/hsk4-hoi2/canh-2.webp' },
    3: { image: '/assets/hsk4-hoi2/canh-3.webp' },
    4: { image: '/assets/hsk4-hoi2/canh-4.webp' },
    5: { image: '/assets/hsk4-hoi2/canh-5.webp' },
  },
  9: {
    1: { image: '/assets/hsk4-hoi9/canh-1.webp' },
    2: { image: '/assets/hsk4-hoi9/canh-2.webp' },
    3: { image: '/assets/hsk4-hoi9/canh-3.webp' },
    4: { image: '/assets/hsk4-hoi9/canh-4.webp' },
    5: { image: '/assets/hsk4-hoi9/canh-5.webp' },
    6: { image: '/assets/hsk4-hoi9/canh-6.webp' },
  },
  10: {
    1: { image: '/assets/hsk4-hoi10/canh-1.webp' },
    2: { image: '/assets/hsk4-hoi10/canh-2.webp' },
    3: { image: '/assets/hsk4-hoi10/canh-3.webp' },
    4: { image: '/assets/hsk4-hoi10/canh-4.webp' },
    5: { image: '/assets/hsk4-hoi10/canh-5.webp' },
    6: { image: '/assets/hsk4-hoi10/canh-6.webp' },
  },
  11: {
    1: { image: '/assets/hsk4-hoi11/canh-1.webp' },
    2: { image: '/assets/hsk4-hoi11/canh-2.webp' },
    3: { image: '/assets/hsk4-hoi11/canh-3.webp' },
    4: { image: '/assets/hsk4-hoi11/canh-4.webp' },
    5: { image: '/assets/hsk4-hoi11/canh-5.webp' },
    6: { image: '/assets/hsk4-hoi11/canh-6.webp' },
  },
  12: {
    1: { image: '/assets/hsk4-hoi12/canh-1.webp' },
    2: { image: '/assets/hsk4-hoi12/canh-2.webp' },
    3: { image: '/assets/hsk4-hoi12/canh-3.webp' },
    4: { image: '/assets/hsk4-hoi12/canh-4.webp' },
    5: { image: '/assets/hsk4-hoi12/canh-5.webp' },
    6: { image: '/assets/hsk4-hoi12/canh-6.webp' },
  },
};

function buildHsk4ExtendedLesson(hoi: number): Hoi1ExtendedData {
  const bible = HSK4_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK4_HOI_META[hoi];
  const masterWords = getHsk4WordsForHoi12(hoi);
  const storyWords = masterWords.filter((w) => w.tier === 'story');
  const vocab12 = (storyWords.length >= 12 ? storyWords.slice(0, 12) : masterWords.slice(0, 12)).map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    tip: w.tip,
  }));
  const [bgPrimary, bgSecondary] = HSK4_SCENE_BACKDROPS[hoi] ?? HSK4_SCENE_BACKDROPS[1];

  const storyPages: Hoi1StoryPage[] = bible.scenes.map((scene, idx) => {
    const bespoke = HSK4_BESPOKE_SCENES[hoi]?.[scene.sceneNumber];
    const anchors = PANEL_ANCHOR_SETS[(hoi + idx) % PANEL_ANCHOR_SETS.length];
    const leadSpeaker = scene.dialogue.speaker;
    const replySpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 0);
    const thirdSpeaker = pickSupportingSpeaker(scene.cast, leadSpeaker, 1);
    const replyLine = getReactionForSpeaker(replySpeaker);
    const thirdLine =
      thirdSpeaker !== replySpeaker
        ? getReactionForSpeaker(thirdSpeaker)
        : {
            hanzi: meta.grammarSamples[idx % meta.grammarSamples.length].hanzi,
            pinyin: scene.dialogue.pinyin,
            vi: meta.grammarSamples[idx % meta.grammarSamples.length].vi,
            pose: 'Chốt nhịp trọng điểm ngữ pháp HSK 4',
          };

    const panels: Hoi1StoryPanel[] =
      bespoke?.panels && bespoke.panels.length > 0
        ? bespoke.panels.map((p, pIdx) => ({
          panelId: `hsk4-${hoi}-${scene.sceneNumber}-${pIdx + 1}`,
          speaker: p.speaker,
          pose: p.pose,
          hanzi: p.hanzi,
          pinyin: p.pinyin,
          vi: p.vi,
          bubbleAnchor: p.bubbleAnchor,
        }))
      : [
          {
            panelId: `hsk4-${hoi}-${scene.sceneNumber}-1`,
            speaker: leadSpeaker,
            pose: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
            hanzi: scene.dialogue.hanzi,
            pinyin: scene.dialogue.pinyin,
            vi: scene.dialogue.vi,
            bubbleAnchor: anchors[0],
          },
          {
            panelId: `hsk4-${hoi}-${scene.sceneNumber}-2`,
            speaker: replySpeaker,
            pose: replyLine.pose,
            hanzi: replyLine.hanzi,
            pinyin: replyLine.pinyin,
            vi: replyLine.vi,
            bubbleAnchor: anchors[1],
          },
          {
            panelId: `hsk4-${hoi}-${scene.sceneNumber}-3`,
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
      sceneKey: `hsk4-h${hoi}-canh-${scene.sceneNumber}`,
      title: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
      image: bespoke ? bespoke.image : scene.sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
      frameStyle: scene.artDirection,
      narration: `${scene.beat}${scene.sceneNumber === 6 ? ` ${bible.cliffhanger}` : ''}`,
      vocabFocus: sceneVocabFocus.length > 0 ? sceneVocabFocus : bible.keyVocab.slice(0, 4),
      artPrompt: scene.artDirection,
      composedLayout: bespoke
        ? undefined
        : buildComposedLayoutForScene(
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
    id: `hsk4-hoi-${hoi}`,
    number: hoi,
    hskLevel: 4,
    examRole: hoi <= 6 ? 'midterm' : 'final',
    title: `Hồi ${hoi}: ${bible.title}`,
    theme: `${hoi <= 6 ? 'Quyển Thượng' : 'Quyển Hạ'} (Hồi ${hoi}/12) · ${bible.grammarFocus}`,
    sceneTheme: HSK4_SCENE_THEMES[hoi] ?? 'scene-honglu',
    sceneLabel: `${bible.chineseTitle} · 6 Cảnh`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: bible.featuredCast.filter((name) => name !== 'Lý Triêu Tu'),
    vocab12,
    masterWords,
    fourSkillPack: HSK4_12HOI_FOUR_SKILL_PACKS[hoi],
    grammar: meta.grammar,
    grammarSamples: meta.grammarSamples,
    grammarScenePage: 2,
    challengeFormulaLabel: meta.challengeFormulaLabel,
    storyPages,
    challenge: meta.challenge,
  };
}

export const HSK4_EXTENDED_LESSONS: Record<number, Hoi1ExtendedData> = {
  1: buildHsk4ExtendedLesson(1),
  2: buildHsk4ExtendedLesson(2),
  3: buildHsk4ExtendedLesson(3),
  4: buildHsk4ExtendedLesson(4),
  5: buildHsk4ExtendedLesson(5),
  6: buildHsk4ExtendedLesson(6),
  7: buildHsk4ExtendedLesson(7),
  8: buildHsk4ExtendedLesson(8),
  9: buildHsk4ExtendedLesson(9),
  10: buildHsk4ExtendedLesson(10),
  11: buildHsk4ExtendedLesson(11),
  12: buildHsk4ExtendedLesson(12),
};

function makeHsk4EpisodeScenes(hoi: number): ComicScene[] {
  const bible = HSK4_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK4_HOI_META[hoi];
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
    strokeHint: HSK4_STROKE_HINTS[meta.strokeKey],
  }));
}

export const HSK4_EPISODES: Hsk1Episode[] = HSK4_SCRIPT_BIBLE.map((bible) => {
  const hoi = bible.hoiNumber;
  const words = getHsk4WordsForHoi12(hoi);
  return {
    id: 36 + hoi,
    phase: hoi <= 6 ? 'half1' : 'half2',
    title: `Hồi ${hoi}: ${bible.title}`,
    subtitle: `${bible.chineseTitle} · 50 từ HSK 4 + 4 kỹ năng & 6 cảnh tương tác`,
    grammarFocus: bible.grammarFocus,
    vocabFocus: words
      .slice(0, 12)
      .map((w) => w.hanzi)
      .join(', '),
    milestoneTag:
      hoi === 6
        ? 'Giữa kỳ HSK 4 · Quyển Thượng'
        : hoi === 12
          ? 'Đích đến HSK 4 · Nhất phẩm Nhiếp chính'
          : undefined,
    scenes: makeHsk4EpisodeScenes(hoi),
  };
});

export function getHsk4ExtendedForEpisodeId(episodeId: number): Hoi1ExtendedData | null {
  if (episodeId < 37 || episodeId > 48) return null;
  return HSK4_EXTENDED_LESSONS[episodeId - 36] ?? null;
}
