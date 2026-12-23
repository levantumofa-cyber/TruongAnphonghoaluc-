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
  getHsk3WordsForHoi12,
  HSK3_12HOI_FOUR_SKILL_PACKS,
} from './hsk3Complete300Data';
import { HSK3_SCRIPT_BIBLE } from './hsk3ScriptBible';

const HSK3_STROKE_HINTS: Record<string, StrokeHint> = {
  把: {
    char: '把',
    radicals: '扌 (bàn tay) + 巴 (nắm chặt)',
    mnemonic: 'Bàn tay (扌) nắm chặt vật đưa lên trước để xử lý — cốt lõi câu chữ 把.',
    strokes: ['Ngang tay', 'Sổ móc', 'Hất', 'Ngang gập', 'Sổ giữa', 'Ngang đóng', 'Sổ cong móc'],
    svgPaths: [
      'M 16 34 L 42 34',
      'M 30 16 L 30 82 L 20 76',
      'M 14 58 L 42 46',
      'M 52 24 L 84 24 L 82 50',
      'M 68 24 L 68 48',
      'M 52 50 L 82 50',
      'M 52 24 L 52 76 Q 52 84 72 84 L 88 84 L 86 70',
    ],
  },
  被: {
    char: '被',
    radicals: '衤 (áo vải) + 皮 (lớp da bọc ngoài)',
    mnemonic: 'Tấm áo (衤) phủ bọc lấy thân — mở rộng nghĩa là chịu tác động (bị/được).',
    strokes: ['Chấm đầu', 'Ngang phẩy', 'Sổ thẳng', 'Phẩy trái', 'Chấm phải', 'Ngang móc', 'Phẩy dài', 'Sổ giữa', 'Ngang phẩy', 'Mác'],
    svgPaths: [
      'M 26 16 L 32 24',
      'M 16 34 L 38 34 L 18 62',
      'M 30 48 L 30 84',
      'M 38 42 L 32 50',
      'M 32 50 L 40 58',
      'M 50 28 L 84 28 L 78 40',
      'M 50 28 Q 48 64 40 84',
      'M 66 16 L 66 48',
      'M 54 48 L 82 48 L 52 82',
      'M 56 54 L 86 84',
    ],
  },
  越: {
    char: '越',
    radicals: '走 (bước chạy) + 戉 (vượt rìu qua ải)',
    mnemonic: 'Bước chân (走) vượt qua cửa ải tiến mãi không ngừng — "càng... càng...".',
    strokes: ['Ngang ngắn', 'Sổ trên', 'Ngang dài', 'Sổ dưới', 'Ngang phải', 'Phẩy chân', 'Mác đỡ', 'Ngang rìu', 'Sổ hất', 'Nghiêng móc', 'Phẩy', 'Chấm'],
    svgPaths: [
      'M 22 28 L 44 28',
      'M 33 14 L 33 44',
      'M 16 44 L 48 44',
      'M 33 44 L 33 70',
      'M 33 56 L 46 56',
      'M 22 52 L 16 80',
      'M 20 66 L 86 86',
      'M 52 34 L 84 34',
      'M 54 44 L 54 68 L 66 62',
      'M 66 16 Q 72 56 86 78',
      'M 82 44 L 64 72',
      'M 76 20 L 82 28',
    ],
  },
  才: {
    char: '才',
    radicals: 'Bộ thủ độc thể (mầm cây nhú khỏi mặt đất)',
    mnemonic: 'Chỉ khi đủ điều kiện duy nhất (只有…才…) mầm cây mới vươn lên thành tài.',
    strokes: ['Ngang dài', 'Sổ móc giữa', 'Phẩy trái'],
    svgPaths: [
      'M 18 34 L 84 34',
      'M 58 14 L 58 84 L 44 76',
      'M 58 36 Q 38 58 18 74',
    ],
  },
  关: {
    char: '关',
    radicals: '丷 (hai cánh cổng) + 天 (trời rộng)',
    mnemonic: 'Hai cánh cổng lớn nơi cửa ải Hàm Cốc Quan và Ngọc Môn Quan.',
    strokes: ['Chấm trái', 'Phẩy phải', 'Ngang ngắn', 'Ngang dài', 'Phẩy dài', 'Mác dài'],
    svgPaths: [
      'M 34 16 L 42 28',
      'M 66 14 L 58 28',
      'M 24 38 L 76 38',
      'M 16 56 L 84 56',
      'M 50 38 Q 44 68 20 84',
      'M 50 56 Q 64 72 84 84',
    ],
  },
};

