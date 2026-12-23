import type { Hsk1FourSkillPack } from './hsk1Complete150Data';

/**
 * 12 GÓI LUYỆN 4 KỸ NĂNG CHUẨN HSK 6 — QUYỂN THƯỢNG (HỒI 1–6)
 */
export const HSK6_12HOI_FOUR_SKILL_PACKS_PART1: Record<number, Hsk1FourSkillPack> = {
  1: {
    hoi: 1,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 1: Vạn Quốc Lai Triều (莫过于 · 兼容并包 · 宏伟/壮观)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 1 cùng cấu trúc 莫过于, 以…为… và cặp cận nghĩa 宏伟 / 壮观 trong Đại hội Con đường Tơ lụa.',
    listening: [
      {
        id: 'hsk6-h1-l1',
        audioHanzi: '长安最动人之景，莫过于万国使节共赴盛会、文明彼此辉映！',
        pinyin: 'Cháng\'ān zuì dòngrén zhī jǐng, mòguòyú wànguó shǐjié gòngfù shènghuì, wénmíng bǐcǐ huīyìng!',
        question: 'Cụm từ 莫过于 trong lời Hoàng đế Lý Triêu Tu dùng để nhấn mạnh điều gì?',
        options: [
          'Điều gì đó không quan trọng bằng lễ hội',
          'Không gì sánh bằng / tuyệt vời nhất chính là cảnh vạn quốc hội tụ',
          'Không ai được phép bước vào Đại lộ Chu Tước',
        ],
        correctIndex: 1,
        explanation: 'A 莫过于 B (A không gì sánh bằng B) là cấu trúc trang trọng bậc nhất HSK 6 để tôn vinh đỉnh cao.',
      },
      {
        id: 'hsk6-h1-l2',
        audioHanzi: '大唐历来以兼容并包为气度，愿与四海宾朋互学互鉴。',
        pinyin: 'Dàtáng lìlái yǐ jiānróng-bìngbāo wéi qìdù, yuàn yǔ sìhǎi bīnpéng hùxué-hùjiàn.',
        question: 'Hoàng hậu Bùi Chiêu Ly khẳng định Đại Đường lấy phẩm chất nào làm khí độ bang giao?',
        options: [
          '兼容并包 (khoan dung tiếp nhận tinh hoa mọi phía)',
          '固步自封 (khép kín bảo thủ)',
          '两败俱伤 (cùng chịu thiệt hại)',
        ],
        correctIndex: 0,
        explanation: '兼容并包 thể hiện tinh thần cởi mở, hội tụ văn minh bốn phương tại Hồng Lô Quán.',
      },
      {
        id: 'hsk6-h1-l3',
        audioHanzi: '各国商队均可凭公定汇率兑换开元通宝，明码标价，童叟无欺！',
        pinyin: 'Gèguó shāngduì jūn kě píng gōngdìng huìlǜ duìhuàn Kāiyuán Tōngbǎo, míngmǎ-biāojià, tóngsǒu-wúqī!',
        question: 'Trạm hối đoái Hộ Bộ của Tào Mạnh Linh bảo đảm nguyên tắc giao dịch nào?',
        options: [
          'Tỷ giá thay đổi tùy tâm trạng quan lại',
          'Niêm yết tỷ giá công khai, giá cả minh bạch không gian dối',
          'Chỉ nhận vàng Ba Tư, không đổi tiền đồng',
        ],
        correctIndex: 1,
        explanation: '公定汇率 (tỷ giá công khai) và 明码标价，童叟无欺 bảo vệ thương đoàn ngoại quốc.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h1-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Ngắm 36 sứ đoàn tiến vào Đại lộ Chu Tước lúc bình minh',
        hanzi: '长安最动人之景，莫过于万国使节共赴盛会！',
        pinyin: 'Cháng\'ān zuì dòngrén zhī jǐng, mòguòyú wànguó shǐjié gòngfù shènghuì!',
        vi: 'Cảnh tượng lay động lòng người nhất ở Trường An không gì sánh bằng sứ tiết muôn nước cùng dự thịnh hội!',
        toneFocus: 'Nhấn rõ nhịp nghỉ trước 莫过于 (mòguòyú thanh 4-4-2).',
      },
      {
        id: 'hsk6-h1-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đón tiếp sứ bộ bốn phương tại sảnh Hồng Lô Quán',
        hanzi: '大唐历来以兼容并包为气度，愿与四海宾朋互学互鉴！',
        pinyin: 'Dàtáng lìlái yǐ jiānróng-bìngbāo wéi qìdù, yuàn yǔ sìhǎi bīnpéng hùxué-hùjiàn!',
        vi: 'Đại Đường xưa nay lấy tinh thần khoan dung tiếp nhận làm khí độ, nguyện cùng bạn hữu bốn biển học hỏi lẫn nhau!',
        toneFocus: 'Ngắt mạch gọn ở khung 以…为… (yǐ ... wéi ...).',
      },
      {
        id: 'hsk6-h1-s3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Giới thiệu khu triển lãm tơ lụa, gốm Tam Thải và thủy tinh Ba Tư',
        hanzi: '这不仅是一场贸易盛况，更是各国文化融汇交流的绝佳契机！',
        pinyin: 'Zhè bùjǐn shì yì chǎng màoyì shèngkuàng, gèngshì gèguó wénhuà rónghuì jiāoliú de juéjiā qìjī!',
        vi: 'Đây không chỉ là thịnh hội thương mại mà còn là thời cơ tuyệt vời để văn hóa các nước giao hòa!',
        toneFocus: 'Nhấn thanh 4 dứt khoát ở 盛况 (shèngkuàng) và 契机 (qìjī).',
      },
    ],
    reading: {
      title: 'Bình Minh Vạn Quốc & Thời Cơ Giao Hòa Văn Minh',
      hanziPassage:
        '盛夏黎明，三十六国使团络绎不绝步入朱雀大街。沿途殿宇布局宏伟，仪仗队伍场面壮观，实乃盛唐最具气魄之盛况。在鸿胪馆内，裴昭璃以兼容并包的气度款待四海宾朋；西市展台则荟萃蜀锦、唐三彩与西域琉璃，令商贸博览化为文化融汇的绝佳契机。入夜丝竹与胡旋舞交织共鸣，唯独商院忽传两大商帮因关税产生分歧，亟待妥善调解。',
      pinyinPassage:
        'Shèngxià límíng, sānshíliù guó shǐtuán luòyì-bùjué bùrù Zhūquè Dàjiē. Yántú diànyǔ bùjú hóngwěi, yízhàng duìwu chǎngmiàn zhuàngguān, shínǎi Shèngtáng zuìjù qìpò zhī shèngkuàng. Zài Hónglúguǎn nèi, Péi Zhāolí yǐ jiānróng-bìngbāo de qìdù kuǎndài sìhǎi bīnpéng; Xīshì zhǎntái zé huìcuì Shǔjǐn, Tángsāncǎi yǔ Xīyù liúli, lìng shāngmào bólǎn huàwéi wénhuà rónghuì de juéjiā qìjī. Rùyè sīzhú yǔ Húxuánwǔ jiāozhī gòngmíng, wéidú shāngyuàn hūchuán liǎng dà shāngbāng yīn guānshuì chǎnshēng fēnqí, jídài tuǒshàn tiáojiě.',
      viTranslation:
        'Bình minh giữa hạ, sứ đoàn 36 quốc gia nối đuôi nhau không ngớt tiến vào Đại lộ Chu Tước. Điện các dọc đường bố cục hùng vĩ, đội nghi trượng cảnh tượng tráng quan, thực là thịnh huống giàu khí phách nhất Đại Đường. Trong Hồng Lô Quán, Bùi Chiêu Ly lấy khí độ khoan dung tiếp đón bạn hữu bốn biển; gian triển lãm Tây Thị hội tụ gấm Thục, Đường Tam Thải và lưu ly Tây Vực, biến hội chợ thương mại thành thời cơ giao hòa văn hóa tuyệt vời. Đêm xuống tiếng tơ trúc hòa quyện điệu Hồ Toàn, chỉ riêng Thương viện bỗng truyền tin hai thương bang bất đồng về thuế quan cần kịp thời điều giải.',
      questions: [
        {
          id: 'hsk6-h1-r1',
          prompt: 'Theo cặp cận nghĩa trong đoạn văn, 宏伟 và 壮观 lần lượt mô tả đối tượng nào?',
          options: [
            '宏伟 tả kiến trúc điện các quy mô đồ sộ; 壮观 tả cảnh tượng đội nghi trượng ngoạn mục',
            'Cả hai đều chỉ mùi hương món ăn',
            '宏伟 chỉ đồ nhỏ xinh; 壮观 chỉ giọng hát',
          ],
          correctIndex: 0,
          explanation: '殿宇布局宏伟 (kiến trúc hùng vĩ) vs 仪仗队伍场面壮观 (cảnh tượng tráng quan).',
        },
        {
          id: 'hsk6-h1-r2',
          prompt: 'Cuối ngày hội chợ đã xảy ra vấn đề bất ngờ nào ở Thương viện?',
          options: [
            'Đêm nhạc phải hủy vì mưa bão',
            'Hai đại thương bang phát sinh bất đồng về thuế quan',
            'Thiếu bản dịch tiếng Nhật',
          ],
          correctIndex: 1,
          explanation: '两大商帮因关税产生分歧 (hai đại thương bang bất đồng về thuế quan).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h1-w1',
        promptVi: 'Sắp xếp câu văn ngôn – hiện đại 莫过于: "Cảnh tượng lay động lòng người nhất ở Trường An không gì sánh bằng sứ tiết muôn nước cùng dự thịnh hội."',
        targetHanzi: '长安最动人之景，莫过于万国使节共赴盛会。',
        pinyin: 'Cháng\'ān zuì dòngrén zhī jǐng, mòguòyú wànguó shǐjié gòngfù shènghuì.',
        tokens: ['长安', '最动人之景，', '莫过于', '万国使节', '共赴盛会。'],
        focusChars: ['莫', '融', '璀'],
      },
      {
        id: 'hsk6-h1-w2',
        promptVi: 'Sắp xếp câu 以…为…: "Đại Đường xưa nay lấy tinh thần khoan dung tiếp nhận làm khí độ bang giao."',
        targetHanzi: '大唐历来以兼容并包为邦交气度。',
        pinyin: 'Dàtáng lìlái yǐ jiānróng-bìngbāo wéi bāngjiāo qìdù.',
        tokens: ['大唐', '历来', '以', '兼容并包', '为', '邦交气度。'],
        focusChars: ['兼', '宏', '壮'],
      },
    ],
  },

  2: {
    hoi: 2,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 2: Luận Chiến Thuế Quan (倘若…便… · 权衡利弊 · 互利共赢)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 2, cấu trúc giả thiết 倘若…便…, cân nhắc thiệt hơn 权衡利弊 & phân biệt 妥协 / 协商.',
    listening: [
      {
        id: 'hsk6-h2-l1',
        audioHanzi: '倘若各关口重复征税，商路成本便会翻倍，最终两败俱伤！',
        pinyin: 'Tǎngruò gè guānkǒu chóngfù zhēngshuì, shānglù chéngběn biànhuì fānbèi, zuìzhōng liǎngbài-jùshāng!',
        question: 'Tào Mạnh Linh cảnh báo hậu quả gì nếu từng cửa ải thu thuế chồng chéo?',
        options: [
          'Ngân khố sẽ tăng gấp mười lần không hại ai',
          'Chi phí thương lộ tăng gấp đôi và rốt cuộc đôi bên cùng thiệt',
          'Thương nhân sẽ chuyển sang đi thuyền giấy',
        ],
        correctIndex: 1,
        explanation: '倘若…便… (Nếu như… ắt sẽ…) đi kèm thành ngữ 两败俱伤 (lưỡng bại câu thương).',
      },
      {
        id: 'hsk6-h2-l2',
        audioHanzi: '推行一关完税、沿途通验的新章程，正是权衡利弊后的最优解！',
        pinyin: 'Tuīxíng yìguān wánshuì, yántú tōngyàn de xīn zhāngchéng, zhèngshì quánhéng-lìbì hòu de zuìyōujiě!',
        question: 'Cơ chế mới do Tô Minh Nguyệt đề xuất hoạt động theo nguyên tắc nào?',
        options: [
          'Nộp thuế một lần tại cửa khẩu đầu và thông kiểm suốt tuyến',
          'Miễn thuế vĩnh viễn cho mọi hàng hóa xa xỉ',
          'Mỗi thương đoàn tự quyết mức thuế mình muốn nộp',
        ],
        correctIndex: 0,
        explanation: '一关完税、沿途通验 giúp bỏ thuế trùng lặp và tránh ùn ứ hàng hóa tại cửa ải.',
      },
      {
        id: 'hsk6-h2-l3',
        audioHanzi: '设立中外共议的商事仲裁院，方能令四海商贾心悦诚服！',
        pinyin: 'Shèlì Zhōngwài gòngyì de shāngshì zhòngcáiyuàn, fāngnéng lìng sìhǎi shānggǔ xīnyuè-chéngfú!',
        question: 'Vì sao đề xuất lập Viện Trọng tài thương sự của Bùi Chiêu Ly giúp mọi người tâm phục?',
        options: [
          'Vì có cả quan Đại Đường lẫn đại diện thương đoàn ngoại quốc cùng nghị bàn công minh',
          'Vì chỉ cho phép quan lại kinh thành bỏ phiếu',
          'Vì xử kín không công bố điều lệ',
        ],
        correctIndex: 0,
        explanation: '中外共议 bảo đảm tính khách quan, tăng công tín (公信) cho toàn tuyến thương lộ.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h2-s1',
        speaker: 'Tào Mạnh Linh',
        context: 'Trình biểu đồ 8 cửa ải trên thương lộ trước hội trường Thương viện',
        hanzi: '倘若各关口重复征税，商路成本便会翻倍，最终两败俱伤！',
        pinyin: 'Tǎngruò gè guānkǒu chóngfù zhēngshuì, shānglù chéngběn biànhuì fānbèi, zuìzhōng liǎngbài-jùshāng!',
        vi: 'Nếu các cửa ải thu thuế chồng chéo, chi phí thương lộ sẽ tăng gấp đôi, rốt cuộc đôi bên cùng thiệt!',
        toneFocus: 'Thanh 3 + thanh 4 dứt khoát ở 倘若 (tǎngruò) và 便会 (biànhuì).',
      },
      {
        id: 'hsk6-h2-s2',
        speaker: 'Tô Minh Nguyệt',
        context: 'Trình bày phương án Giấy thông hành một cửa',
        hanzi: '推行一关完税、沿途通验，正是权衡利弊后的最优解！',
        pinyin: 'Tuīxíng yìguān wánshuì, yántú tōngyàn, zhèngshì quánhéng-lìbì hòu de zuìyōujiě!',
        vi: 'Thi hành nộp thuế một cửa, thông kiểm suốt tuyến chính là lời giải tối ưu sau khi cân nhắc thiệt hơn!',
        toneFocus: 'Đọc liền mạch thành ngữ 权衡利弊 (quánhéng-lìbì).',
      },
      {
        id: 'hsk6-h2-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Chứng kiến 12 thương bang đóng triện ký Hiến chương Thương lộ',
        hanzi: '规则明晰则争端自息，互利共赢才是丝路长盛不衰的秘诀！',
        pinyin: 'Guīzé míngxī zé zhēngduān zìxī, hùlì-gòngyíng cáishì sīlù chángshèng-bùshuāi de mìjué!',
        vi: 'Quy tắc minh bạch thì tranh chấp tự lắng, đôi bên cùng thắng mới là bí quyết giúp Con đường Tơ lụa hưng thịnh mãi mãi!',
        toneFocus: 'Nhấn liên từ văn ngôn 则 (zé) và 互利共赢 (hùlì-gòngyíng).',
      },
    ],
    reading: {
      title: 'Từ Bế Tắc Thuế Quan Tới Hiến Chương Thương Lộ',
      hanziPassage:
        '面对税卡林立引起的激烈争端，若只靠单方强硬施压或无底线妥协，终究难以服众。苏明月居中斡旋，邀请十二商帮代表坦诚协商并提出“一关完税、沿途通验”文牒制度；裴昭璃进一步拟定中外共议的仲裁章程，从规则层面规范税吏行为、遏制滞留索贿之弊病。这份着眼长远、追求互利共赢的契约，令四海商贾心悦诚服。',
      pinyinPassage:
        'Miànduì shuìkǎ línlì yǐnqǐ de jīliè zhēngduān, ruò zhǐ kào dānfāng qiángyìng shīyā huò wú dǐxiàn tuǒxié, zhōngjiū nányǐ fúzhòng. Sū Míngyuè jūzhōng wòxuán, yāoqǐng shí\'èr shāngbāng dàibiǎo tǎnchéng xiéshāng bìng tíchū "yìguān wánshuì, yántú tōngyàn" wéndié zhìdù; Péi Zhāolí jìnyíbù nǐdìng Zhōngwài gòngyì de zhòngcái zhāngchéng, cóng guīzé céngmiàn guīfàn shuìlì xíngwéi, èzhì zhìliú suǒhuì zhī bìbìng. Zhè fèn zhuóyǎn chángyuǎn, zhuīqiú hùlì-gòngyíng de qìyuē, lìng sìhǎi shānggǔ xīnyuè-chéngfú.',
      viTranslation:
        'Trước tranh chấp gay gắt do trạm thuế mọc san sát, nếu chỉ dựa vào ép buộc đơn phương hay thỏa hiệp không nguyên tắc thì rốt cuộc khó làm mọi người phục. Tô Minh Nguyệt đứng ra điều giải, mời đại diện 12 thương bang thẳng thắn thương lượng và đề xuất chế độ công văn thông hành "nộp thuế một cửa, thông kiểm suốt tuyến"; Bùi Chiêu Ly tiếp tục soạn điều lệ trọng tài có cả trong ngoài cùng nghị bàn, chuẩn hóa hành vi thu thuế ở cấp quy tắc để ngăn tệ nạn ách tắc vòi vĩnh. Bản khế ước hướng tới dài lâu và đôi bên cùng thắng ấy đã khiến thương nhân bốn biển tâm phục khẩu phục.',
      questions: [
        {
          id: 'hsk6-h2-r1',
          prompt: 'Đoạn văn phân biệt 妥协 và 协商 như thế nào?',
          options: [
            '妥协 là nhượng bộ vô nguyên tắc; 协商 là thương lượng bình đẳng dựa trên quy tắc chung',
            'Cả hai đều có nghĩa là đóng cửa thương cảng',
            '协商 là ép buộc đơn phương; 妥协 là kiện tụng',
          ],
          correctIndex: 0,
          explanation: '无底线妥协 (nhượng bộ không điểm dừng) đối lập với 坦诚协商 (thương lượng thẳng thắn).',
        },
        {
          id: 'hsk6-h2-r2',
          prompt: 'Vai trò chính của Viện Trọng tài thương sự mới lập là gì?',
          options: [
            'Đánh thuế thêm hàng lụa',
            'Chuẩn hóa quy tắc công minh, ngăn tệ nạn ách tắc và giải quyết tranh chấp thương mại',
            'Thay thế toàn bộ chợ Tây Thị',
          ],
          correctIndex: 1,
          explanation: '从规则层面规范税吏行为、遏制滞留索贿之弊病 và xử lý tranh chấp theo khế ước.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h2-w1',
        promptVi: 'Sắp xếp câu giả thiết 倘若…便…: "Nếu các cửa ải thu thuế chồng chéo thì chi phí thương lộ sẽ tăng gấp đôi."',
        targetHanzi: '倘若各关口重复征税，商路成本便会翻倍。',
        pinyin: 'Tǎngruò gè guānkǒu chóngfù zhēngshuì, shānglù chéngběn biànhuì fānbèi.',
        tokens: ['倘若', '各关口', '重复征税，', '商路成本', '便会翻倍。'],
        focusChars: ['倘', '衡', '协'],
      },
      {
        id: 'hsk6-h2-w2',
        promptVi: 'Sắp xếp câu kết luận Hồi 2: "Quy tắc minh bạch thì tranh chấp tự lắng, đôi bên cùng thắng mới là gốc bền lâu."',
        targetHanzi: '规则明晰则争端自息，互利共赢才是长远之道。',
        pinyin: 'Guīzé míngxī zé zhēngduān zìxī, hùlì-gòngyíng cáishì chángyuǎn zhī dào.',
        tokens: ['规则明晰', '则争端自息，', '互利共赢', '才是', '长远之道。'],
        focusChars: ['赢', '裁', '规'],
      },
    ],
  },

  3: {
    hoi: 3,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 3: Đại Hạn Quan Trung (相辅相成 · 集思广益 · 缓解/根治)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 3, thành ngữ 相辅相成 / 集思广益 / 刻不容缓 và phân biệt 缓解 (giảm nhẹ tạm thời) vs 根治 (trị tận gốc).',
    listening: [
      {
        id: 'hsk6-h3-l1',
        audioHanzi: '结合老农的水脉经验与阶梯水车，既能立刻缓解旱情，又能长远根治旱患！',
        pinyin: 'Jiéhé lǎonóng de shuǐmài jīngyàn yǔ jiētī shuǐchē, jìnéng lìkè huǎnjiě hànqíng, yòunéng chángyuǎn gēnzhì hànhuàn!',
        question: 'Lâm Tuấn Minh phân biệt hiệu quả trước mắt và lâu dài của phương án mới bằng cặp từ nào?',
        options: [
          '缓解 (làm dịu bớt ngay trước mắt) và 根治 (trị tận gốc rễ lâu dài)',
          '妥协 và 协商',
          '宏伟 và 壮观',
        ],
        correctIndex: 0,
        explanation: '缓解 giải quyết cấp bách trước mắt; 根治 giải quyết triệt để gốc rễ công trình thủy lợi.',
      },
      {
        id: 'hsk6-h3-l2',
        audioHanzi: '引水抗旱与洁水防疫相辅相成，绝不能让大旱之后再生瘟疫！',
        pinyin: 'Yǐnshuǐ kànghàn yǔ jiéshuǐ fángyì xiāngfǔ-xiāngchéng, juébù néng ràng dàhàn zhīhòu zàishēng wēnyì!',
        question: 'Vì sao Diệp Thanh Dao nhấn mạnh 2 việc dẫn nước và lọc nước phòng dịch phải song hành?',
        options: [
          'Vì chúng hỗ trợ bổ sung lẫn nhau (相辅相成) để bảo vệ mạng sống dân làng trọn vẹn',
          'Vì không cần đun sôi nước khi có kênh mới',
          'Vì mùa khô không bao giờ có dịch bệnh',
        ],
        correctIndex: 0,
        explanation: '相辅相成 diễn tả hai mặt nương tựa bổ khuyết cho nhau thành kết quả hoàn chỉnh.',
      },
      {
        id: 'hsk6-h3-l3',
        audioHanzi: '抗旱救灾刻不容缓！朕要与百姓同甘共苦，直到清泉润透良田！',
        pinyin: 'Kànghàn jiùzāi kèbùrónghuǎn! Zhèn yào yǔ bǎixìng tónggān-gòngkǔ, zhídào qīngquán rùntòu liángtián!',
        question: 'Thái độ lãnh đạo nào của Hoàng đế Lý Triêu Tu thể hiện qua câu nói này?',
        options: [
          'Chờ triều thần tấu trình hết quý rồi mới xét',
          'Hành động cấp bách không chậm trễ, đích thân xuống đồng đồng cam cộng khổ với dân',
          'Đóng cửa thành tránh nắng',
        ],
        correctIndex: 1,
        explanation: '刻不容缓 (cấp bách không chậm một khắc) + 同甘共苦 (đồng cam cộng khổ).',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h3-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Đi chân đất trên ruộng khô nứt nẻ Quan Trung động viên quân dân',
        hanzi: '抗旱救灾刻不容缓！朕要与百姓同甘共苦！',
        pinyin: 'Kànghàn jiùzāi kèbùrónghuǎn! Zhèn yào yǔ bǎixìng tónggān-gòngkǔ!',
        vi: 'Chống hạn cứu thiên tai cấp bách không thể trì hoãn! Trẫm sẽ đồng cam cộng khổ cùng bách tính!',
        toneFocus: 'Đọc vang và dứt nhịp 刻不容缓 (kèbùrónghuǎn).',
      },
      {
        id: 'hsk6-h3-s2',
        speaker: 'Lâm Tuấn Minh',
        context: 'Đặt mô hình guồng nước bậc thang cạnh bản đồ mạch nước của lão nông',
        hanzi: '集思广益，既能立刻缓解旱情，又能长远根治旱患！',
        pinyin: 'Jísī-guǎngyì, jìnéng lìkè huǎnjiě hànqíng, yòunéng chángyuǎn gēnzhì hànhuàn!',
        vi: 'Tập hợp trí tuệ số đông, vừa lập tức làm dịu hạn hán vừa trị tận gốc nạn hạn về lâu dài!',
        toneFocus: 'Phân biệt rõ thanh điệu 缓解 (huǎnjiě) vs 根治 (gēnzhì).',
      },
      {
        id: 'hsk6-h3-s3',
        speaker: 'Diệp Thanh Dao',
        context: 'Hướng dẫn lọc nước qua cát than tre và nấu thuốc giải nhiệt tại trạm y tế',
        hanzi: '引水抗旱与洁水防疫相辅相成，缺一不可！',
        pinyin: 'Yǐnshuǐ kànghàn yǔ jiéshuǐ fángyì xiāngfǔ-xiāngchéng, quēyībùkě!',
        vi: 'Dẫn nước chống hạn và lọc nước phòng dịch hỗ trợ lẫn nhau, thiếu một không xong!',
        toneFocus: 'Thanh 1-3-1-2 nhịp nhàng ở 相辅相成 (xiāngfǔ-xiāngchéng).',
      },
    ],
    reading: {
      title: 'Kỳ Tích Dẫn Thủy Trên Đồng Bằng Quan Trung',
      hanziPassage:
        '关中旱情蔓延、泥土龟裂之际，天子未坐待祈雨，而是赤脚下田勘察灾情，与老农、青年工匠林俊明坐在一起集思广益。慕容霜率精兵协助民夫昼夜开凿引水石渠，先以打井缓解燃眉之渴，再筑阶梯水车与储水塘彻底根治水利弊端。与此同时，叶青瑶搭建消毒滤水医疗点防止瘟疫，做到水利与防疫相辅相成。当闸门开启、清泉奔涌入田时，良田重焕生机。',
      pinyinPassage:
        'Guānzhōng hànqíng mànyán, nítǔ jūnliè zhī jì, tiānzǐ wèi zuòdài qíyǔ, érshì chìjiǎo xiàtián kānchá zāiqíng, yǔ lǎonóng, qīngnián gōngjiàng Lín Jùnmíng zuòzài yìqǐ jísī-guǎngyì. Mùróng Shuāng shuài jīngbīng xiézhù mínfū zhòuyè kāizáo yǐnshuǐ shíqú, xiān yǐ dǎjǐng huǎnjiě ránméi zhī kě, zài zhù jiētī shuǐchē yǔ chǔshuǐtáng chèdǐ gēnzhì shuǐlì bìduān. Yǔcǐtóngshí, Yè Qīngyáo dājiàn xiāodú lǜshuǐ yīliáodiǎn fángzhǐ wēnyì, zuòdào shuǐlì yǔ fángyì xiāngfǔ-xiāngchéng. Dāng zhámén kāiqǐ, qīngquán bēnyǒng rùtián shí, liángtián chónghuàn shēngjī.',
      viTranslation:
        'Khi hạn hán Quan Trung lan rộng, đất đai nứt nẻ, Thiên tử không ngồi chờ cầu mưa mà đi chân đất xuống ruộng khảo sát thiên tai, cùng lão nông và thợ trẻ Lâm Tuấn Minh họp bàn tập hợp trí tuệ. Mộ Dung Sương dẫn tinh binh giúp dân phu ngày đêm đào kênh đá dẫn nước, trước đào giếng giảm cơn khát cấp bách, sau dựng guồng nước bậc thang và hồ trữ trị tận gốc điểm yếu thủy lợi. Song song đó, Diệp Thanh Dao lập trạm y tế lọc nước khử trùng ngăn dịch bệnh, thực hiện thủy lợi và phòng dịch bổ trợ lẫn nhau. Khi cửa đập mở ra, dòng suối trong cuồn cuộn đổ vào ruộng, đất tốt bừng lại sức sống.',
      questions: [
        {
          id: 'hsk6-h3-r1',
          prompt: 'Quân dân đã giải quyết bài toán trước mắt và lâu dài thế nào?',
          options: [
            'Đào giếng giúp giảm cơn khát trước mắt (缓解); dựng guồng bậc thang và hồ trữ trị tận gốc thủy lợi (根治)',
            'Chỉ phát lương khô mà không đào kênh',
            'Di dân bỏ hoang ruộng đồng',
          ],
          correctIndex: 0,
          explanation: 'Bài học kết hợp song song giữa giải pháp cấp bách 缓解 và chiến lược căn cơ 根治.',
        },
        {
          id: 'hsk6-h3-r2',
          prompt: 'Thành ngữ nào diễn tả việc lắng nghe ý kiến từ cả lão nông bản địa lẫn kỹ sư trẻ?',
          options: ['两败俱伤', '集思广益', '夜长梦多'],
          correctIndex: 1,
          explanation: '集思广益 = tập hợp trí tuệ và sáng kiến rộng rãi của nhiều người.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h3-w1',
        promptVi: 'Sắp xếp câu với 相辅相成: "Dẫn nước chống hạn và lọc nước phòng dịch hỗ trợ bổ sung lẫn nhau."',
        targetHanzi: '引水抗旱与洁水防疫相辅相成，缺一不可。',
        pinyin: 'Yǐnshuǐ kànghàn yǔ jiéshuǐ fángyì xiāngfǔ-xiāngchéng, quēyībùkě.',
        tokens: ['引水抗旱', '与洁水防疫', '相辅相成，', '缺一不可。'],
        focusChars: ['辅', '缓', '根'],
      },
      {
        id: 'hsk6-h3-w2',
        promptVi: 'Sắp xếp câu phân biệt 缓解 / 根治: "Tập hợp trí tuệ số đông vừa làm dịu hạn hán trước mắt vừa trị tận gốc nạn hạn về lâu dài."',
        targetHanzi: '集思广益既能缓解眼前旱情，又能长远根治旱患。',
        pinyin: 'Jísī-guǎngyì jìnéng huǎnjiě yǎnqián hànqíng, yòunéng chángyuǎn gēnzhì hànhuàn.',
        tokens: ['集思广益', '既能缓解', '眼前旱情，', '又能长远', '根治旱患。'],
        focusChars: ['集', '灌', '韧'],
      },
    ],
  },

  4: {
    hoi: 4,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 4: Thiên Văn & Bản Thảo (博采众长 · 去粗取精 · 殊途同归)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 4: tinh thần học thuật 博采众长, sàng lọc 去粗取精, tìm điểm chung 殊途同归 và phân biệt 探索 / 钻研.',
    listening: [
      {
        id: 'hsk6-h4-l1',
        audioHanzi: '东西方医道虽各具特色，却殊途同归，皆以救死扶伤为本！',
        pinyin: 'Dōngxīfāng yīdào suī gèjù tèsè, què shūtú-tóngguī, jiē yǐ jiùsǐ-fúshāng wéi běn!',
        question: 'Diệp Thanh Dao dùng thành ngữ 殊途同归 để nói lên điều gì về y học Đông – Tây?',
        options: [
          'Hai nền y học hoàn toàn mâu thuẫn không thể dung hòa',
          'Tuy phương pháp khác nhau nhưng cùng hướng về mục tiêu chung là cứu người',
          'Chỉ có y học phương Tây mới có tác dụng',
        ],
        correctIndex: 1,
        explanation: '殊途同归 nghĩa đen là đi những con đường khác nhau nhưng cùng về một đích đến.',
      },
      {
        id: 'hsk6-h4-l2',
        audioHanzi: '科学探索贵在严谨求真，唯有博采众长，方能制定最精准的新历！',
        pinyin: 'Kēxué tànsuǒ guìzài yánjǐn qiúzhēn, wéiyǒu bócǎi-zhòngcháng, fāngnéng zhìdìng zuì jīngzhǔn de xīnlì!',
        question: 'Tại Đài Quan Thiên, Lý Triêu Tu nhấn mạnh hai phẩm chất nào giúp lập ra bộ lịch pháp mới?',
        options: [
          'Suy đoán cảm tính và giữ kín số liệu',
          'Khám phá nghiêm cẩn cầu chân (严谨求真) và thu nạp tinh hoa muôn nhà (博采众长)',
          'Sao chép nguyên xi một cuốn sách cũ',
        ],
        correctIndex: 1,
        explanation: '探索 nhấn mạnh khám phá cái mới dựa trên thực chứng; 博采众长 là thu nạp điểm mạnh từ nhiều nguồn.',
      },
      {
        id: 'hsk6-h4-l3',
        audioHanzi: '译书既要忠于原意，又要兼顾汉语韵味，必须去粗取精、反复推敲！',
        pinyin: 'Yìshū jìyào zhōngyú yuányì, yòuyào jiāngù Hànyǔ yùnwèi, bìxū qùcū-qǔjīng, fǎnfù tuīqiāo!',
        question: 'Tiêu chuẩn biên dịch sách khoa học của Thẩm Thanh Loan là gì?',
        options: [
          'Dịch thật nhanh bỏ qua phần khó',
          'Trung thành nguyên nghĩa, giữ vần điệu tiếng Hán, chọn lọc tinh hoa và trau chuốt câu chữ',
          'Viết lại hoàn toàn khác bản gốc',
        ],
        correctIndex: 1,
        explanation: '去粗取精 (bỏ thô tạp lấy tinh hoa) và 推敲 (cân nhắc từng chữ) là kim chỉ nam của dịch giả HSK 6.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h4-s1',
        speaker: 'Diệp Thanh Dao',
        context: 'Hội thảo y học đa quốc gia tại Thái Y Viện',
        hanzi: '东西方医道虽各具特色，却殊途同归，皆以救死扶伤为本！',
        pinyin: 'Dōngxīfāng yīdào suī gèjù tèsè, què shūtú-tóngguī, jiē yǐ jiùsǐ-fúshāng wéi běn!',
        vi: 'Y đạo Đông Tây tuy mỗi nơi có nét đặc sắc riêng, nhưng khác lối cùng đích, đều lấy cứu người giúp đời làm gốc!',
        toneFocus: 'Đọc trôi chảy cụm 殊途同归 (shūtú-tóngguī).',
      },
      {
        id: 'hsk6-h4-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Hiệu chỉnh Hỗn Thiên Nghi dưới bầu trời sao Đài Quan Thiên',
        hanzi: '科学探索贵在严谨求真，唯有博采众长方能制出精准新历！',
        pinyin: 'Kēxué tànsuǒ guìzài yánjǐn qiúzhēn, wéiyǒu bócǎi-zhòngcháng fāngnéng zhìchū jīngzhǔn xīnlì!',
        vi: 'Khám phá khoa học quý ở sự nghiêm cẩn cầu chân, chỉ khi thu nạp tinh hoa muôn nhà mới lập được bộ lịch chuẩn xác!',
        toneFocus: 'Nhấn mạnh 严谨 (yánjǐn) và 精准 (jīngzhǔn).',
      },
      {
        id: 'hsk6-h4-s3',
        speaker: 'Thẩm Thanh Loan',
        context: 'Cùng Lâm An Nhược hiệu đính bản thảo dịch song ngữ',
        hanzi: '译著必须去粗取精、反复推敲，方能成为惠及后人的硕果！',
        pinyin: 'Yìzhù bìxū qùcū-qǔjīng, fǎnfù tuīqiāo, fāngnéng chéngwéi huìjí hòurén de shuòguǒ!',
        vi: 'Tác phẩm dịch ắt phải gạn đục khơi trong, cân nhắc kỹ lưỡng mới thành trái ngọt mang phúc cho đời sau!',
        toneFocus: 'Bật rõ âm bật hơi 粗 (cū), 取 (qǔ), 推 (tuī).',
      },
    ],
    reading: {
      title: 'Ngọn Đèn Tri Thức Nơi Thái Y Viện & Đài Quan Thiên',
      hanziPassage:
        '长安不仅以贸易著称，更因开放的学术氛围成为天下学者钻研学问、探索未知的殿堂。太医院内，叶青瑶与天竺名医将西域香料与中华本草严谨实证，得出“殊途同归”的深刻启发；观象台上，浑天仪对照多国星图修正历法节气；译馆里，沈清鸾和林安若去粗取精、反复推敲晦涩译著，借雕版印刷快速刊行，使这部跨国智慧结晶之硕果真正惠及偏远州县的苍生。',
      pinyinPassage:
        'Cháng\'ān bùjǐn yǐ màoyì zhùchēng, gèng yīn kāifàng de xuéshù fēnwéi chéngwéi tiānxià xuézhě zuānyán xuéwèn, tànsuǒ wèizhī de diàntáng. Tàiyīyuàn nèi, Yè Qīngyáo yǔ Tiānzhú míngyī jiāng Xīyù xiāngliào yǔ Zhōnghuá běncǎo yánjǐn shízhèng, déchū "shūtú-tóngguī" de shēnkè qǐfā; Guānxiàngtái shàng, húntiānyí duìzhào duōguó xīngtú xiūzhèng lìfǎ jiéqì; yìguǎn lǐ, Shěn Qīngluán hé Lín Ānruò qùcū-qǔjīng, fǎnfù tuīqiāo huìsè yìzhù, jiè diāobǎn yìnshuā kuàisù kānxíng, shǐ zhè bù kuàguó zhìhuì jiéjīng zhī shuòguǒ zhēnzhèng huìjí piānyuǎn zhōuxiàn de cāngshēng.',
      viTranslation:
        'Trường An không chỉ nổi danh về thương mại mà nhờ bầu không khí học thuật cởi mở đã trở thành điện đường để học giả khắp nơi chuyên tâm nghiên cứu và khám phá điều chưa biết. Trong Thái Y Viện, Diệp Thanh Dao cùng danh y Thiên Trúc kiểm chứng nghiêm ngặt hương liệu Tây Vực và bản thảo Trung Hoa, rút ra gợi mở sâu sắc "khác lối cùng đích"; trên Đài Quan Thiên, Hỗn Thiên Nghi đối chiếu tinh đồ nhiều nước để hiệu chỉnh tiết khí lịch pháp; tại Học viện Dịch thuật, Thẩm Thanh Loan và Lâm An Nhược gạn đục khơi trong, trau chuốt các bản dịch tối nghĩa rồi mượn in khắc mộc bản phát hành rộng rãi, giúp thành quả kết tinh trí tuệ đa quốc gia thực sự mang lợi ích tới bách tính các châu huyện xa xôi.',
      questions: [
        {
          id: 'hsk6-h4-r1',
          prompt: 'Trong bài đọc, việc hiệu chỉnh 历法 bằng Hỗn Thiên Nghi và tinh đồ nhiều nước mang ý nghĩa thực tiễn nào?',
          options: [
            'Chỉ để trang trí cung điện',
            'Dự báo chính xác tiết khí nông vụ giúp mùa màng bội thu',
            'Ngăn thương nhân nước ngoài vào thành',
          ],
          correctIndex: 1,
          explanation: '修定历法节气 giúp xác định thời vụ canh tác chính xác cho nông dân.',
        },
        {
          id: 'hsk6-h4-r2',
          prompt: 'Công nghệ nào giúp sách y học và dịch thuật lan tỏa nhanh tới vùng xa?',
          options: ['雕版印刷 (in khắc ván gỗ)', 'Chép tay một bản duy nhất', 'Truyền miệng bí mật'],
          correctIndex: 0,
          explanation: '借雕版印刷快速刊行 giúp nhân bản hàng trăm quyển mỗi ngày, phủ khắp các châu huyện.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h4-w1',
        promptVi: 'Sắp xếp câu với 博采众长: "Khám phá khoa học quý ở sự nghiêm cẩn, chỉ khi thu nạp tinh hoa muôn nhà mới đạt thành quả lớn."',
        targetHanzi: '科学探索贵在严谨，唯有博采众长方见硕果。',
        pinyin: 'Kēxué tànsuǒ guìzài yánjǐn, wéiyǒu bócǎi-zhòngcháng fāngjiàn shuòguǒ.',
        tokens: ['科学探索', '贵在严谨，', '唯有博采众长', '方见硕果。'],
        focusChars: ['博', '钻', '探'],
      },
      {
        id: 'hsk6-h4-w2',
        promptVi: 'Sắp xếp câu với 殊途同归: "Y đạo Đông Tây tuy khác đặc sắc nhưng khác lối cùng đích, đều lấy cứu người làm gốc."',
        targetHanzi: '东西医道虽各具特色，却殊途同归皆以救人为本。',
        pinyin: 'Dōngxī yīdào suī gèjù tèsè, què shūtú-tóngguī jiē yǐ jiùrén wéi běn.',
        tokens: ['东西医道', '虽各具特色，', '却殊途同归', '皆以救人为本。'],
        focusChars: ['殊', '粹', '译'],
      },
    ],
  },

  5: {
    hoi: 5,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 5: Đại Biện Tư Tưởng (岂非 · 固步自封 vs 百川归海 · 汲取/盲从)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 5: phản vấn tu từ 岂非, phân biệt 汲取 (hấp thu chọn lọc) với 盲从 (bắt chước mù quáng) & tư duy tự tin văn hóa.',
    listening: [
      {
        id: 'hsk6-h5-l1',
        audioHanzi: '汲取他国精华绝非盲从，唯有守住自身底蕴，方能越交流越丰厚！',
        pinyin: 'Jíqǔ tāguó jīnghuá juéfēi mángcóng, wéiyǒu shǒuzhù zìshēn dǐyùn, fāngnéng yuè jiāoliú yuè fēnghòu!',
        question: 'Bùi Chiêu Ly chỉ rõ ranh giới nào giữa giao lưu lành mạnh và đánh mất bản sắc?',
        options: [
          'Mọi hình thức học hỏi nước ngoài đều là bắt chước mù quáng',
          'Hấp thu tinh hoa có chọn lọc (汲取) hoàn toàn khác với a dua mù quáng (盲从) nếu ta giữ vững nội lực (底蕴)',
          'Cần cấm toàn bộ nhạc cụ ngoại quốc',
        ],
        correctIndex: 1,
        explanation: '汲取精华 (tiếp thu có chọn lọc) vs 盲从 (chạy theo mù quáng) là cặp cận nghĩa then chốt của Hồi 5.',
      },
      {
        id: 'hsk6-h5-l2',
        audioHanzi: '百川归海，有容乃大！倘若因噎废食、闭门自守，岂非自断生机？',
        pinyin: 'Bǎichuān-guīhǎi, yǒuróng-nǎidà! Tǎngruò yīnyē-fèishí, bìmén-zìshǒu, qǐfēi zìduàn shēngjī?',
        question: 'Câu hỏi tu từ dùng 岂非 ở cuối lời Lý Triêu Tu biểu thị điều gì?',
        options: [
          'Khẳng định mạnh mẽ rằng đóng cửa tự giữ chính là tự cắt đứt sức sống của mình',
          'Hỏi thăm thời tiết ngày mai',
          'Đồng ý đóng cửa Tàng Thư Các',
        ],
        correctIndex: 0,
        explanation: '倘若……，岂非……？ (Nếu làm vậy thì há chẳng phải… ư?) mang sức thuyết phục cao trong văn chính luận.',
      },
      {
        id: 'hsk6-h5-l3',
        audioHanzi: '若是当年固步自封，今日长安哪来琵琶与琳琅满目的西市繁华？',
        pinyin: 'Ruòshì dāngnián gùbù-zìfēng, jīnrì Cháng\'ān nǎlái pípá yǔ línláng-mǎnmù de Xīshì fánhuá?',
        question: 'Tô Minh Nguyệt dùng ví dụ thực tế nào để phản bác tư tưởng bảo thủ?',
        options: [
          'Đàn tỳ bà, thảo dược, thủy tinh và hàng hóa đa sắc đã làm giàu đẹp đời sống Trường An',
          'Sách cổ không có chữ nào đáng đọc',
          'Chợ Tây Thị không cần buôn bán nữa',
        ],
        correctIndex: 0,
        explanation: 'Dùng bằng chứng đời sống cụ thể chứng minh giao lưu làm văn hóa bản địa thêm phong phú.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h5-s1',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đứng trên thềm ngọc phản biện ôn hòa nhưng sắc bén trước phe bảo thủ',
        hanzi: '汲取他国精华绝非盲从，唯有守住自身底蕴方能越交流越丰厚！',
        pinyin: 'Jíqǔ tāguó jīnghuá juéfēi mángcóng, wéiyǒu shǒuzhù zìshēn dǐyùn fāngnéng yuè jiāoliú yuè fēnghòu!',
        vi: 'Tiếp thu tinh hoa nước bạn tuyệt không phải mù quáng chạy theo; chỉ khi giữ vững nội lực bản thân mới càng giao lưu càng giàu mạnh!',
        toneFocus: 'Nhấn chắc âm 汲取 (jíqǔ thanh 2-3) và 底蕴 (dǐyùn thanh 3-4).',
      },
      {
        id: 'hsk6-h5-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Kết luận phiên đại biện tư tưởng tại chính điện Đại Minh Cung',
        hanzi: '倘若因噎废食、闭门自守，岂非自断生机？',
        pinyin: 'Tǎngruò yīnyē-fèishí, bìmén-zìshǒu, qǐfēi zìduàn shēngjī?',
        vi: 'Nếu vì lo ngại nhỏ mà đóng cửa tự giữ, há chẳng phải tự cắt đứt sức sống ư?',
        toneFocus: 'Giọng phản vấn trầm hùng ở 岂非 (qǐfēi).',
      },
      {
        id: 'hsk6-h5-s3',
        speaker: 'Lâm Văn Tuân',
        context: 'Đại diện các cựu thần bày tỏ sự đồng thuận sau cuộc tranh biện',
        hanzi: '陛下言辞恳切、见解透彻，朝野上下终于达成真正共识！',
        pinyin: 'Bìxià yáncí kěnqiè, jiànjiě tòuchè, cháoyě shàngxià zhōngyú dáchéng zhēnzhèng gòngshí!',
        vi: 'Lời Bệ hạ chân thành, kiến giải thấu đáo, trên dưới triều dã cuối cùng đã đạt đồng thuận đích thực!',
        toneFocus: 'Nhấn rõ 透彻 (tòuchè) và 共识 (gòngshí).',
      },
    ],
    reading: {
      title: 'Bản Lĩnh Tự Tin Văn Hóa Giữa Đại Điện Trường An',
      hanziPassage:
        '面对老臣担忧外来思潮冲击礼仪，李朝修未加斥责，而是先肯定其守护文脉之心，随后展开一场理性思辨。裴昭璃鞭辟入里地明辨了主动汲取精华与被动盲从的本质区别：真正底蕴深厚、自信从容的文明绝不会轻易被同化，反而在百川归海中焕发新彩。反观固步自封、因噎废食之举，才真会阻断革新与生机。于是朝堂上下豁然开朗，众望所归地并设古礼保护与国际交流双院，达成真正的政治共识。',
      pinyinPassage:
        'Miànduì lǎochén dānyōu wàilái sīcháo chōngjī lǐyí, Lǐ Zhāoxiū wèi jiā chìzé, érshì xiān kěndìng qí shǒuhù wénmài zhī xīn, suíhòu zhǎnkāi yìchǎng lǐxìng sībiàn. Péi Zhāolí biānpì-rùlǐ de míngbiàn le zhǔdòng jíqǔ jīnghuá yǔ bèidòng mángcóng de běnzhì qūbié: zhēnzhèng dǐyùn shēnhòu, zìxìn cóngróng de wénmíng juébù huì qīngyì bèi tónghuà, fǎn\'ér zài bǎichuān-guīhǎi zhōng huànfā xīncǎi. Fǎnguān gùbù-zìfēng, yīnyē-fèishí zhī jǔ, cái zhēn huì zǔduàn géxīn yǔ shēngjī. Yúshì cháotáng shàngxià huòrán-kāilǎng, zhòngwàng-suǒguī de bìngshè gǔlǐ bǎohù yǔ guójì jiāoliú shuāngyuàn, dáchéng zhēnzhèng de zhèngzhì gòngshí.',
      viTranslation:
        'Trước nỗi lo của các lão thần rằng tư tưởng bên ngoài làm lung lay cổ lễ, Lý Triêu Tu không hề quở trách mà trước hết ghi nhận tấm lòng gìn giữ mạch văn hóa của họ, rồi mới mở ra cuộc tư duy phản biện lý tính. Bùi Chiêu Ly sắc sảo phân biệt rõ bản chất giữa chủ động tiếp thu tinh hoa (汲取) và thụ động chạy theo mù quáng (盲从): nền văn minh thực sự giàu nội lực và tự tin sẽ không dễ bị đồng hóa, trái lại trong khí độ trăm sông đổ về biển càng bừng sáng nét mới. Ngược lại, lối khép kín bảo thủ ngại khó bỏ ăn mới thực sự cắt đứt đổi mới và sức sống. Nhờ vậy trên dưới triều đình bừng tỉnh thông suốt, đồng lòng lập song song Viện Bảo Tồn Cổ Lễ và Viện Giao Lưu Quốc Tế, đạt được sự đồng thuận thực chất.',
      questions: [
        {
          id: 'hsk6-h5-r1',
          prompt: 'Vì sao Lý Triêu Tu không quở trách các lão thần bảo thủ trước khi tranh biện?',
          options: [
            'Vì muốn giữ hòa khí giả tạo rồi ngấm ngầm trừng phạt',
            'Vì tôn trọng tâm ý giữ gìn mạch văn hóa (守护文脉) của bậc trưởng bối, tạo nền tảng đối thoại lý tính',
            'Vì chưa chuẩn bị lý lẽ',
          ],
          correctIndex: 1,
          explanation: '先肯定其守护文脉之心 rồi mới triển khai 理性思辨 — nghệ thuật thuyết phục đỉnh cao.',
        },
        {
          id: 'hsk6-h5-r2',
          prompt: 'Thành ngữ nào mô tả trạng thái ngại rủi ro nhỏ mà bỏ qua việc lớn ích nước lợi dân?',
          options: ['豁然开朗', '因噎废食', '众望所归'],
          correctIndex: 1,
          explanation: '因噎废食 = vì sợ nghẹn cổ mà bỏ hẳn không dám ăn cơm.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h5-w1',
        promptVi: 'Sắp xếp câu đối chiếu 汲取 / 盲从: "Tiếp thu tinh hoa nước bạn tuyệt không phải mù quáng chạy theo mà là giữ vững nội lực để đổi mới."',
        targetHanzi: '汲取他国精华绝非盲从，而是守住底蕴并勇于革新。',
        pinyin: 'Jíqǔ tāguó jīnghuá juéfēi mángcóng, érshì shǒuzhù dǐyùn bìng yǒngyú géxīn.',
        tokens: ['汲取他国精华', '绝非盲从，', '而是守住底蕴', '并勇于革新。'],
        focusChars: ['汲', '盲', '蕴'],
      },
      {
        id: 'hsk6-h5-w2',
        promptVi: 'Sắp xếp câu phản vấn 岂非: "Nếu vì ngại va chạm mà đóng cửa tự giữ, há chẳng phải tự cắt đứt sức sống ư?"',
        targetHanzi: '倘若闭门自守、固步自封，岂非自断生机？',
        pinyin: 'Tǎngruò bìmén-zìshǒu, gùbù-zìfēng, qǐfēi zìduàn shēngjī?',
        tokens: ['倘若', '闭门自守、', '固步自封，', '岂非', '自断生机？'],
        focusChars: ['岂', '固', '辨'],
      },
    ],
  },

  6: {
    hoi: 6,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 6: Khảo Hạch Ngũ Niên & Hải Đồ Viễn Dương (纵观 · 显著/卓著)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 6: văn phong báo cáo tổng kết 纵观…, cận nghĩa 显著 vs 卓著 và chiến lược mở Hải Lục Tơ Lụa.',
    listening: [
      {
        id: 'hsk6-h6-l1',
        audioHanzi: '纵观五年政绩，百姓富足、文教昌盛，成效有目共睹、功勋卓著！',
        pinyin: 'Zòngguān wǔnián zhèngjì, bǎixìng fùzú, wénjiào chāngshèng, chéngxiào yǒumù-gòngdǔ, gōngxūn zhuózhù!',
        question: 'Ngụy Đồng Trọng dùng động từ 纵观 và tính từ 卓著 để làm nổi bật điều gì?',
        options: [
          'Chỉ nhìn một phường nhỏ trong một ngày',
          'Nhìn bao quát xuyên suốt 5 năm trị quốc với công huân trác tuyệt rõ ràng',
          'Phê bình kinh tế suy thoái',
        ],
        correctIndex: 1,
        explanation: '纵观 (nhìn bao quát suốt tiến trình thời gian/không gian); 卓著 đặc biệt đi với 功勋 / 贡献 (công lao trác tuyệt).',
      },
      {
        id: 'hsk6-h6-l2',
        audioHanzi: '成绩固然显著，但唯有正视尚存的弊端、不断完善制度，盛世才能长久续航！',
        pinyin: 'Chéngjì gùrán xiǎnzhù, dàn wéiyǒu zhèngshì shàngcún de bìduān, búduàn wánshàn zhìdù, shèngshì cáinéng chángjiǔ xùháng!',
        question: 'Vì sao Lý Triêu Tu không cho phép báo cáo chỉ toàn lời khen tại Hội nghị 5 năm?',
        options: [
          'Vì muốn nhìn thẳng các khuyết điểm còn sót lại (正视弊端) để kịp thời hoàn thiện và giữ đà bền vững',
          'Vì ghét số liệu dân số tăng',
          'Vì muốn hoãn mở cảng Quảng Châu',
        ],
        correctIndex: 0,
        explanation: '固然…，但… (tuy rằng… nhưng…) nhấn mạnh tinh thần tự kiểm điểm không tự mãn.',
      },
      {
        id: 'hsk6-h6-l3',
        audioHanzi: '陆上丝路已畅通无阻，若再开辟海上丝绸之路，大唐商贸将实现历史性跨越！',
        pinyin: 'Lùshàng sīlù yǐ chàngtōng-wúzǔ, ruò zài kāipì Hǎishàng Sīchóuzhīlù, Dàtáng shāngmào jiāng shíxiàn lìshǐxìng kuàyuè!',
        question: 'Tầm nhìn mới Tô Minh Nguyệt trình bày trên bản đồ xanh là gì?',
        options: [
          'Đóng bến thuyền sông Vị',
          'Kết nối Con đường Tơ lụa trên bộ với Con đường Tơ lụa trên biển vươn ra Nam Dương và Ấn Độ Dương',
          'Thay hoàn toàn lụa bằng gỗ',
        ],
        correctIndex: 1,
        explanation: '开辟海上丝绸之路 nối tiếp mạch giao thương hải lục đưa hàng hóa đi xa gấp bội.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h6-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Chỉ rõ ba bất cập cần hoàn thiện ngay sau báo cáo thành tựu 5 năm',
        hanzi: '成绩固然显著，但唯有正视弊端、不断完善制度，盛世才能长久续航！',
        pinyin: 'Chéngjì gùrán xiǎnzhù, dàn wéiyǒu zhèngshì bìduān, búduàn wánshàn zhìdù, shèngshì cáinéng chángjiǔ xùháng!',
        vi: 'Thành tích tuy rất rõ rệt, nhưng chỉ khi nhìn thẳng vào bất cập và không ngừng hoàn thiện chế độ thì thịnh thế mới bền lâu!',
        toneFocus: 'Nhấn liên từ nhượng bộ 固然 (gùrán) và cặp 显著 / 完善.',
      },
      {
        id: 'hsk6-h6-s2',
        speaker: 'Mộ Dung Sương',
        context: 'Đứng trước mô hình chiến thuyền lớn xin lập hạm đội hộ tống hải lộ',
        hanzi: '陆有铁骑，海有水师！臣愿亲赴南洋商港，守护海丝航道平安！',
        pinyin: 'Lù yǒu tiěqí, hǎi yǒu shuǐshī! Chén yuàn qīnfù Nányáng shānggǎng, shǒuhù hǎisī hángdào píng\'ān!',
        vi: 'Trên bộ có thiết kỵ, trên biển có thủy sư! Thần nguyện đích thân tới thương cảng phương Nam bảo vệ hải trình bình an!',
        toneFocus: 'Ngắt nhịp đối xứng hùng tráng 陆有铁骑，海有水师!',
      },
      {
        id: 'hsk6-h6-s3',
        speaker: 'Diệp Thanh Dao',
        context: 'Chuẩn bị tủ thuốc chống say sóng và thiếu sinh tố cho đoàn thủy thủ viễn dương',
        hanzi: '远航最怕风浪与败血症，这批特制药箱能护船员一路康健！',
        pinyin: 'Yuǎnháng zuìpà fēnglàng yǔ bàixuèzhèng, zhè pī tèzhì yàoxiāng néng hù chuányuán yílù kāngjiàn!',
        vi: 'Đi biển xa ngại nhất sóng gió và chứng thiếu dưỡng chất, lô hòm thuốc đặc chế này sẽ giữ thủy thủ khỏe mạnh suốt hải trình!',
        toneFocus: 'Đọc chuẩn thuật ngữ 败血症 (bàixuèzhèng).',
      },
    ],
    reading: {
      title: 'Báo Cáo Ngũ Niên & Bình Minh Biển Cả',
      hanziPassage:
        '大明宫五年考绩大会上，纵观财政、文教、医药与国防各项指标，百姓富足成效有目共睹，诸位重臣皆功勋卓著，人口与粮储亦录得显著增长。然而李朝修严禁粉饰太平，要求清醒评估偏远地区师资与南下驿路滞后的弊端，以制度完善补齐短板。随后苏明月展开彩绘海图，提出将畅通无阻的陆上丝路与崭新的海上丝绸之路对接；慕容霜组建水师护航编队，叶青瑶配齐远航防败血症药箱，开启南巡开港的辽阔宏图。',
      pinyinPassage:
        'Dàmínggōng wǔnián kǎojì dàhuì shàng, zòngguān cáizhèng, wénjiào, yīyào yǔ guófáng gèxiàng zhǐbiāo, bǎixìng fùzú chéngxiào yǒumù-gòngdǔ, zhūwèi zhòngchén jiē gōngxūn zhuózhù, rénkǒu yǔ liángchǔ yì lùdé xiǎnzhù zēngzhǎng. Rán\'ér Lǐ Zhāoxiū yánjìn fěnshì tàipíng, yāoqiú qīngxǐng pínggū piānyuǎn dìqū shīzī yǔ nánxià yìlù zhìhòu de bìduān, yǐ zhìdù wánshàn bǔqí duǎnbǎn. Suíhòu Sū Míngyuè zhǎnkāi cǎihuì hǎitú, tíchū jiāng chàngtōng-wúzǔ de lùshàng sīlù yǔ zhǎnxīn de Hǎishàng Sīchóuzhīlù duìjiē; Mùróng Shuāng zǔjiàn shuǐshī hùháng biānduì, Yè Qīngyáo pèiqí yuǎnháng fáng bàixuèzhèng yàoxiāng, kāiqǐ nánxún kāigǎng de liáokuò hóngtú.',
      viTranslation:
        'Tại đại hội đánh giá 5 năm ở Đại Minh Cung, nhìn bao quát các chỉ tiêu tài chính, văn giáo, y dược và quốc phòng, thành tựu dân giàu ai cũng thấy rõ, các đại thần đều công huân trác tuyệt, dân số và kho lương cũng ghi nhận tăng trưởng rõ rệt. Thế nhưng Lý Triêu Tu nghiêm cấm tô hồng thực tế, yêu cầu đánh giá tỉnh táo các bất cập về giáo viên vùng xa và tuyến trạm dịch phía Nam chậm trễ để hoàn thiện thể chế, lấp đầy chỗ khuyết. Tiếp đó Tô Minh Nguyệt trải hải đồ màu đề xuất kết nối Con đường Tơ lụa trên bộ đang thông suốt với Con đường Tơ lụa trên biển mới mẻ; Mộ Dung Sương lập hạm đội thủy sư hộ tống, Diệp Thanh Dao chuẩn bị đủ tủ thuốc viễn dương phòng bệnh biển, mở ra đại đồ Nam tuần khai cảng mênh mông.',
      questions: [
        {
          id: 'hsk6-h6-r1',
          prompt: 'Trong bài báo cáo, cặp cận nghĩa 显著 và 卓著 ghép chuẩn xác với danh từ nào?',
          options: [
            '显著 đi với 增长 / 成效 (tăng trưởng/hiệu quả rõ rệt); 卓著 đi với 功勋 / 贡献 (công huân trác tuyệt)',
            '显著 chỉ mùi vị thức ăn; 卓著 chỉ thời tiết xấu',
            'Cả hai chỉ dùng cho món đồ cổ nhỏ',
          ],
          correctIndex: 0,
          explanation: 'Collocation chuẩn HSK 6: 显著增长 / 显著成效 và 功勋卓著 / 贡献卓著.',
        },
        {
          id: 'hsk6-h6-r2',
          prompt: 'Thái độ tự soi lại mình sau 5 năm thắng lợi được thể hiện qua chi tiết nào?',
          options: [
            'Nghiêm cấm tô hồng (严禁粉饰), chủ động tìm kiếm bất cập (弊端) và lấp chỗ khuyết (短板)',
            'Giải tán Quốc Tử Giám',
            'Tăng thuế nông dân gấp ba lần',
          ],
          correctIndex: 0,
          explanation: 'Tư duy cải tiến liên tục giúp triều chính không ngủ quên trên chiến thắng.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h6-w1',
        promptVi: 'Sắp xếp câu báo cáo 纵观: "Nhìn bao quát thành tựu năm năm, hiệu quả ai cũng thấy rõ, công huân trác tuyệt."',
        targetHanzi: '纵观五年政绩，成效有目共睹，功勋卓著。',
        pinyin: 'Zòngguān wǔnián zhèngjì, chéngxiào yǒumù-gòngdǔ, gōngxūn zhuózhù.',
        tokens: ['纵观', '五年政绩，', '成效有目共睹，', '功勋卓著。'],
        focusChars: ['纵', '卓', '弊'],
      },
      {
        id: 'hsk6-h6-w2',
        promptVi: 'Sắp xếp câu cầu tiến Hồi 6: "Thành tích tuy rõ rệt nhưng vẫn cần nhìn thẳng vào bất cập, hoàn thiện chế độ."',
        targetHanzi: '成绩固然显著，仍需正视弊端、完善制度。',
        pinyin: 'Chéngjì gùrán xiǎnzhù, réngxū zhèngshì bìduān, wánshàn zhìdù.',
        tokens: ['成绩固然显著，', '仍需正视', '弊端、', '完善制度。'],
        focusChars: ['显', '善', '航'],
      },
    ],
  },
};