const HSK3_SCENE_BACKDROPS: Record<number, [string, string]> = {
  1: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/manhua/hsk2_west_market_manhua.jpg'],
  2: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/changan/scene_office_night.jpg'],
  3: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/changan/scene_autumn_pavilion.jpg'],
  4: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
  5: ['/assets/changan/scene_winter_corridor_snow.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
  6: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/manhua/hsk2_court_case_manhua.jpg'],
  7: ['/assets/changan/scene_snow_lanterns.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
  8: ['/assets/manhua/hsk2_west_market_manhua.jpg', '/assets/changan/scene_office_night.jpg'],
  9: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/changan/scene_snow_lanterns.jpg'],
  10: ['/assets/manhua/hsk2_court_case_manhua.jpg', '/assets/manhua/hsk2_west_market_manhua.jpg'],
  11: ['/assets/manhua/hsk3_western_envoy_manhua.jpg', '/assets/changan/scene_winter_corridor_snow.jpg'],
  12: ['/assets/manhua/hsk6_prosperous_changan_manhua.jpg', '/assets/manhua/hsk3_western_envoy_manhua.jpg'],
};

const HSK3_SCENE_THEMES: Record<number, string> = {
  1: 'scene-westgate',
  2: 'scene-hangu',
  3: 'scene-steppe',
  4: 'scene-liangzhou',
  5: 'scene-desert',
  6: 'scene-dunhuang',
  7: 'scene-yumen',
  8: 'scene-nightgate',
  9: 'scene-tunnel',
  10: 'scene-tribunal',
  11: 'scene-return',
  12: 'scene-palace',
};

const HSK3_HOI_META: Record<
  number,
  {
    grammar: [Hoi1GrammarItem, Hoi1GrammarItem];
    grammarSamples: [Hoi1GrammarSample, Hoi1GrammarSample, Hoi1GrammarSample];
    challengeFormulaLabel: string;
    challenge: Hoi1Challenge;
    strokeKey: keyof typeof HSK3_STROKE_HINTS;
  }
> = {
  1: {
    strokeKey: '把',
    challengeFormulaLabel: 'Chủ ngữ + 把 + Tân ngữ + Động từ + Kết quả (好/进/在…) | 先…再…最后…',
    grammar: [
      {
        title: '1. Câu chữ 把 cơ bản — Đưa đối tượng lên trước để xử lý',
        formula: 'Chủ ngữ + 把 + Tân ngữ xác định + Động từ + Thành phần khác (好 / 了 / 放进…)',
        note: 'Dùng khi hành động làm thay đổi vị trí hoặc trạng thái của đối tượng (把金牌放进铁盒里, 把账本整理好). Động từ sau 把 không đứng một mình!',
      },
      {
        title: '2. Trình tự hành động rõ ràng: 先…，再 / 然后…，最后…',
        formula: '先 + Hành động 1，再 / 然后 + Hành động 2，最后 + Hành động 3',
        note: 'Rất hay dùng khi lập kế hoạch công vụ, chỉ đường hoặc chia chặng hành trình Tây Hành.',
      },
    ],
    grammarSamples: [
      { hanzi: '我把钦差金牌和地图都放进包里了。', vi: 'Ta đã cất cả kim bài Khâm sai và bản đồ vào túi rồi.' },
      { hanzi: '请大家放心，我一定会把你们照顾好。', vi: 'Xin mọi người yên tâm, ta nhất định sẽ chăm lo chu toàn cho mọi người.' },
      { hanzi: '我们先去函谷关，然后去凉州，最后到玉门关。', vi: 'Chúng ta trước hết đi Hàm Cốc Quan, sau đó đi Lương Châu, cuối cùng tới Ngọc Môn Quan.' },
    ],
    challenge: {
      prompt:
        'Trước khi đoàn Khâm sai rời cổng Tây Trường An (Cảnh 1), Lý Triêu Tu muốn khẳng định đã cất gọn kim bài và bản đồ vào trong hộp sắt bằng câu chữ 把 đúng chuẩn HSK 3:',
      options: [
        '我把钦差金牌和地图都放进铁盒里了。',
        '我放进把钦差金牌和地图铁盒里了。',
        '我把钦差金牌和地图放。',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Trong câu chữ 把, tân ngữ phải đứng ngay sau 把 và trước động từ (把 + O + V + 进…里了).',
        'Gợi ý 2: Động từ sau 把 không được đứng trơ trọi một chữ như 放, phải có bổ ngữ hoặc 了 theo sau.',
      ],
      successLine:
        'Xuất sắc! Hoàn thành Hồi 1/12 HSK 3 — Kim Bài Khâm Sai đã niêm phong, tiến thẳng Hàm Cốc Quan (+25 Danh vọng)!',
    },
  },
  2: {
    strokeKey: '被',
    challengeFormulaLabel: 'Đối tượng + 被 / 没被 + (Tác nhân) + Động từ + Kết quả',
    grammar: [
      {
        title: '1. Câu bị động với 被 / 叫 / 让 (Chủ ngữ chịu tác động)',
        formula: 'Đối tượng + 被 + (Kẻ gây ra) + Động từ + Thành phần khác',
        note: 'Phó từ phủ định 没 hoặc phó từ thời gian 早就 đặt TRƯỚC 被: 真账本没被烧掉 (Sổ thật không bị đốt mất).',
      },
      {
        title: '2. So sánh 其实 (thật ra) & 果然 (quả nhiên) khi phá án',
        formula: '以为…，其实 + Sự thật bất ngờ  |  猜 / 听说…，果然 + Đúng như dự đoán',
        note: 'Dùng 其实 để đính chính hiểu nhầm ban đầu, dùng 果然 khi kết quả khớp đúng suy luận.',
      },
    ],
    grammarSamples: [
      { hanzi: '真正的账本其实没被烧掉，是被凶手藏起来了。', vi: 'Cuốn sổ thật kỳ thực chưa bị đốt mất, mà bị hung thủ giấu đi rồi.' },
      { hanzi: '你的行踪早就被我们发现了。', vi: 'Hành tung của ngươi sớm đã bị chúng ta phát hiện rồi.' },
      { hanzi: '我猜线索就在厨房附近，果然找到了！', vi: 'Ta đoán manh mối ở gần nhà bếp, quả nhiên tìm thấy rồi!' },
    ],
    challenge: {
      prompt:
        'Tại hiện trường vụ cháy Hàm Cốc Quan (Cảnh 2), Bùi Chiêu Ly muốn đính chính: cuốn sổ thật thực ra KHÔNG BỊ đốt cháy, mà bị kẻ gian đánh tráo. Chọn câu bị động chuẩn nhất:',
      options: [
        '真正的账本其实没被烧掉，是被凶手换走了！',
        '真正的账本其实被没烧掉，是凶手被换走了！',
        '真正的账本其实不被烧，被凶手换！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Trong câu bị động phủ định quá khứ, 没 phải đứng TRƯỚC 被 (没被烧掉), tuyệt đối không viết 被没.',
        'Gợi ý 2: Động từ sau 被 cần đi kèm thành phần kết quả như 烧掉, 换走了.',
      ],
      successLine:
        'Tuyệt vời! Phá giải vụ cháy giả Hàm Cốc Quan, thu hồi sổ thật và lần dấu Lạc Đà Đỏ sang Hồi 3 (+25 Danh vọng)!',
    },
  },
  3: {
    strokeKey: '关',
    challengeFormulaLabel: 'Bổ ngữ kết quả: V + 完 / 懂 / 到 / 见 / 错 / 清楚 | Phủ định: 没 + V + Kết quả',
    grammar: [
      {
        title: '1. Bổ ngữ kết quả HSK 3 (V + 完 / 懂 / 到 / 见 / 错 / 清楚)',
        formula: 'Động từ + 完 / 懂 / 到 / 见 / 错 / 清楚 (+ 了)',
        note: 'Bổ ngữ gắn sát ngay sau động từ để nêu rõ kết quả: 看清楚 (nhìn rõ), 听见 (nghe thấy), 找回 (tìm lại), 走错 (đi nhầm).',
      },
      {
        title: '2. Phủ định bổ ngữ kết quả & 终于 (cuối cùng cũng)',
        formula: '没 + Động từ + Kết quả (没找到 / 没看错)  |  终于 + Kết quả mong đợi + 了',
        note: 'Khi phủ định bổ ngữ kết quả đã xảy ra, dùng 没 đặt trước động từ và KHÔNG thêm 了 ở cuối.',
      },
    ],
    grammarSamples: [
      { hanzi: '我看清楚了，草料里混着迷魂草！', vi: 'Thiếp nhìn rõ rồi, trong cỏ khô có trộn cỏ mê hồn!' },
      { hanzi: '你听见山谷里的马叫声了吗？', vi: 'Chàng có nghe thấy tiếng ngựa hí trong thung lũng không?' },
      { hanzi: '三十匹战马终于全都找回来了。', vi: 'Ba mươi con chiến mã cuối cùng đã tìm về đủ cả rồi.' },
    ],
    challenge: {
      prompt:
        'Giữa thảo nguyên Lũng Hữu (Cảnh 3), Bùi Chiêu Ly nhận ra kẻ trộm đóng ngược móng ngựa để lừa hướng đuổi. Chọn câu dùng bổ ngữ kết quả đúng nhất:',
      options: [
        '我刚才差点儿看错了，他们想引我们走错方向！',
        '我刚才差点儿看了错，他们想引我们错走方向！',
        '我刚才差点儿不看错，他们想引我们没走错方向！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Bổ ngữ kết quả 错 gắn trực tiếp sau động từ (看错, 走错), không chèn 了 vào giữa như 看了错.',
        'Gợi ý 2: 走错方向 = đi nhầm hướng (không đảo thành 错走方向).',
      ],
      successLine:
        'Chuẩn xác! Giải cứu trọn vẹn 30 chiến mã Lũng Hữu, mở đường tiến vào chợ đêm Lương Châu ở Hồi 4 (+25 Danh vọng)!',
    },
  },
  4: {
    strokeKey: '关',
    challengeFormulaLabel: 'Bổ ngữ xu hướng kép: V + 出来 / 进去 / 回来 / 过去 | 一边…一边…',
    grammar: [
      {
        title: '1. Bổ ngữ xu hướng kép (V + 出来 / 进去 / 回来 / 过去 / 上来)',
        formula: 'Động từ + 出来 / 进去 / 回来 / 过去 (+ 了)',
        note: 'Chỉ hướng chuyển động kết hợp vị trí người nói: 来 (hướng về người nói: 取出来, 拿回来) ↔ 去 (xa người nói: 走进去, 冲出去).',
      },
      {
        title: '2. Hai hành động song song cùng lúc: 一边…，一边…',
        formula: 'Chủ ngữ + 一边 + Động từ 1，一边 + Động từ 2',
        note: 'Diễn tả hai việc xảy ra đồng thời: 一边喝茶，一边听西域音乐 (Vừa uống trà vừa nghe nhạc Tây Vực).',
      },
    ],
    grammarSamples: [
      { hanzi: '人们一边逛夜市，一边听西域琵琶音乐。', vi: 'Mọi người vừa dạo chợ đêm vừa nghe nhạc tỳ bà Tây Vực.' },
      { hanzi: '我们悄悄走进去看看他们在卖什么。', vi: 'Chúng ta lặng lẽ bước vào xem họ đang bán gì.' },
      { hanzi: '裴昭璃把密约从铜瓶里取出来了！', vi: 'Bùi Chiêu Ly đã lấy cuộn mật ước từ trong bình đồng ra rồi!' },
    ],
    challenge: {
      prompt:
        'Trên sàn đấu giá Lương Châu (Cảnh 4), Tô Minh Nguyệt muốn nói nàng vừa thưởng trà vừa đấu trí với Hồ Hồng Nhung và nhất định lấy chiếc bình đồng về. Chọn câu chuẩn nhất:',
      options: [
        '我一边喝茶，一边跟你慢慢比，这铜瓶我一定拿回来！',
        '我一边喝茶，也一边跟你比，这铜瓶我一定回来拿！',
        '我喝茶一边，跟你比一边，这铜瓶我拿来回！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: 一边 đặt TRƯỚC mỗi động từ (一边喝茶，一边跟你慢慢比).',
        'Gợi ý 2: Bổ ngữ xu hướng "lấy về" là 拿回来 (động từ 拿 + 回来).',
      ],
      successLine:
        'Đấu giá đại thắng! Giành gọn bình đồng mật ước ngay trước mũi Hồ Hồng Nhung, tiến ra đại mạc ở Hồi 5 (+25 Danh vọng)!',
    },
  },
  5: {
    strokeKey: '越',
    challengeFormulaLabel: 'Bổ ngữ khả năng: V + 得 / 不 + Kết quả | Càng… càng…: 越 A 越 B',
    grammar: [
      {
        title: '1. Bổ ngữ khả năng (V + 得 / 不 + 清楚 / 见 / 动 / 过来)',
        formula: 'Khẳng định: V + 得 + Kết quả  |  Phủ định: V + 不 + Kết quả',
        note: 'Biểu thị có đủ điều kiện/khả năng đạt kết quả hay không: 看得见 (nhìn thấy nổi) ↔ 看不清楚 (không nhìn rõ nổi), 走不动 (đi không nổi nữa).',
      },
      {
        title: '2. Cấu trúc tăng tiến theo biến đổi: 越 + A + 越 + B',
        formula: 'Chủ ngữ + 越 + V1/Adj1 + 越 + V2/Adj2',
        note: 'Diễn tả B biến đổi theo mức độ của A: 风越刮越大 (Gió càng thổi càng lớn), 越危急越冷静 (Càng nguy cấp càng bình tĩnh).',
      },
    ],
    grammarSamples: [
      { hanzi: '风越刮越大，前面的路完全看不清楚！', vi: 'Gió càng thổi càng lớn, đường phía trước hoàn toàn không nhìn rõ!' },
      { hanzi: '越是危急的时候，我们越要保持冷静。', vi: 'Càng lúc nguy cấp, chúng ta càng phải giữ bình tĩnh.' },
      { hanzi: '风沙停了，我们已经看得见敦煌城楼了！', vi: 'Bão cát tạnh rồi, chúng ta đã nhìn thấy lầu thành Đôn Hoàng rồi!' },
    ],
    challenge: {
      prompt:
        'Giữa cơn bão cát đại mạc (Cảnh 1), Thẩm Thanh Loan muốn báo rằng gió càng thổi càng lớn và phía trước không thể nhìn rõ đường. Chọn câu đúng cả 越…越… lẫn bổ ngữ khả năng:',
      options: [
        '风越刮越大，前面的路我完全看不清楚！',
        '风越刮大了，前面的路我完全没看清楚得！',
        '风刮越大越，前面的路我不看得清楚！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cấu trúc tăng tiến đặt 越 trước cả hai vế: 风越刮越大.',
        'Gợi ý 2: Phủ định của bổ ngữ khả năng 看得清楚 là 看不清楚 (chèn 不 vào giữa V và kết quả).',
      ],
      successLine:
        'Vượt bão đại mạc thành công! Tìm ra mạch nước ngầm và tới ốc đảo Đôn Hoàng chuẩn bị sát hạch Giữa kỳ Hồi 6 (+25 Danh vọng)!',
    },
  },
  6: {
    strokeKey: '才',
    challengeFormulaLabel: 'Điều kiện đủ: 只要…，就…  ↔  Điều kiện duy nhất: 只有…，才…',
    grammar: [
      {
        title: '1. Phân biệt 只要…，就… (chỉ cần… thì…) và 只有…，才… (chỉ có… mới…)',
        formula: '只要 + Điều kiện đủ，就 + Kết quả  |  只有 + Điều kiện duy nhất，才 + Kết quả',
        note: 'Đây là cặp liên từ trọng điểm nhất đề thi HSK 3! Nhớ cặp khóa cứng: 只要 đi với 就; 只有 đi với 才.',
      },
      {
        title: '2. Câu điều kiện giả định 如果…，就… trong tranh biện',
        formula: '如果 + Giả thuyết，(Chủ ngữ) + 就 + Kết luận / Câu hỏi',
        note: 'Nếu chủ ngữ hai vế giống nhau thì 如果 đặt sau hoặc trước chủ ngữ; nếu khác nhau thì 如果 đứng đầu câu.',
      },
    ],
    grammarSamples: [
      { hanzi: '只要把这两年的税单合起来算，问题就清楚了。', vi: 'Chỉ cần gộp đơn thuế hai năm này tính chung là vấn đề rõ ngay.' },
      { hanzi: '只有查清贪官，西域商路才能真正兴旺。', vi: 'Chỉ có tra rõ tham quan thì thương lộ Tây Vực mới thật sự hưng thịnh.' },
      { hanzi: '如果账目没有问题，大人就不用害怕检查。', vi: 'Nếu sổ sách không có vấn đề thì đại nhân không cần sợ kiểm tra.' },
    ],
    challenge: {
      prompt:
        'Tại phiên kiểm toán Giữa kỳ ở Đôn Hoàng (Cảnh 3), Tô Minh Nguyệt nhấn mạnh điều kiện duy nhất để thương lộ Tây Vực thực sự hưng thịnh là tra rõ tham quan. Chọn câu dùng đúng cặp 只有…才…:',
      options: [
        '只有查清贪官，西域商路才能真正兴旺！',
        '只有查清贪官，西域商路就能真正兴旺！',
        '只要查清贪官，西域商路才能真正兴旺！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Nhớ cặp liên từ cố định trong HSK 3: 只有 luôn kết hợp với 才 (không ghép với 就).',
        'Gợi ý 2: Ngược lại, 只要 luôn đi cùng 就 (không ghép với 才).',
      ],
      successLine:
        'Vượt ải Giữa kỳ Quyển Thượng HSK 3 xuất sắc! Bóc trần 50% đường dây bạc lậu và khai màn Quyển Hạ Ngọc Môn Quan (+25 Danh vọng)!',
    },
  },
  7: {
    strokeKey: '关',
    challengeFormulaLabel: '除了 + A + (以外)，B + 还 / 也 / 都 + V  |  越来越 + Adj',
    grammar: [
      {
        title: '1. Cấu trúc bao gồm & loại trừ: 除了…(以外)，还 / 也 / 都…',
        formula: 'Bao gồm: 除了 A 以外，还 / 也 + B  |  Loại trừ: 除了 A 以外，都 + B',
        note: 'Hồi 7 nhấn mạnh nghĩa bao gồm ("Ngoài bạc giả ra, họ còn cắt xén quân lương"): 除了假银以外，他们还克扣军粮.',
      },
      {
        title: '2. Biến đổi theo thời gian: 越来越 + Tính từ / Động từ tâm lý',
        formula: 'Chủ ngữ + 越来越 + 清楚 / 勇敢 / 了解 (+ 了)',
        note: 'KHÔNG thêm 很 vào sau 越来越 (đúng: 越来越清楚; sai: 越来越很清楚).',
      },
    ],
    grammarSamples: [
      { hanzi: '除了假银以外，他们还克扣士兵的军粮和药材！', vi: 'Ngoài bạc giả ra, họ còn cắt xén quân lương và dược liệu của binh sĩ!' },
      { hanzi: '我们对玉门关的通关环境越来越了解了。', vi: 'Chúng ta ngày càng hiểu rõ hoàn cảnh thông quan ở Ngọc Môn Quan rồi.' },
      { hanzi: '大家必须认真负责，绝不让边关将士受委屈。', vi: 'Mọi người phải nghiêm túc có trách nhiệm, tuyệt không để tướng sĩ biên ải chịu oan.' },
    ],
    challenge: {
      prompt:
        'Trong kho quân lương Ngọc Môn Quan (Cảnh 2), Diệp Thanh Dao muốn nói NGOÀI bạc giả ra, bọn tham quan CÒN cắt xén cả dược liệu của binh sĩ. Chọn câu chuẩn nhất:',
      options: [
        '除了假银以外，他们还克扣士兵的药材！',
        '除了假银以外，他们不还克扣士兵的药材！',
        '以外假银除了，他们都克扣士兵的药材！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cấu trúc chuẩn là 除了 + [A] + 以外，chủ ngữ + 还/也 + [B].',
        'Gợi ý 2: Dùng 还 (còn) để diễn đạt ý bổ sung thêm một tội danh nữa ngoài bạc giả.',
      ],
      successLine:
        'Khai màn Quyển Hạ HSK 3 rực rỡ! Hổ phù Mộ Dung gia hiệu triệu toàn quân biên ải, sẵn sàng đón đoàn lạc đà đêm Hồi 8 (+25 Danh vọng)!',
    },
  },
  8: {
    strokeKey: '越',
    challengeFormulaLabel: '又 + Adj1 + 又 + Adj2 (vừa… vừa…)  |  不但…，而且… (không những… mà còn…)',
    grammar: [
      {
        title: '1. Cặp tính chất song song: 又 + Adj1 + 又 + Adj2',
        formula: 'Chủ ngữ + 又 + Tính từ 1 + 又 + Tính từ 2',
        note: 'Mô tả hai đặc điểm cùng tồn tại đồng thời: 又重又奇怪 (vừa nặng vừa kỳ lạ), 又聪明又胆大 (vừa thông minh vừa gan lớn).',
      },
      {
        title: '2. Câu tăng tiến: 不但 + A，而且 + B',
        formula: 'Chủ ngữ + 不但 + A，而且 + B  (Nếu khác chủ ngữ, 不但 đứng trước chủ ngữ 1)',
        note: 'Nhấn mạnh mức độ nghiêm trọng tăng thêm ở vế sau: 箱子里不但有假银，而且藏着铁箭!',
      },
    ],
    grammarSamples: [
      { hanzi: '这些箱子又重又奇怪，里面肯定不是绸缎！', vi: 'Mấy chiếc rương này vừa nặng vừa lạ, bên trong chắc chắn không phải lụa là!' },
      { hanzi: '箱子里不但藏着假银，而且装满了私运的铁箭！', vi: 'Trong rương không những giấu bạc giả mà còn chất đầy tên sắt buôn lậu!' },
      { hanzi: '李大人果然又聪明又勇敢。', vi: 'Lý đại nhân quả nhiên vừa thông minh vừa dũng cảm.' },
    ],
    challenge: {
      prompt:
        'Khi phá khóa rương "lụa cống" của Hồ Hồng Nhung tại cổng đêm Ngọc Môn Quan (Cảnh 3), Lý Triêu Tu tuyên bố bên trong KHÔNG NHỮNG có bạc giả MÀ CÒN chứa đầy tên sắt. Chọn câu chuẩn nhất:',
      options: [
        '箱子里不但藏着假银，而且装满了铁箭！',
        '箱子里又藏着假银，而且装满了铁箭！',
        '箱子里不但藏着假银，但是装满了铁箭！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Cặp tăng tiến chuẩn HSK 3 là 不但…，而且… (không ghép 不但 với 但是).',
        'Gợi ý 2: 又…又… dùng nối hai tính từ/trạng thái ngang hàng, còn tăng tiến tầng nghĩa phải dùng 不但…而且…',
      ],
      successLine:
        'Đấu trí đỉnh cao! Vạch trần rương đáy kép của Hồ Hồng Nhung và phát pháo hiệu hội quân sang Hồi 9 (+25 Danh vọng)!',
    },
  },
  9: {
    strokeKey: '把',
    challengeFormulaLabel: 'Lặp động từ: V + V / V + 一 + V (试一试/闻一闻)  |  把 + O + V + 出去',
    grammar: [
      {
        title: '1. Động từ lặp lại giảm nhẹ ngữ khí / thử làm (V + V / V + 一 + V)',
        formula: 'Đơn âm tiết: 试试 / 试一试 / 闻一闻 / 看看  |  Song âm tiết (ABAB): 检查检查 / 商量商量',
        note: 'Biểu thị hành động diễn ra ngắn, nhẹ nhàng hoặc mang sắc thái "thử xem sao": 我来试一试这块机关石.',
      },
      {
        title: '2. Kết hợp 把 + Bổ ngữ xu hướng (把大家救出去)',
        formula: 'Chủ ngữ + 把 + Đối tượng + Động từ + 出来 / 出去 / 回来',
        note: 'Khi đưa người/vật di chuyển qua một không gian bằng câu chữ 把, gắn bổ ngữ xu hướng trực tiếp sau động từ chính.',
      },
    ],
    grammarSamples: [
      { hanzi: '我来试一试这块机关石，看看下面有没有通道。', vi: 'Để thiếp thử nhấn tảng đá cơ quan này xem bên dưới có đường hầm không.' },
      { hanzi: '大家先闻一闻解毒香，再慢慢往前走。', vi: 'Mọi người ngửi thử hương giải độc trước rồi hãy từ từ bước tới.' },
      { hanzi: '我是朝廷钦差，今天来把大家安全救出去！', vi: 'Ta là Khâm sai triều đình, hôm nay tới cứu mọi người an toàn ra ngoài!' },
    ],
    challenge: {
      prompt:
        'Trước tảng đá cơ quan dưới giếng cạn (Cảnh 1), Bùi Chiêu Ly muốn nói: "Để thiếp thử xem tảng đá cơ quan này, kiểm tra lại lối đi bí mật." Chọn câu dùng lặp động từ chuẩn HSK 3:',
      options: [
        '我来试一试这块机关石，检查检查秘密通道！',
        '我来试二试这块机关石，检检查查秘密通道！',
        '我来一试试这块机关石，查检查检秘密通道！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Động từ 1 âm tiết lặp kiểu A一A (试一试, 看一看); động từ 2 âm tiết lặp kiểu ABAB (检查检查, KHÔNG phải AABB!).',
        'Gợi ý 2: Lặp động từ ABAB cho thấy sự thận trọng mà nhẹ nhàng khi thăm dò cơ quan.',
      ],
      successLine:
        'Giải cứu thành công các thợ rèn và thu giữ cuốn Mật Sổ Bìa Đen — sẵn sàng mở phiên công thẩm Hồi 10 (+25 Danh vọng)!',
    },
  },
  10: {
    strokeKey: '被',
    challengeFormulaLabel: 'Mục đích: 为了 + Mục đích，S + V  |  Căn cứ: 根据…  |  Nhấn mạnh: 是…的',
    grammar: [
      {
        title: '1. Giới từ mục đích 为了 (vì/để) & căn cứ 根据 (dựa theo)',
        formula: '为了 + Mục đích，Chủ ngữ + Hành động  |  根据 + Căn cứ / Luật pháp / Sổ sách，…',
        note: 'Rất đắt giá khi lập luận công đường: 为了边关的公平… (Vì sự công bằng của biên ải…), 根据朝廷律法… (Căn cứ luật triều đình…).',
      },
      {
        title: '2. Cấu trúc nhấn mạnh 是…的 (nhấn thời gian / địa điểm / cách thức quá khứ)',
        formula: 'Chủ ngữ + 是 + [Thời gian / Từ đâu / Cách thức] + Động từ + 的',
        note: 'Dùng khi sự việc đã xảy ra rồi và muốn nhấn mạnh chi tiết: 这些假银是从长安偷偷运来的.',
      },
    ],
    grammarSamples: [
      { hanzi: '为了边关的安宁和公平，今日公开审理假银大案！', vi: 'Vì sự yên bình và công bằng của biên ải, hôm nay công khai xét xử đại án bạc giả!' },
      { hanzi: '根据朝廷律法，立即发还士兵全部军粮！', vi: 'Căn cứ luật pháp triều đình, lập tức hoàn trả toàn bộ quân lương cho binh sĩ!' },
      { hanzi: '这些假银都是从长安平准署偷偷运来的。', vi: 'Chỗ bạc giả này đều được lén vận chuyển từ Bình Chuẩn Thự Trường An tới.' },
    ],
    challenge: {
      prompt:
        'Tại phiên công thẩm trước ba quân Ngọc Môn Quan (Cảnh 2), Bùi Chiêu Ly muốn nhấn mạnh nguồn gốc lô bạc giả này ĐỀU ĐƯỢC VẬN CHUYỂN TỪ TRƯỜNG AN TỚI bằng cấu trúc 是…的:',
      options: [
        '这些假银都是从长安偷偷运来的！',
        '这些假银都从长安是偷偷运来！',
        '这些假银都是从长安偷偷运来了的！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Đặt 是 ngay trước cụm địa điểm/nguồn gốc (是从长安…) và đặt 的 ở cuối câu (运来的).',
        'Gợi ý 2: Trong cấu trúc nhấn mạnh 是…的 không dùng thêm 了 trước 的 (sai: 运来了的).',
      ],
      successLine:
        'Công đường đại thắng! Cách chức Tiết độ phó sứ tham ô, khai thông thương lộ Tây Vực và nhận thánh chỉ hồi kinh Hồi 11 (+25 Danh vọng)!',
    },
  },
  11: {
    strokeKey: '越',
    challengeFormulaLabel: '差点儿 + V (+ 了)  |  Câu phản vấn: 不是…吗？',
    grammar: [
      {
        title: '1. Phó từ 差点儿 (suýt chút nữa) — Chuyện không mong muốn vừa tránh khỏi',
        formula: 'Chủ ngữ + 差点儿 + Động từ (+ 了)',
        note: 'Với sự việc xấu (lật xe, ngã, đánh mất), cả 差点儿翻了 và 差点儿没翻 đều mang nghĩa "suýt nữa thì bị (nhưng may là không)"!',
      },
      {
        title: '2. Câu phản vấn sắc bén: 不是…吗？(Chẳng phải… sao?)',
        formula: 'Chủ ngữ + 不是 + Nội dung đã rõ + 吗？',
        note: 'Không nhằm hỏi thông tin mới mà dùng để nhấn mạnh điều đối phương vốn biết rõ: 他们不是想抢黑皮密账吗？',
      },
    ],
    grammarSamples: [
      { hanzi: '好险！桥板被人锯断了，马车差点儿翻进河里！', vi: 'Nguy quá! Ván cầu bị kẻ cưa đứt rồi, xe ngựa suýt nữa lật xuống sông!' },
      { hanzi: '他们不是想抢密账吗？那我们就用空箱子引开他们！', vi: 'Chúng chẳng phải muốn cướp mật sổ sao? Vậy ta dùng rương rỗng dụ chúng đi!' },
      { hanzi: '经过一路坚持，我们终于平安回到长安了！', vi: 'Trải qua chặng đường kiên trì, chúng ta cuối cùng đã bình an về tới Trường An!' },
    ],
    challenge: {
      prompt:
        'Trên đèo mưa thu hồi kinh (Cảnh 1), Mộ Dung Sương phanh gấp chiến mã và báo: ván cầu đã bị người cưa đứt, xe ngựa suýt chút nữa lật xuống sông! Chọn câu kết hợp 被 và 差点儿 chuẩn nhất:',
      options: [
        '桥板被人锯断了，马车差点儿翻进河里！',
        '桥板被锯断人了，马车翻差点儿进河里！',
        '桥板人被锯断了，差点儿马车没被翻进河！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Tác nhân 人 đứng ngay sau 被 (被人锯断了).',
        'Gợi ý 2: Phó từ 差点儿 đứng ngay trước cụm động từ 翻进河里.',
      ],
      successLine:
        'Phá tan mai phục hồi kinh! Cả đoàn khải hoàn tiến vào cổng Chu Tước Trường An, sẵn sàng phiên Đại triều kết thúc HSK 3 ở Hồi 12 (+25 Danh vọng)!',
    },
  },
  12: {
    strokeKey: '才',
    challengeFormulaLabel: 'Tổng hợp HSK 3: 把 · 如果没有…就… · 不管…都…',
    grammar: [
      {
        title: '1. Tổng hợp câu điều kiện phủ định & khả năng: 如果没有…，就 + V + 不 + Kết quả',
        formula: '如果没有 + Sự hỗ trợ，Chủ ngữ + 绝对 + V + 不 + 成 / 完',
        note: 'Kết hợp khéo léo giả thuyết 如果没有 và bổ ngữ khả năng phủ định 办不成 để diễn đạt lòng biết ơn trang trọng trên đại triều.',
      },
      {
        title: '2. Cấu trúc nhượng bộ toàn phần: 不管 + Từ nghi vấn (谁/多难/什么)，都…',
        formula: '不管 + 谁 / 什么 / 多大，Chủ ngữ + 都 / 也 + Quyết tâm',
        note: 'Bất kể điều kiện thay đổi thế nào, kết quả vẫn không đổi: 不管前面有多大的风浪，我都准备好了！',
      },
    ],
    grammarSamples: [
      { hanzi: '微臣已经把西域假银和军粮一案彻底查清了！', vi: 'Vi thần đã tra rõ triệt để vụ án bạc giả và quân lương Tây Vực rồi!' },
      { hanzi: '如果没有各位一路支持，我一个人绝对办不成这件事。', vi: 'Nếu không có các vị suốt đường ủng hộ, một mình ta tuyệt đối không làm nổi việc này.' },
      { hanzi: '不管前面有多大的风浪，我们都能一起解决！', vi: 'Bất kể phía trước sóng gió lớn đến đâu, chúng ta đều có thể cùng nhau giải quyết!' },
    ],
    challenge: {
      prompt:
        'Tại tiệc mừng phong Tam phẩm Thượng thư ở Vườn Thượng Uyển (Cảnh 3), Lý Triêu Tu muốn cảm tạ mọi người: "Nếu không có sự ủng hộ của mọi người, một mình ta tuyệt đối không làm nổi việc này!" Chọn câu chuẩn HSK 3 nhất:',
      options: [
        '如果没有大家一路支持，我一个人绝对办不成这件事！',
        '如果大家没有支持一路，我一个人绝对不办成这件事！',
        '只要没有大家一路支持，我一个人才能办不成这件事！',
      ],
      correctIndex: 0,
      hints: [
        'Gợi ý 1: Bổ ngữ khả năng phủ định "không làm nổi / không thành" là 办不成 (chèn 不 giữa 办 và 成).',
        'Gợi ý 2: Dùng giả thuyết 如果没有… phối hợp với 绝对办不成 để thể hiện lòng trân trọng.',
      ],
      successLine:
        'Chúc mừng Đại Kết Cục HSK 3! Lý Triêu Tu chính thức sắc phong Tam phẩm Thượng thư, hoàn thành trọn 300 từ vựng HSK 3 (+25 Danh vọng)!',
    },
  },
};

const COMPOSED_VARIANTS: ComposedComicLayoutVariant[] = [
  'slanted-4',
  'directions-4',
  'alley-4',
  'group-4',
  'slanted-4',
  'directions-4',
];

const PANEL_ANCHOR_SETS: Array<
  [
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
    { left: number; top: number; maxWidth: number; tail: BubbleTailDirection },
  ]
> = [
  [
    { left: 4, top: 6, maxWidth: 36, tail: 'bottom-left' },
    { left: 56, top: 34, maxWidth: 38, tail: 'top-left' },
    { left: 6, top: 77, maxWidth: 42, tail: 'top-left' },
  ],
  [
    { left: 5, top: 7, maxWidth: 35, tail: 'right' },
    { left: 54, top: 33, maxWidth: 39, tail: 'top-left' },
    { left: 8, top: 76, maxWidth: 42, tail: 'top-left' },
  ],
  [
    { left: 4, top: 6, maxWidth: 37, tail: 'bottom-left' },
    { left: 55, top: 34, maxWidth: 38, tail: 'top-left' },
    { left: 7, top: 77, maxWidth: 42, tail: 'top-left' },
  ],
  [
    { left: 5, top: 7, maxWidth: 36, tail: 'bottom-left' },
    { left: 55, top: 33, maxWidth: 38, tail: 'top-left' },
    { left: 6, top: 76, maxWidth: 43, tail: 'top-left' },
  ],
];

const CAST_REACTIONS: Record<
  string,
  { hanzi: string; pinyin: string; vi: string; pose: string }
> = {
  'Lý Triêu Tu': {
    hanzi: '大家别急，我们先仔细检查线索，再把下一步计划定清楚！',
    pinyin: 'Dàjiā bié jí, wǒmen xiān zǐxì jiǎnchá xiànsuǒ, zài bǎ xià yíbù jìhuà dìng qīngchu!',
    vi: 'Mọi người đừng vội, ta kiểm tra kỹ manh mối trước rồi định rõ kế hoạch bước tiếp theo!',
    pose: 'Trầm tĩnh phân tích · Nắm nhịp điều tra',
  },
  'Bùi Chiêu Ly': {
    hanzi: '我把每条细节都核对好了，这里面确实藏着关键破绽。',
    pinyin: 'Wǒ bǎ měi tiáo xìjié dōu héduì hǎo le, zhè lǐmiàn quèshí cáng zhe guānjiàn pòzhàn.',
    vi: 'Thiếp đã đối chiếu kỹ từng chi tiết rồi, bên trong quả thực giấu sơ hở mấu chốt.',
    pose: 'Soi chiếu bằng chứng · Lý lẽ sắc bén',
  },
  'Mộ Dung Sương': {
    hanzi: '放心交给我吧，只要有异常动静，我立刻带人把路口封住！',
    pinyin: 'Fàngxīn jiāo gěi wǒ ba, zhǐyào yǒu yìcháng dòngjing, wǒ lìkè dài rén bǎ lùkǒu fēngzhù!',
    vi: 'Cứ yên tâm giao cho ta, chỉ cần có động tĩnh lạ ta lập tức dẫn quân chốt chặt ngả đường!',
    pose: 'Ánh mắt cảnh giác · Hộ giá sẵn sàng',
  },
  'Tô Minh Nguyệt': {
    hanzi: '商路上的账目和风声我都打听清楚了，绝不会让他们蒙混过关。',
    pinyin: 'Shānglù shàng de zhàngmù hé fēngshēng wǒ dōu dǎting qīngchu le, jué búhuì ràng tāmen ménghùn guòguān.',
    vi: 'Sổ sách và tin tức trên thương lộ thiếp đã dò rõ cả rồi, tuyệt không để chúng qua mặt.',
    pose: 'Tinh tường sổ sách · Khí chất thương hội',
  },
  'Diệp Thanh Dao': {
    hanzi: '路上风沙大、环境复杂，大家先把清热药茶带着，保重身体要紧。',
    pinyin: 'Lùshang fēngshā dà, huánjìng fùzá, dàjiā xiān bǎ qīngrè yàochá dàizhe, bǎozhòng shēntǐ yàojǐn.',
    vi: 'Dọc đường gió cát lớn, hoàn cảnh phức tạp, mọi người mang sẵn trà thanh nhiệt giữ gìn sức khỏe nhé.',
    pose: 'Ôn hòa chu đáo · Kiểm tra dược thảo',
  },
  'Thẩm Thanh Loan': {
    hanzi: '我已经把口供和账目编号都记清楚了，随时可以拿出来对照！',
    pinyin: 'Wǒ yǐjīng bǎ kǒugòng hé zhàngmù biānhào dōu jì qīngchu le, suíshí kěyǐ ná chūlái duìzhào!',
    vi: 'Muội đã ghi rõ khẩu cung và số hiệu sổ sách rồi, lúc nào cũng mang ra đối chiếu được!',
    pose: 'Chăm chú ghi chép · Nhanh nhẹn hoạt bát',
  },
  'Tào Mạnh Linh': {
    hanzi: '这种做假账的小把戏逃不过我的眼睛，我把差额全算出来了！',
    pinyin: 'Zhè zhǒng zuò jiǎzhàng de xiǎo bǎxì táobuguò wǒ de yǎnjing, wǒ bǎ chā\'é quán suàn chūlái le!',
    vi: 'Mấy trò làm sổ giả này không qua mắt ta được đâu, ta tính sạch phần chênh lệch ra rồi!',
    pose: 'Gõ bàn tính nhanh · Tinh quái sắc sảo',
  },
  'Hồ Hồng Nhung': {
    hanzi: '李大人果然越来越难对付了，不过这盘西行棋局还没下完呢。',
    pinyin: 'Lǐ dàrén guǒrán yuèláiyuè nán duìfu le, búguò zhè pán xīxíng qíjú hái méi xiàwán ne.',
    vi: 'Lý đại nhân quả nhiên càng lúc càng khó đối phó, nhưng ván cờ Tây Hành này vẫn chưa hạ màn đâu.',
    pose: 'Nụ cười bí hiểm · Đối đầu cân não',
  },
  'Ngụy Đồng Trọng': {
    hanzi: '朝廷把西域重任交给你，只要证据确凿，长安府一定全力支持！',
    pinyin: 'Cháotíng bǎ Xīyù zhòngrèn jiāo gěi nǐ, zhǐyào zhèngjù quèzáo, Cháng\'ānfǔ yídìng quánlì zhīchí!',
    vi: 'Triều đình giao trọng trách Tây Vực cho ngươi, chỉ cần chứng cứ xác thực, Phủ Trường An hết sức ủng hộ!',
    pose: 'Uy nghiêm đĩnh đạc · Ủng hộ Khâm sai',
  },
  'Lâm Văn Tuân': {
    hanzi: '凡事越到紧要关头，越要沉得住气，把每份证据都留好底稿。',
    pinyin: 'Fánshì yuè dào jǐnyào guāntóu, yuè yào chéndezhùqì, bǎ měi fèn zhèngjù dōu liúhǎo dǐgǎo.',
    vi: 'Mọi việc càng tới lúc then chốt càng phải giữ bình tĩnh, cất kỹ bản sao từng chứng cứ.',
    pose: 'Thâm trầm lão luyện · Căn dặn sâu xa',
  },
  'Trình Vân Lăng': {
    hanzi: '兄弟们早就把城外小路守好了，绝不让一个刺客溜过去！',
    pinyin: 'Xiōngdìmen zǎo jiù bǎ chéngwài xiǎolù shǒuhǎo le, jué bú ràng yí gè cìkè liū guòqù!',
    vi: 'Anh em sớm đã chốt chặt đường nhỏ ngoài thành rồi, tuyệt không để một tên thích khách nào lọt qua!',
    pose: 'Hào sảng nhiệt huyết · Tiếp ứng kịp thời',
  },
};

function pickSupportingSpeaker(cast: string[], leadSpeaker: string, indexOffset: number): string {
  const candidates = cast.filter((name) => !leadSpeaker.includes(name) && !name.includes(leadSpeaker));
  if (candidates.length === 0) return leadSpeaker === 'Lý Triêu Tu' ? 'Bùi Chiêu Ly' : 'Lý Triêu Tu';
  return candidates[indexOffset % candidates.length];
}

function getReactionForSpeaker(speaker: string) {
  for (const key of Object.keys(CAST_REACTIONS)) {
    if (speaker.includes(key) || key.includes(speaker)) {
      return CAST_REACTIONS[key];
    }
  }
  return CAST_REACTIONS['Bùi Chiêu Ly'];
}

function buildComposedLayoutForScene(
  hoi: number,
  sceneNumber: number,
  cast: string[],
  leadSpeaker: string,
  title: string
): ComposedComicLayout {
  const [bgPrimary, bgSecondary] = HSK3_SCENE_BACKDROPS[hoi] ?? HSK3_SCENE_BACKDROPS[1];
  const variant = COMPOSED_VARIANTS[(sceneNumber - 1) % COMPOSED_VARIANTS.length];
  const leadPortrait = getHoi1SpeakerPortrait(leadSpeaker);
  const co1 = pickSupportingSpeaker(cast, leadSpeaker, 0);
  const co2 = pickSupportingSpeaker(cast, leadSpeaker, 1);

  return {
    variant,
    cells: [
      {
        imageUrl: sceneNumber % 2 === 1 ? bgPrimary : bgSecondary,
        alt: `${title} — Bối cảnh Tây Hành`,
        objectPosition: '50% 45%',
        toneFilter: 'contrast(1.04) saturate(1.06)',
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

interface Hsk3BespokeSceneConfig {
  image: string;
  panels: Array<{
    speaker: string;
    pose: string;
    hanzi: string;
    pinyin: string;
    vi: string;
    bubbleAnchor: { left: number; top: number; maxWidth: number; tail: BubbleTailDirection };
  }>;
}

/**
 * Tranh truyện tranh vẽ riêng cho từng Hồi HSK 3 (tỷ lệ 4:3, viền giấy cổ Đại Đường)
 * Khi có tranh vẽ riêng, mỗi cảnh hiển thị nguyên bản full-page art thay cho khung ghép composedLayout.
 */
const HSK3_BESPOKE_SCENES: Record<number, Record<number, Hsk3BespokeSceneConfig>> = {
  1: {
    1: {
      image: '/assets/aistudio/H_i_1_C_nh_1_0c4788bc.webp',
      panels: [
        {
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung trên trái · Ngụy đại nhân trang trọng trao Kim bài Ngũ phẩm Khâm sai cho Lý Triêu Tu',
          hanzi: '朝廷决定派你西行查案，你必须把金牌保管好！',
          pinyin: 'Cháotíng juédìng pài nǐ xīxíng chá\'àn, nǐ bìxū bǎ jīnpái bǎoguǎn hǎo!',
          vi: 'Triều đình quyết định cử ngươi tây hành tra án, ngươi nhất định phải bảo quản kỹ kim bài!',
          bubbleAnchor: { left: 6, top: 46, maxWidth: 35, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải & dưới · Cất Kim bài Khâm sai cùng mật kiện vào tráp sắt khóa kín',
          hanzi: '我把钦差金牌和密件都放进铁盒里了，绝对不会弄丢！',
          pinyin: 'Wǒ bǎ qīnchāi jīnpái hé mìjiàn dōu fàngjìn tiěhé lǐ le, juéduì búhuì nòngdiū!',
          vi: 'Ta đã đặt kim bài Khâm sai và mật kiện vào hết trong hộp sắt rồi, tuyệt đối không làm mất!',
          bubbleAnchor: { left: 5, top: 63, maxWidth: 32, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cầm cuộn công văn đối chiếu lại hành trang trước giờ xuất phát',
          hanzi: '我已经把公文和行李清单整理好了，天一亮就能启程！',
          pinyin: 'Wǒ yǐjīng bǎ gōngwén hé xíngli qīngdān zhěnglǐ hǎo le, tiān yí liàng jiù néng qǐchéng!',
          vi: 'Thiếp đã sắp xếp xong công văn và danh sách hành lý rồi, trời vừa sáng là khởi hành được!',
          bubbleAnchor: { left: 58, top: 80, maxWidth: 36, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_1_C_nh_2_3f14735c.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Đứng dưới cổng Tây Trường An nhìn Mộ Dung Sương dẫn đội kỵ binh hộ giá',
          hanzi: '慕容将军把西门护卫队安排得真妥当，大家安心多了！',
          pinyin: 'Mùróng jiāngjūn bǎ Xīmén hùwèiduì ānpái de zhēn tuǒdang, dàjiā ānxīn duō le!',
          vi: 'Mộ Dung tướng quân sắp xếp đội hộ vệ cổng Tây chu đáo quá, mọi người yên tâm hơn hẳn!',
          bubbleAnchor: { left: 36, top: 6, maxWidth: 30, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Nhảy phắt xuống lưng chiến mã đen, khí thế lẫm liệt nhận lệnh hộ tống',
          hanzi: '请大家放心，这一路我一定会把你们照顾好！',
          pinyin: 'Qǐng dàjiā fàngxīn, zhè yílù wǒ yídìng huì bǎ nǐmen zhàogù hǎo!',
          vi: 'Xin mọi người yên tâm, suốt chặng đường này ta nhất định sẽ chăm lo chu toàn cho mọi người!',
          bubbleAnchor: { left: 5, top: 80, maxWidth: 36, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Căn dặn Mộ Dung Sương giữ gìn sức khỏe trên đường gió bụi Tây Vực',
          hanzi: '路上风沙很大，你也要照顾好自己，别让大家担心！',
          pinyin: 'Lùshang fēngshā hěn dà, nǐ yě yào zhàogù hǎo zìjǐ, bié ràng dàjiā dānxīn!',
          vi: 'Dọc đường gió cát lớn lắm, tỷ cũng phải chăm sóc bản thân thật tốt, đừng để mọi người lo lắng!',
          bubbleAnchor: { left: 46, top: 80, maxWidth: 46, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_1_C_nh_3_ad1af493.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên phải · Ôm bó thẻ tre thương lộ cười rạng rỡ báo cáo sổ sách các dịch trạm',
          hanzi: '我已经把西域各驿站的旧账本都整理好了，随时能查！',
          pinyin: 'Wǒ yǐjīng bǎ Xīyù gè yìzhàn de jiù zhàngběn dōu zhěnglǐ hǎo le, suíshí néng chá!',
          vi: 'Ta đã sắp xếp xong toàn bộ sổ cũ các dịch trạm Tây Vực rồi, lúc nào cũng tra được!',
          bubbleAnchor: { left: 34, top: 6, maxWidth: 36, tail: 'right' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới trái · Gảy bàn tính rà soát số ngựa, nước uống và lương thảo cho cả đoàn',
          hanzi: '我先把马匹和粮草数目核对好，然后再交给车队装车！',
          pinyin: 'Wǒ xiān bǎ mǎpǐ hé liángcǎo shùmù héduì hǎo, ránhòu zài jiāogěi chēduì zhuāngchē!',
          vi: 'Muội đối chiếu xong số ngựa và lương thảo trước, sau đó mới giao cho đội xe chất hàng!',
          bubbleAnchor: { left: 5, top: 80, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Đóng dấu sáp đỏ niêm phong rương hành lý chắc chắn trên xe ngựa',
          hanzi: '我把行李箱都锁紧贴好封条了，一路上绝对不会松开！',
          pinyin: 'Wǒ bǎ xínglixiāng dōu suǒjǐn tiēhǎo fēngtiáo le, yílù shang juéduì búhuì sōngkāi!',
          vi: 'Thiếp đã khóa chặt và dán niêm phong các rương hành lý rồi, dọc đường tuyệt đối không bung ra!',
          bubbleAnchor: { left: 50, top: 80, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_1_C_nh_4_e0fc0368.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên trái · Sắp xếp lọ giải độc, nhân sâm và túi trà thanh nhiệt trong đình liễu',
          hanzi: '我把解毒丸和清热茶包都分好了，路上必须按时喝！',
          pinyin: 'Wǒ bǎ jiědúwán hé qīngrè chábāo dōu fēnhǎo le, lùshang bìxū ànshí hē!',
          vi: 'Thiếp đã chia sẵn hoàn giải độc và gói trà thanh nhiệt rồi, dọc đường nhất định phải uống đúng giờ!',
          bubbleAnchor: { left: 58, top: 5, maxWidth: 37, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Trân trọng đón lấy túi dược sa mạc từ tay Diệp Thanh Dao',
          hanzi: '多谢青瑶姑娘，我一定会把这些香囊和药瓶收好！',
          pinyin: 'Duōxiè Qīngyáo gūniang, wǒ yídìng huì bǎ zhèxiē xiāngnáng hé yàopíng shōuhǎo!',
          vi: 'Đa tạ Thanh Dao cô nương, ta nhất định sẽ cất giữ cẩn thận những túi thơm và lọ thuốc này!',
          bubbleAnchor: { left: 60, top: 25, maxWidth: 35, tail: 'bottom-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Nhận túi dược thêu hoa, mỉm cười hứa sẽ nhắc cả đoàn dùng thuốc đúng giờ',
          hanzi: '青瑶妹妹别担心，我会按你的嘱咐照顾好大家！',
          pinyin: 'Qīngyáo mèimei bié dānxīn, wǒ huì àn nǐ de zhǔfù zhàogù hǎo dàjiā!',
          vi: 'Thanh Dao muội đừng lo lắng, tỷ sẽ làm theo lời muội dặn chăm sóc chu đáo cho mọi người!',
          bubbleAnchor: { left: 48, top: 80, maxWidth: 45, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_1_C_nh_5_f8325f97.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Trải bản đồ thương lộ Tây Vực ngoài cổng Tây cùng Lý Triêu Tu và Bùi Chiêu Ly',
          hanzi: '我把沿途驿站和官道都标在地图上了，路线非常清楚！',
          pinyin: 'Wǒ bǎ yántú yìzhàn hé guāndào dōu biāo zài dìtú shang le, lùxiàn fēicháng qīngchu!',
          vi: 'Ta đã đánh dấu hết các dịch trạm và quan đạo lên bản đồ rồi, lộ trình vô cùng rõ ràng!',
          bubbleAnchor: { left: 64, top: 6, maxWidth: 31, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Chỉ tay dọc đường đỏ nối liền Trường An, Hàm Cốc Quan và Ngọc Môn Quan',
          hanzi: '我们先查函谷关驿站，再去凉州商号，最后直奔玉门关！',
          pinyin: 'Wǒmen xiān chá Hángǔguān yìzhàn, zài qù Liángzhōu shānghào, zuìhòu zhíbèn Yùménguān!',
          vi: 'Chúng ta trước tiên tra dịch trạm Hàm Cốc Quan, kế đến sang thương hiệu Lương Châu, cuối cùng thẳng tiến Ngọc Môn Quan!',
          bubbleAnchor: { left: 5, top: 51, maxWidth: 37, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Ba người sánh vai hiên ngang trước đoàn xe Tây Hành sẵn sàng lên đường',
          hanzi: '先稳住脚跟，然后沿地图细查，最后一定能把案子查清！',
          pinyin: 'Xiān wěnzhù jiǎogēn, ránhòu yán dìtú xìchá, zuìhòu yídìng néng bǎ ànzi cháqīng!',
          vi: 'Trước tiên giữ vững trận địa, sau đó lần theo bản đồ điều tra kỹ, cuối cùng nhất định phá rõ vụ án!',
          bubbleAnchor: { left: 48, top: 80, maxWidth: 46, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_1_C_nh_6_d5df08d0.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên trái · Đón chim bồ câu trắng đáp xuống găng tay giữa hoàng hôn đỏ rực',
          hanzi: '快看！前方的信鸽飞回来了，我马上把密信拿出来！',
          pinyin: 'Kuài kàn! Qiánfāng de xìngē fēi huílái le, wǒ mǎshàng bǎ mìxìn ná chūlái!',
          vi: 'Mau nhìn kìa! Chim bồ câu phía trước bay về rồi, ta lấy mật thư ra ngay đây!',
          bubbleAnchor: { left: 5, top: 36, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Sững sờ cùng Lý Triêu Tu đọc mảnh mật báo cháy xém viền',
          hanzi: '不好了！函谷关驿站的账房昨晚突然起火，我们必须加快速度！',
          pinyin: 'Bùhǎo le! Hángǔguān yìzhàn de zhàngfáng zuówǎn tūrán qǐhuǒ, wǒmen bìxū jiākuài sùdù!',
          vi: 'Hỏng rồi! Phòng sổ sách dịch trạm Hàm Cốc Quan tối qua đột nhiên bốc cháy, ta phải tăng tốc ngay!',
          bubbleAnchor: { left: 49, top: 51, maxWidth: 44, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Phi ngựa như bay cùng Mộ Dung Sương và kỵ binh thẳng tiến Hàm Cốc Quan',
          hanzi: '全队听令，先把重车留在后面，轻骑连夜赶往函谷关！',
          pinyin: 'Quánduì tīnglìng, xiān bǎ zhòngchē liú zài hòumiàn, qīngqí liányè gǎnwǎng Hángǔguān!',
          vi: 'Toàn đội nghe lệnh, trước tiên để xe nặng lại phía sau, khinh kỵ xuyên đêm lao tới Hàm Cốc Quan!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
  },
  2: {
    1: {
      image: '/assets/aistudio/H_i_2_C_nh_1_8b7f9437.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Đoàn Khâm sai tiến tới Hàm Cốc Quan thấy khói bốc lên từ mái dịch trạm',
          hanzi: '不好，函谷关驿站的档案房刚被火烧坏了！',
          pinyin: 'Bùhǎo, Hángǔguān yìzhàn de dàng\'ànfáng gāng bèi huǒ shāohuài le!',
          vi: 'Không hay rồi, phòng hồ sơ dịch trạm Hàm Cốc Quan vừa bị lửa thiêu hỏng!',
          bubbleAnchor: { left: 48, top: 6, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Dịch thừa Hàm Cốc Quan',
          pose: 'Khung dưới trái · Hốt hoảng chạy ra bẩm báo vụ cháy phòng sổ sách đêm qua',
          hanzi: '大人饶命！昨晚油灯被打翻，账本全被烧掉了！',
          pinyin: 'Dàrén ráomìng! Zuówǎn yóudēng bèi dǎfān, zhàngběn quán bèi shāodiào le!',
          vi: 'Đại nhân tha mạng! Đêm qua đèn dầu bị đổ, sổ sách đều bị thiêu rụi cả rồi!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 35, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Kiểm tra vết cạy khóa cửa gỗ từ bên trong cùng Bùi Chiêu Ly',
          hanzi: '驿站的门锁是从里面撬开的，这场火绝对不是意外！',
          pinyin: 'Yìzhàn de ménsuǒ shì cóng lǐmiàn qiàokāi de, zhè chǎng huǒ juéduì búshì yìwài!',
          vi: 'Khóa cửa dịch trạm bị cạy từ bên trong, trận cháy này tuyệt đối không phải tai nạn!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 42, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_2_C_nh_2_48f255a3.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Đối chiếu dấu vết cháy giả và bản đồ vận chuyển trước cửa ải',
          hanzi: '真正的账本其实没被烧掉，是被凶手偷偷换走了！',
          pinyin: 'Zhēnzhèng de zhàngběn qíshí méi bèi shāodiào, shì bèi xiōngshǒu tōutōu huànzǒu le!',
          vi: 'Cuốn sổ thật kỳ thực không hề bị đốt mất, mà đã bị hung thủ lén đánh tráo mang đi rồi!',
          bubbleAnchor: { left: 62, top: 37, maxWidth: 32, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Chỉ tuyến đường đỏ qua ba cửa ải Tây Hành trên bản đồ cổ',
          hanzi: '官银三天前刚过函谷关，线索肯定还藏在驿站附近。',
          pinyin: 'Guānyín sāntiān qián gāng guò Hángǔguān, xiànsuǒ kěndìng hái cáng zài yìzhàn fùjìn.',
          vi: 'Bạc công ba ngày trước vừa qua Hàm Cốc Quan, manh mối chắc chắn vẫn giấu quanh dịch trạm.',
          bubbleAnchor: { left: 5, top: 52, maxWidth: 34, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu và Bùi Chiêu Ly hạ lệnh phong tỏa dịch trạm',
          hanzi: '我马上封锁驿站前后门，绝不让纵火贼逃掉！',
          pinyin: 'Wǒ mǎshàng fēngsuǒ yìzhàn qiánhòumén, jué búràng zònghuǒzéi táodiào!',
          vi: 'Ta lập tức phong tỏa cửa trước sau dịch trạm, tuyệt không để kẻ phóng hỏa chạy thoát!',
          bubbleAnchor: { left: 43, top: 81, maxWidth: 48, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_2_C_nh_3_3b6272d8.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên trái · Cười tinh quái gõ từng viên gạch bên ống khói nhà bếp',
          hanzi: '嘿嘿，这块烟囱砖敲起来是空的！真账本果然没被烧掉！',
          pinyin: 'Hēihēi, zhè kuài yāncōngzhuān qiāo qǐlái shì kōng de! Zhēn zhàngběn guǒrán méi bèi shāodiào!',
          vi: 'Hì hì, viên gạch ống khói này gõ lên nghe rỗng ruột! Sổ thật quả nhiên chưa bị đốt mất!',
          bubbleAnchor: { left: 32, top: 7, maxWidth: 23, tail: 'left' },
        },
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung dưới trái · Mở ống đồng bọc giấy dầu lấy ra cuốn sổ vận chuyển thật',
          hanzi: '我猜真账本一定被他藏在烟囱旁边，果然找到了！',
          pinyin: 'Wǒ cāi zhēn zhàngběn yídìng bèi tā cáng zài yāncōng pángbiān, guǒrán zhǎodào le!',
          vi: 'Ta đoán sổ thật nhất định bị hắn giấu cạnh ống khói, quả nhiên tìm thấy rồi!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 31, tail: 'bottom-right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Vui mừng trước cuốn sổ thật còn nguyên vẹn không bị cháy',
          hanzi: '太棒了！幸好账本包在油纸里，一点儿也没被损坏！',
          pinyin: 'Tài bàng le! Xìnghǎo zhàngběn bāo zài yóuzhǐ lǐ, yìdiǎnr yě méi bèi sǔnhuài!',
          vi: 'Tuyệt quá! May mà cuốn sổ bọc trong giấy dầu, chẳng bị hư hại chút nào!',
          bubbleAnchor: { left: 50, top: 48, maxWidth: 42, tail: 'bottom-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_2_C_nh_4_af57768b.webp',
      panels: [
        {
          speaker: 'Kẻ phóng hỏa dịch trạm',
          pose: 'Khung trên trái · Lén cởi dây ngựa sau chuồng định mang tay nải bỏ trốn',
          hanzi: '不好，钦差快查到我头上了，趁现在赶紧骑马溜走！',
          pinyin: 'Bùhǎo, qīnchāi kuài chádào wǒ tóushàng le, chèn xiànzài gǎnjǐn qímǎ liūzǒu!',
          vi: 'Nguy rồi, Khâm sai sắp tra tới đầu mình, tranh thủ lúc này mau cưỡi ngựa chuồn thôi!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 29, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải · Tung dây thừng trói gọn tên thư lại phóng hỏa giữa sân sau',
          hanzi: '你的行踪早就被我们发现了，老实交代是谁指使的！',
          pinyin: 'Nǐ de xíngzōng zǎo jiù bèi wǒmen fāxiàn le, lǎoshi jiāodài shì shéi zhǐshǐ de!',
          vi: 'Hành tung của ngươi sớm đã bị chúng ta phát hiện rồi, thành thật khai xem ai sai khiến!',
          bubbleAnchor: { left: 41, top: 37, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Thẩm vấn kẻ đốt trạm bị trói quỳ trước chuồng ngựa',
          hanzi: '真账本已经被我们找到了，说出红骆驼商队的秘密吧！',
          pinyin: 'Zhēn zhàngběn yǐjīng bèi wǒmen zhǎodào le, shuōchū Hóngluòtuo shāngduì de mìmì ba!',
          vi: 'Cuốn sổ thật đã bị chúng ta tìm thấy rồi, hãy khai ra bí mật của thương đoàn Lạc Đà Đỏ đi!',
          bubbleAnchor: { left: 9, top: 52, maxWidth: 36, tail: 'bottom-right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_2_C_nh_5_becab990.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên · Chỉ vào dấu mực đỏ hình con lạc đà in trên trang sổ thật',
          hanzi: '快看这页！上面盖着鲜红的“红骆驼”商队印章！',
          pinyin: 'Kuài kàn zhè yè! Shàngmiàn gài zhe xiānhóng de "Hóngluòtuo" shāngduì yìnzhāng!',
          vi: 'Mau xem trang này! Phía trên đóng dấu đỏ chói của thương đoàn "Lạc Đà Đỏ"!',
          bubbleAnchor: { left: 55, top: 7, maxWidth: 35, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Đối chiếu số xe bạc công bị ghi khống thành lá trà',
          hanzi: '十二辆官银车被记成了茶叶，全都运往陇右草原！',
          pinyin: 'Shí\'èr liàng guānyínchē bèi jìchéng le cháyè, quándōu yùnwǎng Lǒngyòu cǎoyuán!',
          vi: 'Mười hai xe bạc công bị ghi khống thành lá trà, toàn bộ đều chuyển lên thảo nguyên Lũng Hữu!',
          bubbleAnchor: { left: 5, top: 52, maxWidth: 25, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Khoanh dấu tuyến vận chuyển trên bản đồ dưới ánh nến',
          hanzi: '纵火贼果然是被红骆驼收买的，他们想把罪证全部烧毁！',
          pinyin: 'Zònghuǒzéi guǒrán shì bèi Hóngluòtuo shōumǎi de, tāmen xiǎng bǎ zuìzhèng quánbù shāohuǐ!',
          vi: 'Tên phóng hỏa quả nhiên bị Lạc Đà Đỏ mua chuộc, chúng định thiêu hủy toàn bộ tang chứng!',
          bubbleAnchor: { left: 34, top: 81, maxWidth: 46, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_2_C_nh_6_45384887.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Bình minh bừng sáng trên đỉnh đèo Hàm Cốc mở ra thảo nguyên Lũng Hữu',
          hanzi: '真账本和证词都收好了，翻过函谷关就是陇右草原！',
          pinyin: 'Zhēn zhàngběn hé zhèngcí dōu shōuhǎo le, fānguò Hángǔguān jiùshì Lǒngyòu cǎoyuán!',
          vi: 'Sổ thật và lời khai đều thu thập xong rồi, vượt qua đèo Hàm Cốc là tới thảo nguyên Lũng Hữu!',
          bubbleAnchor: { left: 48, top: 7, maxWidth: 42, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới · Dẫn đầu đội kỵ binh tung vó đuổi theo dấu Lạc Đà Đỏ',
          hanzi: '快马加鞭！绝不能让假银车队被他们转移出境！',
          pinyin: 'Kuàimǎ jiābiān! Jué bùnéng ràng jiǎyín chēduì bèi tāmen zhuǎnyí chūjìng!',
          vi: 'Thúc ngựa tiến nhanh! Tuyệt không thể để đoàn xe bạc giả bị chúng tẩu tán qua biên giới!',
          bubbleAnchor: { left: 5, top: 55, maxWidth: 30, tail: 'bottom-right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Cưỡi bạch mã song hành tràn đầy khí thế tiến sang Hồi 3',
          hanzi: '只要顺着红骆驼印记追下去，我们一定能截住假银队！',
          pinyin: 'Zhǐyào shùn zhe hóng luòtuo yìnjì zhuī xiàqù, wǒmen yídìng néng jiézhù jiǎyínduì!',
          vi: 'Chỉ cần lần theo dấu Lạc Đà Đỏ đuổi tiếp, chúng ta nhất định chặn được đoàn bạc giả!',
          bubbleAnchor: { left: 61, top: 47, maxWidth: 33, tail: 'bottom-right' },
        },
      ],
    },
  },
  3: {
    1: {
      image: '/assets/aistudio/H_i_3_C_nh_1_0add37cc.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Quán sát trại ngựa trống không giữa thảo nguyên',
          hanzi: '军马一夜之间全都不见了，附近一定藏着接应的人！',
          pinyin: 'Jūnmǎ yíyè zhījiān quándōu bújiàn le, fùjìn yídìng cáng zhe jiēyìng de rén!',
          vi: 'Chiến mã chỉ sau một đêm đã biến mất sạch, gần đây nhất định có kẻ tiếp ứng!',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 36, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Lắng nghe quan coi trại báo án',
          hanzi: '守卫昨晚听见奇怪的笛声就睡着了，三十匹战马一匹也没找到！',
          pinyin: 'Shǒuwèi zuówǎn tīngjiàn qíguài de díshēng jiù shuìzháo le, sānshí pǐ zhànmǎ yì pǐ yě méi zhǎodào!',
          vi: 'Lính gác tối qua nghe thấy tiếng sáo lạ rồi ngủ thiếp đi, 30 chiến mã chẳng tìm thấy con nào!',
          bubbleAnchor: { left: 5, top: 51, maxWidth: 36, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Mộ Dung Sương kiểm tra dấu móng ngựa',
          hanzi: '地上的马蹄印很深，我们先别急，把草料和马蹄印都看清楚！',
          pinyin: 'Dìshàng de mǎtíyìn hěn shēn, wǒmen xiān bié jí, bǎ cǎoliào hé mǎtíyìn dōu kàn qīngchu!',
          vi: 'Dấu móng ngựa trên đất rất sâu, ta đừng vội, hãy xem thật rõ cả cỏ khô lẫn dấu móng!',
          bubbleAnchor: { left: 54, top: 51, maxWidth: 36, tail: 'bottom-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_3_C_nh_2_f4207987.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên · Kiểm tra nhúm thảo mộc lạ lẫn trong máng cỏ khô',
          hanzi: '我看清楚了，草料里混着迷魂草，守卫才全睡着了！',
          pinyin: 'Wǒ kàn qīngchu le, cǎoliào lǐ hùn zhe míhúncǎo, shǒuwèi cái quán shuìzháo le!',
          vi: 'Thiếp nhìn rõ rồi, trong cỏ khô trộn cỏ mê hồn nên lính gác mới ngủ say cả!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 26, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Đối chiếu lá cỏ mê hồn cùng Diệp Thanh Dao',
          hanzi: '这种醉马草只有草原深处才有，说明偷马贼非常熟悉附近环境。',
          pinyin: 'Zhè zhǒng zuìmǎcǎo zhǐyǒu cǎoyuán shēnchù cái yǒu, shuōmíng tōumǎzéi fēicháng shúxī fùjìn huánjìng.',
          vi: 'Loại Túy Mã Thảo này chỉ sâu trong thảo nguyên mới có, chứng tỏ bọn trộm rất rành địa hình quanh đây.',
          bubbleAnchor: { left: 5, top: 56, maxWidth: 24, tail: 'right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Ghi nhanh đặc điểm dược thảo vào sổ tay',
          hanzi: '草药的样子我都记完了，顺着药草和脚印一定能查到线索！',
          pinyin: 'Cǎoyào de yàngzi wǒ dōu jìwán le, shùn zhe yàocǎo hé jiǎoyìn yídìng néng chádào xiànsuǒ!',
          vi: 'Đặc điểm thảo dược muội đều ghi xong hết rồi, lần theo cỏ thuốc và dấu chân ắt tra ra manh mối!',
          bubbleAnchor: { left: 68, top: 50, maxWidth: 26, tail: 'bottom-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_3_C_nh_3_76789ab8.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái · Chỉ vào dấu móng ngựa khả nghi ven suối',
          hanzi: '差点儿看错了！他们把马蹄铁反着钉，想引我们走错方向！',
          pinyin: 'Chàdiǎnr kàncuò le! Tāmen bǎ mǎtítiě fǎnzhe dīng, xiǎng yǐn wǒmen zǒucuò fāngxiàng!',
          vi: 'Suýt chút nữa nhìn nhầm! Bọn chúng đóng ngược móng ngựa để dụ ta đi sai hướng!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 25, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải · Chỉ cành cây gãy và dấu vết đổ hướng về hẻm núi Tây',
          hanzi: '你看西边折断的树枝和马毛，战马其实被赶进西面山谷了！',
          pinyin: 'Nǐ kàn xībiān zhéduàn de shùzhī hé mǎmáo, zhànmǎ qíshí bèi gǎnjìn xīmiàn shāngǔ le!',
          vi: 'Nhìn cành cây gãy và lông ngựa phía Tây kìa, chiến mã kỳ thực bị lùa vào thung lũng phía Tây!',
          bubbleAnchor: { left: 53, top: 6, maxWidth: 26, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Bắt bài mưu đóng ngược móng sắt',
          hanzi: '好一招反钉马蹄！幸好昭璃看得仔细，我们立刻往西追！',
          pinyin: 'Hǎo yì zhāo fǎndīng mǎtí! Xìnghǎo Zhāolí kàn de zǐxì, wǒmen lìkè wǎng xī zhuī!',
          vi: 'Đúng là chiêu đóng ngược móng ngựa hiểm thật! May có Chiêu Ly nhìn kỹ, ta lập tức đuổi về phía Tây!',
          bubbleAnchor: { left: 55, top: 82, maxWidth: 38, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_3_C_nh_4_d998fc70.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Đứng trên mỏm đá hoàng hôn thổi hiệu sáo quân mã',
          hanzi: '你听见了吗？是我的战马在山谷里回应哨声！',
          pinyin: 'Nǐ tīngjiàn le ma? Shì wǒ de zhànmǎ zài shāngǔ lǐ huíyìng shàoshēng!',
          vi: 'Chàng nghe thấy không? Là chiến mã của ta đang đáp lại tiếng sáo trong thung lũng!',
          bubbleAnchor: { left: 48, top: 7, maxWidth: 42, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Lắng nghe tiếng ngựa hí vọng lên từ hẻm đá',
          hanzi: '我也听见了！声音就在前面那道石峡里面，果然藏在那里！',
          pinyin: 'Wǒ yě tīngjiàn le! Shēngyīn jiù zài qiánmiàn nà dào shíxiá lǐmiàn, guǒrán cáng zài nàlǐ!',
          vi: 'Ta cũng nghe thấy rồi! Tiếng hí vang lên ngay trong hẻm đá phía trước, quả nhiên giấu ở đó!',
          bubbleAnchor: { left: 5, top: 79, maxWidth: 35, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Phấn khởi nhìn Mộ Dung Sương chỉ lối đột kích',
          hanzi: '慕容将军的军哨太厉害了，趁天还没全黑，我们快去救战马！',
          pinyin: 'Mùróng jiāngjūn de jūnshào tài lìhai le, chèn tiān hái méi quán hēi, wǒmen kuài qù jiù zhànmǎ!',
          vi: 'Sáo quân mã của Mộ Dung tướng quân lợi hại quá, tranh thủ trời chưa tối hẳn ta mau đi cứu chiến mã!',
          bubbleAnchor: { left: 45, top: 80, maxWidth: 38, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_3_C_nh_5_3f2db919.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên trái · Dẫn kỵ binh phá rào gỗ truy kích bọn trộm ngựa',
          hanzi: '偷马贼一个都别想跑！把石谷出口全都给我拦住！',
          pinyin: 'Tōumǎzéi yí gè dōu bié xiǎng pǎo! Bǎ shígǔ chūkǒu quándōu gěi wǒ lánzhù!',
          vi: 'Bọn trộm ngựa một tên cũng đừng hòng thoát! Chặn kín toàn bộ lối ra hẻm đá cho ta!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 30, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải · Kiểm đếm đủ trọn vẹn 30 con chiến mã',
          hanzi: '太好了！三十匹战马一匹没少，全都找回来了！',
          pinyin: 'Tài hǎo le! Sānshí pǐ zhànmǎ yì pǐ méi shǎo, quándōu zhǎo huílái le!',
          vi: 'Tuyệt quá rồi! Ba mươi con chiến mã không thiếu một con, đều tìm về đủ cả!',
          bubbleAnchor: { left: 65, top: 6, maxWidth: 29, tail: 'bottom-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới · Cho chiến mã uống nước thảo dược giải mê bên suối',
          hanzi: '喝完这碗解药水，战马很快就能恢复力气，不会耽误赶路！',
          pinyin: 'Hēwán zhè wǎn jiěyàoshuǐ, zhànmǎ hěn kuài jiù néng huīfù lìqi, búhuì dānwu gǎnlù!',
          vi: 'Uống xong bát nước giải mê này, chiến mã sẽ mau chóng hồi sức, không lỡ hành trình đâu!',
          bubbleAnchor: { left: 6, top: 58, maxWidth: 31, tail: 'right' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_3_C_nh_6_2bb07b53.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Trải tấm bản đồ da cừu lấy từ yên ngựa bên lửa trại',
          hanzi: '我在贼人马鞍下找到了这张羊皮图，上面画着凉州夜市和红骆驼！',
          pinyin: 'Wǒ zài zéirén mǎ\'ān xià zhǎodào le zhè zhāng yángpítú, shàngmiàn huà zhe Liángzhōu yèshì hé hóng luòtuo!',
          vi: 'Thiếp tìm thấy tấm bản đồ da cừu này dưới yên ngựa kẻ trộm, trên đó vẽ chợ đêm Lương Châu và Lạc Đà Đỏ!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Sáng tỏ toàn bộ âm mưu trì hoãn của kẻ địch',
          hanzi: '我全明白了！他们偷马是为了拖住我们，好在凉州夜市交货！',
          pinyin: 'Wǒ quán míngbai le! Tāmen tōumǎ shì wèile tuōzhù wǒmen, hǎo zài Liángzhōu yèshì jiāohuò!',
          vi: 'Ta hiểu hết rồi! Chúng trộm ngựa là để kìm chân ta, hòng kịp giao hàng ở chợ đêm Lương Châu!',
          bubbleAnchor: { left: 5, top: 52, maxWidth: 26, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Nắm chuôi đao quyết tâm tiến thẳng Lương Châu',
          hanzi: '既然看懂了他们的圈套，明早我们就快马直奔凉州夜市！',
          pinyin: 'Jìrán kàndǒng le tāmen de quāntào, míngzǎo wǒmen jiù kuàimǎ zhíbèn Liángzhōu yèshì!',
          vi: 'Đã nhìn thấu bẫy của chúng rồi, sáng mai ta phi ngựa thẳng tiến chợ đêm Lương Châu!',
          bubbleAnchor: { left: 32, top: 82, maxWidth: 42, tail: 'top-left' },
        },
      ],
    },
  },
  4: {
    1: {
      image: '/assets/aistudio/H_i_4_c_nh_1_02353750.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên · Dạo phố chợ đêm Lương Châu rực rỡ hoa đăng Tây Vực',
          hanzi: '凉州夜市真热闹！人们一边逛街，一边听西域音乐！',
          pinyin: 'Liángzhōu yèshì zhēn rènao! Rénmen yìbiān guàngjiē, yìbiān tīng Xīyù yīnyuè!',
          vi: 'Chợ đêm Lương Châu náo nhiệt quá! Mọi người vừa dạo phố vừa nghe nhạc Tây Vực!',
          bubbleAnchor: { left: 32, top: 6, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Nghe nghệ nhân Tây Vực gảy đàn Tỳ Bà bên thảm Ba Tư',
          hanzi: '西域客人真热情，大家一边喝茶一边听琵琶，街上到处都是灯笼。',
          pinyin: 'Xīyù kèrén zhēn rèqíng, dàjiā yìbiān hēchá yìbiān tīng pípá, jiēshàng dàochù dōu shì dēnglong.',
          vi: 'Khách Tây Vực thật nhiệt tình, mọi người vừa uống trà vừa nghe đàn tỳ bà, khắp phố đều treo đèn lồng.',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cùng Thẩm Thanh Loan và Bùi Chiêu Ly tiến về Hồ Cơ Tửu Lâu',
          hanzi: '别忘了我们是来查案的，快过去看看前面那座胡姬酒楼！',
          pinyin: 'Bié wàng le wǒmen shì lái chá\'àn de, kuài guòqù kànkan qiánmiàn nà zuò Hújī jiǔlóu!',
          vi: 'Đừng quên ta tới đây phá án, mau sang phía trước xem tòa Hồ Cơ Tửu Lâu kia!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_4_c_nh_2_d42add86.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Bước vào đại sảnh Hồ Cơ Tửu Lâu hai tầng rực ánh nến',
          hanzi: '我们悄悄走进去，看看他们到底在卖什么秘密货物！',
          pinyin: 'Wǒmen qiāoqiāo zǒu jìnqù, kànkan tāmen dàodǐ zài mài shénme mìmì huòwù!',
          vi: 'Chúng ta lặng lẽ bước vào trong xem rốt cuộc chúng đang bán thứ hàng bí mật gì!',
          bubbleAnchor: { left: 26, top: 6, maxWidth: 34, tail: 'bottom-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới trái · Thì thầm báo phát hiện khách lén trao thẻ tre mật mã dưới bàn',
          hanzi: '我刚才看见他们一边听琴，一边在桌下偷偷递竹牌！',
          pinyin: 'Wǒ gāngcái kànjiàn tāmen yìbiān tīngqín, yìbiān zài zhuōxià tōutōu dì zhúpái!',
          vi: 'Muội vừa thấy bọn họ vừa nghe đàn vừa lén chuyền thẻ tre dưới gầm bàn!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 28, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Trấn tĩnh quan sát toàn bộ sàn đấu giá ngầm trong tửu lâu',
          hanzi: '原来这里藏着地下拍卖会，我们坐下来慢慢看清楚！',
          pinyin: 'Yuánlái zhèlǐ cáng zhe dìxià pāimàihuì, wǒmen zuò xiàlái mànmàn kàn qīngchu!',
          vi: 'Hóa ra nơi này giấu một phiên đấu giá ngầm, ta cứ ngồi xuống từ từ quan sát cho rõ!',
          bubbleAnchor: { left: 57, top: 53, maxWidth: 36, tail: 'bottom-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_4_c_nh_3_70df79fb.webp',
      panels: [
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên trái · Vén rèm lầu hai cầm tẩu ngọc mỉm cười khiêu khích',
          hanzi: '苏大小姐大老远追过来了，这件铜瓶你敢出价吗？',
          pinyin: 'Sū dàxiǎojiě dàlǎoyuǎn zhuī guòlái le, zhè jiàn tóngpíng nǐ gǎn chūjià ma?',
          vi: 'Tô đại tiểu thư cất công đuổi xa tới tận đây, chiếc bình đồng này cô dám ra giá không?',
          bubbleAnchor: { left: 6, top: 35, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới trái · Giơ thẻ gỗ đấu giá thăm dò chiếc bình đồng hoa sen',
          hanzi: '那个刻着红莲花的古铜瓶有问题，我先把木牌举起来试探她！',
          pinyin: 'Nà ge kè zhe hóngliánhuā de gǔtóngpíng yǒu wèntí, wǒ xiān bǎ mùpái jǔ qǐlái shìtan tā!',
          vi: 'Chiếc bình đồng cổ khắc sen đỏ kia có vấn đề, muội cứ giơ thẻ gỗ lên thăm dò ả trước!',
          bubbleAnchor: { left: 5, top: 80, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Điềm tĩnh nâng chén trà chờ Tô Minh Nguyệt ra tay chốt hạ',
          hanzi: '别急，等胡红绒把底牌露出来，明月自然会出手压住全场！',
          pinyin: 'Bié jí, děng Hú Hóngróng bǎ dǐpái lù chūlái, Míngyuè zìrán huì chūshǒu yāzhù quánchǎng!',
          vi: 'Đừng vội, đợi Hồ Hồng Nhung lộ bài tẩy ra, Minh Nguyệt khắc sẽ ra tay áp đảo toàn trường!',
          bubbleAnchor: { left: 48, top: 80, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_4_c_nh_4_59d3c1e3.webp',
      panels: [
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên trái · Vừa thưởng trà vừa giơ thẻ vàng át vía toàn trường đấu giá',
          hanzi: '我一边品茶一边跟你慢慢玩，今天这铜瓶我必须拿回来！',
          pinyin: 'Wǒ yìbiān pǐnchá yìbiān gēn nǐ mànmàn wán, jīntiān zhè tóngpíng wǒ bìxū ná huílái!',
          vi: 'Thiếp vừa thưởng trà vừa từ từ chơi với cô, hôm nay chiếc bình đồng này thiếp nhất định lấy về!',
          bubbleAnchor: { left: 5, top: 44, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên phải · Nhíu mày tức giận trên lầu hai khi thua đấu giá',
          hanzi: '可恶！价钱抬得这么高，你们居然把铜瓶抢过去了！',
          pinyin: 'Kěwù! Jiàqian tái de zhème gāo, nǐmen jūrán bǎ tóngpíng qiǎng guòqù le!',
          vi: 'Đáng ghét! Đẩy giá lên cao đến thế mà các người dám cướp mất chiếc bình đồng!',
          bubbleAnchor: { left: 58, top: 38, maxWidth: 36, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Đón nhận chiếc bình đồng cổ vừa đấu giá thành công',
          hanzi: '铜瓶已经送过来了，我们马上回雅间仔细检查！',
          pinyin: 'Tóngpíng yǐjīng sòng guòlái le, wǒmen mǎshàng huí yǎjiān zǐxì jiǎnchá!',
          vi: 'Bình đồng đã được mang tới rồi, ta mau về phòng riêng kiểm tra kỹ!',
          bubbleAnchor: { left: 52, top: 81, maxWidth: 41, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_4_c_nh_5_c13af000.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Xoay mở đáy hai lớp bình đồng rút ra cuộn mật ước niêm sáp đỏ',
          hanzi: '快看！我从铜瓶暗格里把密约卷轴取出来了！',
          pinyin: 'Kuài kàn! Wǒ cóng tóngpíng àngé lǐ bǎ mìyuē juànzhóu qǔ chūlái le!',
          vi: 'Mau nhìn! Thiếp đã lấy được cuộn mật ước từ ngăn bí mật bình đồng ra rồi!',
          bubbleAnchor: { left: 24, top: 6, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Trải cuộn bản đồ mật ước chỉ ra 3 kho ngầm trên đại mạc',
          hanzi: '地图上标着三座沙漠暗仓，官银全被转运出玉门关了！',
          pinyin: 'Dìtú shàng biāo zhe sān zuò shāmò àncāng, guānyín quán bèi zhuǎnyùn chū Yùménguān le!',
          vi: 'Trên bản đồ đánh dấu ba kho ngầm sa mạc, bạc công đều bị tuồn ra ngoài Ngọc Môn Quan rồi!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 26, tail: 'bottom-right' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới phải · Cảnh báo Hồ Hồng Nhung sẽ ra tay trả đũa ngay trong đêm',
          hanzi: '胡红绒绝不会善罢甘休，我们必须趁夜立刻离开凉州！',
          pinyin: 'Hú Hóngróng jué búhuì shànbàgānxiū, wǒmen bìxū chènyè lìkè líkāi Liángzhōu!',
          vi: 'Hồ Hồng Nhung tuyệt không chịu bỏ qua đâu, chúng ta phải nhân đêm tối rời Lương Châu ngay!',
          bubbleAnchor: { left: 65, top: 81, maxWidth: 30, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_4_c_nh_6_3c6506d0.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Phát hiện sát thủ áo đen của Hồ Hồng Nhung mai phục trên mái ngói',
          hanzi: '不好，屋顶上突然跳出来一群黑衣刺客！',
          pinyin: 'Bùhǎo, wūdǐng shàng tūrán tiào chūlái yì qún hēiyī cìkè!',
          vi: 'Nguy rồi, trên mái nhà đột nhiên nhảy ra một đám sát thủ áo đen!',
          bubbleAnchor: { left: 20, top: 6, maxWidth: 34, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải · Cưỡi hắc mã vung Đường đao mở đường máu hộ giá',
          hanzi: '追兵马上就追上来了，大家跟我冲出城门！',
          pinyin: 'Zhuībīng mǎshàng jiù zhuī shànglái le, dàjiā gēn wǒ chōng chū chéngmén!',
          vi: 'Truy binh sắp đuổi kịp tới nơi rồi, mọi người theo ta xông ra khỏi cổng thành!',
          bubbleAnchor: { left: 56, top: 36, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới · Cả đoàn phi ngựa vượt cổng Tây Lương Châu tiến vào đại mạc ánh trăng',
          hanzi: '冲出西城门就是大漠了，我们一口气奔向石谷和敦煌！',
          pinyin: 'Chōng chū xīchéngmén jiùshì dàmò le, wǒmen yìkǒuqì bēnxiàng Shígǔ hé Dūnhuáng!',
          vi: 'Vượt qua cổng Tây là tới đại mạc rồi, chúng ta một mạch thẳng tiến Thung Lũng Đá và Đôn Hoàng!',
          bubbleAnchor: { left: 56, top: 52, maxWidth: 37, tail: 'bottom-left' },
        },
      ],
    },
  },
  5: {
    1: {
      image: '/assets/aistudio/H_i_5_C_nh_1_179baba0.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Bức tường bão cát vàng khổng lồ cuồn cuộn che phủ mặt trời đại mạc',
          hanzi: '不好，沙尘暴突然刮起来了，天色越来越暗！',
          pinyin: 'Bùhǎo, shāchénbào tūrán guā qǐlái le, tiānsè yuèláiyuè àn!',
          vi: 'Nguy rồi, bão cát đột nhiên nổi lên rồi, sắc trời càng lúc càng tối!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới trái · Quàng khăn voan trắng che mặt cố nhìn xuyên màn cát bụi mịt mù',
          hanzi: '风越刮越大了，前面的路我完全看不清楚！',
          pinyin: 'Fēng yuè guā yuè dà le, qiánmiàn de lù wǒ wánquán kànbuqīngchu!',
          vi: 'Gió thổi càng lúc càng lớn rồi, con đường phía trước muội hoàn toàn không nhìn rõ!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Phi ngựa chỉ đường vào thung lũng đá phía trước tránh bão cát',
          hanzi: '大家别分散！前面有石谷，我们快骑过去躲风沙！',
          pinyin: 'Dàjiā bié fēnsàn! Qiánmiàn yǒu shígǔ, wǒmen kuài qí guòqù duǒ fēngshā!',
          vi: 'Mọi người đừng tách rời! Phía trước có thung lũng đá, mau phi sang đó tránh bão cát!',
          bubbleAnchor: { left: 50, top: 47, maxWidth: 40, tail: 'bottom-right' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_5_C_nh_2_a60ebe22.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái · Toán sát thủ khăn đen nhân bão cát bất ngờ bắn tên tập kích',
          hanzi: '小心！黑衣刺客趁着大风沙埋伏过来了，箭越射越密！',
          pinyin: 'Xiǎoxīn! Hēiyī cìkè chèn zhe dà fēngshā máifú guòlái le, jiàn yuè shè yuè mì!',
          vi: 'Cẩn thận! Thích khách áo đen nhân bão cát phục kích tới rồi, tên bắn càng lúc càng dày!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 33, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung phải · Cưỡi hắc mã xoay Đường đao gạt phăng tên bay bảo vệ toàn đội',
          hanzi: '别害怕！只要有我在，刺客绝对过不来！',
          pinyin: 'Bié hàipà! Zhǐyào yǒu wǒ zài, cìkè juéduì guòbulái!',
          vi: 'Đừng sợ! Chỉ cần có ta ở đây, thích khách tuyệt đối không qua nổi!',
          bubbleAnchor: { left: 61, top: 7, maxWidth: 32, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Hộ tống Bùi Chiêu Ly phi ngựa tiến vào hẻm núi đá an toàn',
          hanzi: '昭璃抓紧缰绳，趁慕容将军挡住追兵，我们冲进石洞！',
          pinyin: 'Zhāolí zhuājǐn jiāngshéng, chèn Mùróng jiāngjūn dǎngzhù zhuībīng, wǒmen chōngjìn shídòng!',
          vi: 'Chiêu Ly giữ chặt dây cương, nhân lúc Mộ Dung tướng quân chặn truy binh, ta xông vào hang đá!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 45, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_5_C_nh_3_f5cbbc3c.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên trái · Cả đoàn trú bão bên đống lửa trong hang đá giữa tiếng gió gào',
          hanzi: '外面沙暴越刮越猛，我又渴又累，实在走不动了……',
          pinyin: 'Wàimiàn shābào yuè guā yuè měng, wǒ yòu kě yòu lèi, shízài zǒubudòng le……',
          vi: 'Ngoài kia bão cát càng thổi càng dữ, muội vừa khát vừa mệt, thật sự đi không nổi nữa rồi……',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 37, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Diệp Thanh Dao ân cần băng bó vết xước vai cho Mộ Dung Sương',
          hanzi: '这点小伤算不了什么，可水囊里的水已经快喝完了。',
          pinyin: 'Zhè diǎn xiǎoshāng suànbuliǎo shénme, kě shuǐnáng lǐ de shuǐ yǐjīng kuài hēwán le.',
          vi: 'Vết xước nhỏ này có đáng gì, chỉ lo nước trong bầu da sắp uống cạn hết rồi.',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 43, tail: 'top-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới phải · Pha trà dược thanh mát tiếp sức cho Lý Triêu Tu và Thẩm Thanh Loan',
          hanzi: '大家再坚持一下，喝点清凉药茶，一定能熬过去！',
          pinyin: 'Dàjiā zài jiānchí yíxià, hē diǎn qīngliáng yàochá, yídìng néng áoguòqù!',
          vi: 'Mọi người cố gắng thêm chút nữa, uống ít trà dược thanh mát, nhất định sẽ vượt qua được!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_5_C_nh_4_eea9a497.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên · Cầm đuốc lần theo vệt rêu xanh góc hang gõ vách đá tìm suối ngầm',
          hanzi: '石缝里长着青苔，敲起来有水声——地下一定有暗泉！',
          pinyin: 'Shífèng lǐ zhǎng zhe qīngtái, qiāo qǐlái yǒu shuǐshēng——dìxià yídìng yǒu ànquán!',
          vi: 'Trong khe đá mọc rêu xanh, gõ lên có tiếng nước — dưới lòng đất nhất định có mạch suối ngầm!',
          bubbleAnchor: { left: 36, top: 6, maxWidth: 26, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Khâm phục sự bình tĩnh và tài trí của Diệp Thanh Dao giữa nguy nan',
          hanzi: '越是危急的时候，叶姑娘越冷静，真是救了大家一命！',
          pinyin: 'Yuè shì wēijí de shíhou, Yè gūniang yuè lěngjìng, zhēn shì jiù le dàjiā yí mìng!',
          vi: 'Càng lúc nguy cấp Diệp cô nương càng bình tĩnh, thật sự đã cứu mọi người một mạng!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 27, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Vui mừng hứng dòng nước suối ngầm trong vắt đầy bầu da',
          hanzi: '这泉水真清凉！装满水囊，明天我们就走得动了！',
          pinyin: 'Zhè quánshuǐ zhēn qīngliáng! Zhuāngmǎn shuǐnáng, míngtiān wǒmen jiù zǒudedòng le!',
          vi: 'Nước suối này mát ngọt quá! Đổ đầy bầu nước rồi, ngày mai chúng ta sẽ đủ sức đi tiếp!',
          bubbleAnchor: { left: 58, top: 81, maxWidth: 36, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_5_C_nh_5_e0b8e5f2.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Giơ cao ngọn đuốc soi bức bích họa cổ vẽ đường mật xuyên núi tới Đôn Hoàng',
          hanzi: '壁画上的暗道画得清清楚楚，走这条路明天就能到敦煌！',
          pinyin: 'Bìhuà shàng de àndào huà de qīngqīngchǔchǔ, zǒu zhè tiáo lù míngtiān jiù néng dào Dūnhuáng!',
          vi: 'Đường mật trên bích họa vẽ rõ mồn một, đi lối này ngày mai là tới được Đôn Hoàng!',
          bubbleAnchor: { left: 54, top: 6, maxWidth: 39, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Quan sát lộ trình thương đội cổ trên bức tranh đá màu khoáng',
          hanzi: '这是古商队避风沙的近路，比大路少走整整两天！',
          pinyin: 'Zhè shì gǔ shāngduì bì fēngshā de jìnlù, bǐ dàlù shǎo zǒu zhěngzhěng liǎng tiān!',
          vi: 'Đây là đường tắt tránh bão cát của thương đội xưa, rút ngắn hẳn hai ngày so với đường lớn!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 33, tail: 'bottom-right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Phấn khởi vì lối tắt giúp cắt đuôi hoàn toàn bọn sát thủ',
          hanzi: '昭璃姐真是博学！有这条近路，刺客再也追不上我们了！',
          pinyin: 'Zhāolí jiě zhēn shì bóxué! Yǒu zhè tiáo jìnlù, cìkè zàiyě zhuībúshàng wǒmen le!',
          vi: 'Tỷ Chiêu Ly thật uyên bác! Có đường tắt này rồi, sát thủ chẳng đời nào đuổi kịp ta nữa!',
          bubbleAnchor: { left: 46, top: 81, maxWidth: 46, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_5_C_nh_6_6ff0ef73.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Ra khỏi khe núi đá giữa bình minh rạng rỡ thấy ốc đảo Đôn Hoàng hiện ra',
          hanzi: '风沙停了，你看！敦煌绿洲就在眼前，我们看得见城楼了！',
          pinyin: 'Fēngshā tíng le, nǐ kàn! Dūnhuáng lǜzhōu jiù zài yǎnqián, wǒmen kàndejiàn chénglóu le!',
          vi: 'Bão cát tạnh rồi, nhìn kìa! Ốc đảo Đôn Hoàng ngay trước mắt, ta đã nhìn thấy lầu thành rồi!',
          bubbleAnchor: { left: 26, top: 6, maxWidth: 42, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Cưỡi hắc mã hiên ngang vượt qua bão cát đầy tự tin',
          hanzi: '这场大漠风沙没把我们挡住，大家越走越有信心了！',
          pinyin: 'Zhè chǎng dàmò fēngshā méi bǎ wǒmen dǎngzhù, dàjiā yuè zǒu yuè yǒu xìnxīn le!',
          vi: 'Trận bão cát đại mạc này chẳng cản nổi ta, mọi người càng đi càng thêm vững tin!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu tiến vào thành Đôn Hoàng chuẩn bị đối chiếu sổ giữa kỳ',
          hanzi: '进了敦煌驿馆，我们立刻核对真账本，彻底查清案情！',
          pinyin: 'Jìn le Dūnhuáng yìguǎn, wǒmen lìkè héduì zhēn zhàngběn, chèdǐ cháqīng ànqíng!',
          vi: 'Vào quán dịch Đôn Hoàng rồi, ta lập tức đối chiếu sổ thật, làm sáng tỏ hoàn toàn vụ án!',
          bubbleAnchor: { left: 54, top: 81, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
  },
  6: {
    1: {
      image: '/assets/aistudio/H_i_6_c_nh_1_06af10b6.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Bước vào công đường Đôn Hoàng dưới ánh mắt dè chừng của quan địa phương',
          hanzi: '敦煌节度副使嘴上客气，眼神却一直在躲着我们！',
          pinyin: 'Dūnhuáng jiédù fùshǐ zuǐshàng kèqi, yǎnshén què yìzhí zài duǒ zhe wǒmen!',
          vi: 'Tiết độ phó sứ Đôn Hoàng ngoài miệng khách sáo, ánh mắt lại cứ lảng tránh chúng ta!',
          bubbleAnchor: { left: 22, top: 6, maxWidth: 36, tail: 'bottom-right' },
        },
        {
          speaker: 'Tiết độ phó sứ Đôn Hoàng',
          pose: 'Khung dưới trái · Cười gượng đặt tay giữ khư khư rương sổ thuế khóa sắt',
          hanzi: '李钦差，边防军务繁忙，税册锁在箱里，还是改日再查吧！',
          pinyin: 'Lǐ qīnchāi, biānfáng jūnwù fánmáng, shuìcè suǒ zài xiāng lǐ, háishi gǎirì zài chá ba!',
          vi: 'Lý Khâm sai, quân vụ biên phòng bận rộn, sổ thuế khóa trong rương rồi, hay để hôm khác hãy kiểm tra!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Giơ cao Kim Bài Khâm Sai chất vấn thẳng mặt Tiết độ phó sứ',
          hanzi: '如果账目没有问题，大人又何必害怕我们检查呢？',
          pinyin: 'Rúguǒ zhàngmù méiyǒu wèntí, dàrén yòu hébì hàipà wǒmen jiǎnchá ne?',
          vi: 'Nếu sổ sách không có vấn đề, đại nhân việc gì phải sợ chúng ta kiểm tra?',
          bubbleAnchor: { left: 48, top: 81, maxWidth: 45, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_6_c_nh_2_dbfd1bae.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên · Cầm bút khoanh tròn hai cột sổ trùng lặp và dấu triện gian lận',
          hanzi: '只要把这两年的税单合在一起算，虚报的三万两立刻就露馅了！',
          pinyin: 'Zhǐyào bǎ zhè liǎng nián de shuìdān hé zài yìqǐ suàn, xūbào de sānwàn liǎng lìkè jiù lòuxiàn le!',
          vi: 'Chỉ cần gộp đơn thuế hai năm này lại tính, ba vạn lượng khai khống lập tức lộ ngay!',
          bubbleAnchor: { left: 33, top: 7, maxWidth: 26, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Chỉ thẳng cuốn sổ trước mặt Tiết độ phó sứ đang toát mồ hôi lạnh',
          hanzi: '草料和税单被重复记账，三万两官银究竟流去哪里了？',
          pinyin: 'Cǎoliào hé shuìdān bèi chóngfù jìzhàng, sānwàn liǎng guānyín jiūjìng liúqù nǎlǐ le?',
          vi: 'Tiền cỏ ngựa và biên lai thuế bị ghi trùng hai lần, ba vạn lượng bạc công rốt cuộc chảy đi đâu rồi?',
          bubbleAnchor: { left: 31, top: 51, maxWidth: 29, tail: 'bottom-right' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Gẩy bàn tính gỗ chốt chính xác từng khoản bạc khai khống',
          hanzi: '我用算盘一笔笔核对清楚了，每一笔假账都跑不掉！',
          pinyin: 'Wǒ yòng suànpán yìbǐbǐ héduì qīngchu le, měi yì bǐ jiǎzhàng dōu pǎobudiào!',
          vi: 'Muội dùng bàn tính đối chiếu rõ từng khoản rồi, không một khoản sổ giả nào thoát nổi đâu!',
          bubbleAnchor: { left: 52, top: 82, maxWidth: 42, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_6_c_nh_3_f744803f.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên trái · Đứng giữa đại sảnh thương hội kêu gọi thương nhân dâng biên lai thật',
          hanzi: '各位掌柜别怕，只要拿出真税单，钦差大人一定为大家做主！',
          pinyin: 'Gèwèi zhǎngguì bié pà, zhǐyào náchū zhēn shuìdān, qīnchāi dàrén yídìng wèi dàjiā zuòzhǔ!',
          vi: 'Các vị chưởng quầy đừng sợ, chỉ cần đưa biên lai thuế thật ra, Khâm sai đại nhân nhất định đứng ra đòi công bằng!',
          bubbleAnchor: { left: 5, top: 38, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên phải · Thương nhân Tây Vực và Đại Đường đồng loạt giơ biên lai ủng hộ Khâm sai',
          hanzi: '只有查清贪官，西域商路才能真正兴旺，大家都支持李大人！',
          pinyin: 'Zhǐyǒu cháqīng tānguān, Xīyù shānglù cáinéng zhēnzhèng xīngwàng, dàjiā dōu zhīchí Lǐ dàrén!',
          vi: 'Chỉ có tra rõ tham quan thì thương lộ Tây Vực mới thật sự hưng thịnh, mọi người đều ủng hộ Lý đại nhân!',
          bubbleAnchor: { left: 52, top: 7, maxWidth: 41, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Cùng Bùi Chiêu Ly tiếp nhận khay dày biên lai chứng cứ thật',
          hanzi: '这么多商人的真凭实据全在这里，这次我们一定能成功破案！',
          pinyin: 'Zhème duō shāngrén de zhēnpíngshíjù quán zài zhèlǐ, zhè cì wǒmen yídìng néng chénggōng pò\'àn!',
          vi: 'Bao nhiêu chứng cứ xác thực của thương nhân đều ở đây cả, lần này ta nhất định phá án thành công!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_6_c_nh_4_6c52f386.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Đối chiếu dấu triện đỏ thành môn trong Tàng Kinh Động Đôn Hoàng',
          hanzi: '快看这两枚红色城门印信，居然和铜瓶密约里的印章一模一样！',
          pinyin: 'Kuài kàn zhè liǎng méi hóngsè chéngmén yìnxìn, jūrán hé tóngpíng mìyuē lǐ de yìnzhāng yìmúyíyàng!',
          vi: 'Mau xem hai con dấu thành môn màu đỏ này, hóa ra giống hệt con dấu trong mật ước bình đồng!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 32, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Xác nhận dấu ấn xuất quan của Ngọc Môn Quan trên cuộn hồ sơ cổ',
          hanzi: '这正是玉门关的出关官印，一半私银早就流向玉门关了！',
          pinyin: 'Zhè zhèngshì Yùménguān de chūguān guānyìn, yíbàn sīyín zǎo jiù liúxiàng Yùménguān le!',
          vi: 'Đây chính là quan ấn xuất quan của Ngọc Môn Quan, một nửa bạc lậu sớm đã đổ sang Ngọc Môn Quan rồi!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 24, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Chỉ thẳng điểm mấu chốt để khép lại toàn bộ kỳ án biên ải',
          hanzi: '只要拿到玉门关的出关印信，全案就能彻底解决！',
          pinyin: 'Zhǐyào nádào Yùménguān de chūguān yìnxìn, quán\'àn jiù néng chèdǐ jiějué!',
          vi: 'Chỉ cần lấy được ấn tín xuất quan của Ngọc Môn Quan, toàn bộ vụ án sẽ được giải quyết triệt để!',
          bubbleAnchor: { left: 54, top: 81, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_6_c_nh_5_4e11c39d.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Bóc dấu sáp đỏ lá mật thư gửi gấp từ Trường An bên ngọn nến đêm',
          hanzi: '这是林文荀老大人从长安派快马送来的密信！',
          pinyin: 'Zhè shì Lín Wénxún lǎodàrén cóng Cháng\'ān pài kuàimǎ sònglái de mìxìn!',
          vi: 'Đây là mật thư do Lâm Văn Tuân lão đại nhân sai khoái mã từ Trường An gửi gấp tới!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 26, tail: 'bottom-right' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên phải · Lão quan Lâm Văn Tuân niêm phong mật thư cảnh báo từ Trường An',
          hanzi: '朝修切记，唯有握紧铁证，才能动摇长安朝堂里的靠山！',
          pinyin: 'Zhāoxiū qièjì, wéiyǒu wòjǐn tiězhèng, cáinéng dòngyáo Cháng\'ān cháotáng lǐ de kàoshān!',
          vi: 'Triêu Tu khắc ghi, chỉ khi nắm chắc chứng cứ thép mới lay chuyển được kẻ chống lưng trên triều đường Trường An!',
          bubbleAnchor: { left: 50, top: 7, maxWidth: 26, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Báo tin hệ trọng cho Bùi Chiêu Ly và Mộ Dung Sương trong đêm',
          hanzi: '林老来信说，这件事背后牵扯到长安朝堂的大人物！',
          pinyin: 'Lín lǎo láixìn shuō, zhè jiàn shì bèihòu qiānchě dào Cháng\'ān cháotáng de dàrénwù!',
          vi: 'Lâm lão gửi thư báo sự việc này phía sau dính dáng tới đại nhân vật trên triều đường Trường An!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_6_c_nh_6_768915c4.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Đứng trên tháp canh Đôn Hoàng ngắm hoàng hôn hướng về bóng Ngọc Môn Quan',
          hanzi: '西行上卷圆满收官！前面那座雄关，就是玉门关了！',
          pinyin: 'Xīxíng shàngjuàn yuánmǎn shōuguān! Qiánmiàn nà zuò xióngguān, jiùshì Yùménguān le!',
          vi: 'Quyển Thượng Tây Hành khép lại trọn vẹn! Tòa hùng quan phía trước chính là Ngọc Môn Quan rồi!',
          bubbleAnchor: { left: 48, top: 6, maxWidth: 43, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Nắm chuôi trường kiếm nhìn thẳng về phía cửa ải biên cương',
          hanzi: '不管幕后是谁，我们先拿下玉门关再说！',
          pinyin: 'Bùguǎn mùhòu shì shéi, wǒmen xiān náxià Yùménguān zàishuō!',
          vi: 'Bất kể kẻ đứng sau là ai, chúng ta hạ gọn Ngọc Môn Quan trước đã!',
          bubbleAnchor: { left: 5, top: 53, maxWidth: 28, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu và Mộ Dung Sương sẵn sàng bước sang Quyển Hạ HSK 3',
          hanzi: '只要大家齐心协力，再大的风浪也挡不住我们查明真相！',
          pinyin: 'Zhǐyào dàjiā qíxīn xiélì, zài dà de fēnglàng yě dǎngbuzhù wǒmen chámíng zhēnxiàng!',
          vi: 'Chỉ cần mọi người đồng lòng hiệp lực, sóng gió lớn đến đâu cũng chẳng cản nổi ta tìm ra chân tướng!',
          bubbleAnchor: { left: 54, top: 81, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
  },
  7: {
    1: {
      image: '/assets/aistudio/H_i_7_C_nh_1_13172675.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Toàn cảnh cổ thành Ngọc Môn Quan hùng vĩ giữa bầu trời xanh đại mạc Tây Vực',
          hanzi: '终于到了玉门关！这里的历史故事和塞外环境真是震撼人心。',
          pinyin: 'Zhōngyú dào le Yùménguān! Zhèlǐ de lìshǐ gùshi hé sàiwài huánjìng zhēnshì zhènhàn rénxīn.',
          vi: 'Cuối cùng cũng tới Ngọc Môn Quan! Câu chuyện lịch sử và cảnh sắc biên ải nơi đây thật lay động lòng người.',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Đứng trên tường thành Ngọc Môn Quan gió tung áo choàng đỏ nhìn ra sa mạc',
          hanzi: '玉门关的环境虽然艰苦，但守边将士从未退后一步！',
          pinyin: 'Yùménguān de huánjìng suīrán jiānkǔ, dàn shǒubiān jiàngshì cóngwèi tuìhòu yíbù!',
          vi: 'Hoàn cảnh Ngọc Môn Quan tuy gian khổ, nhưng tướng sĩ giữ biên cương chưa từng lùi một bước!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cùng Bùi Chiêu Ly đứng bên lan can gỗ quan sát tình hình biên phòng',
          hanzi: '除了了解这里的历史以外，我们还要认真查清边关的变化！',
          pinyin: 'Chúle liǎojiě zhèlǐ de lìshǐ yǐwài, wǒmen hái yào rènzhēn cháqīng biānguān de biànhuà!',
          vi: 'Ngoài việc tìm hiểu lịch sử nơi đây ra, chúng ta còn phải nghiêm túc tra rõ những biến đổi của biên ải!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_7_C_nh_2_995099c0.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên & cận cảnh tròn · Bàng hoàng vốc nắm lương thực lẫn đầy cát sỏi trong kho quân lương',
          hanzi: '天哪！军粮袋里竟然掺了这么多沙子和小石子，怎么能吃啊！',
          pinyin: 'Tiān na! Jūnliáng dài lǐ jìngrán chān le zhème duō shāzi hé xiǎo shízi, zěnme néng chī a!',
          vi: 'Trời ơi! Trong bao quân lương lại trộn nhiều cát và sỏi đá thế này, làm sao mà ăn được chứ!',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 29, tail: 'bottom-right' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới trái · Giận dữ mở hòm dược liệu gần như trống rỗng và ẩm mốc trong kho thuốc',
          hanzi: '除了假银以外，他们连士兵的药材和军粮都敢克扣！',
          pinyin: 'Chúle jiǎyín yǐwài, tāmen lián shìbīng de yàocái hé jūnliáng dōu gǎn kèkòu!',
          vi: 'Ngoài bạc giả ra, bọn chúng đến dược liệu và quân lương của binh sĩ cũng dám cắt xén!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Siết chặt tay đầy phẫn nộ trước cảnh quân lương bị sâu mọt rút ruột',
          hanzi: '这样太影响守边士气了，情况越来越严重，必须立刻整治！',
          pinyin: 'Zhèyàng tài yǐngxiǎng shǒubiān shìqì le, qíngkuàng yuèláiyuè yánzhòng, bìxū lìkè zhěngzhì!',
          vi: 'Như vậy quá ảnh hưởng đến sĩ khí giữ biên, tình hình ngày càng nghiêm trọng, phải lập tức chấn chỉnh!',
          bubbleAnchor: { left: 52, top: 81, maxWidth: 42, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_7_C_nh_3_b4ab14e5.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên trái & cận cảnh phải · Đứng trên đài gỗ giơ cao Hổ Phù đồng khắc hổ cánh Mộ Dung gia',
          hanzi: '慕容家虎符在此！愿意为朝廷查清真相的人，请站出来！',
          pinyin: 'Mùróngjiā hǔfú zàicǐ! Yuànyì wèi cháotíng cháqīng zhēnxiàng de rén, qǐng zhàn chūlái!',
          vi: 'Hổ phù nhà họ Mộ Dung ở đây! Ai nguyện vì triều đình tra rõ chân tướng, xin bước ra!',
          bubbleAnchor: { left: 5, top: 43, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Chứng kiến các lão tướng và binh sĩ trung nghĩa đồng loạt quỳ gối hưởng ứng',
          hanzi: '你看！除了老将军以外，这么多忠义边军都选择站在我们这边！',
          pinyin: 'Nǐ kàn! Chúle lǎo jiāngjūn yǐwài, zhème duō zhōngyì biānjūn dōu xuǎnzé zhàn zài wǒmen zhèbiān!',
          vi: 'Chàng nhìn kìa! Ngoài các vị lão tướng ra, bao nhiêu biên quân trung nghĩa đều chọn đứng về phía chúng ta!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Mỉm cười kiên định đứng trên đài gỗ cùng Bùi Chiêu Ly đón lòng quân',
          hanzi: '将士们请起！我决定和大家并肩作战，还玉门关一个清白！',
          pinyin: 'Jiàngshìmen qǐng qǐ! Wǒ juédìng hé dàjiā bìngjiān zuòzhàn, huán Yùménguān yí gè qīngbái!',
          vi: 'Tướng sĩ hãy đứng dậy! Ta quyết định kề vai sát cánh cùng mọi người, trả lại trong sạch cho Ngọc Môn Quan!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_7_C_nh_4_0e6467c3.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Trực tiếp kiểm tra thẻ bài thông quan cùng viên tướng gác cổng Ngọc Môn Quan',
          hanzi: '我们必须认真了解每一道通关手续，才能抓住破绽！',
          pinyin: 'Wǒmen bìxū rènzhēn liǎojiě měi yí dào tōngguān shǒuxù, cáinéng zhuāzhù pòzhàn!',
          vi: 'Ta nhất định phải tìm hiểu nghiêm túc từng thủ tục thông quan mới bắt trúng sơ hở!',
          bubbleAnchor: { left: 49, top: 6, maxWidth: 42, tail: 'bottom-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới trái · Cùng Diệp Thanh Dao đối chiếu đồng hồ cát và thẻ gỗ ghi chép giờ đổi ca gác',
          hanzi: '我和青瑶核对过沙漏和木牌了，三更换班时守卫变化最大！',
          pinyin: 'Wǒ hé Qīngyáo héduì guo shālòu hé mùpái le, sāngēng huànbān shí shǒuwèi biànhuà zuì dà!',
          vi: 'Muội và Thanh Dao đã đối chiếu đồng hồ cát cùng thẻ gỗ, lúc canh ba đổi ca phòng thủ biến động lớn nhất!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Đứng bên Lý Triêu Tu kẻ bảng lịch trực phân tích kẽ hở canh ba',
          hanzi: '除了白天的商队以外，三更换岗的空档最容易混进走私货！',
          pinyin: 'Chúle báitiān de shāngduì yǐwài, sāngēng huàngǎng de kòngdàng zuì róngyì hùnjìn zǒusīhuò!',
          vi: 'Ngoài thương đoàn ban ngày ra, khoảng trống lúc canh ba đổi gác dễ bị trà trộn hàng lậu nhất!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_7_C_nh_5_14de61bd.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Dải Ngân Hà rực rỡ trên đài phong hỏa Ngọc Môn Quan rực ánh lửa canh đêm',
          hanzi: '边关的安危由我们负责，绝不让百姓和将士受委屈！',
          pinyin: 'Biānguān de ānwēi yóu wǒmen fùzé, jué bú ràng bǎixìng hé jiàngshì shòu wěiqu!',
          vi: 'An nguy biên ải do chúng ta gánh vác, tuyệt không để bách tính và tướng sĩ chịu ấm ức!',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Tựa lan can cùng Lý Triêu Tu ngắm biển sao sa mạc và trao lời hứa đồng hành',
          hanzi: '放心吧！除了查清边关以外，回长安的路我也负责护送你！',
          pinyin: 'Fàngxīn ba! Chúle cháqīng biānguān yǐwài, huí Cháng\'ān de lù wǒ yě fùzé hùsòng nǐ!',
          vi: 'Yên tâm đi! Ngoài việc tra rõ biên ải ra, đường về Trường An ta cũng phụ trách hộ tống chàng!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới phải · Mỉm cười bưng khay trà nóng bước tới giữa đêm gió lạnh tường thành',
          hanzi: '夜里风沙越来越冷了，两位先喝杯热姜茶暖暖身子吧！',
          pinyin: 'Yèlǐ fēngshā yuèláiyuè lěng le, liǎng wèi xiān hē bēi rè jiāngchá nuǎnnuan shēnzi ba!',
          vi: 'Đêm xuống gió cát ngày càng lạnh, hai vị uống trước chén trà gừng nóng cho ấm người nhé!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_7_C_nh_6_d7aed984.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Đoàn lạc đà đêm giương cờ vàng đuốc sáng bất ngờ tiến tới dưới trăng khuyết',
          hanzi: '半夜三更突然来了这么大的商队，里面一定有蹊跷！',
          pinyin: 'Bànyè sāngēng tūrán lái le zhème dà de shāngduì, lǐmiàn yídìng yǒu qīqiāo!',
          vi: 'Nửa đêm canh ba đột nhiên tới một thương đoàn lớn thế này, bên trong ắt có mờ ám!',
          bubbleAnchor: { left: 39, top: 6, maxWidth: 30, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Cận cảnh chuông đồng lạc đà ngân vang và hòm gỗ bọc sắt nặng trịch',
          hanzi: '听那沉重的铜铃声，除了普通货物以外，箱子里肯定藏着重物！',
          pinyin: 'Tīng nà chénzhòng de tónglíngshēng, chúle pǔtōng huòwù yǐwài, xiāngzi lǐ kěndìng cángzhe zhòngwù!',
          vi: 'Nghe tiếng chuông đồng nặng trịch kia, ngoài hàng hóa thường ra, trong rương chắc chắn giấu vật nặng!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Rút kiếm sẵn sàng cùng Lý Triêu Tu và Bùi Chiêu Ly trên tường thành Ngọc Môn Quan',
          hanzi: '竟然打着皇家旗号半夜叫门！我已握紧佩剑，这就下去拦住他们！',
          pinyin: 'Jìngrán dǎzhe huángjiā qíhào bànyè jiàomén! Wǒ yǐ wòjǐn pèijiàn, zhè jiù xiàqù lánzhù tāmen!',
          vi: 'Lại dám treo cờ hiệu hoàng gia gọi cửa nửa đêm! Ta đã nắm chặt bội kiếm, xuống chặn chúng ngay đây!',
          bubbleAnchor: { left: 46, top: 81, maxWidth: 48, tail: 'top-left' },
        },
      ],
    },
  },
  8: {
    1: {
      image: '/assets/aistudio/H_i_8_c_nh_1_f5ad96cf.webp',
      panels: [
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên · Đoàn lạc đà đêm cầm đuốc treo cờ vàng tiến tới cổng Ngọc Môn Quan',
          hanzi: '李钦差，这批贡品又急又贵重，耽误了你担当得起吗？',
          pinyin: 'Lǐ qīnchāi, zhè pī gòngpǐn yòu jí yòu guìzhòng, dānwu le nǐ dāndāng de qǐ ma?',
          vi: 'Lý Khâm sai, lô cống phẩm này vừa gấp vừa quý giá, làm lỡ hẹn ngài gánh nổi không?',
          bubbleAnchor: { left: 25, top: 6, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Chuông đồng lạc đà và rương gỗ bọc sắt nặng trịch dưới ánh đuốc',
          hanzi: '半夜三更运贡品？你看那些包铁皮的箱子，又重又奇怪！',
          pinyin: 'Bànyè sāngēng yùn gòngpǐn? Nǐ kàn nàxiē bāo tiěpí de xiāngzi, yòu zhòng yòu qíguài!',
          vi: 'Nửa đêm canh ba vận chuyển cống phẩm sao? Nhìn mấy chiếc rương bọc sắt kia kìa, vừa nặng vừa kỳ lạ!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cùng Bùi Chiêu Ly và Mộ Dung Sương quan sát từ tường thành rồi hạ lệnh kiểm tra',
          hanzi: '谁也别放行！我们下去亲自检查这支夜半驼队！',
          pinyin: 'Shéi yě bié fàngxíng! Wǒmen xiàqù qīnzì jiǎnchá zhè zhī yèbàn tuóduì!',
          vi: 'Đừng cho ai đi qua cả! Chúng ta xuống tận nơi đích thân kiểm tra đoàn lạc đà nửa đêm này!',
          bubbleAnchor: { left: 45, top: 81, maxWidth: 47, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_8_c_nh_2_60bb65ac.webp',
      panels: [
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung trên · Cầm đèn lồng cùng Bùi Chiêu Ly soi vết chân lạc đà lún sâu bất thường trên cát',
          hanzi: '绸缎明明很轻，为什么骆驼脚印又深又重？这里面绝对不是布匹！',
          pinyin: 'Chóuduàn míngmíng hěn qīng, wèishénme luòtuo jiǎoyìn yòu shēn yòu zhòng? Zhè lǐmiàn juéduì búshì bùpǐ!',
          vi: 'Lụa là rõ ràng rất nhẹ, sao dấu chân lạc đà vừa sâu vừa nặng? Bên trong tuyệt đối không phải vải vóc!',
          bubbleAnchor: { left: 6, top: 6, maxWidth: 34, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Phân tích trọng lượng bất thường của các rương "lụa cống" dưới bãi kiểm hóa',
          hanzi: '每头骆驼跪下都喘粗气，这些箱子不但特别重，而且一定藏着金属！',
          pinyin: 'Měi tóu luòtuo guìxià dōu chuǎn cūqì, zhèxiē xiāngzi búdàn tèbié zhòng, érqiě yídìng cáng zhe jīnshǔ!',
          vi: 'Con lạc đà nào quỳ xuống cũng thở hổn hển, mấy rương này không những đặc biệt nặng mà còn chắc chắn giấu kim loại!',
          bubbleAnchor: { left: 5, top: 52, maxWidth: 33, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Ra quyết định phân công kiểm tra giấy thông hành và thử đá nam châm',
          hanzi: '好办法！让曹孟灵核查通关文牒，昭璃用磁石试箱子！',
          pinyin: 'Hǎo bànfǎ! Ràng Cáo Mènglíng héchá tōngguān wéndié, Zhāolí yòng císhí shì xiāngzi!',
          vi: 'Cách hay! Cho Tào Mạnh Linh đối chiếu giấy thông hành, Chiêu Ly dùng đá nam châm thử rương!',
          bubbleAnchor: { left: 57, top: 81, maxWidth: 37, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_8_c_nh_3_4b224c7e.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên trái · Vạch trần nét khắc thiếu và ngày tháng sai lệch trên giấy thông hành giả',
          hanzi: '这张通关文牒的官印少了一笔，不但印章是假的，而且日期也对不上！',
          pinyin: 'Zhè zhāng tōngguān wéndié de guānyìn shǎo le yì bǐ, búdàn yìnzhāng shì jiǎ de, érqiě rìqī yě duìbushàng!',
          vi: 'Quan ấn trên giấy thông hành này thiếu một nét, không những ấn là giả mà ngày tháng cũng chẳng khớp!',
          bubbleAnchor: { left: 28, top: 6, maxWidth: 24, tail: 'left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải & dưới trái · Dùng đá nam châm hút dính mặt rương gỗ, Lý Triêu Tu hạ lệnh cạy nắp',
          hanzi: '磁石牢牢吸在木箱上了！所谓贡品绸缎，果然只是障眼法！',
          pinyin: 'Císhí láoláo xī zài mùxiāng shàng le! Suǒwèi gòngpǐn chóuduàn, guǒrán zhǐshì zhàngyǎnfǎ!',
          vi: 'Đá nam châm hút chặt vào rương gỗ rồi! Thứ gọi là lụa cống quả nhiên chỉ là trò che mắt!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 44, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Vén lớp lụa mỏng lộ hàng loạt mũi tên sắt và nén bạc giả xếp kín đáy rương',
          hanzi: '快看！箱子里不但藏着假银，而且装满了私运的铁箭！',
          pinyin: 'Kuài kàn! Xiāngzi lǐ búdàn cáng zhe jiǎyín, érqiě zhuāngmǎn le sīyùn de tiějiàn!',
          vi: 'Mau nhìn! Trong rương không những giấu bạc giả, mà còn chất đầy mũi tên sắt buôn lậu!',
          bubbleAnchor: { left: 53, top: 47, maxWidth: 40, tail: 'bottom-right' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_8_c_nh_4_ebf286bb.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Chỉ thẳng rương tên sắt và bạc giả giữa bãi kiểm hóa đuốc sáng',
          hanzi: '胡红绒，人赃并获！你不但私运违禁兵器，而且还伪造官印！',
          pinyin: 'Hú Hóngróng, rénzāng bìnghuò! Nǐ búdàn sīyùn wéijìn bīngqì, érqiě hái wěizào guānyìn!',
          vi: 'Hồ Hồng Nhung, người tang đủ cả! Cô không những buôn lậu binh khí cấm mà còn làm giả quan ấn!',
          bubbleAnchor: { left: 5, top: 38, maxWidth: 34, tail: 'top-left' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên phải & dưới trái · Cầm tẩu ngọc nhả khói cười lạnh đáp trả Lý Triêu Tu',
          hanzi: '李大人果然又聪明又胆大，不过今天你未必走得出玉门关！',
          pinyin: 'Lǐ dàrén guǒrán yòu cōngming yòu dǎndà, búguò jīntiān nǐ wèibì zǒudechū Yùménguān!',
          vi: 'Lý đại nhân quả nhiên vừa thông minh vừa gan lớn, nhưng hôm nay chưa chắc ngài ra nổi Ngọc Môn Quan đâu!',
          bubbleAnchor: { left: 44, top: 50, maxWidth: 35, tail: 'bottom-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cảnh giác nhận ra lính thân tín của Tiết độ phó sứ đang kéo tới bao vây',
          hanzi: '小心！城门附近埋伏了副使的亲兵，她是故意拖延时间！',
          pinyin: 'Xiǎoxīn! Chéngmén fùjìn máifú le fùshǐ de qīnbīng, tā shì gùyì tuōyán shíjiān!',
          vi: 'Cẩn thận! Quanh cổng thành mai phục thân binh của phó sứ, ả cố tình kéo dài thời gian đấy!',
          bubbleAnchor: { left: 55, top: 81, maxWidth: 39, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_8_c_nh_5_b66c6d5a.webp',
      panels: [
        {
          speaker: 'Tiết độ phó sứ',
          pose: 'Khung trên trái · Cổng sắt Ngọc Môn Quan ầm ầm hạ xuống khóa chặt lối ra vào',
          hanzi: '来人！把铁门放下！他们诬陷商队、扰乱边防，全都给我拿下！',
          pinyin: 'Láirén! Bǎ tiěmén fàngxià! Tāmen wūxiàn shāngduì, rǎoluàn biānfáng, quándōu gěi wǒ náxià!',
          vi: 'Người đâu! Hạ cổng sắt xuống! Bọn chúng vu khống thương đoàn, gây loạn biên phòng, bắt hết lại cho ta!',
          bubbleAnchor: { left: 6, top: 7, maxWidth: 37, tail: 'bottom-right' },
        },
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên phải · Đứng sau lưng Tiết độ phó sứ đắc ý khi vòng vây khép chặt',
          hanzi: '咯咯，进了玉门关的铁笼子，看你们还有什么聪明办法！',
          pinyin: 'Gēgē, jìn le Yùménguān de tiělóngzi, kàn nǐmen hái yǒu shénme cōngming bànfǎ!',
          vi: 'Khà khà, đã vào lồng sắt Ngọc Môn Quan rồi, xem các người còn diệu kế gì nữa!',
          bubbleAnchor: { left: 49, top: 6, maxWidth: 34, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới · Vung trường kiếm gạt mũi giáo bảo vệ đoàn Khâm sai trước vòng vây',
          hanzi: '好大的胆子！你不但私通外敌，而且敢围攻朝廷钦差！',
          pinyin: 'Hǎo dà de dǎnzi! Nǐ búdàn sītōng wàidí, érqiě gǎn wéigōng cháotíng qīnchāi!',
          vi: 'Gan to tày trời! Ngươi không những tư thông ngoại địch, mà còn dám vây đánh Khâm sai triều đình!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 45, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_8_c_nh_6_75818eba.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên trái · Bắn pháo hiệu xanh vút lên bầu trời đêm triệu tập quân trung nghĩa',
          hanzi: '慕容家守边将士听令！见青色烟花，立刻控制全城四门！',
          pinyin: 'Mùróngjiā shǒubiān jiàngshì tīnglìng! Jiàn qīngsè yānhuā, lìkè kòngzhì quánchéng sìmén!',
          vi: 'Tướng sĩ thủ biên Mộ Dung gia nghe lệnh! Thấy pháo hoa xanh lập tức khống chế bốn cổng thành!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 29, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải · Pháo hiệu xanh nổ rực trời đêm trên cổng thành Ngọc Môn Quan',
          hanzi: '信号已经放出去了，真正的较量现在才开始！',
          pinyin: 'Xìnhào yǐjīng fàng chūqù le, zhēnzhèng de jiàoliàng xiànzài cái kāishǐ!',
          vi: 'Pháo hiệu đã bắn lên rồi, cuộc đọ sức thật sự bây giờ mới bắt đầu!',
          bubbleAnchor: { left: 48, top: 36, maxWidth: 43, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới · Biên quân trung nghĩa xuất hiện kín mặt tường thành xoay chuyển cục diện',
          hanzi: '城墙上全是忠义边军！趁副使慌了阵脚，我们去古城暗道救人质！',
          pinyin: 'Chéngqiáng shàng quán shì zhōngyì biānjūn! Chèn fùshǐ huāng le zhènjiǎo, wǒmen qù gǔchéng àndào jiù rénzhì!',
          vi: 'Trên tường thành toàn biên quân trung nghĩa! Nhân lúc phó sứ rối loạn, ta vào địa đạo cổ thành cứu con tin!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 46, tail: 'top-left' },
        },
      ],
    },
  },
  9: {
    1: {
      image: '/assets/aistudio/H_i_9_C_nh_1_3be489a2.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái · Ẩn mình sau bức tường đổ gần giếng cạn dưới ánh trăng khuyết',
          hanzi: '我来试一试这块机关石，下面应该就是秘密通道！',
          pinyin: 'Wǒ lái shìyishì zhè kuài jīguānshí, xiàmiàn yīnggāi jiùshì mìmì tōngdào!',
          vi: 'Để thiếp thử nhấn tảng đá cơ quan này xem, bên dưới hẳn là đường hầm bí mật!',
          bubbleAnchor: { left: 16, top: 6, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải · Đẩy nắp đá chạm mây trong lòng giếng cạn mở ra cầu thang ngầm',
          hanzi: '真的开了！大家小心声音，拿好灯跟着我往下走！',
          pinyin: 'Zhēnde kāi le! Dàjiā xiǎoxīn shēngyīn, náhǎo dēng gēnzhe wǒ wǎng xià zǒu!',
          vi: 'Mở thật rồi! Mọi người giữ nhẹ tiếng động, cầm chắc đèn theo ta đi xuống!',
          bubbleAnchor: { left: 60, top: 6, maxWidth: 34, tail: 'bottom-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới · Cầm đèn lồng nối bước Bùi Chiêu Ly và Lý Triêu Tu tiến sâu vào địa đạo cổ',
          hanzi: '幸好带了灯笼，大家互相帮帮忙，一定能安全找到人质！',
          pinyin: 'Xìnghǎo dài le dēnglong, dàjiā hùxiāng bāngbangmáng, yídìng néng ānquán zhǎodào rénzhì!',
          vi: 'May mà mang theo đèn lồng, mọi người giúp đỡ lẫn nhau, nhất định sẽ an toàn tìm thấy con tin!',
          bubbleAnchor: { left: 5, top: 55, maxWidth: 28, tail: 'bottom-right' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_9_C_nh_2_7c50b0d1.webp',
      panels: [
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trên & cận cảnh tròn · Giơ tay ngăn cả nhóm trước làn khói mê tím và thả viên giải độc vào lư hương',
          hanzi: '大家先闻一闻解毒香，再慢慢往前走，千万别大意！',
          pinyin: 'Dàjiā xiān wényiwén jiědúxiāng, zài mànmàn wǎng qián zǒu, qiānwàn bié dàyi!',
          vi: 'Mọi người ngửi thử hương giải độc trước rồi hãy từ từ tiến lên, tuyệt đối đừng sơ suất!',
          bubbleAnchor: { left: 5, top: 43, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Đưa khăn tẩm thảo dược che mũi khi khí độc dần tan trong hành lang hầm đá',
          hanzi: '幸亏青瑶把迷烟认出来了，我们把药巾捂好再前进！',
          pinyin: 'Xìngkuī Qīngyáo bǎ míyān rèn chūlái le, wǒmen bǎ yàojīn wǔhǎo zài qiánjìn!',
          vi: 'May nhờ Thanh Dao nhận ra hương mê, chúng ta che kỹ khăn thuốc rồi hãy đi tiếp!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Cảm nhận làn khói tím tan dần nhờ hương giải độc của Diệp Thanh Dao',
          hanzi: '这股药香真有效，紫色烟雾很快散开了，大家可以放心！',
          pinyin: 'Zhè gǔ yàoxiāng zhēn yǒuxiào, zǐsè yānwù hěn kuài sànkāi le, dàjiā kěyǐ fàngxīn!',
          vi: 'Mùi hương thuốc này hiệu quả thật, làn khói tím tan rất nhanh, mọi người yên tâm rồi!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_9_C_nh_3_187dbaa4.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Bẻ gãy ổ khóa sắt nặng trên song sắt phòng giam ngầm mở cửa giải cứu',
          hanzi: '各位乡亲别怕，我是朝廷钦差，今天来把大家救出去！',
          pinyin: 'Gèwèi xiāngqīn bié pà, wǒ shì cháotíng qīnchāi, jīntiān lái bǎ dàjiā jiù chūqù!',
          vi: 'Bà con đừng sợ, ta là Khâm sai triều đình, hôm nay tới cứu mọi người ra ngoài!',
          bubbleAnchor: { left: 5, top: 37, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới trái · Bắt mạch và trao chén thuốc ấm cho ông thợ rèn già kiệt sức',
          hanzi: '老人家先喝口暖药，让我给您把把脉，很快就会好起来。',
          pinyin: 'Lǎorénjiā xiān hē kǒu nuǎnyào, ràng wǒ gěi nín bǎbamài, hěn kuài jiù huì hǎo qǐlái.',
          vi: 'Cụ uống trước ngụm thuốc ấm, để con bắt mạch thử cho cụ, sẽ nhanh khỏe lại thôi ạ.',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu giơ lệnh bài Khâm sai đỡ các thợ rèn và thương nhân đứng dậy',
          hanzi: '大家扶稳慢慢走，外面已经有忠义边军保护，现在安全了！',
          pinyin: 'Dàjiā fúwěn mànmàn zǒu, wàimiàn yǐjīng yǒu zhōngyì biānjūn bǎohù, xiànzài ānquán le!',
          vi: 'Mọi người vịn chắc bước chậm thôi, bên ngoài đã có biên quân trung nghĩa bảo vệ, giờ an toàn rồi!',
          bubbleAnchor: { left: 49, top: 81, maxWidth: 45, tail: 'top-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_9_C_nh_4_fc3572e5.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên & cận cảnh hình thoi · Mở tủ khóa sắt trong xưởng đúc bạc giả rút cuốn mật sổ bìa đen đóng ấn đỏ',
          hanzi: '大人快看！这本黑皮密账把每一笔脏银都记得清清楚楚！',
          pinyin: 'Dàrén kuài kàn! Zhè běn hēipí mìzhàng bǎ měi yì bǐ zāngyín dōu jì de qīngqīngchǔchǔ!',
          vi: 'Đại nhân mau nhìn! Cuốn mật sổ bìa đen này ghi rõ rành rành từng khoản bạc bẩn!',
          bubbleAnchor: { left: 5, top: 37, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Mỉm cười hài lòng khi nghe Tào Mạnh Linh đọc đối chiếu từng trang mật sổ',
          hanzi: '做得好！上面盖着副使的红印，这下他再也无法抵赖了。',
          pinyin: 'Zuò de hǎo! Shàngmiàn gàizhe fùshǐ de hóngyìn, zhèxià tā zài yě wúfǎ dǐlài le.',
          vi: 'Làm tốt lắm! Trên đó đóng ấn đỏ của phó sứ, phen này hắn hết đường chối cãi rồi.',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Chăm chú dõi theo mật sổ phát hiện mật danh kẻ chống lưng từ kinh thành',
          hanzi: '我来仔细看看账本后页，里面竟然还写着京城接应人的代号！',
          pinyin: 'Wǒ lái zǐxì kànkan zhàngběn hòuyè, lǐmiàn jìngrán hái xiězhe Jīngchéng jiēyìngrén de dàihào!',
          vi: 'Để thiếp xem kỹ trang sau sổ sách, bên trong lại còn ghi cả mật danh kẻ tiếp ứng ở kinh thành!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_9_C_nh_5_32f73330.webp',
      panels: [
        {
          speaker: 'Thợ Rèn Già',
          pose: 'Khung trên & cận cảnh tròn · Bàng hoàng nhận ra nửa mảnh Ngọc Bội Mây Rồng phát sáng trên ngực Lý Triêu Tu',
          hanzi: '大人脖子上的半块云龙玉佩……从京城送金样的神秘使者也有一模一样的另一半！',
          pinyin: 'Dàrén bózi shàng de bàn kuài yúnlóng yùpèi…… cóng Jīngchéng sòng jīnyàng de shénmì shǐzhě yě yǒu yìmú-yíyàng de lìng yíbàn!',
          vi: 'Nửa mảnh Ngọc Bội Mây Rồng trên cổ đại nhân... vị sứ giả bí ẩn từ kinh thành đưa vàng mẫu cũng có nửa còn lại giống hệt!',
          bubbleAnchor: { left: 5, top: 37, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Cầm chặt nửa mảnh ngọc bội sửng sốt gặng hỏi manh mối thân thế',
          hanzi: '什么？！请老人家再想想，那位戴着另一半玉佩的人究竟是什么身份？',
          pinyin: 'Shénme?! Qǐng lǎorénjiā zài xiǎngxiang, nà wèi dàizhe lìng yíbàn yùpèi de rén jiūjìng shì shénme shēnfèn?',
          vi: 'Sao cơ?! Xin cụ cố nhớ lại xem, người đeo nửa mảnh ngọc bội kia rốt cuộc mang thân phận gì?',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Thảng thốt cùng Thẩm Thanh Loan khi manh mối chỉ thẳng về Đại Minh Cung',
          hanzi: '原来另一半龙云玉佩的下落，竟然藏在长安大明宫里！',
          pinyin: 'Yuánlái lìng yíbàn lóngyún yùpèi de xiàluò, jìngrán cáng zài Cháng\'ān Dàmínggōng lǐ!',
          vi: 'Hóa ra tung tích nửa mảnh Ngọc Bội Mây Rồng còn lại lại giấu ngay trong Đại Minh Cung Trường An!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_9_C_nh_6_26e96240.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Bước ra khỏi lối lên địa đạo dưới ánh bình minh rực rỡ tại quảng trường Ngọc Môn Quan',
          hanzi: '天亮了！大家都安全走出暗道，副使的私兵也被忠义边军控制住了！',
          pinyin: 'Tiān liàng le! Dàjiā dōu ānquán zǒuchū àndào, fùshǐ de sībīng yě bèi zhōngyì biānjūn kòngzhì zhù le!',
          vi: 'Trời sáng rồi! Mọi người đều an toàn rời khỏi địa đạo, tư binh của phó sứ cũng đã bị biên quân trung nghĩa khống chế!',
          bubbleAnchor: { left: 26, top: 6, maxWidth: 40, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Chống hông cười rạng rỡ đón đoàn Khâm sai toàn thắng trở lên mặt thành',
          hanzi: '哈哈，你们果然勇敢！既救出了人质，又把黑皮密账拿回来了！',
          pinyin: 'Hāhā, nǐmen guǒrán yǒnggǎn! Jì jiù chū le rénzhì, yòu bǎ hēipí mìzhàng ná huílái le!',
          vi: 'Haha, các người quả nhiên dũng cảm! Vừa cứu được con tin, lại vừa thu hồi cuốn mật sổ bìa đen!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới giữa · Giơ cao cuốn mật sổ bìa đen trước toàn đội và ba quân biên phòng dưới rạng đông',
          hanzi: '人证物证都齐了，明天一早我们就在关前公开审案！',
          pinyin: 'Rénzhèng wùzhèng dōu qí le, míngtiān yìzǎo wǒmen jiù zài guānqián gōngkāi shěn\'àn!',
          vi: 'Nhân chứng vật chứng đều đủ cả rồi, sáng mai ta mở phiên công khai xét xử ngay trước cửa ải!',
          bubbleAnchor: { left: 51, top: 81, maxWidth: 43, tail: 'top-left' },
        },
      ],
    },
  },
  10: {
    1: {
      image: '/assets/aistudio/H_i_10_c_nh_1_83b811b6.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên & dưới phải · Giơ cao Kim bài Khâm sai bước lên đài công thẩm trước ba quân Ngọc Môn Quan',
          hanzi: '为了边关的安宁和公平，今日我奉旨公开审理假银私兵大案！',
          pinyin: 'Wèile biānguān de ānníng hé gōngpíng, jīnrì wǒ fèngzhǐ gōngkāi shěnlǐ jiǎyín sībīng dà\'àn!',
          vi: 'Vì sự yên bình và công bằng của biên ải, hôm nay ta phụng chỉ công khai xét xử đại án bạc giả vũ khí lậu!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 42, tail: 'bottom-right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Tiếng trống trận vang dội khắp quảng trường cờ đỏ rực trước cửa ải',
          hanzi: '战鼓已经敲响，全军将士都要求查明真相，绝不姑息！',
          pinyin: 'Zhàngǔ yǐjīng qiāoxiǎng, quánjūn jiàngshì dōu yāoqiú chámíng zhēnxiàng, jué bù gūxī!',
          vi: 'Trống trận đã gióng lên, toàn quân tướng sĩ đều yêu cầu tra rõ chân tướng, tuyệt đối không dung thứ!',
          bubbleAnchor: { left: 5, top: 55, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Mộ Dung Sương hộ tống Lý Triêu Tu bước lên đài cao trước muôn dân',
          hanzi: '大家都很支持公审，今天一定能给百姓一个真正公平的结果！',
          pinyin: 'Dàjiā dōu hěn zhīchí gōngshěn, jīntiān yídìng néng gěi bǎixìng yígè zhēnzhèng gōngpíng de jiéguǒ!',
          vi: 'Mọi người đều hết lòng ủng hộ công thẩm, hôm nay nhất định trả lại cho bách tính kết quả thật sự công bằng!',
          bubbleAnchor: { left: 50, top: 80, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_10_c_nh_2_6adfb86b.webp',
      panels: [
        {
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung trên trái · Cầm cuốn mật sổ bìa đen chỉ rõ đống bạc giả và mũi tên lậu trên bàn chứng cứ',
          hanzi: '根据黑皮密账，每一批假银和私箭的数量都记得明明白白！',
          pinyin: 'Gēnjù hēipí mìzhàng, měi yì pī jiǎyín hé sījiàn de shùliàng dōu jì de míngmingbáibái!',
          vi: 'Căn cứ mật sổ bìa đen, số lượng từng lô bạc giả và tên lậu đều ghi rõ ràng rành mạch!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 28, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Giơ cao công văn đóng ấn đỏ đối chiếu trực tiếp trước toàn thể dân binh',
          hanzi: '这些假银都是从长安平准署偷偷运来的，账本上签得清清楚楚！',
          pinyin: 'Zhèxiē jiǎyín dōu shì cóng Cháng\'ān Píngzhǔnshǔ tōutōu yùnlái de, zhàngběn shàng qiān de qīngqīngchǔchǔ!',
          vi: 'Chỗ bạc giả này đều được lén vận chuyển từ Bình Chuẩn Thự Trường An tới, trên sổ ký rõ mồn một!',
          bubbleAnchor: { left: 5, top: 80, maxWidth: 34, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải & dưới phải · Chỉ thẳng tang chứng khiến Tiết độ phó sứ bị trói quỳ rạp hết đường chối cãi',
          hanzi: '人证物证都在这里，你还有什么话好反对？老实认罪吧！',
          pinyin: 'Rénzhèng wùzhèng dōu zài zhèlǐ, nǐ hái yǒu shénme huà hǎo fǎnduì? Lǎoshi rènzuì ba!',
          vi: 'Nhân chứng vật chứng đều ở ngay đây, ngươi còn lời nào để phản bác? Thành thật nhận tội đi!',
          bubbleAnchor: { left: 56, top: 80, maxWidth: 38, tail: 'top-left' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_10_c_nh_3_515dc5ea.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải · Thu hồi hổ phù binh quyền trịnh trọng trao lên trước đài Khâm sai',
          hanzi: '根据朝廷律法，革去贪官职权，立即发还士兵全部军粮！',
          pinyin: 'Gēnjù cháotíng lǜfǎ, géqù tānguān zhíquán, lìjí fāhuán shìbīng quánbù jūnliáng!',
          vi: 'Căn cứ luật pháp triều đình, cách chức tham quan, lập tức hoàn trả toàn bộ quân lương cho binh sĩ!',
          bubbleAnchor: { left: 54, top: 37, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới trái · Mở rộng kho lương biên ải, tươi cười kiểm kê gạo trắng và bạc thưởng phát trả quân dân',
          hanzi: '我来帮大家核对账目，把克扣的银子和粮食一分不少都发下去！',
          pinyin: 'Wǒ lái bāng dàjiā héduì zhàngmù, bǎ kèkòu de yínzi hé liángshi yì fēn bù shǎo dōu fā xiàqù!',
          vi: 'Muội giúp mọi người đối chiếu sổ sách, phát trả không thiếu một đồng bạc hay bao gạo nào bị cắt xén!',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Ba quân biên phòng đồng loạt giơ giáo reo hò vang dậy trước thành Ngọc Môn Quan',
          hanzi: '贪腐既已肃清，从今天起，玉门关商路重新恢复公平与畅通！',
          pinyin: 'Tānfǔ jì yǐ sùqīng, cóng jīntiān qǐ, Yùménguān shānglù chóngxīn huīfù gōngpíng yǔ chàngtōng!',
          vi: 'Tham ô đã bị quét sạch, từ hôm nay thương lộ Ngọc Môn Quan khôi phục hoàn toàn công bằng và thông suốt!',
          bubbleAnchor: { left: 53, top: 51, maxWidth: 41, tail: 'bottom-right' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_10_c_nh_4_e61c07c6.webp',
      panels: [
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên · Tung dải lụa đỏ giữa màn khói trắng trên phong hỏa đài, mỉm cười thách thức trước khi rút lui',
          hanzi: '边关的棋局结束了，下一盘棋，我们在长安大明宫见！',
          pinyin: 'Biānguān de qíjú jiéshù le, xià yì pán qí, wǒmen zài Cháng\'ān Dàmínggōng jiàn!',
          vi: 'Ván cờ biên ải kết thúc rồi, ván cờ tiếp theo chúng ta gặp nhau tại Đại Minh Cung Trường An!',
          bubbleAnchor: { left: 5, top: 43, maxWidth: 44, tail: 'top-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới trái · Nắm chặt chuôi đao nhìn theo bóng ngựa Hồ Hồng Nhung lao nhanh về hướng Đông',
          hanzi: '可恶，她放烟雾趁乱往长安方向逃走了！要不要立刻派骑兵追？',
          pinyin: 'Kěwù, tā fàng yānwù chènluàn wǎng Cháng\'ān fāngxiàng táozǒu le! Yào búyào lìkè pài qíbīng zhuī?',
          vi: 'Đáng ghét, ả thả màn khói nhân lúc hỗn loạn trốn về hướng Trường An rồi! Có nên lập tức phái kỵ binh đuổi theo không?',
          bubbleAnchor: { left: 5, top: 80, maxWidth: 43, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới giữa · Nhìn xa xăm ra sa mạc bao la, điềm tĩnh nắm rõ cục diện trận chiến kế tiếp tại kinh đô',
          hanzi: '不必冒险追击，她是为了给京城主谋报信才走，真正的较量在朝堂！',
          pinyin: 'Búbì màoxiǎn zhuījī, tā shì wèile gěi Jīngchéng zhǔmóu bàoxìn cái zǒu, zhēnzhèng de jiàoliàng zài cháotáng!',
          vi: 'Không cần mạo hiểm truy đuổi, ả rút đi là để báo tin cho chủ mưu ở kinh thành, cuộc đấu trí thật sự nằm ở triều đường!',
          bubbleAnchor: { left: 52, top: 53, maxWidth: 42, tail: 'left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_10_c_nh_5_efe0cb78.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Nâng chén chúc mừng giữa đêm hội đèn lồng và dải Ngân Hà lấp lánh trên bầu trời biên ải',
          hanzi: '这一杯敬所有守卫边关的将士和诚实经商的乡亲们！',
          pinyin: 'Zhè yì bēi jìng suǒyǒu shǒuwèi biānguān de jiàngshì hé chéngshí jīngshāng de xiāngqīnmen!',
          vi: 'Chén này kính toàn thể tướng sĩ giữ vững biên ải và bà con thương nhân buôn bán chân chính!',
          bubbleAnchor: { left: 48, top: 6, maxWidth: 42, tail: 'bottom-right' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới trái · Dịu dàng trao các gói thảo dược quý cho cụ già biên ải dưới ánh đèn lồng ấm áp',
          hanzi: '为了大家路上平安，我把风寒和解暑药方都留给关里的医馆了。',
          pinyin: 'Wèile dàjiā lùshang píng\'ān, wǒ bǎ fēnghán hé jiěshǔ yàofāng dōu liúgěi guānlǐ de yīguǎn le.',
          vi: 'Vì sự bình an của mọi người, thiếp đã để lại hết phương thuốc trị phong hàn và giải nhiệt cho y quán trong ải rồi.',
          bubbleAnchor: { left: 5, top: 81, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung dưới phải · Cùng Thẩm Thanh Loan và Lý Triêu Tu nâng chén trà cười rạng rỡ bên mâm dưa mật Tây Vực',
          hanzi: '商路恢复公平，百姓和商队都对结果非常满意！',
          pinyin: 'Shānglù huīfù gōngpíng, bǎixìng hé shāngduì dōu duì jiéguǒ fēicháng mǎnyì!',
          vi: 'Thương lộ khôi phục công bằng, bách tính và các thương đoàn đều vô cùng hài lòng với kết quả!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_10_c_nh_6_5f2e0e50.webp',
      panels: [
        {
          speaker: 'Sứ Giả Bát Bách Lý Gia Cấp',
          pose: 'Khung trên trái · Kỵ binh mang lông vũ đỏ phi ngựa tung bụi đỏ xuyên cổng ải giữa ráng chiều rực lửa',
          hanzi: '八百里加急圣旨到！请李钦差立刻接旨回京！',
          pinyin: 'Bābǎilǐ jiājí shèngzhǐ dào! Qǐng Lǐ Qīnchāi lìkè jiēzhǐ huíjīng!',
          vi: 'Thánh chỉ Bát Bách Lý Gia Cấp tới! Xin Lý Khâm sai lập tức tiếp chỉ hồi kinh!',
          bubbleAnchor: { left: 5, top: 41, maxWidth: 36, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Mở cuộn thánh chỉ vàng giữa hoàng hôn đỏ rực, ánh mắt sắc bén nhận ra biến cố kinh thành',
          hanzi: '圣旨催我们立刻回京！长安朝堂恐怕已有大变！',
          pinyin: 'Shèngzhǐ cuī wǒmen lìkè huíjīng! Cháng\'ān cháotáng kǒngpà yǐ yǒu dàbiàn!',
          vi: 'Thánh chỉ giục ta lập tức hồi kinh! Triều đường Trường An e rằng đã có biến lớn!',
          bubbleAnchor: { left: 5, top: 79, maxWidth: 33, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Rút nửa lưỡi Đường đao cùng Bùi Chiêu Ly sẵn sàng hộ tống đoàn Khâm sai hồi kinh',
          hanzi: '我马上集结轻骑护送密账，无论回京路上有多少埋伏，我们都奉陪到底！',
          pinyin: 'Wǒ mǎshàng jíjié qīngqí hùsòng mìzhàng, wúlùn huíjīng lùshang yǒu duōshao máifú, wǒmen dōu fèngpéi dàodǐ!',
          vi: 'Ta lập tức tập hợp khinh kỵ hộ tống mật sổ, bất kể đường hồi kinh có bao nhiêu phục kích, ta đều tiếp chiêu tới cùng!',
          bubbleAnchor: { left: 54, top: 80, maxWidth: 40, tail: 'top-left' },
        },
      ],
    },
  },
  11: {
    1: {
      image: '/assets/aistudio/H_i_11_C_nh_1_35c5daaa.webp',
      panels: [
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên · Kìm cương chiến mã đen phanh gấp ngay mép cầu gỗ bị cưa giữa cơn mưa thu trắng xóa',
          hanzi: '好险！桥板被人锯断了，马车差点儿翻进河里！',
          pinyin: 'Hǎoxiǎn! Qiáobǎn bèi rén jùduàn le, mǎchē chàdiǎnr fānjìn hé lǐ!',
          vi: 'Nguy hiểm quá! Ván cầu bị người cưa đứt rồi, xe ngựa suýt nữa lật xuống sông!',
          bubbleAnchor: { left: 56, top: 8, maxWidth: 37, tail: 'left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Ván cầu gãy đôi ngay dưới bánh xe giữa dòng suối cuồn cuộn',
          hanzi: '这不是意外，是有人早就埋伏在回京必经之路上！',
          pinyin: 'Zhè búshì yìwài, shì yǒu rén zǎo jiù máifú zài huíjīng bìjīng zhī lù shang!',
          vi: 'Đây không phải tai nạn, là có kẻ sớm đã mai phục trên con đường bắt buộc phải qua khi hồi kinh!',
          bubbleAnchor: { left: 6, top: 76, maxWidth: 36, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu che ô sau lưng Mộ Dung Sương rút đao đối phó cung thủ trên vách núi',
          hanzi: '大家小心保护黑皮密账，千万别中了刺客的调虎离山计！',
          pinyin: 'Dàjiā xiǎoxīn bǎohù hēipí mìzhàng, qiānwàn bié zhòng le cìkè de diàohǔlíshān jì!',
          vi: 'Mọi người cẩn thận bảo vệ mật sổ bìa đen, tuyệt đối đừng trúng kế điệu hổ ly sơn của thích khách!',
          bubbleAnchor: { left: 56, top: 80, maxWidth: 37, tail: 'right' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_11_C_nh_2_ed0027fe.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên trái · Chỉ lên bản đồ đường núi trong đình gỗ mưa thu, bày mưu đổi rương đá nhử địch',
          hanzi: '他们不是想抢黑皮密账吗？那我们就把石头箱子留给他们！',
          pinyin: 'Tāmen búshì xiǎng qiǎng hēipí mìzhàng ma? Nà wǒmen jiù bǎ shítou xiāngzi liú gěi tāmen!',
          vi: 'Chúng chẳng phải muốn cướp mật sổ bìa đen sao? Vậy ta để lại rương đá cho chúng!',
          bubbleAnchor: { left: 6, top: 38, maxWidth: 42, tail: 'top-left' },
        },
        {
          speaker: 'Tào Mạnh Linh',
          pose: 'Khung trên phải · Cùng binh lính xếp đầy đá tảng vào rương sắt niêm phong giả làm rương tang vật',
          hanzi: '石头箱子已经封好印了，保证分量跟真账箱一模一样！',
          pinyin: 'Shítou xiāngzi yǐjīng fēnghǎo yìn le, bǎozhèng fènliàng gēn zhēn zhàngxiāng yìmúyíyàng!',
          vi: 'Rương đá đã đóng dấu niêm phong xong rồi, bảo đảm sức nặng giống hệt rương sổ thật!',
          bubbleAnchor: { left: 55, top: 9, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Thích khách sập bẫy rương đá bên trái, Lý Triêu Tu cùng Thẩm Thanh Loan phi ngựa đường tắt hướng về Trường An',
          hanzi: '刺客果然上当了！清鸾，我们加快速度抄小路直奔长安城！',
          pinyin: 'Cìkè guǒrán shàngdàng le! Qīngluán, wǒmen jiākuài sùdù chāo xiǎolù zhíbèn Cháng\'ān chéng!',
          vi: 'Thích khách quả nhiên sập bẫy rồi! Thanh Loan, ta tăng tốc đi đường tắt thẳng tới thành Trường An!',
          bubbleAnchor: { left: 52, top: 58, maxWidth: 40, tail: 'bottom-right' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_11_C_nh_3_6f6ccf56.webp',
      panels: [
        {
          speaker: 'Trình Vân Lăng',
          pose: 'Khung trên trái · Phất cờ hiệu cùng Phủ Doãn Ngụy Đồng Trọng dẫn kỵ binh Trường An lao tới giữa rừng thu',
          hanzi: '李大人辛苦了！我们早就猜到有人半路捣鬼，特地带人来接应！',
          pinyin: 'Lǐ dàrén xīnkǔ le! Wǒmen zǎo jiù cāidào yǒu rén bànlù dǎoguǐ, tèdì dài rén lái jiēyìng!',
          vi: 'Lý đại nhân vất vả rồi! Chúng tôi sớm đoán có kẻ giở trò dọc đường nên cố ý dẫn người ra tiếp ứng!',
          bubbleAnchor: { left: 6, top: 35, maxWidth: 40, tail: 'right' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải · Phối hợp cùng kỵ binh viện trợ vung đao đánh tan toán thích khách giữa trời hửng nắng',
          hanzi: '援军来得太及时了！一个刺客也别放跑，全部抓回去审问！',
          pinyin: 'Yuánjūn lái de tài jíshí le! Yí gè cìkè yě bié fàngpǎo, quánbù zhuā huíqù shěnwèn!',
          vi: 'Viện quân tới kịp lúc quá! Một tên thích khách cũng đừng để thoát, bắt hết về thẩm vấn!',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Chắp tay đa tạ Trình Vân Lăng và Ngụy Đồng Trọng, đại đội khải hoàn thẳng tiến cổng thành Trường An',
          hanzi: '多谢程姑娘和魏大人一路保护！有了你们，这趟西行才算真正圆满！',
          pinyin: 'Duōxiè Chéng gūniang hé Wèi dàrén yílù bǎohù! Yǒu le nǐmen, zhè tàng xīxíng cái suàn zhēnzhèng yuánmǎn!',
          vi: 'Đa tạ Trình cô nương và Ngụy đại nhân hộ tống! Nhờ có các vị, chuyến Tây hành này mới thật sự viên mãn!',
          bubbleAnchor: { left: 53, top: 53, maxWidth: 39, tail: 'bottom-left' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_11_C_nh_4_8e4bcff1.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Cùng Mộ Dung Sương cưỡi ngựa tiến qua cổng thành Trường An rợp cờ dưới vòm cầu vồng sau mưa',
          hanzi: '离京半年，长安城还是那么热闹亲切，百姓们的笑容就是最好的奖赏！',
          pinyin: 'Líjīng bànnián, Cháng\'ān chéng háishi nàme rènao qīnqiè, bǎixìngmen de xiàoróng jiùshì zuì hǎo de jiǎngshǎng!',
          vi: 'Rời kinh nửa năm, thành Trường An vẫn náo nhiệt thân thương như vậy, nụ cười bách tính chính là phần thưởng quý nhất!',
          bubbleAnchor: { left: 57, top: 8, maxWidth: 36, tail: 'left' },
        },
        {
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới trái · Cùng Lâm Tú Anh rạng rỡ vẫy tay chào dòng người tung hoa từ khung cửa sổ xe ngựa',
          hanzi: '我们终于平安回到长安了！你看百姓们多欢迎大人啊！',
          pinyin: 'Wǒmen zhōngyú píng\'ān huídào Cháng\'ān le! Nǐ kàn bǎixìngmen duō huānyíng dàrén a!',
          vi: 'Chúng ta cuối cùng đã bình an trở về Trường An rồi! Nhìn bách tính hoan nghênh đại nhân kìa!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 41, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Sóng ngựa mỉm cười bên Lý Triêu Tu trước cỗ xe áp giải rương tang vật niêm phong nguyên vẹn',
          hanzi: '别只顾着高兴，所有账箱都平安入城了，今晚还得仔细准备明日早朝呢！',
          pinyin: 'Bié zhǐ gùzhe gāoxìng, suǒyǒu zhàngxiāng dōu píng\'ān rùchéng le, jīnwǎn hái děi zǐxì zhǔnbèi míngrì zǎocháo ne!',
          vi: 'Đừng chỉ mải vui, toàn bộ rương sổ đã vào thành bình an, tối nay còn phải chuẩn bị kỹ cho buổi chầu sáng mai nữa đấy!',
          bubbleAnchor: { left: 54, top: 81, maxWidth: 39, tail: 'top-left' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_11_C_nh_5_00a0d0ec.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên trái · Lật xem từng trang mật sổ dưới ánh nến khuya trong thư phòng cùng ngọc bội rồng bên cạnh',
          hanzi: '这本账册关系重大，明日早朝务必当着文武百官亲自呈上！',
          pinyin: 'Zhè běn zhàngcè guānxi zhòngdà, míngrì zǎocháo wùbì dāngzhe wénwǔ bǎiguān qīnzì chéngshàng!',
          vi: 'Cuốn sổ này hệ trọng khôn lường, sáng mai thiết triều nhất định phải đích thân dâng trước văn võ bá quan!',
          bubbleAnchor: { left: 6, top: 38, maxWidth: 42, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải · Cận cảnh mật sổ bìa đen ghi kín ấn đỏ, thỏi bạc và ngọc bội mây rồng đặt cạnh chén trà nóng',
          hanzi: '林老放心，账册上的每一笔印记我都核对清楚了，绝不会给奸党留借口！',
          pinyin: 'Lín lǎo fàngxīn, zhàngcè shang de měi yì bǐ yìnjì wǒ dōu héduì qīngchu le, jué búhuì gěi jiāndǎng liú jièkǒu!',
          vi: 'Lâm lão yên tâm, từng nét dấu trên sổ sách con đều đối chiếu rõ ràng, tuyệt không để gian đảng có cớ chối cãi!',
          bubbleAnchor: { left: 53, top: 9, maxWidth: 37, tail: 'bottom-left' },
        },
        {
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung dưới · Nhẹ nhàng rót trà thảo dược ấm cho Lâm Văn Tuân và Lý Triêu Tu giữa đêm hội ý trước đại triều',
          hanzi: '夜深了，二位先喝口安神茶吧，养足精神明天才能从容应对大朝会！',
          pinyin: 'Yèshēn le, èrwèi xiān hē kǒu ānshénchá ba, yǎngzú jīngshén míngtiān cái néng cóngróng yìngduì dàcháohuì!',
          vi: 'Đêm đã khuya rồi, hai vị uống ngụm trà an thần trước đi, giữ đủ tinh thần ngày mai mới ung dung ứng đối đại triều!',
          bubbleAnchor: { left: 55, top: 81, maxWidth: 39, tail: 'right' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_11_C_nh_6_607e7f79.webp',
      panels: [
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên · Bình minh vàng rực tỏa xuống bậc thềm đá trắng rộng lớn của điện Hàm Nguyên Đại Minh Cung, văn võ bá quan tề tựu chuẩn bị đại triều',
          hanzi: '朝阳已经升起，文武百官都在含元殿前等候今日大朝会了！',
          pinyin: 'Zhāoyáng yǐjīng shēngqǐ, wénwǔ bǎiguān dōu zài Hányuándiàn qián děnghòu jīnrì dàcháohuì le!',
          vi: 'Ánh bình minh đã lên rồi, văn võ bá quan đều đang chờ trước điện Hàm Nguyên cho phiên đại triều hôm nay!',
          bubbleAnchor: { left: 56, top: 8, maxWidth: 37, tail: 'bottom-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Mặc quan phục xanh lục ôm chặt mật sổ bìa đen và hốt ngọc, ánh mắt kiên định hướng về đại điện',
          hanzi: '西行之路已经走完，从明天起，我们要直面朝堂风云了！',
          pinyin: 'Xīxíng zhī lù yǐjīng zǒuwán, cóng míngtiān qǐ, wǒmen yào zhímiàn cháotáng fēngyún le!',
          vi: 'Đường Tây hành đã đi trọn, từ ngày mai chúng ta sẽ đối mặt thẳng với phong ba triều đường!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 38, tail: 'top-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới phải · Cùng Bùi Chiêu Ly đứng chân bậc thềm đá trắng tiễn bóng lưng thẳng tắp của Lý Triêu Tu tiến thẳng lên Đại Minh Cung',
          hanzi: '大胆往前走吧！殿外有我和昭璃替你守着，谁也别想阻拦！',
          pinyin: 'Dàdǎn wǎng qián zǒu ba! Diànwài yǒu wǒ hé Zhāolí tì nǐ shǒuzhe, shéi yě bié xiǎng zǔlán!',
          vi: 'Cứ vững bước tiến lên đi! Ngoài điện có ta và Chiêu Ly giữ hậu phương cho chàng, kẻ nào cũng đừng hòng cản bước!',
          bubbleAnchor: { left: 52, top: 53, maxWidth: 41, tail: 'bottom-right' },
        },
      ],
    },
  },
  12: {
    1: {
      image: '/assets/aistudio/H_i_12_c_nh_1_feeae2e4.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên · Giữa điện Hàm Nguyên uy nghiêm, chắp hốt ngọc dõng dạc tấu trình án bạc giả Tây Vực trước văn võ bá quan',
          hanzi: '微臣已经把西域假银和克扣军粮一案彻底查清，所有证据都在这里！',
          pinyin: 'Wēichén yǐjīng bǎ Xīyù jiǎyín hé kèkòu jūnliáng yí\'àn chèdǐ cháqīng, suǒyǒu zhèngjù dōu zài zhèlǐ!',
          vi: 'Vi thần đã tra rõ triệt để vụ án bạc giả và cắt xén quân lương Tây Vực, toàn bộ chứng cứ đều ở đây!',
          bubbleAnchor: { left: 57, top: 8, maxWidth: 37, tail: 'left' },
        },
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung dưới trái · Cận cảnh khay son bày mật sổ bìa đen đóng dấu đỏ, thỏi bạc giả và cuộn mật ước niêm phong',
          hanzi: '账册、假银、印信件件确凿，这下朝中奸党再也无话可说了！',
          pinyin: 'Zhàngcè, jiǎyín, yìnxìn jiànjiàn quèzáo, zhèxià cháozhōng jiāndǎng zài yě wúhuà kě shuō le!',
          vi: 'Sổ sách, bạc giả, ấn tín món nào cũng xác thực, lần này gian đảng trong triều hết đường chối cãi rồi!',
          bubbleAnchor: { left: 6, top: 61, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung dưới phải · Lý Triêu Tu cúi chào trước Long án giữa hai hàng văn võ bá quan tĩnh lặng',
          hanzi: '李钦差不负圣托，西域商路得以重开，实乃大唐社稷之幸！',
          pinyin: 'Lǐ Qīnchāi búfù shèngtuō, Xīyù shānglù déyǐ chóngkāi, shínǎi Dàtáng shèjì zhī xìng!',
          vi: 'Lý Khâm sai không phụ thánh ủy, thương lộ Tây Vực được khai thông trở lại, thật là phúc lớn của xã tắc Đại Đường!',
          bubbleAnchor: { left: 53, top: 81, maxWidth: 39, tail: 'top-left' },
        },
      ],
    },
    2: {
      image: '/assets/aistudio/H_i_12_c_nh_2_d9705778.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Khoác triều phục Tam phẩm tím sẫm viền kim tuyến trên bậc thềm đá trắng Đại Minh Cung tiếp nhận thánh chỉ',
          hanzi: '微臣领旨谢恩！今后定当更加认真负责，绝不辜负陛下信任！',
          pinyin: 'Wēichén lǐngzhǐ xiè\'ēn! Jīnhòu dìngdāng gèngjiā rènzhēn fùzé, jué bù gūfù Bìxià xìnrèn!',
          vi: 'Vi thần lĩnh chỉ tạ ơn! Từ nay nhất định càng nghiêm túc tận trách, tuyệt không phụ sự tin tưởng của Bệ hạ!',
          bubbleAnchor: { left: 5, top: 8, maxWidth: 38, tail: 'bottom-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Cận cảnh kim ấn Tam phẩm Thượng thư chạm kỳ lân vàng rực trên gối gấm',
          hanzi: '从九品录事到三品尚书，这一方尚书金印来之不易啊！',
          pinyin: 'Cóng jiǔpǐn lùshì dào sānpǐn Shàngshū, zhè yì fāng Shàngshū jīnyìn láizhībùyì a!',
          vi: 'Từ Cửu phẩm Lục sự đến Tam phẩm Thượng thư, chiếc kim ấn Thượng thư này thật chẳng dễ dàng gì!',
          bubbleAnchor: { left: 64, top: 34, maxWidth: 30, tail: 'left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới · Chắp quyền chúc mừng bên Lý Triêu Tu nâng ấn vàng cùng Bùi Chiêu Ly rạng rỡ giữa cánh hoa bay',
          hanzi: '恭喜李尚书！以后在皇城里，我继续为你守好每一道宫门！',
          pinyin: 'Gōngxǐ Lǐ Shàngshū! Yǐhòu zài huángchéng lǐ, wǒ jìxù wèi nǐ shǒuhǎo měi yí dào gōngmén!',
          vi: 'Chúc mừng Lý Thượng thư! Sau này trong Hoàng thành, ta tiếp tục giữ vững từng cánh cửa cung cho chàng!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 38, tail: 'right' },
        },
      ],
    },
    3: {
      image: '/assets/aistudio/H_i_12_c_nh_3_b9429bca.webp',
      panels: [
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Đứng nâng chén giữa đình hoa mẫu đơn Thượng Uyển cảm tạ Ngũ Mỹ Nhân và Tào Mạnh Linh',
          hanzi: '如果没有各位一路支持和帮助，我一个人绝对办不成这件事！',
          pinyin: 'Rúguǒ méiyǒu gèwèi yílù zhīchí hé bāngzhù, wǒ yí gè rén juéduì bàn buchéng zhè jiàn shì!',
          vi: 'Nếu không có các vị suốt chặng đường ủng hộ và giúp đỡ, một mình ta tuyệt đối không làm nổi việc này!',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 38, tail: 'bottom-right' },
        },
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên phải · Cùng Bùi Chiêu Ly và Thẩm Thanh Loan rạng rỡ nâng chén rượu chúc mừng dưới tán mẫu đơn',
          hanzi: '干杯！以后不论长安还是西域，我们永远都是最默契的伙伴！',
          pinyin: 'Gānbēi! Yǐhòu búlùn Cháng\'ān háishi Xīyù, wǒmen yǒngyuǎn dōu shì zuì mòqì de huǒbàn!',
          vi: 'Cạn chén! Sau này dù ở Trường An hay Tây Vực, chúng ta mãi mãi là những đồng đội ăn ý nhất!',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 36, tail: 'bottom-left' },
        },
        {
          speaker: 'Mộ Dung Sương',
          pose: 'Khung dưới · Cười sảng khoái cụng chén cùng Diệp Thanh Dao và Tào Mạnh Linh trong đêm tiệc lồng đèn ấm áp',
          hanzi: '曹录事以后也在户部共事了，今晚大家不醉不归！',
          pinyin: 'Cáo Lùshì yǐhòu yě zài Hùbù gòngshì le, jīnwǎn dàjiā búzuì bùguī!',
          vi: 'Tào Lục sự sau này cũng cùng làm việc ở Hộ Bộ rồi, tối nay mọi người không say không về!',
          bubbleAnchor: { left: 52, top: 53, maxWidth: 40, tail: 'bottom-right' },
        },
      ],
    },
    4: {
      image: '/assets/aistudio/H_i_12_c_nh_4_e136cb2c.webp',
      panels: [
        {
          speaker: 'Lâm Văn Tuân',
          pose: 'Khung trên · Hạ giọng trò chuyện cùng Lý Triêu Tu và Bùi Chiêu Ly bên hành lang hồ sen lúc chạng vạng',
          hanzi: '等你进了大明宫，有些尘封二十年的历史真相，终于可以揭开了。',
          pinyin: 'Děng nǐ jìn le Dàmínggōng, yǒuxiē chénfēng èrshí nián de lìshǐ zhēnxiàng, zhōngyú kěyǐ jiēkāi le.',
          vi: 'Đợi con bước vào Đại Minh Cung, có những chân tướng lịch sử bị chôn vùi hai mươi năm cuối cùng cũng có thể vén màn rồi.',
          bubbleAnchor: { left: 6, top: 8, maxWidth: 39, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới trái · Cận cảnh Lâm Văn Tuân trao chiếc chìa khóa ngọc cổ vào lòng bàn tay Lý Triêu Tu cạnh miếng ngọc bội rồng',
          hanzi: '这把古老的玉钥匙，难道和当年我身上的云龙玉佩有关？',
          pinyin: 'Zhè bǎ gǔlǎo de yù yàoshi, nándào hé dāngnián wǒ shēnshang de yúnlóng yùpèi yǒuguān?',
          vi: 'Chiếc chìa khóa ngọc cổ này, chẳng lẽ có liên quan tới miếng Ngọc Bội Mây Rồng trên người con năm xưa?',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 39, tail: 'top-left' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Cùng Lý Triêu Tu nhìn về phía lầu các hoàng cung trong ánh đèn chạng vạng đầy ẩn ý',
          hanzi: '不管真相是什么，以后在藏书阁和大明宫，我都会陪你一起查清楚。',
          pinyin: 'Bùguǎn zhēnxiàng shì shénme, yǐhòu zài Cángshūgé hé Dàmínggōng, wǒ dōu huì péi nǐ yìqǐ cháqīngchu.',
          vi: 'Bất kể chân tướng là gì, sau này ở Tàng Thư Các và Đại Minh Cung, thiếp đều sẽ cùng chàng tra rõ tất cả.',
          bubbleAnchor: { left: 54, top: 81, maxWidth: 38, tail: 'right' },
        },
      ],
    },
    5: {
      image: '/assets/aistudio/H_i_12_c_nh_5_e18a6c25.webp',
      panels: [
        {
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên · Kèn đồng trống lớn vang rền, đoàn sứ bộ ngoại bang cưỡi bạch mã rước kiệu đỏ tiến vào đại lộ Trường An',
          hanzi: '快看！西域和外邦使团的仪仗队已经敲锣打鼓进朱雀大街了！',
          pinyin: 'Kuài kàn! Xīyù hé wàibāng shǐtuán de yízhàngduì yǐjīng qiāoluó dǎgǔ jìn Zhūquè Dàjiē le!',
          vi: 'Mau nhìn kìa! Đội nghi trượng sứ đoàn ngoại bang đã đánh trống thổi kèn tiến vào đại lộ Chu Tước rồi!',
          bubbleAnchor: { left: 5, top: 8, maxWidth: 39, tail: 'bottom-right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới trái · Đứng trên lầu gỗ cùng Lý Triêu Tu và Tô Minh Nguyệt trầm tĩnh quan sát đội ngũ sứ đoàn phía dưới',
          hanzi: '外邦使团比约定早到了三天，礼仪背后恐怕藏着试探！',
          pinyin: 'Wàibāng shǐtuán bǐ yuēdìng zǎodào le sāntiān, lǐyí bèihòu kǒngpà cáng zhe shìtàn!',
          vi: 'Sứ đoàn ngoại bang tới sớm hơn hẹn ba ngày, đằng sau lễ nghi e rằng giấu ý dò xét!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 40, tail: 'top-left' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới phải · Cỗ kiệu đỏ thẫm rèm gấm đi qua cổng thành giữa hàng thị vệ ngoại bang đeo đao sắc lạnh',
          hanzi: '那顶红纱大轿的气场不简单，轿帘后面坐的究竟是什么人？',
          pinyin: 'Nà dǐng hóngshā dàjiào de qìchǎng bù jiǎndān, jiàolián hòumiàn zuò de jiūjìng shì shénme rén?',
          vi: 'Khí thế của cỗ kiệu lụa đỏ kia không tầm thường chút nào, ngồi sau rèm kiệu rốt cuộc là ai?',
          bubbleAnchor: { left: 52, top: 53, maxWidth: 40, tail: 'bottom-left' },
        },
      ],
    },
    6: {
      image: '/assets/aistudio/H_i_12_c_nh_6_f05684da.webp',
      panels: [
        {
          speaker: 'Hồ Hồng Nhung',
          pose: 'Khung trên trái · Khẽ vén rèm gấm phượng hoàng, nở nụ cười sắc sảo với hoa điền sen đỏ giữa trán',
          hanzi: '李尚书，好久不见啊！长安国宴这盘大棋，才刚刚开始呢！',
          pinyin: 'Lǐ Shàngshū, hǎojiǔ bújiàn a! Cháng\'ān guóyàn zhè pán dàqí, cái gānggāng kāishǐ ne!',
          vi: 'Lý Thượng thư, lâu ngày không gặp! Ván cờ lớn Quốc yến Trường An này mới chỉ vừa bắt đầu thôi!',
          bubbleAnchor: { left: 6, top: 36, maxWidth: 40, tail: 'right' },
        },
        {
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Giật mình siết tay trên lan can gỗ bên Lý Triêu Tu ánh mắt sắc lạnh nhìn xuống đoàn sứ giả',
          hanzi: '竟然是胡红绒！她摇身一变成了外邦使团的高级顾问！',
          pinyin: 'Jìngrán shì Hú Hóngróng! Tā yáoshēn yíbiàn chéng le wàibāng shǐtuán de gāojí gùwèn!',
          vi: 'Không ngờ lại là Hồ Hồng Nhung! Ả đã xoay mình trở thành cố vấn cao cấp của sứ đoàn ngoại bang!',
          bubbleAnchor: { left: 52, top: 36, maxWidth: 40, tail: 'right' },
        },
        {
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Chắp tay sau lưng đứng thẳng tắp bên Bùi Chiêu Ly nhìn toàn cảnh hoàng hôn rực lửa Đại Minh Cung',
          hanzi: '不管前面有多大的风浪，第四篇《朝堂风云》，我接招了！',
          pinyin: 'Bùguǎn qiánmiàn yǒu duō dà de fēnglàng, dì-sì piān "Cháotáng Fēngyún", wǒ jiēzhāo le!',
          vi: 'Bất kể phía trước sóng gió lớn đến đâu, Thiên 4 "Triều Đường Phong Vân", ta tiếp chiêu!',
          bubbleAnchor: { left: 32, top: 53, maxWidth: 42, tail: 'left' },
        },
      ],
    },
  },
};

function buildHsk3ExtendedLesson(hoi: number): Hoi1ExtendedData {
  const bible = HSK3_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK3_HOI_META[hoi];
  const masterWords = getHsk3WordsForHoi12(hoi);
  const storyWords = masterWords.filter((w) => w.tier === 'story');
  const vocab12 = (storyWords.length >= 12 ? storyWords.slice(0, 12) : masterWords.slice(0, 12)).map((w) => ({
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    tip: w.tip,
  }));
  const [bgPrimary, bgSecondary] = HSK3_SCENE_BACKDROPS[hoi] ?? HSK3_SCENE_BACKDROPS[1];

  const storyPages: Hoi1StoryPage[] = bible.scenes.map((scene, idx) => {
    const bespoke = HSK3_BESPOKE_SCENES[hoi]?.[scene.sceneNumber];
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
            pose: 'Chốt nhịp trọng điểm ngữ pháp HSK 3',
          };

    const panels: Hoi1StoryPanel[] = bespoke
      ? bespoke.panels.map((p, pIdx) => ({
          panelId: `hsk3-${hoi}-${scene.sceneNumber}-${pIdx + 1}`,
          speaker: p.speaker,
          pose: p.pose,
          hanzi: p.hanzi,
          pinyin: p.pinyin,
          vi: p.vi,
          bubbleAnchor: p.bubbleAnchor,
        }))
      : [
          {
            panelId: `hsk3-${hoi}-${scene.sceneNumber}-1`,
            speaker: leadSpeaker,
            pose: `Cảnh ${scene.sceneNumber} · ${scene.title}`,
            hanzi: scene.dialogue.hanzi,
            pinyin: scene.dialogue.pinyin,
            vi: scene.dialogue.vi,
            bubbleAnchor: anchors[0],
          },
          {
            panelId: `hsk3-${hoi}-${scene.sceneNumber}-2`,
            speaker: replySpeaker,
            pose: replyLine.pose,
            hanzi: replyLine.hanzi,
            pinyin: replyLine.pinyin,
            vi: replyLine.vi,
            bubbleAnchor: anchors[1],
          },
          {
            panelId: `hsk3-${hoi}-${scene.sceneNumber}-3`,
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
      sceneKey: `hsk3-h${hoi}-canh-${scene.sceneNumber}`,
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
    id: `hsk3-hoi-${hoi}`,
    number: hoi,
    hskLevel: 3,
    examRole: hoi <= 6 ? 'midterm' : 'final',
    title: `Hồi ${hoi}: ${bible.title}`,
    theme: `${hoi <= 6 ? 'Quyển Thượng' : 'Quyển Hạ'} (Hồi ${hoi}/12) · ${bible.grammarFocus}`,
    sceneTheme: HSK3_SCENE_THEMES[hoi] ?? 'scene-westgate',
    sceneLabel: `${bible.chineseTitle} · 6 Cảnh`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: bible.featuredCast.filter((name) => name !== 'Lý Triêu Tu'),
    vocab12,
    masterWords,
    fourSkillPack: HSK3_12HOI_FOUR_SKILL_PACKS[hoi],
    grammar: meta.grammar,
    grammarSamples: meta.grammarSamples,
    grammarScenePage: 2,
    challengeFormulaLabel: meta.challengeFormulaLabel,
    storyPages,
    challenge: meta.challenge,
  };
}

export const HSK3_EXTENDED_LESSONS: Record<number, Hoi1ExtendedData> = {
  1: buildHsk3ExtendedLesson(1),
  2: buildHsk3ExtendedLesson(2),
  3: buildHsk3ExtendedLesson(3),
  4: buildHsk3ExtendedLesson(4),
  5: buildHsk3ExtendedLesson(5),
  6: buildHsk3ExtendedLesson(6),
  7: buildHsk3ExtendedLesson(7),
  8: buildHsk3ExtendedLesson(8),
  9: buildHsk3ExtendedLesson(9),
  10: buildHsk3ExtendedLesson(10),
  11: buildHsk3ExtendedLesson(11),
  12: buildHsk3ExtendedLesson(12),
};

function makeHsk3EpisodeScenes(hoi: number): ComicScene[] {
  const bible = HSK3_SCRIPT_BIBLE[hoi - 1];
  const meta = HSK3_HOI_META[hoi];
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
    strokeHint: HSK3_STROKE_HINTS[meta.strokeKey],
  }));
}

export const HSK3_EPISODES: Hsk1Episode[] = HSK3_SCRIPT_BIBLE.map((bible) => {
  const hoi = bible.hoiNumber;
  const words = getHsk3WordsForHoi12(hoi);
  return {
    id: 24 + hoi,
    phase: hoi <= 6 ? 'half1' : 'half2',
    title: `Hồi ${hoi}: ${bible.title}`,
    subtitle: `${bible.chineseTitle} · 25 từ HSK 3 + 4 kỹ năng & 6 cảnh tương tác`,
    grammarFocus: bible.grammarFocus,
    vocabFocus: words
      .slice(0, 12)
      .map((w) => w.hanzi)
      .join(', '),
    milestoneTag:
      hoi === 6
        ? 'Giữa kỳ HSK 3 · Quyển Thượng'
        : hoi === 12
          ? 'Đích đến HSK 3 · Tam phẩm Thượng thư'
          : undefined,
    scenes: makeHsk3EpisodeScenes(hoi),
  };
});

export function getHsk3ExtendedForEpisodeId(episodeId: number): Hoi1ExtendedData | null {
  if (episodeId < 25 || episodeId > 36) return null;
  return HSK3_EXTENDED_LESSONS[episodeId - 24] ?? null;
}
