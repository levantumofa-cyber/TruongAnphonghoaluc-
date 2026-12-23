import type { Hsk1FourSkillPack } from './hsk1Complete150Data';

/**
 * 12 GÓI LUYỆN 4 KỸ NĂNG (NGHE – NÓI – ĐỌC – VIẾT) CHUẨN HSK 5 · THIÊN 5: CỬU NGŨ CHÍ TÔN
 * Gắn chặt với kịch bản 12 Hồi HSK 5 & các cấu trúc hùng biện – thành ngữ cốt lõi.
 */
export const HSK5_12HOI_FOUR_SKILL_PACKS_PART1: Record<number, Hsk1FourSkillPack> = {
  1: {
    hoi: 1,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 1: Đêm Hàm Nguyên (之所以…是因为… · 居安思危)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 1 cùng cấu trúc truy nguyên nhân quả 之所以…是因为… & thành ngữ 居安思危 / 未雨绸缪.',
    listening: [
      {
        id: 'hsk5-h1-l1',
        audioHanzi: '我们之所以连夜巡查，是因为含元殿外的局势暗藏隐患。',
        pinyin: 'Wǒmen zhīsuǒyǐ liányè xúnchá, shì yīnwèi Hányuándiàn wài de júshì àncáng yǐnhuàn.',
        question: 'Vì sao Lý Triêu Tu phải đích thân tuần tra suốt đêm trước đại lễ?',
        options: [
          'Vì muốn xem pháo hoa đêm hội sớm',
          'Vì tình thế ngoài Điện Hàm Nguyên đang ẩn chứa họa ngầm',
          'Vì quên mang ấn triện về phủ',
        ],
        correctIndex: 1,
        explanation: '之所以…是因为… (Sở dĩ… là vì…) nhấn mạnh kết quả tuần tra ở vế đầu và nguyên nhân sâu xa ở vế sau.',
      },
      {
        id: 'hsk5-h1-l2',
        audioHanzi: '这道换防调令的印泥深浅不一，绝非内阁真印！',
        pinyin: 'Zhè dào huànfáng diàolìng de yìnní shēnqiǎn bùyī, juéfēi Nèigé zhēnyìn!',
        question: 'Tào Mạnh Linh đã phát hiện dấu hiệu giả mạo nào trên lệnh đổi gác?',
        options: [
          'Mực son đóng dấu đậm nhạt bất đồng, không phải ấn thật Nội các',
          'Giấy viết bị ướt nước mưa',
          'Thiếu tên của Thái thượng hoàng',
        ],
        correctIndex: 0,
        explanation: '印泥深浅不一 (mực son đậm nhạt không đều) giúp vạch trần lệnh giả.',
      },
      {
        id: 'hsk5-h1-l3',
        audioHanzi: '幸亏我们未雨绸缪，提前察觉叛军混进了仪仗队！',
        pinyin: 'Xìngkuī wǒmen wèiyǔchóumóu, tíqián chájué pànjūn hùnjìn le yízhàngduì!',
        question: 'Thành ngữ 未雨绸缪 trong câu mang ý nghĩa gì?',
        options: [
          'Đợi trời mưa rồi mới sửa mái nhà',
          'Lo xa phòng bị trước khi biến cố xảy ra',
          'Buông xuôi mặc cho số phận',
        ],
        correctIndex: 1,
        explanation: '未雨绸缪 nghĩa là chuẩn bị phòng bị trước khi mưa gió (biến cố) kéo tới.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h1-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Tuần tra thềm ngọc Điện Hàm Nguyên trong đêm trước đại lễ',
        hanzi: '越是看似太平的夜晚，我们越要懂得居安思危。',
        pinyin: 'Yuè shì kànsì tàipíng de yèwǎn, wǒmen yuè yào dǒngdé jū\'ān-sīwēi.',
        vi: 'Càng là đêm trông có vẻ thái bình, ta càng phải biết sống yên nghĩ nguy.',
        toneFocus: 'Đọc rõ thành ngữ 居安思危 (jū\'ān-sīwēi thanh 1-1-1-1).',
      },
      {
        id: 'hsk5-h1-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Ổn định tinh thần mọi người khi chuông báo động bị cắt',
        hanzi: '越是生死关头，越要沉着冷静，绝不可自乱阵脚！',
        pinyin: 'Yuè shì shēngsǐ guāntóu, yuè yào chénzhuó lěngjìng, jué bùkě zìluànzhènjiǎo!',
        vi: 'Càng vào thời khắc sinh tử càng phải điềm tĩnh sáng suốt, tuyệt không được tự rối loạn đội hình!',
        toneFocus: 'Nhấn mạnh 沉着冷静 (chénzhuó lěngjìng).',
      },
      {
        id: 'hsk5-h1-s3',
        speaker: 'Thẩm Thanh Loan',
        context: 'Ôm hộp Truyền Quốc Ngọc Tỷ niêm phong kín kẽ',
        hanzi: '传国玉玺绝不能落入贼手，清鸾定会妥善护住它！',
        pinyin: 'Chuánguó yùxǐ jué bù néng luòrù zéishǒu, Qīngluán dìng huì tuǒshàn hùzhù tā!',
        vi: 'Truyền Quốc Ngọc Tỷ tuyệt không thể rơi vào tay giặc, Thanh Loan nhất định sẽ bảo vệ chu toàn!',
        toneFocus: 'Bật rõ âm bật hơi 传 (chuán) và âm uốn lưỡi 贼 (zéi).',
      },
    ],
    reading: {
      title: 'Đêm Trước Đại Lễ & Lệnh Đổi Gác Bí Ẩn',
      hanziPassage:
        '登基大典前夜，长安灯火辉煌，但李朝修之所以连夜巡查，是因为他始终牢记“居安思危”的古训。果然，曹孟灵核对内阁文书时，发现一道换防调令印泥深浅不一；慕容霜随后查出叛军已潜伏进仪仗队。幸好众人未雨绸缪、提前部署，才没有在危急关头陷入被动。',
      pinyinPassage:
        'Dēngjī dàdiǎn qiányè, Cháng\'ān dēnghuǒ huīhuáng, dàn Lǐ Zhāoxiū zhīsuǒyǐ liányè xúnchá, shì yīnwèi tā shǐzhōng láojì "jū\'ān-sīwēi" de gǔxùn. Guǒrán, Cáo Mènglíng héduì Nèigé wénshū shí, fāxiàn yídào huànfáng diàolìng yìnní shēnqiǎn bùyī; Mùróng Shuāng suíhòu cháchū pànjūn yǐ qiánfú jìn yízhàngduì. Xìnghǎo zhòngrén wèiyǔchóumóu, tíqián bùshǔ, cái méiyǒu zài wēijí guāntóu xiànrù bèidòng.',
      viTranslation:
        'Đêm trước đại lễ đăng cơ, Trường An đèn hoa rực rỡ, nhưng sở dĩ Lý Triêu Tu tuần tra suốt đêm là vì chàng luôn khắc ghi lời răn "sống yên nghĩ nguy". Quả nhiên khi đối chiếu công văn Nội các, Tào Mạnh Linh phát hiện lệnh đổi gác có vết son đậm nhạt bất đồng; Mộ Dung Sương liền tra ra phản quân đã ẩn nấp vào đội nghi trượng. May nhờ mọi người lo xa phòng trước nên không rơi vào thế bị động lúc nguy cấp.',
      questions: [
        {
          id: 'hsk5-h1-r1',
          prompt: 'Đoạn văn dùng thành ngữ nào để chỉ việc phòng bị trước khi biến cố ập tới?',
          options: ['自乱阵脚', '未雨绸缪', '深浅不一'],
          correctIndex: 1,
          explanation: '未雨绸缪 (lo xa phòng trước) giúp cả nhóm chủ động phát hiện âm mưu.',
        },
        {
          id: 'hsk5-h1-r2',
          prompt: 'Mộ Dung Sương đã phát hiện ra tình huống nguy hiểm gì?',
          options: [
            'Kho gạo Tây Thị bị ngập nước',
            'Quân phản loạn đã trà trộn ẩn nấp vào đội nghi trượng',
            'Lễ phục đại điển bị may nhầm màu',
          ],
          correctIndex: 1,
          explanation: '叛军已潜伏进仪仗队 (phản quân đã ẩn nấp vào đội nghi trượng).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h1-w1',
        promptVi: 'Sắp xếp câu truy nguyên nhân quả 之所以…是因为…: "Sở dĩ chúng ta tuần tra suốt đêm là vì tình thế ẩn chứa họa ngầm."',
        targetHanzi: '我们之所以连夜巡查，是因为局势暗藏隐患。',
        pinyin: 'Wǒmen zhīsuǒyǐ liányè xúnchá, shì yīnwèi júshì àncáng yǐnhuàn.',
        tokens: ['我们', '之所以', '连夜巡查', '，', '是因为', '局势', '暗藏隐患。'],
        focusChars: ['之', '隐', '患'],
      },
      {
        id: 'hsk5-h1-w2',
        promptVi: 'Sắp xếp câu khuyên răn với thành ngữ HSK 5: "Càng ở thời khắc nguy cấp, càng phải biết sống yên nghĩ nguy."',
        targetHanzi: '越是危急关头，越要懂得居安思危。',
        pinyin: 'Yuè shì wēijí guāntóu, yuè yào dǒngdé jū\'ān-sīwēi.',
        tokens: ['越是', '危急关头', '，', '越要', '懂得', '居安思危。'],
        focusChars: ['危', '居', '思'],
      },
    ],
  },

  2: {
    hoi: 2,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 2: Hùng Biện Thềm Rồng (并非…而是… · 岂能…)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 2 cùng cấu trúc bác bỏ 并非…而是… · câu phản vấn 岂能 & thành ngữ 颠倒黑白 / 一针见血.',
    listening: [
      {
        id: 'hsk5-h2-l1',
        audioHanzi: '这道诏书并非圣上亲笔，而是漏洞百出的伪造之物！',
        pinyin: 'Zhè dào zhàoshū bìngfēi shèngshàng qīnbǐ, érshì lòudòng-bǎichū de wěizào zhī wù!',
        question: 'Bùi Chiêu Ly khẳng định điều gì về tờ chiếu thư phe phản loạn đưa ra?',
        options: [
          'Đây là chiếu thư mới sửa lại từ bản nháp',
          'Hoàn toàn không phải bút tích nhà vua mà là đồ giả trăm lỗ hổng',
          'Chữ viết hơi mờ nên cần đọc lại',
        ],
        correctIndex: 1,
        explanation: '并非…而是… phủ định tuyệt đối bản chất A và khẳng định bản chất thật B.',
      },
      {
        id: 'hsk5-h2-l2',
        audioHanzi: '大唐禁卫保家卫国，岂能沦为少数野心家的工具？',
        pinyin: 'Dàtáng Jìnwèi bǎojiā-wèiguó, qǐnéng lúnwéi shǎoshù yěxīnjiā de gōngjù?',
        question: 'Từ 岂能… tạo sắc thái câu hỏi nào trong bài hùng biện?',
        options: [
          'Câu hỏi thăm lịch sự quân số hiện tại',
          'Câu phản vấn hùng hồn đánh thức lương tri tướng sĩ Cấm vệ',
          'Lời đề nghị tăng lương bổng cho binh sĩ',
        ],
        correctIndex: 1,
        explanation: '岂能… (lẽ nào lại có thể…) là câu phản vấn văn ngôn mạnh mẽ trong HSK 5.',
      },
      {
        id: 'hsk5-h2-l3',
        audioHanzi: '老身以全族名节作保，四皇子宗系纯正，千真万确！',
        pinyin: 'Lǎoshēn yǐ quánzú míngjié zuòbǎo, Sìhuángzǐ zōngxì chúnzhèng, qiānzhēn-wànquè!',
        question: 'Chứng nhân Trình Minh Hà đã đứng ra bảo chứng điều gì?',
        options: [
          'Khẳng định thân phận Tứ Hoàng tử của Lý Triêu Tu hoàn toàn xác thực',
          'Xin về quê nghỉ hưu sớm',
          'Giao nộp sổ sách thu thuế chợ Tây',
        ],
        correctIndex: 0,
        explanation: '千真万确 (trăm phần xác thực) củng cố hoàn toàn uy tín chứng cứ.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h2-s1',
        speaker: 'Bùi Chiêu Ly',
        context: 'Vạch trần sơ hở năm hiệu và ấn triện trên tờ giả chiếu',
        hanzi: '你们这样颠倒黑白、恶意挑拨，一针见血地说就是心虚！',
        pinyin: 'Nǐmen zhèyàng diāndǎo-hēibái, èyì tiǎobō, yìzhēn-jiànxiě de shuō jiùshì xīnxū!',
        vi: 'Các ngươi đảo lộn trắng đen, cố ý chia rẽ thế này, nói trúng tim đen chính là chột dạ!',
        toneFocus: 'Đọc rõ 颠倒黑白 (diāndǎo-hēibái) và 一针见血 (yìzhēn-jiànxiě).',
      },
      {
        id: 'hsk5-h2-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Giơ cao Song Ngọc Mây Rồng trước hàng trăm Cấm vệ',
        hanzi: '双玉合璧在此，尔等岂能继续蒙蔽三军将士！',
        pinyin: 'Shuāngyù-hébì zàicǐ, ěrděng qǐnéng jìxù méngbì sānjūn jiàngshì!',
        vi: 'Song ngọc hợp bích ở đây, bọn ngươi lẽ nào còn tiếp tục lừa gạt tướng sĩ ba quân!',
        toneFocus: 'Bật hơi chắc âm 岂 (qǐ) và nhấn mạnh 合璧 (hébì).',
      },
      {
        id: 'hsk5-h2-s3',
        speaker: 'Lâm Văn Tuân',
        context: 'Đáp lời giữa vòng vây điện Hàm Nguyên',
        hanzi: '事实无可辩驳，迷途知返者立刻放下兵器即可免罪！',
        pinyin: 'Shìshí wúkě-biànbó, mítú-zhīfǎn zhě lìkè fàngxià bīngqì jíkě miǎnzuì!',
        vi: 'Sự thật không thể chối cãi, ai biết quay đầu lập tức hạ vũ khí đều được miễn tội!',
        toneFocus: 'Giữ nhịp trang trọng ở 迷途知返 (mítú-zhīfǎn).',
      },
    ],
    reading: {
      title: 'Khẩu Chiến Trên Thềm Rồng Điện Hàm Nguyên',
      hanziPassage:
        '叛将拿出一份假敕诏企图颠倒黑白，挑拨百官与禁军关系。危急之际，裴昭璃一针见血地戳穿了诏书上的避讳与印章破绽，指出它并非御笔而是伪作。随后李朝修高举双玉合璧，以“岂能沦为野心家工具”唤醒将士良知，令叛军士气瞬间动摇。',
      pinyinPassage:
        'Pànjiāng náchū yí fèn jiǎ chìzhào qǐtú diāndǎo-hēibái, tiǎobō bǎiguān yǔ jìnjūn guānxì. Wēijí zhī jì, Péi Zhāolí yìzhēn-jiànxiě de chuōchuān le zhàoshū shang de bìhuì yǔ yìnzhāng pòzhàn, zhǐchū tā bìngfēi yùbǐ érshì wěizuò. Suíhòu Lǐ Zhāoxiū gāojǔ shuāngyù-hébì, yǐ "qǐnéng lúnwéi yěxīnjiā gōngjù" huànxǐng jiàngshì liángzhī, lìng pànjūn shìqì shùnjiān dòngyáo.',
      viTranslation:
        'Phản tướng tung ra sắc chiếu giả hòng đảo lộn trắng đen, chia rẽ bá quan và Cấm quân. Lúc nguy cấp, Bùi Chiêu Ly nói trúng huyệt vạch trần sơ hở kiêng húy và ấn triện, chỉ rõ nó không phải ngự bút mà là đồ giả. Tiếp đó Lý Triêu Tu giơ cao song ngọc hợp bích, dùng lời phản vấn thức tỉnh lương tri tướng sĩ khiến sĩ khí phản quân lập tức dao động.',
      questions: [
        {
          id: 'hsk5-h2-r1',
          prompt: 'Bùi Chiêu Ly đã dựa vào đâu để vạch trần sắc chiếu giả?',
          options: [
            'Lỗi kiêng húy tên tiên đế và sơ hở ở dấu triện',
            'Vì tờ chiếu viết bằng tiếng Tây Vực',
            'Vì chiều dài cuộn lụa quá ngắn',
          ],
          correctIndex: 0,
          explanation: '戳穿了诏书上的避讳与印章破绽 (vạch trần lỗi kiêng húy và dấu triện).',
        },
        {
          id: 'hsk5-h2-r2',
          prompt: 'Tác động từ bài hùng biện của Lý Triêu Tu tới binh lính Cấm vệ là gì?',
          options: [
            'Tướng sĩ bị kích động đánh nhau dữ dội hơn',
            'Thức tỉnh lương tri khiến sĩ khí phe phản loạn lập tức lung lay',
            'Cả điện đều bỏ ra ngoài',
          ],
          correctIndex: 1,
          explanation: '唤醒将士良知，令叛军士气瞬间动摇.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h2-w1',
        promptVi: 'Sắp xếp câu bác bỏ 并非…而是…: "Tờ chiếu này hoàn toàn không phải bút tích thánh thượng mà là đồ giả."',
        targetHanzi: '这道诏书并非圣上亲笔，而是伪造之物。',
        pinyin: 'Zhè dào zhàoshū bìngfēi shèngshàng qīnbǐ, érshì wěizào zhī wù.',
        tokens: ['这道诏书', '并非', '圣上亲笔', '，', '而是', '伪造之物。'],
        focusChars: ['并', '非', '而'],
      },
      {
        id: 'hsk5-h2-w2',
        promptVi: 'Sắp xếp câu phản vấn 岂能…: "Các ngươi lẽ nào có thể đảo lộn trắng đen như vậy sao?"',
        targetHanzi: '你们岂能如此颠倒黑白！',
        pinyin: 'Nǐmen qǐnéng rúcǐ diāndǎo-hēibái!',
        tokens: ['你们', '岂能', '如此', '颠倒黑白！'],
        focusChars: ['岂', '颠', '黑'],
      },
    ],
  },

  3: {
    hoi: 3,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 3: Thiết Kỵ Phá Vây (除非…否则… · 势如破竹)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 3 cùng câu điều kiện tối hậu 除非…否则…, 哪怕…也… & thành ngữ 势如破竹 / 众志成城.',
    listening: [
      {
        id: 'hsk5-h3-l1',
        audioHanzi: '除非半个时辰内打开玄武门，否则城外援军无法及时进宫！',
        pinyin: 'Chúfēi bàngè shíchén nèi dǎkāi Xuánwǔmén, fǒuzé chéngwài yuánjūn wúfǎ jíshí jìngōng!',
        question: 'Điều kiện duy nhất để đón viện quân ngoài thành kịp lúc là gì?',
        options: [
          'Mở được cổng Huyền Vũ trong vòng nửa canh giờ',
          'Đợi tới trưa hôm sau mới hành động',
          'Đốt hết kho lương ngoài thành',
        ],
        correctIndex: 0,
        explanation: '除非…否则… (Trừ phi… nếu không thì…) đặt điều kiện bắt buộc ở vế 1.',
      },
      {
        id: 'hsk5-h3-l2',
        audioHanzi: '哪怕敌人兵多将广，我也绝不退让半步！',
        pinyin: 'Nǎpà dírén bīngduō-jiàngguǎng, wǒ yě jué bù tuìràng bànbù!',
        question: 'Cặp 哪怕…也… biểu thị thái độ gì của nữ tướng Mộ Dung Sương?',
        options: [
          'Do dự muốn rút quân',
          'Dẫu địch đông quân nhiều tướng cũng tuyệt đối kiên định không lùi bước',
          'Xin hòa hoãn chờ thương lượng',
        ],
        correctIndex: 1,
        explanation: '哪怕 + tình huống cực đoan + 也 nhấn mạnh ý chí thép.',
      },
      {
        id: 'hsk5-h3-l3',
        audioHanzi: '大唐铁骑冲进宫门，势如破竹，一夜之间平定叛乱！',
        pinyin: 'Dàtáng tiěqí chōngjìn gōngmén, shìrú-pòzhú, yíyè zhījiān píngdìng pànluàn!',
        question: 'Thành ngữ 势如破竹 miêu tả thế tiến công như thế nào?',
        options: [
          'Chậm chạp gặp nhiều trắc trở',
          'Mạnh mẽ áp đảo như chẻ tre không gì cản nổi',
          'Phải dừng lại nghỉ giữa chừng',
        ],
        correctIndex: 1,
        explanation: '势如破竹 (thế như chẻ tre) chỉ đà thắng lợi dồn dập dứt khoát.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h3-s1',
        speaker: 'Mộ Dung Sương',
        context: 'Xung phong mở cổng Huyền Vũ đón đại quân',
        hanzi: '哪怕箭雨再密，本将军也要护送殿下坚守到底！',
        pinyin: 'Nǎpà jiànyǔ zài mì, běnjiāngjūn yě yào hùsòng diànxià jiānshǒu dàodǐ!',
        vi: 'Dẫu mưa tên dày đặc tới đâu, bản tướng quân cũng hộ tống điện hạ giữ vững tới cùng!',
        toneFocus: 'Đọc chắc cặp 哪怕 (nǎpà) — 也 (yě).',
      },
      {
        id: 'hsk5-h3-s2',
        speaker: 'Trương Phương Hà',
        context: 'Cùng dân binh Trường An dọn đường ngoài cổng thành',
        hanzi: '今晚全城军民众志成城，势必要齐心打开玄武门！',
        pinyin: 'Jīnwǎn quánchéng jūnmín zhòngzhì-chéngchéng, shìbì yào qíxīn dǎkāi Xuánwǔmén!',
        vi: 'Đêm nay quân dân toàn thành đồng lòng như thành đồng, quyết tâm cùng nhau mở cổng Huyền Vũ!',
        toneFocus: 'Phát âm tròn thành ngữ 众志成城 (zhòngzhì-chéngchéng).',
      },
      {
        id: 'hsk5-h3-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Phát hiện khói tím từ hướng tẩm điện sau khi dẹp xong phản quân',
        hanzi: '除非立刻赶往寝殿支援，否则叶姑娘与父皇恐怕有危险！',
        pinyin: 'Chúfēi lìkè gǎnwǎng qǐndiàn zhīyuán, fǒuzé Yè gūniang yǔ Fùhuáng kǒngpà yǒu wēixiǎn!',
        vi: 'Trừ phi lập tức tới tẩm điện chi viện, nếu không Diệp cô nương và Phụ hoàng e rằng gặp nguy!',
        toneFocus: 'Đọc mạch lạc 除非 (chúfēi) và 否则 (fǒuzé).',
      },
    ],
    reading: {
      title: 'Khúc Khải Hoàn Huyền Vũ Môn',
      hanziPassage:
        '面对叛军反扑，李朝修分析道：“除非打开玄武门，否则援军无法进宫。”慕容霜一马当先持枪突围，哪怕敌众我寡也毫不退缩。与此同时，张芳河带领西市民兵在城外里应外合，军民真正做到了众志成城。大门开启后，大唐铁骑势如破竹般涌入，叛军瞬间溃败投降。',
      pinyinPassage:
        'Miànduì pànjūn fǎnpū, Lǐ Zhāoxiū fēnxī dào: "Chúfēi dǎkāi Xuánwǔmén, fǒuzé yuánjūn wúfǎ jìngōng." Mùróng Shuāng yìmǎ-dāngxiān chí qiāng tūwéi, nǎpà dízhòng-wǒguǎ yě háo bù tuìsuō. Yǔcǐtóngshí, Zhāng Fānghé dàilǐng Xīshì mínbīng zài chéngwài lǐyìng-wàihé, jūnmín zhēnzhèng zuòdào le zhòngzhì-chéngchéng. Dàmén kāiqǐ hòu, Dàtáng tiěqí shìrú-pòzhú bān yǒngrù, pànjūn shùnjiān kuìbài tóuxiáng.',
      viTranslation:
        'Trước đòn phản công của phản quân, Lý Triêu Tu nhận định: "Trừ phi mở Huyền Vũ Môn, nếu không viện quân không thể vào cung." Mộ Dung Sương cầm thương tiên phong phá vây, dẫu địch đông ta ít vẫn không hề lùi bước. Cùng lúc, Trương Phương Hà dẫn dân binh Tây Thị trong ứng ngoài hợp, quân dân thực sự đồng tâm như thành đồng. Cổng lớn mở toang, thiết kỵ Đại Đường tràn vào như chẻ tre, phản quân lập tức tan rã đầu hàng.',
      questions: [
        {
          id: 'hsk5-h3-r1',
          prompt: 'Ai đã dẫn dân binh Tây Thị hỗ trợ từ bên ngoài cổng Huyền Vũ?',
          options: ['Trương Phương Hà', 'Tào Mạnh Linh', 'Trình Nhật Linh'],
          correctIndex: 0,
          explanation: '张芳河带领西市民兵在城外里应外合.',
        },
        {
          id: 'hsk5-h3-r2',
          prompt: 'Đoạn văn dùng thành ngữ nào để chỉ sự phối hợp giữa trong cung và ngoài thành?',
          options: ['毫发无损', '里应外合', '风驰电掣'],
          correctIndex: 1,
          explanation: '里应外合 (trong ứng ngoài hợp) miêu tả chính xác chiến thuật mở cổng thành.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h3-w1',
        promptVi: 'Sắp xếp câu điều kiện 除非…否则…: "Trừ phi mở được cổng thành, nếu không viện quân không thể vào."',
        targetHanzi: '除非打开城门，否则援军无法进宫。',
        pinyin: 'Chúfēi dǎkāi chéngmén, fǒuzé yuánjūn wúfǎ jìngōng.',
        tokens: ['除非', '打开城门', '，', '否则', '援军', '无法进宫。'],
        focusChars: ['除', '否', '援'],
      },
      {
        id: 'hsk5-h3-w2',
        promptVi: 'Sắp xếp câu 哪怕…也…: "Dẫu kẻ địch rất nhiều, chúng ta cũng kiên thủ tới cùng."',
        targetHanzi: '哪怕敌人很多，我们也坚守到底。',
        pinyin: 'Nǎpà dírén hěn duō, wǒmen yě jiānshǒu dàodǐ.',
        tokens: ['哪怕', '敌人很多', '，', '我们', '也', '坚守到底。'],
        focusChars: ['哪', '怕', '守'],
      },
    ],
  },

  4: {
    hoi: 4,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 4: Diệu Thủ Hồi Xuân (不仅如此 · 甚至 · 妙手回春)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 4 cùng cấu trúc tăng tiến 不仅如此 / 甚至连…都… & thành ngữ 妙手回春 / 化险为夷.',
    listening: [
      {
        id: 'hsk5-h4-l1',
        audioHanzi: '叶姑娘真是妙手回春！不仅如此，圣上的旧疾也一并缓解了！',
        pinyin: 'Yè gūniang zhēn shì miàoshǒu-huíchūn! Bùjǐn rúcǐ, shèngshàng de jiùjí yě yíbìng huǎnjiě le!',
        question: 'Ngụy Hồng Linh khen tài y thuật của Diệp Thanh Dao đạt tới mức nào?',
        options: [
          'Cứu tỉnh thánh giá và không chỉ vậy còn làm dịu luôn chứng bệnh cũ',
          'Chỉ mới băng bó vết thương ngoài da',
          'Cần thêm ba tháng nữa mới có thuốc giải',
        ],
        correctIndex: 0,
        explanation: '不仅如此 (không chỉ có vậy) mở rộng kết quả vượt mong đợi.',
      },
      {
        id: 'hsk5-h4-l2',
        audioHanzi: '这迷香遇薄荷汤即散，甚至连半刻都撑不住！',
        pinyin: 'Zhè míxiāng yù bòhetāng jí sàn, shènzhì lián bànkè dōu chēngbuzhù!',
        question: 'Từ 甚至连…都… nhấn mạnh điều gì về loại mê hương tím?',
        options: [
          'Gặp nước bạc hà sẽ tan ngay, thậm chí nửa khắc cũng chẳng trụ nổi',
          'Mùi hương lưu lại suốt bảy ngày',
          'Không có cách nào hóa giải',
        ],
        correctIndex: 0,
        explanation: '甚至连 + mức cực nhỏ (半刻) + 都 nhấn mạnh hiệu quả tức thì của cách giải.',
      },
      {
        id: 'hsk5-h4-l3',
        audioHanzi: '医者仁心，无论哪一方的伤兵，我们都一视同仁救治。',
        pinyin: 'Yīzhě rénxīn, wúlùn nǎ yì fāng de shāngbīng, wǒmen dōu yíshì-tóngrén jiùzhì.',
        question: 'Thành ngữ 一视同仁 thể hiện tinh thần nào của Diệp Thanh Dao?',
        options: [
          'Chỉ chữa trị cho tướng lĩnh cấp cao',
          'Đối xử bình đẳng như nhau với thương binh cả hai phía',
          'Chữa theo thứ tự bốc thăm',
        ],
        correctIndex: 1,
        explanation: '一视同仁 (nhất thị đồng nhân) nghĩa là đối đãi bình đẳng không phân biệt.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h4-s1',
        speaker: 'Diệp Thanh Dao',
        context: 'Khử độc mê hương trong tẩm điện bằng nước bạc hà',
        hanzi: '大家别慌，这紫色烟雾遇到薄荷水甚至连半刻都留不住！',
        pinyin: 'Dàjiā bié huāng, zhè zǐsè yānwù yùdào bòheshuǐ shènzhì lián bànkè dōu liúbuzhù!',
        vi: 'Mọi người đừng hoảng, làn khói tím này gặp nước bạc hà thậm chí nửa khắc cũng chẳng giữ nổi!',
        toneFocus: 'Nhấn mạnh 甚至连 (shènzhì lián) đi cùng 都.',
      },
      {
        id: 'hsk5-h4-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Quỳ bên long sàng ngày phụ tử đoàn tụ sau 20 năm',
        hanzi: '二十年骨肉团聚，不仅如此，儿臣定当让大唐化险为夷！',
        pinyin: 'Èrshí nián gǔròu tuánjù, bùjǐn rúcǐ, érchén dìngdāng ràng Dàtáng huàxiǎn-wéiyí!',
        vi: 'Hai mươi năm cốt nhục đoàn tụ, không chỉ vậy, nhi thần nhất định sẽ giúp Đại Đường biến nguy thành an!',
        toneFocus: 'Đọc truyền cảm 化险为夷 (huàxiǎn-wéiyí).',
      },
      {
        id: 'hsk5-h4-s3',
        speaker: 'Ngụy Hồng Linh',
        context: 'Kiểm tra mạch tượng Thái thượng hoàng ổn định trở lại',
        hanzi: '三枚银针落下，圣上神智清醒、心脉已完全恢复平稳！',
        pinyin: 'Sān méi yínzhēn luòxià, shèngshàng shénzhì qīngxǐng, xīnmài yǐ wánquán huīfù píngwěn!',
        vi: 'Ba mũi kim bạc hạ xuống, thánh thượng thần trí tỉnh táo, tâm mạch đã hoàn toàn bình ổn!',
        toneFocus: 'Bật rõ 神智 (shénzhì) và 银针 (yínzhēn).',
      },
    ],
    reading: {
      title: 'Tẩm Điện Chuyển Nguy Thành An & Ngày Phụ Tử Trùng Phùng',
      hanziPassage:
        '刺客烧起紫烟企图迷晕太上皇，叶青瑶凭借敏锐嗅觉迅速泼洒薄荷汤，令毒烟甚至连半刻都撑不住。接着她用花粉陷阱擒获刺客，并施展金针妙手回春使圣上转危为安。不仅如此，她还开放竹院药坊对双方伤兵一视同仁敷药止血，赢得了全城百姓的由衷感佩。',
      pinyinPassage:
        'Cìkè shāoqǐ zǐyān qǐtú míyūn Tàishànghuáng, Yè Qīngyáo píngjiè mǐnruì xiùjué xùnsù pōsǎ bòhetāng, lìng dúyān shènzhì lián bànkè dōu chēngbuzhù. Jiēzhe tā yòng huāfěn xiànjǐng qínhuò cìkè, bìng shīzhǎn jīnzhēn miàoshǒu-huíchūn shǐ shèngshàng zhuǎnwēi-wéi\'ān. Bùjǐn rúcǐ, tā hái kāifàng zhúyuàn yàofāng duì shuāngfāng shāngbīng yíshì-tóngrén fūyào zhǐxuè, yíngdé le quánchéng bǎixìng de yóuzhōng gǎnpèi.',
      viTranslation:
        'Thích khách đốt khói tím hòng làm mê Thái thượng hoàng, Diệp Thanh Dao nhờ khứu giác nhạy bén liền vẩy nước bạc hà khiến khói độc thậm chí nửa khắc cũng không trụ nổi. Tiếp theo nàng dùng bẫy phấn hoa bắt gọn thích khách và thi triển kim châm diệu thủ hồi xuân giúp thánh thượng chuyển nguy thành an. Không chỉ vậy, nàng còn mở dược phòng cứu chữa bình đẳng cho thương binh cả hai phía, giành được lòng cảm phục chân thành của toàn thành.',
      questions: [
        {
          id: 'hsk5-h4-r1',
          prompt: 'Diệp Thanh Dao đã làm gì để bắt sống thích khách ngay cửa tẩm điện?',
          options: [
            'Dùng trường thương giao chiến',
            'Gài bẫy phấn hoa gây tê khiến thích khách mềm nhũn chân tay',
            'Đóng cửa gọi lính ngoài sân',
          ],
          correctIndex: 1,
          explanation: '她用花粉陷阱擒获刺客 (dùng bẫy phấn hoa bắt sống thích khách).',
        },
        {
          id: 'hsk5-h4-r2',
          prompt: 'Thái độ của Diệp Thanh Dao với thương binh phe đối nghịch là gì?',
          options: [
            'Từ chối cấp thuốc',
            'Đối xử bình đẳng như nhau (一视同仁), tận tâm đắp thuốc cầm máu',
            'Giam vào ngục tối trước rồi mới xét',
          ],
          correctIndex: 1,
          explanation: '对双方伤兵一视同仁敷药止血.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h4-w1',
        promptVi: 'Sắp xếp câu với 不仅如此: "Cô ấy cứu tỉnh thánh thượng, không chỉ vậy còn bắt sống thích khách."',
        targetHanzi: '她救醒了圣上，不仅如此，还生擒了刺客。',
        pinyin: 'Tā jiùxǐng le shèngshàng, bùjǐn rúcǐ, hái shēngqín le cìkè.',
        tokens: ['她救醒了圣上', '，', '不仅如此', '，', '还生擒了刺客。'],
        focusChars: ['仅', '如', '擒'],
      },
      {
        id: 'hsk5-h4-w2',
        promptVi: 'Sắp xếp câu với 甚至连…都…: "Loại khói tím này thậm chí nửa khắc cũng không trụ nổi."',
        targetHanzi: '这种紫烟甚至连半刻都撑不住。',
        pinyin: 'Zhè zhǒng zǐyān shènzhì lián bànkè dōu chēngbuzhù.',
        tokens: ['这种紫烟', '甚至连', '半刻', '都', '撑不住。'],
        focusChars: ['甚', '至', '撑'],
      },
    ],
  },

  5: {
    hoi: 5,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 5: Bình Ổn Tây Thị (从而 · 进而 · 凡是…都…)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 5 cùng liên từ đẩy sâu 从而 / 进而, cấu trúc 凡是…都… & thành ngữ 雷厉风行 / 得民心者得天下.',
    listening: [
      {
        id: 'hsk5-h5-l1',
        audioHanzi: '我们把百零八坊的存粮账目全部公开，从而彻底粉碎了谣言！',
        pinyin: 'Wǒmen bǎ bǎilíngbā fāng de cúnliáng zhàngmù quánbù gōngkāi, cóng\'ér chèdǐ fěnsuì le yáoyán!',
        question: 'Hành động công khai sổ sách 108 phường đã mang lại kết quả gì qua từ 从而?',
        options: [
          'Qua đó đập tan hoàn toàn tin đồn thất thiệt',
          'Khiến giá gạo tăng gấp đôi',
          'Buộc các cửa hàng phải đóng cửa',
        ],
        correctIndex: 0,
        explanation: '从而 nối giữa biện pháp trước đó và kết quả trực tiếp đạt được.',
      },
      {
        id: 'hsk5-h5-l2',
        audioHanzi: '凡是趁乱囤积居奇的奸商，一律依法查封，绝不姑息！',
        pinyin: 'Fánshì chènluàn túnjī-jūqí de jiānshāng, yílǜ yīfǎ cháfēng, juébù gūxī!',
        question: 'Từ 凡是…一律… đặt ra nguyên tắc xử lý như thế nào?',
        options: [
          'Chỉ phạt những cửa hàng nhỏ ngoài ngoại ô',
          'Phàm hễ là gian thương thừa loạn đầu cơ tích trữ đều bị niêm phong hết thảy',
          'Nhắc nhở miệng cho qua chuyện',
        ],
        correctIndex: 1,
        explanation: '凡是 + phạm vi toàn bộ + 都/一律 khẳng định không có ngoại lệ.',
      },
      {
        id: 'hsk5-h5-l3',
        audioHanzi: '只有先稳住百姓的米袋子，进而才能稳住天下人的心！',
        pinyin: 'Zhǐyǒu xiān wěnzhù bǎixìng de mǐdàizi, jìn\'ér cái néng wěnzhù tiānxiàrén de xīn!',
        question: 'Liên từ 进而 nhấn mạnh trình tự logic nào?',
        options: [
          'Từ bước ổn định túi gạo dân sinh tiến lên bước cao hơn là ổn định lòng người thiên hạ',
          'Hai việc hoàn toàn trái ngược nhau',
          'Lo lòng người trước rồi mới tính tới gạo',
        ],
        correctIndex: 0,
        explanation: '进而 biểu thị bước phát triển sâu hơn trên nền tảng bước đầu tiên.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h5-s1',
        speaker: 'Tô Minh Nguyệt',
        context: 'Tuyên bố trước bảng yết thị mở kho Thái Thương chợ Tây',
        hanzi: '太仓粮库透明公开、一文不涨，从而让西市一日内恢复安定！',
        pinyin: 'Tàicāng liángkù tòumíng gōngkāi, yìwén-bùzhǎng, cóng\'ér ràng Xīshì yírì nèi huīfù āndìng!',
        vi: 'Kho lương Thái Thương minh bạch công khai, không tăng một xu, qua đó giúp Tây Thị ổn định trở lại trong một ngày!',
        toneFocus: 'Phân biệt âm 从而 (cóng\'ér 2-2) và 稳定/安定 (āndìng 1-4).',
      },
      {
        id: 'hsk5-h5-s2',
        speaker: 'Trình Vân Lăng',
        context: 'Xử lý dứt khoát các kho đầu cơ bị phát hiện',
        hanzi: '凡是故意哄抬物价者，都必须按律严查并退还百姓银两！',
        pinyin: 'Fánshì gùyì hōngtái wùjià zhě, dōu bìxū ànlǜ yánchá bìng tuìhuán bǎixìng yínliǎng!',
        vi: 'Phàm ai cố ý đẩy vật giá lên cao đều phải điều tra theo luật và hoàn trả tiền cho dân!',
        toneFocus: 'Đọc rõ 凡是 (fánshì 2-4) và 哄抬 (hōngtái 1-2).',
      },
      {
        id: 'hsk5-h5-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Bên sạp cháo nghĩa tình cùng bá tánh Trường An',
        hanzi: '先把救济粮发到各坊，进而才能实现百姓安居乐业。',
        pinyin: 'Xiān bǎ jiùjìliáng fādào gèfāng, jìn\'ér cái néng shíxiàn bǎixìng ānjū-lèyè.',
        vi: 'Trước tiên phát lương cứu tế tới từng phường, từ đó mới thực hiện được cảnh dân chúng an cư lạc nghiệp.',
        toneFocus: 'Nhấn mạnh 进而 (jìn\'ér 4-2) và 安居乐业 (ānjū-lèyè).',
      },
    ],
    reading: {
      title: 'Một Ngày Bình Ổn Giá Gạo Khắp 108 Phường',
      hanziPassage:
        '宫变平息次日，西市却突发米价谣言。苏明月雷厉风行，立刻下令开放太仓粮仓平价放粮，并贴出透明存粮告示，从而迅速平息了街市恐慌。同时她宣布凡是囤积居奇的奸商一律查封。看到新君微服施粥，百姓欢欣鼓舞，深刻体会到“得民心者得天下”的真理。',
      pinyinPassage:
        'Gōngbiàn píngxī cìrì, Xīshì què tūfā mǐjià yáoyán. Sū Míngyuè léilì-fēngxíng, lìkè xiàlìng kāifàng Tàicāng liángcāng píngjià fàngliáng, bìng tiēchū tòumíng cúnliáng gàoshì, cóng\'ér xùnsù píngxī le jiēshì kǒnghuāng. Tóngshí tā xuānbù fánshì túnjī-jūqí de jiānshāng yílǜ cháfēng. Kàndào xīnjūn wēifú shīzhōu, bǎixìng huānxīn-gǔwǔ, shēnkè tǐhuì dào "démínxīnzhě-détiānxià" de zhēnlǐ.',
      viTranslation:
        'Ngày hôm sau khi dẹp yên biến loạn, chợ Tây bỗng rộ tin đồn giá gạo. Tô Minh Nguyệt hành động nhanh như sấm sét, lập tức mở kho Thái Thương bán giá bình ổn và niêm yết công khai lượng tồn kho, qua đó dẹp yên nỗi hoảng loạn ngoài phố. Đồng thời nàng tuyên bố phàm gian thương đầu cơ tích trữ đều bị niêm phong. Thấy Tân quân vi hành phát cháo, dân chúng hân hoan phấn khởi, thấm thía chân lý "được lòng dân ắt được thiên hạ".',
      questions: [
        {
          id: 'hsk5-h5-r1',
          prompt: 'Tô Minh Nguyệt đã làm hai việc nào để dập tắt tin đồn tăng giá gạo?',
          options: [
            'Mở kho Thái Thương bán giá bình ổn và niêm yết công khai sổ tồn lương',
            'Đóng cửa chợ Tây Thị ba ngày',
            'Nhập gạo từ thảo nguyên về sau một tháng',
          ],
          correctIndex: 0,
          explanation: '开放太仓粮仓平价放粮，并贴出透明存粮告示.',
        },
        {
          id: 'hsk5-h5-r2',
          prompt: 'Câu nói cổ nào tổng kết ý nghĩa bài học Hồi 5?',
          options: ['未雨绸缪', '得民心者得天下', '势如破竹'],
          correctIndex: 1,
          explanation: '得民心者得天下 (Được lòng dân ắt được thiên hạ).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h5-w1',
        promptVi: 'Sắp xếp câu với 从而: "Công khai toàn bộ sổ sách tồn kho, qua đó đập tan triệt để tin đồn."',
        targetHanzi: '公开全部存粮账目，从而彻底粉碎谣言。',
        pinyin: 'Gōngkāi quánbù cúnliáng zhàngmù, cóng\'ér chèdǐ fěnsuì yáoyán.',
        tokens: ['公开全部', '存粮账目', '，', '从而', '彻底粉碎', '谣言。'],
        focusChars: ['账', '从', '彻'],
      },
      {
        id: 'hsk5-h5-w2',
        promptVi: 'Sắp xếp câu với 凡是…都…: "Phàm là thương nhân thừa cơ thổi giá đều bị điều tra theo luật."',
        targetHanzi: '凡是趁机哄抬物价的商人都要依法查处。',
        pinyin: 'Fánshì chènjī hōngtái wùjià de shāngrén dōu yào yīfǎ cháchǔ.',
        tokens: ['凡是', '趁机哄抬物价的商人', '都', '要依法查处。'],
        focusChars: ['凡', '哄', '依'],
      },
    ],
  },

  6: {
    hoi: 6,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 6: Vấn Sách Thái Cực (固然…但是… · 倒不如)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 6 cùng lập luận cân bằng 固然…但是…, 与其…倒不如… & thành ngữ 实事求是 / 推陈出新.',
    listening: [
      {
        id: 'hsk5-h6-l1',
        audioHanzi: '农桑固然是立国之本，但是通商惠民能让国库更加充盈！',
        pinyin: 'Nóngsāng gùrán shì lìguó zhī běn, dànshì tōngshāng huìmín néng ràng guókù gèngjiā chōngyíng!',
        question: 'Lý Triêu Tu dùng 固然…但是… để dung hòa hai quan điểm nào?',
        options: [
          'Công nhận nông nghiệp là gốc nhưng nhấn mạnh thông thương giúp quốc khố thêm dồi dào',
          'Cho rằng nên bỏ hẳn nghề nông để đi buôn',
          'Cấm buôn bán qua biên giới',
        ],
        correctIndex: 0,
        explanation: '固然…但是… thừa nhận vế 1 có lý nhưng nhấn mạnh trọng tâm bổ sung ở vế 2.',
      },
      {
        id: 'hsk5-h6-l2',
        audioHanzi: '选拔人才应当实事求是，与其只看门第，倒不如考察真才实学！',
        pinyin: 'Xuǎnbá réncái yīngdāng shíshì-qiúshì, yǔqí zhǐ kàn méndì, dàobùrú kǎochá zhēncái-shíxué!',
        question: 'Theo Bùi Chiêu Ly, tuyển chọn nhân tài nên chọn phương án nào (sau 倒不如)?',
        options: [
          'Chỉ xét gia thế dòng dõi',
          'Khảo sát thực tài thực học một cách thực sự cầu thị',
          'Chọn ngẫu nhiên theo bốc thăm',
        ],
        correctIndex: 1,
        explanation: '与其 A，倒不如 B = Thà chọn B (khảo sát thực tài) còn hơn A (chỉ nhìn gia thế).',
      },
      {
        id: 'hsk5-h6-l3',
        audioHanzi: '盛世不是守出来的，而是靠一代代人推陈出新干出来的！',
        pinyin: 'Shèngshì búshì shǒu chūlái de, érshì kào yídàidài rén tuīchén-chūxīn gàn chūlái de!',
        question: 'Thành ngữ 推陈出新 trong câu khuyên điều gì?',
        options: [
          'Giữ nguyên mọi thứ cũ không thay đổi',
          'Biết gạn đục khơi trong, đổi cũ thay mới để tạo nên thịnh thế',
          'Chỉ tin vào truyền thuyết',
        ],
        correctIndex: 1,
        explanation: '推陈出新 nghĩa là đẩy cái cũ lỗi thời đi, sáng tạo ra cái mới tiến bộ.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h6-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Trình bày Ngũ Đại Cương Lĩnh Khai Nguyên tại Điện Thái Cực',
        hanzi: '传统规制固然值得尊重，但是改革创新才能与时俱进！',
        pinyin: 'Chuántǒng guīzhì gùrán zhídé zūnzhòng, dànshì gǎigé chuàngxīn cái néng yǔshí-jùjìn!',
        vi: 'Quy chế truyền thống cố nhiên đáng tôn trọng, nhưng cải cách đổi mới mới có thể tiến bước cùng thời đại!',
        toneFocus: 'Nhấn mạnh cặp 固然 (gùrán) — 但是 (dànshì).',
      },
      {
        id: 'hsk5-h6-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Luận giải phép dụng nhân trước các thân vương Tông thất',
        hanzi: '与其因循守旧空谈门第，倒不如实事求是重用实干人才！',
        pinyin: 'Yǔqí yīnxún-shǒujiù kōngtán méndì, dàobùrú shíshì-qiúshì zhòngyòng shígàn réncái!',
        vi: 'Thay vì bảo thủ nói suông chuyện gia thế, chi bằng thực sự cầu thị trọng dụng người thực làm!',
        toneFocus: 'Đọc chắc 倒不如 (dàobùrú) và 实事求是 (shíshì-qiúshì).',
      },
      {
        id: 'hsk5-h6-s3',
        speaker: 'Lâm Văn Tuân',
        context: 'Đại diện Tông thất và Hàn Lâm viện bày tỏ tán đồng',
        hanzi: '殿下兼顾农商、胸有宏图，老臣等深感折服与赞同！',
        pinyin: 'Diànxià jiāngù nóngshāng, xiōng yǒu hóngtú, lǎochénděng shēngǎn zhéfú yǔ zàntóng!',
        vi: 'Điện hạ chiếu cố cả nông lẫn thương, lòng ôm hoài bão lớn, lão thần vô cùng bái phục và tán thành!',
        toneFocus: 'Phân biệt thanh điệu 兼顾 (jiāngù 1-4) và 折服 (zhéfú 2-2).',
      },
    ],
    reading: {
      title: 'Màn Vấn Sách Đỉnh Cao Tại Điện Thái Cực',
      hanziPassage:
        '大典前夕，宗室长老在太极殿就农商、选贤与边防提出三道策问。李朝修指出农桑固然是立国之本，但是农与商相辅相成，不可偏废；裴昭璃强调选才必须实事求是，与其看门第倒不如考真才实学；慕容霜则提出了兼顾边防与自给的屯田方案。众人无不心悦诚服，一致恭请早登大宝。',
      pinyinPassage:
        'Dàdiǎn qiánxī, zōngshì zhǎnglǎo zài Tàijídiàn jiù nóngshāng, xuǎnxián yǔ biānfáng tíchū sāndào cèwèn. Lǐ Zhāoxiū zhǐchū nóngsāng gùrán shì lìguó zhī běn, dànshì nóng yǔ shāng xiāngfǔ-xiāngchéng, bùkě piānfèi; Péi Zhāolí qiángdiào xuǎncái bìxū shíshì-qiúshì, yǔqí kàn méndì dàobùrú kǎo zhēncái-shíxué; Mùróng Shuāng zé tíchū le jiāngù biānfáng yǔ zìjǐ de túntián fāng\'àn. Zhòngrén wúbù xīnyuè-chéngfú, yízhì gōngqǐng zǎodēng dàbǎo.',
      viTranslation:
        'Trước thềm đại lễ, trưởng lão Tông thất nêu ba câu sách lược tại Điện Thái Cực về nông thương, chọn hiền tài và biên phòng. Lý Triêu Tu chỉ rõ nông tang cố nhiên là gốc dựng nước, nhưng nông và thương bổ trợ lẫn nhau không thể xem nhẹ; Bùi Chiêu Ly nhấn mạnh chọn người phải thực sự cầu thị, thà thi thực tài thực học còn hơn chỉ xét gia thế; Mộ Dung Sương đề xuất đồn điền biên ải vừa giữ nước vừa tự túc. Mọi người đều tâm phục khẩu phục đồng lòng cung thỉnh sớm lên ngôi.',
      questions: [
        {
          id: 'hsk5-h6-r1',
          prompt: 'Mộ Dung Sương đã đề xuất phương án nào để vừa giữ vững biên cương vừa giảm chi phí?',
          options: [
            'Rút hết quân về kinh thành',
            'Thi hành chế độ đồn điền (屯田制) kết hợp canh tác và bảo vệ thương lộ',
            'Tăng gấp đôi thuế nông dân',
          ],
          correctIndex: 1,
          explanation: '边疆推行屯田制，既能减少军费开支，又能守护丝路.',
        },
        {
          id: 'hsk5-h6-r2',
          prompt: 'Mối quan hệ giữa Nông và Thương được Lý Triêu Tu khẳng định bằng thành ngữ nào?',
          options: ['相辅相成 (bổ trợ cùng phát triển)', '根深蒂固', '两败俱伤'],
          correctIndex: 0,
          explanation: '农与商相辅相成，不可偏废.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h6-w1',
        promptVi: 'Sắp xếp câu 固然…但是…: "Cách làm cũ cố nhiên ổn định, nhưng chúng ta vẫn cần đổi cũ thay mới."',
        targetHanzi: '旧办法固然稳妥，但是我们仍要推陈出新。',
        pinyin: 'Jiù bànfǎ gùrán wěntuǒ, dànshì wǒmen réng yào tuīchén-chūxīn.',
        tokens: ['旧办法', '固然', '稳妥', '，', '但是', '我们仍要', '推陈出新。'],
        focusChars: ['固', '稳', '推'],
      },
      {
        id: 'hsk5-h6-w2',
        promptVi: 'Sắp xếp câu 与其…倒不如…: "Thay vì chỉ nhìn gia thế, thà khảo sát thực tài thực học."',
        targetHanzi: '与其只看门第，倒不如考察真才实学。',
        pinyin: 'Yǔqí zhǐ kàn méndì, dàobùrú kǎochá zhēncái-shíxué.',
        tokens: ['与其', '只看门第', '，', '倒不如', '考察', '真才实学。'],
        focusChars: ['与', '倒', '察'],
      },
    ],
  },
};

export const HSK5_12HOI_FOUR_SKILL_PACKS_PART2: Record<number, Hsk1FourSkillPack> = {
  7: {
    hoi: 7,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 7: Đại Lễ Đăng Cơ (如今 · 从此 · 毕竟 · 普天同庆)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 7 cùng văn phong lễ điển 如今 / 从此 / 毕竟 & thành ngữ 普天同庆 / 万众一心.',
    listening: [
      {
        id: 'hsk5-h7-l1',
        audioHanzi: '从昔日九品录事到如今登基大典，这一路幸得诸位生死相随！',
        pinyin: 'Cóng xīrì jiǔpǐn lùshì dào rújīn dēngjī dàdiǎn, zhè yílù xìngdé zhūwèi shēngsǐ-xiāngsuí!',
        question: 'Cặp 从昔日…到如今… tạo sự đối chiếu thời gian nào?',
        options: [
          'Từ thuở Cửu phẩm Lục sự năm xưa đến đại lễ đăng cơ ngày hôm nay',
          'Từ mùa thu năm ngoái đến tháng sau',
          'Từ buổi sáng đến buổi chiều cùng ngày',
        ],
        correctIndex: 0,
        explanation: '昔日 (ngày xưa) — 如今 (ngày nay) khắc họa trọn hành trình 5 Thiên HSK.',
      },
      {
        id: 'hsk5-h7-l2',
        audioHanzi: '朕宣誓：从此以百姓冷暖为念，与天下万众一心，共创大唐盛世！',
        pinyin: 'Zhèn xuānshì: cóngcǐ yǐ bǎixìng lěngnuǎn wéi niàn, yǔ tiānxià wànzhòng-yìxīn, gòngchuàng Dàtáng shèngshì!',
        question: 'Lời tuyên thệ của Tân Hoàng đế đặt điều gì lên hàng đầu?',
        options: [
          'Xây dựng thêm nhiều cung điện nguy nga',
          'Từ nay lấy ấm lạnh no đói của bách tính làm trọng',
          'Tăng thuế buôn bán đường tơ lụa',
        ],
        correctIndex: 1,
        explanation: '从此以百姓冷暖为念 (Từ nay lấy ấm lạnh bách tính làm điều tâm niệm).',
      },
      {
        id: 'hsk5-h7-l3',
        audioHanzi: '皇位再崇高，毕竟只是替万民遮风挡雨的责任罢了。',
        pinyin: 'Huángwèi zài chónggāo, bìjìng zhǐshì tì wànmín zhēfēng-dǎngyǔ de zérèn bàle.',
        question: 'Phó từ 毕竟 trong câu mang ý nghĩa gì?',
        options: [
          'Rốt cuộc, xét cho cùng thì',
          'Không bao giờ',
          'Chưa từng nghe tới',
        ],
        correctIndex: 0,
        explanation: '毕竟 (xét cho cùng, rốt cuộc) dùng để chỉ bản chất thật của sự việc.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h7-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Đứng trên 99 bậc ngọc Điện Hàm Nguyên trong ngày đăng cơ',
        hanzi: '从昔日流落街头到如今九五之尊，朕从此只以万民冷暖为念！',
        pinyin: 'Cóng xīrì liúluò jiētóu dào rújīn jiǔwǔ-zhīzūn, Zhèn cóngcǐ zhǐ yǐ wànmín lěngnuǎn wéi niàn!',
        vi: 'Từ ngày xưa lưu lạc đầu đường tới Cửu Ngũ Chí Tôn hôm nay, Trẫm từ nay chỉ lấy ấm lạnh muôn dân làm trọng!',
        toneFocus: 'Đọc hùng tráng 九五之尊 (jiǔwǔ-zhīzūn) và 从此 (cóngcǐ).',
      },
      {
        id: 'hsk5-h7-s2',
        speaker: 'Thẩm Thanh Loan',
        context: 'Hai tay dâng Truyền Quốc Ngọc Tỷ trước bách quan',
        hanzi: '陛下，传国玉玺已完好奉上，清鸾终于等到这一天了！',
        pinyin: 'Bìxià, Chuánguó Yùxǐ yǐ wánhǎo fèngshàng, Qīngluán zhōngyú děngdào zhè yì tiān le!',
        vi: 'Bệ hạ, Truyền Quốc Ngọc Tỷ đã dâng lên nguyên vẹn, Thanh Loan cuối cùng cũng đợi được ngày này rồi!',
        toneFocus: 'Giữ nhịp trang trọng ở 奉上 (fèngshàng) và 玉玺 (yùxǐ).',
      },
      {
        id: 'hsk5-h7-s3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Chứng kiến 108 phường Trường An tưng bừng cờ hoa',
        hanzi: '百零八坊普天同庆、举国欢腾，这毕竟是属于百姓的辉煌时刻！',
        pinyin: 'Bǎilíngbā fāng pǔtiān-tóngqìng, jǔguó-huānténg, zhè bìjìng shì shǔyú bǎixìng de huīhuáng shíkè!',
        vi: '108 phường khắp thiên hạ cùng vui, cả nước hân hoan, xét cho cùng đây chính là khoảnh khắc huy hoàng thuộc về bách tính!',
        toneFocus: 'Nhấn mạnh 普天同庆 (pǔtiān-tóngqìng) và 毕竟 (bìjìng).',
      },
    ],
    reading: {
      title: 'Chín Mươi Chín Bậc Ngọc & Chiếu Miễn Thuế Đầu Tiên',
      hanziPassage:
        '正月初九吉时，钟鼓齐鸣，新皇身披龙袍登上九十九级玉阶，在文武百官朝贺中完成大典。从昔日西门外九品录事到如今登临九五之尊，他并没有沉溺于荣耀，毕竟在他心中皇位意味着重担。当天他便下旨大赦并免除关中首年田赋，一时间满城普天同庆，万象更新。',
      pinyinPassage:
        'Zhēngyuè chūjiǔ jíshí, zhōnggǔ qímíng, xīnhuáng shēnpī lóngpáo dēngshàng jiǔshíjiǔ jí yùjiē, zài wénwǔ bǎiguān cháohè zhōng wánchéng dàdiǎn. Cóng xīrì xīmén wài jiǔpǐn lùshì dào rújīn dēnglín jiǔwǔ-zhīzūn, tā bìng méiyǒu chénnì yú róngyào, bìjìng zài tā xīnzhōng huángwèi yìwèizhe zhòngdàn. Dàngtiān tā biàn xiàzhǐ dàshè bìng miǎnchú Guānzhōng shǒunián tiánfù, yìshíjiān mǎnchéng pǔtiān-tóngqìng, wànxiàng-gēngxīn.',
      viTranslation:
        'Giờ lành mùng chín tháng Giêng, chuông trống đồng thanh ngân vang, Tân Hoàng khoác long bào bước lên 99 bậc ngọc hoàn thành đại điển giữa lễ triều bái của văn võ bá quan. Từ vị Cửu phẩm Lục sự ngoài cổng Tây thuở trước tới ngôi Cửu Ngũ Chí Tôn hôm nay, chàng không hề đắm chìm trong vinh hoa vì xét cho cùng trong lòng chàng ngôi báu đồng nghĩa với gánh nặng. Ngay hôm ấy chàng ban chiếu đại xá và miễn thuế ruộng năm đầu Quan Trung, cả kinh thành khắp chốn mừng vui, vạn vật đổi mới.',
      questions: [
        {
          id: 'hsk5-h7-r1',
          prompt: 'Thánh chỉ nhân đạo đầu tiên được Tân Hoàng đế ban ra ngay trong ngày đăng cơ là gì?',
          options: [
            'Đại xá và miễn thuế ruộng năm đầu cho nông dân Quan Trung',
            'Xây thêm tường thành cao gấp đôi',
            'Tăng thuế muối sắt thêm ba thành',
          ],
          correctIndex: 0,
          explanation: '下旨大赦并免除关中首年田赋.',
        },
        {
          id: 'hsk5-h7-r2',
          prompt: 'Vì sao Lý Triêu Tu không ngủ quên trên vinh quang ngôi báu?',
          options: [
            'Vì xét cho cùng trong lòng chàng, ngôi báu mang ý nghĩa gánh nặng trách nhiệm vì dân',
            'Vì lễ phục quá chật',
            'Vì trời sắp đổ tuyết lớn',
          ],
          correctIndex: 0,
          explanation: '毕竟在他心中皇位意味着重担.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h7-w1',
        promptVi: 'Sắp xếp câu với 从此: "Từ nay về sau, chúng ta vạn người một lòng cùng dựng nên thịnh thế."',
        targetHanzi: '从此我们万众一心，共创大唐盛世。',
        pinyin: 'Cóngcǐ wǒmen wànzhòng-yìxīn, gòngchuàng Dàtáng shèngshì.',
        tokens: ['从此', '我们', '万众一心', '，', '共创', '大唐盛世。'],
        focusChars: ['从', '万', '盛'],
      },
      {
        id: 'hsk5-h7-w2',
        promptVi: 'Sắp xếp câu với 毕竟: "Chặng đường ấy xét cho cùng vẫn là bước đi đáng giá nhất."',
        targetHanzi: '这一路毕竟是最值得的历练。',
        pinyin: 'Zhè yílù bìjìng shì zuì zhídé de lìliàn.',
        tokens: ['这一路', '毕竟', '是', '最值得的', '历练。'],
        focusChars: ['毕', '竟', '历'],
      },
    ],
  },

  8: {
    hoi: 8,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 8: Sắc Phong Hậu Cung (与其说…不如说… · 堪称)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 8 cùng cấu trúc tôn vinh 与其说…不如说…, 堪称 / 当之无愧 & thành ngữ 巾帼不让须眉.',
    listening: [
      {
        id: 'hsk5-h8-l1',
        audioHanzi: '裴昭璃才德兼备，册封为大唐皇后，实乃当之无愧！',
        pinyin: 'Péi Zhāolí cáidé-jiānbèi, cèfēng wéi Dàtáng Huánghòu, shínǎi dāngzhī-wúkuì!',
        question: 'Vì sao việc sắc phong Bùi Chiêu Ly làm Hoàng hậu được nhận xét là 当之无愧?',
        options: [
          'Vì nàng tài đức vẹn toàn, hoàn toàn xứng đáng với ngôi vị ấy',
          'Vì nàng thắng cuộc thi đánh cờ',
          'Vì chỉ là nghi thức tạm thời',
        ],
        correctIndex: 0,
        explanation: '当之无愧 nghĩa là hoàn toàn xứng đáng, không chút hổ thẹn.',
      },
      {
        id: 'hsk5-h8-l2',
        audioHanzi: '与其说这是一份无上荣耀，不如说是与陛下并肩治国的重任！',
        pinyin: 'Yǔqí shuō zhè shì yí fèn wúshàng róngyào, bùrú shuō shì yǔ Bìxià bìngjiān zhìguó de zhòngrèn!',
        question: 'Bùi Chiêu Ly nhìn nhận kim sách Hoàng hậu dưới góc độ nào?',
        options: [
          'Chỉ là trang sức quý giá',
          'Thay vì xem là vinh quang cá nhân, chi bằng xem là trọng trách kề vai trị quốc cùng Bệ hạ',
          'Muốn từ chối không dự đại lễ',
        ],
        correctIndex: 1,
        explanation: '与其说 A，不如说 B nhấn mạnh bản chất sâu sắc hơn ở vế B.',
      },
      {
        id: 'hsk5-h8-l3',
        audioHanzi: '五位姐妹建功立业、各尽其才，真是巾帼不让须眉！',
        pinyin: 'Wǔ wèi jiěmèi jiàngōng-lìyè, gèjìn-qícái, zhēn shì jīnguó-búràng-xūméi!',
        question: 'Thành ngữ 巾帼不让须眉 dùng để ngợi ca ai?',
        options: [
          'Những người thợ rèn vũ khí giỏi',
          'Những bậc nữ nhi tài giỏi bản lĩnh chẳng kém gì nam nhi',
          'Các thư đồng mới nhập học',
        ],
        correctIndex: 1,
        explanation: '巾帼 (khăn vấn đầu phụ nữ) 不让 (không nhường) 须眉 (râu mày/nam giới).',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h8-s1',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đáp từ khi tiếp nhận Kim Sách Hoàng hậu tại Điện Lân Đức',
        hanzi: '与其说昭璃得到殊荣，不如说愿终身辅佐陛下守护这片锦绣江山！',
        pinyin: 'Yǔqí shuō Zhāolí dédào shūróng, bùrú shuō yuàn zhōngshēn fǔzuǒ Bìxià shǒuhù zhè piàn jǐnxiù jiāngshān!',
        vi: 'Thay vì nói Chiêu Ly nhận được đặc ân, chi bằng nói nguyện trọn đời phò tá Bệ hạ giữ gìn giang sơn gấm vóc này!',
        toneFocus: 'Đọc êm nhưng dứt khoát cặp 与其说 (yǔqí shuō) — 不如说 (bùrú shuō).',
      },
      {
        id: 'hsk5-h8-s2',
        speaker: 'Mộ Dung Sương',
        context: 'Tiếp nhận Hổ Phù Trấn Tây Đại Tướng Quân',
        hanzi: '巾帼不让须眉！微臣当之无愧接下虎符，寸土不让！',
        pinyin: 'Jīnguó-búràng-xūméi! Wēichén dāngzhī-wúkuì jiēxià hǔfú, cùntǔ-búràng!',
        vi: 'Nữ nhi hào kiệt chẳng kém mày râu! Vi thần xứng đáng nhận Hổ Phù này, một tấc đất cũng không nhường!',
        toneFocus: 'Đọc oai phong 巾帼不让须眉 (jīnguó-búràng-xūméi).',
      },
      {
        id: 'hsk5-h8-s3',
        speaker: 'Tào Mạnh Linh',
        context: 'Xúc động tại yến tiệc tri ân công thần',
        hanzi: '从西市小吏到朝廷主簿，这段经历堪称脱胎换骨！',
        pinyin: 'Cóng Xīshì xiǎolì dào cháotíng zhǔbù, zhè duàn jīnglì kānchēng tuōtāi-huàngǔ!',
        vi: 'Từ tiểu lại Tây Thị tới Chủ bộ triều đình, chặng đường này xứng đáng gọi là lột xác đổi đời!',
        toneFocus: 'Bật rõ 堪称 (kānchēng 1-1) và 脱胎换骨 (tuōtāi-huàngǔ).',
      },
    ],
    reading: {
      title: 'Điện Lân Đức Phong Hậu & Ngũ Đại Công Thần',
      hanziPassage:
        '麟德殿牡丹花开如锦，新皇依照论功行赏古制举行盛大册封礼。裴昭璃才德兼备、端庄贤明，被册封为皇后实乃当之无愧；慕容霜受封大将军，苏明月掌管商路，叶青瑶执掌太医院，沈清鸾出任内阁女学士，堪称巾帼不让须眉的佳话。正当众人举杯叙旧时，北方忽然传来飞鸽传书军报。',
      pinyinPassage:
        'Líndédiàn mǔdān huākāi rú jǐn, xīnhuáng yīzhào lùngōng-xíngshǎng gǔzhì jǔxíng shèngdà cèfēnglǐ. Péi Zhāolí cáidé-jiānbèi, duānzhuāng xiánmíng, bèi cèfēng wéi Huánghòu shínǎi dāngzhī-wúkuì; Mùróng Shuāng shòufēng dàjiāngjūn, Sū Míngyuè zhǎngguǎn shānglù, Yè Qīngyáo zhízhǎng Tàiyīyuàn, Shěn Qīngluán chūrèn Nèigé nǚxuéshì, kānchēng jīnguó-búràng-xūméi de jiāhuà. Zhèngdāng zhòngrén jǔbēi xùjiù shí, běifāng hūrán chuánlái fēigē-chuánshū jūnbào.',
      viTranslation:
        'Hoa mẫu đơn Điện Lân Đức nở rộ như gấm, Tân Hoàng theo cổ chế xét công ban thưởng tổ chức đại lễ sắc phong. Bùi Chiêu Ly tài đức vẹn toàn, đoan trang hiền minh, được sắc phong Hoàng hậu thật hoàn toàn xứng đáng; Mộ Dung Sương nhận chức Đại tướng quân, Tô Minh Nguyệt nắm thương lộ, Diệp Thanh Dao chưởng quản Thái y viện, Thẩm Thanh Loan làm Nội các Nữ học sĩ, xứng đáng là giai thoại nữ kiệt không kém mày râu. Đúng lúc mọi người nâng chén ôn chuyện cũ, phương Bắc bất ngờ truyền về quân báo bồ câu.',
      questions: [
        {
          id: 'hsk5-h8-r1',
          prompt: 'Trong buổi sắc phong, Tô Minh Nguyệt và Thẩm Thanh Loan được bổ nhiệm trọng trách gì?',
          options: [
            'Quản lý Thương lộ quốc khố và Nữ học sĩ chưởng ấn Nội các',
            'Chỉ huy kỵ binh biên ải phía Nam',
            'Đóng tàu vượt biển Đông',
          ],
          correctIndex: 0,
          explanation: '苏明月掌管商路，沈清鸾出任内阁女学士.',
        },
        {
          id: 'hsk5-h8-r2',
          prompt: 'Sự kiện nào khép lại bữa tiệc hoa mẫu đơn và mở sang Hồi 9?',
          options: [
            'Mưa tuyết kéo dài suốt đêm',
            'Bồ câu đưa thư truyền về quân báo khẩn từ biên cương phía Bắc',
            'Khách khứa chơi cờ tới sáng',
          ],
          correctIndex: 1,
          explanation: '北方忽然传来飞鸽传书军报.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h8-w1',
        promptVi: 'Sắp xếp câu với 与其说…不如说…: "Thay vì nói đây là vinh quang, chi bằng nói đó là trách nhiệm."',
        targetHanzi: '与其说这是荣耀，不如说这是责任。',
        pinyin: 'Yǔqí shuō zhè shì róngyào, bùrú shuō zhè shì zérèn.',
        tokens: ['与其说', '这是荣耀', '，', '不如说', '这是责任。'],
        focusChars: ['荣', '耀', '责'],
      },
      {
        id: 'hsk5-h8-w2',
        promptVi: 'Sắp xếp câu với 当之无愧: "Cô ấy tài đức vẹn toàn, nhận chức vụ này hoàn toàn xứng đáng."',
        targetHanzi: '她才德兼备，担任此职当之无愧。',
        pinyin: 'Tā cáidé-jiānbèi, dānrèn cǐ zhí dāngzhī-wúkuì.',
        tokens: ['她才德兼备', '，', '担任此职', '当之无愧。'],
        focusChars: ['兼', '愧', '职'],
      },
    ],
  },

  9: {
    hoi: 9,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 9: Ngoại Giao Biên Cương (既要…更要… · 免得)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 9 cùng cấu trúc chiến lược 既要…更要…, liên từ 免得 & thành ngữ 不战而屈人之兵 / 化干戈为玉帛.',
    listening: [
      {
        id: 'hsk5-h9-l1',
        audioHanzi: '应对边患，既要展示大唐军威，更要谋求长久和平！',
        pinyin: 'Yìngduì biānhuàn, jìyào zhǎnshì Dàtáng jūnwēi, gèngyào móuqiú chángjiǔ hépíng!',
        question: 'Sách lược xử lý biến động biên cương cần kết hợp hai mặt nào?',
        options: [
          'Chỉ đánh thẳng không đàm phán',
          'Vừa thể hiện quân uy răn đe vừa mưu cầu hòa bình lâu dài',
          'Nhường hẳn vùng biên giới để cầu an',
        ],
        correctIndex: 1,
        explanation: '既要…更要… kết nối hai mục tiêu song hành với trọng tâm tiến lên ở vế 2.',
      },
      {
        id: 'hsk5-h9-l2',
        audioHanzi: '不如早日化干戈为玉帛，免得两族百姓饱受战火之苦！',
        pinyin: 'Bùrú zǎorì huàgāngē-wéiyùbó, miǎnde liǎngzú bǎixìng bǎoshòu zhànhuǒ zhī kǔ!',
        question: 'Liên từ 免得 trong câu dùng để chỉ điều gì?',
        options: [
          'Tránh để bách tính hai tộc phải chịu cảnh chiến tranh đau khổ',
          'Khuyến khích giao chiến thêm nữa',
          'Bắt buộc thu thuế cao hơn',
        ],
        correctIndex: 0,
        explanation: '免得 (kẻo, tránh để) đứng trước kết quả xấu cần phòng ngừa.',
      },
      {
        id: 'hsk5-h9-l3',
        audioHanzi: '开放边关互市、赠送抗疫草药，正是最高明的不战而屈人之兵！',
        pinyin: 'Kāifàng biānguān hùshì, zèngsòng kàngyì cǎoyào, zhèngshì zuì gāomíng de búzhàn\'ér-qūrénzhībīng!',
        question: 'Thành ngữ 不战而屈人之兵 nghĩa là gì?',
        options: [
          'Đánh liên tục ba năm không nghỉ',
          'Không cần giao tranh đổ máu mà vẫn khuất phục được đối phương bằng trí tuệ & thành ý',
          'Rút hết quân về nghỉ ngơi',
        ],
        correctIndex: 1,
        explanation: 'Xuất phát từ Tôn Tử Binh Pháp: chiến thắng bằng ngoại giao và lòng người mà không hao binh.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h9-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Khẳng định đường lối Bắc tuần tại Nhạn Môn Quan',
        hanzi: '守边之道，既要保持威慑力，更要拿出互利共赢的诚意！',
        pinyin: 'Shǒubiān zhī dào, jìyào bǎochí wēishèlì, gèngyào náchū hùlì-gòngyíng de chéngyì!',
        vi: 'Đạo giữ biên cương vừa phải duy trì sức răn đe, càng phải đưa ra thành ý đôi bên cùng có lợi!',
        toneFocus: 'Đọc đều nhịp 既要 (jìyào) — 更要 (gèngyào).',
      },
      {
        id: 'hsk5-h9-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Thuyết phục trong lều hội đàm trước tiếng gió thảo nguyên',
        hanzi: '我们尽早签订盟约，免得边民冬日挨饿、两败俱伤！',
        pinyin: 'Wǒmen jǐnzǎo qiāndìng méngyuē, miǎnde biānmín dōngrì ái\'è, liǎngbài-jùshāng!',
        vi: 'Chúng ta ký kết minh ước sớm đi, tránh để dân biên ải mùa đông đói khát, lưỡng bại câu thương!',
        toneFocus: 'Chú ý thanh nhẹ cuối từ 免得 (miǎnde) và 盟约 (méngyuē).',
      },
      {
        id: 'hsk5-h9-s3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Giới thiệu bản đồ ba cửa khẩu biên mậu trà — lụa — ngựa',
        hanzi: '大唐丝茶换草原骏马，这才是化干戈为玉帛的最佳筹码！',
        pinyin: 'Dàtáng sīchá huàn cǎoyuán jùnmǎ, zhè cáishì huàgāngē-wéiyùbó de zuìjiā chóumǎ!',
        vi: 'Tơ trà Đại Đường đổi tuấn mã thảo nguyên, đây mới là quân bài tuyệt nhất để biến gươm giáo thành lụa ngọc!',
        toneFocus: 'Phát âm rõ 筹码 (chóumǎ) và 化干戈为玉帛.',
      },
    ],
    reading: {
      title: 'Hội Đàm Nhạn Môn Quan & Minh Ước Mười Năm',
      hanziPassage:
        '面对北方部落试探，李朝修御驾亲赴雁门关。他深知应对边患既要陈兵威慑，更要以礼服人。谈判陷入僵局之际，苏明月提出以丝茶换骏马的互市方案，叶青瑶雪中送炭赠予治牛羊疫病的草药。可汗深受感动，终于与大唐签署十年盟约，化干戈为玉帛，谱写了不战而屈人之兵的千古佳话。',
      pinyinPassage:
        'Miànduì běifāng bùluò shìtàn, Lǐ Zhāoxiū yùjià qīnfù Yànménguān. Tā shēnzhī yìngduì biānhuàn jìyào chénbīng wēishè, gèngyào yǐlǐ-fúrén. Tánpàn xiànrù jiāngjú zhī jì, Sū Míngyuè tíchū yǐ sīchá huàn jùnmǎ de hùshì fāng\'àn, Yè Qīngyáo xuězhōng-sòngtàn zèngyǔ zhì niúyáng yìbìng de cǎoyào. Kèhàn shēnshòu gǎndòng, zhōngyú yǔ Dàtáng qiānshǔ shínián méngyuē, huàgāngē-wéiyùbó, pǔxiě le búzhàn\'ér-qūrénzhībīng de qiāngǔ jiāhuà.',
      viTranslation:
        'Trước sự thăm dò của bộ lạc phương Bắc, Lý Triêu Tu đích thân tới Nhạn Môn Quan. Chàng hiểu rõ ứng phó biên hoạn vừa phải bày quân uy răn đe, càng phải lấy lễ thu phục người. Lúc đàm phán bế tắc, Tô Minh Nguyệt nêu phương án chợ biên mậu đổi tơ trà lấy tuấn mã, còn Diệp Thanh Dao kịp thời tặng thảo dược chữa dịch gia súc. Khả hãn vô cùng cảm động, đồng ý ký minh ước hòa bình mười năm, biến đao binh thành lụa ngọc, viết nên giai thoại không đánh mà thắng.',
      questions: [
        {
          id: 'hsk5-h9-r1',
          prompt: 'Hai món quà thực tế nào đã giúp phá vỡ bế tắc trong cuộc hội đàm Nhạn Môn Quan?',
          options: [
            'Phương án mở chợ biên mậu trà-lụa và thảo dược chữa dịch bệnh gia súc',
            'Tăng cường thêm ba vạn cung thủ',
            'Tặng vàng bạc châu báu không điều kiện',
          ],
          correctIndex: 0,
          explanation: '互市方案与治牛羊疫病的草药.',
        },
        {
          id: 'hsk5-h9-r2',
          prompt: 'Kết quả cuối cùng của chuyến Bắc tuần là gì?',
          options: [
            'Khai chiến suốt mùa đông',
            'Ký kết minh ước hòa bình mười năm, biến chiến tranh thành giao thương hợp tác',
            'Đóng cửa ải Nhạn Môn vĩnh viễn',
          ],
          correctIndex: 1,
          explanation: '签署十年盟约，化干戈为玉帛.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h9-w1',
        promptVi: 'Sắp xếp câu với 既要…更要…: "Giải quyết việc biên ải vừa cần quân uy, càng cần thành ý hòa bình."',
        targetHanzi: '处理边患既要军威，更要和平诚意。',
        pinyin: 'Chǔlǐ biānhuàn jìyào jūnwēi, gèngyào hépíng chéngyì.',
        tokens: ['处理边患', '既要', '军威', '，', '更要', '和平诚意。'],
        focusChars: ['患', '威', '诚'],
      },
      {
        id: 'hsk5-h9-w2',
        promptVi: 'Sắp xếp câu với 免得: "Sớm mở chợ giao thương đi, tránh để hai bên đều chịu thiệt."',
        targetHanzi: '早点开放互市，免得两败俱伤。',
        pinyin: 'Zǎodiǎn kāifàng hùshì, miǎnde liǎngbài-jùshāng.',
        tokens: ['早点开放互市', '，', '免得', '两败俱伤。'],
        focusChars: ['免', '败', '伤'],
      },
    ],
  },

  10: {
    hoi: 10,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 10: Hưng Học Khoa Cử (归根结底 · 以免 · 脱颖而出)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 10 cùng cấu trúc tổng kết 归根结底, mục đích tránh 以免 & thành ngữ 百年树人 / 脱颖而出.',
    listening: [
      {
        id: 'hsk5-h10-l1',
        audioHanzi: '国家强盛归根结底靠的是人才，十年树木，百年树人！',
        pinyin: 'Guójiā qiángshèng guīgēn-jiédǐ kào de shì réncái, shínián-shùmù, bǎinián-shùrén!',
        question: 'Theo lời Lý Triêu Tu, yếu tố quyết định cuối cùng cho sự hùng mạnh quốc gia là gì?',
        options: [
          'Nhân tài và sự nghiệp trồng người lâu dài',
          'Chỉ cần xây cung điện thật cao',
          'Dự trữ nhiều ngọc trai',
        ],
        correctIndex: 0,
        explanation: '归根结底 (quy cho cùng) khẳng định nhân tài là cốt lõi bền vững nhất.',
      },
      {
        id: 'hsk5-h10-l2',
        audioHanzi: '所有试卷一律糊名誊录，以免考官偏心，确保科举公正！',
        pinyin: 'Suǒyǒu shìjuàn yílǜ húmíng ténglù, yǐmiǎn kǎoguān piānxīn, quèbǎo kējǔ gōngzhèng!',
        question: 'Việc rọc phách và chép lại bài thi nhằm tránh điều gì (sau 以免)?',
        options: [
          'Tránh thí sinh viết chữ quá đẹp',
          'Tránh giám khảo thiên vị hoặc gian lận, bảo đảm kỳ thi công bằng',
          'Để giảm số lượng giấy mực',
        ],
        correctIndex: 1,
        explanation: '以免 (để tránh) đi trước rủi ro cần ngăn ngừa là 考官偏心 (giám khảo thiên vị).',
      },
      {
        id: 'hsk5-h10-l3',
        audioHanzi: '无论男子还是女子，只要勤奋好学，都能在长安脱颖而出！',
        pinyin: 'Wúlùn nánzǐ háishì nǚzǐ, zhǐyào qínfèn hàoxué, dōu néng zài Cháng\'ān tuōyǐng-érchū!',
        question: 'Thành ngữ 脱颖而出 mô tả hình ảnh nào?',
        options: [
          'Trốn tránh kỳ thi vì lo lắng',
          'Tỏa sáng nổi bật vượt trội lên nhờ năng lực thực sự',
          'Bỏ học giữa chừng',
        ],
        correctIndex: 1,
        explanation: 'Ví như mũi dùi sắc nhọn xuyên qua túi vải lộ ra ngoài — người có tài tất tỏa sáng.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h10-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Khánh thành Tàng Thư Lâu miễn phí cho con em bách tính',
        hanzi: '兴办教育归根结底是为了普及知识，培养国之栋梁！',
        pinyin: 'Xīngbàn jiàoyù guīgēn-jiédǐ shì wèile pǔjí zhīshi, péiyǎng guó zhī dòngliáng!',
        vi: 'Mở mang giáo dục quy cho cùng là để phổ cập tri thức, bồi dưỡng rường cột nước nhà!',
        toneFocus: 'Đọc rõ 归根结底 (guīgēn-jiédǐ) và 栋梁 (dòngliáng).',
      },
      {
        id: 'hsk5-h10-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Khai giảng Nữ học viện Trường An trước các nữ sinh trẻ',
        hanzi: '无论出身如何，只要发挥才华与勤奋，女学同样能人才辈出！',
        pinyin: 'Wúlùn chūshēn rúhé, zhǐyào fāhuī cáihuá yǔ qínfèn, nǚxué tóngyàng néng réncái-bèichū!',
        vi: 'Bất kể xuất thân thế nào, chỉ cần phát huy tài hoa và sự cần cù, nữ học cũng sẽ xuất hiện lớp lớp nhân tài!',
        toneFocus: 'Bật âm tròn 脱颖而出 / 人才辈出 (réncái-bèichū).',
      },
      {
        id: 'hsk5-h10-s3',
        speaker: 'Lâm Tuấn Minh',
        context: 'Trình bày mô hình guồng nước tưới ruộng bậc cao trong kỳ thi thực học',
        hanzi: '我按水利模型反复试验，以免高处的农田旱季缺水！',
        pinyin: 'Wǒ àn shuǐlì móxíng fǎnfù shìyàn, yǐmiǎn gāochù de nóngtián hànjì quēshuǐ!',
        vi: 'Con thử nghiệm đi thử nghiệm lại theo mô hình thủy lợi, tránh để ruộng trên cao thiếu nước mùa khô ạ!',
        toneFocus: 'Phân biệt thanh 2 và 3 ở 模型 (móxíng) và 水利 (shuǐlì).',
      },
    ],
    reading: {
      title: 'Quốc Tử Giám Đổi Mới & Tiếng Nói Thẳng Của Tân Trạng Nguyên',
      hanziPassage:
        '归根结底，十年树木，百年树人。帝后联手扩建国子监并创立女学院，大力提倡实学，让寒门子弟也能凭真才华脱颖而出。为防止徇私舞弊，考场一律糊名誊录，以免考官偏心。殿试上，一位新科状元敢言直谏，指出关中堤坝有人克扣青石，皇帝决定微服私访查明真相。',
      pinyinPassage:
        'Guīgēn-jiédǐ, shínián-shùmù, bǎinián-shùrén. Dìhòu liánshǒu kuòjiàn Guózǐjiàn bìng chuànglì Nǚxuéyuàn, dàlì tíchàng shíxué, ràng hánmén zǐdì yě néng píng zhēn cáihuá tuōyǐng-érchū. Wèi fángzhǐ xùnsī-wǔbì, kǎochǎng yílǜ húmíng ténglù, yǐmiǎn kǎoguān piānxīn. Diànshì shàng, yí wèi xīnkē zhuàngyuán gǎnyán zhíjiàn, zhǐchū Guānzhōng dībà yǒurén kèkòu qīngshí, Huángdì juédìng wēifú sīfǎng chámíng zhēnxiàng.',
      viTranslation:
        'Quy cho cùng, mười năm trồng cây, trăm năm trồng người. Đế hậu cùng mở rộng Quốc Tử Giám và lập Nữ học viện, đề cao thực học để con em nhà nghèo cũng có thể tỏa sáng bằng thực tài. Để phòng gian lận, trường thi đều rọc phách chép lại tránh giám khảo thiên vị. Tại điện thí, một tân khoa trạng nguyên thẳng thắn can gián chuyện có kẻ bớt xén đá xanh xây đê Quan Trung, khiến Hoàng đế quyết định vi hành điều tra chân tướng.',
      questions: [
        {
          id: 'hsk5-h10-r1',
          prompt: 'Tân khoa trạng nguyên đã can gián vấn đề khẩn cấp nào trong buổi điện thí?',
          options: [
            'Thiếu sách vở ở thư viện',
            'Tình trạng bớt xén đá xanh ở công trình đê điều Quan Trung',
            'Giá trà tăng nhẹ ở chợ Đông',
          ],
          correctIndex: 1,
          explanation: '指出关中堤坝有人克扣青石.',
        },
        {
          id: 'hsk5-h10-r2',
          prompt: 'Kỳ thi khoa cử mới dùng cách gì để chống lộ danh tính thí sinh?',
          options: [
            'Rọc phách dán kín tên và chép lại bài (糊名誊录)',
            'Thi miệng không viết giấy',
            'Chỉ nhận con quan Tam phẩm',
          ],
          correctIndex: 0,
          explanation: '考场一律糊名誊录，以免考官偏心.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h10-w1',
        promptVi: 'Sắp xếp câu với 归根结底: "Nước nhà hùng mạnh quy cho cùng vẫn dựa vào nhân tài."',
        targetHanzi: '国家强盛归根结底靠的是人才。',
        pinyin: 'Guójiā qiángshèng guīgēn-jiédǐ kào de shì réncái.',
        tokens: ['国家强盛', '归根结底', '靠的是', '人才。'],
        focusChars: ['归', '根', '底'],
      },
      {
        id: 'hsk5-h10-w2',
        promptVi: 'Sắp xếp câu với 以免: "Đều phải rọc phách chép lại, tránh để giám khảo thiên vị."',
        targetHanzi: '一律糊名誊录，以免考官偏心。',
        pinyin: 'Yílǜ húmíng ténglù, yǐmiǎn kǎoguān piānxīn.',
        tokens: ['一律糊名誊录', '，', '以免', '考官偏心。'],
        focusChars: ['糊', '免', '偏'],
      },
    ],
  },

  11: {
    hoi: 11,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 11: Thiết Diện Pháp Độ (一旦…就… · 防微杜渐)',
    coverageSummary: 'Luyện trọn 50 từ HSK 5 Hồi 11 cùng cấu trúc quy tắc 一旦…就… & thành ngữ 大公无私 / 防微杜渐.',
    listening: [
      {
        id: 'hsk5-h11-l1',
        audioHanzi: '堤坝工程一旦偷工减料，暴雨来临时就会危及两岸百姓！',
        pinyin: 'Dībà gōngchéng yídàn tōugōng-jiǎnliào, bàoyǔ láilín shí jiù huì wēijí liǎng\'àn bǎixìng!',
        question: 'Cặp 一旦…就… cảnh báo điều gì về việc rút ruột công trình đê điều?',
        options: [
          'Một khi làm ẩu ăn bớt vật liệu thì khi mưa bão tới sẽ đe dọa tính mạng bách tính đôi bờ',
          'Chỉ ảnh hưởng đến hình thức bên ngoài',
          'Có thể tự sửa sau mùa lũ',
        ],
        correctIndex: 0,
        explanation: '一旦…就… nêu điều kiện kích hoạt nguy hiểm và hệ lụy chắc chắn xảy ra.',
      },
      {
        id: 'hsk5-h11-l2',
        audioHanzi: '每段堤石都刻上监造官姓名，才能防微杜渐，百年稳固！',
        pinyin: 'Měi duàn dīshí dōu kèshàng jiānzàoguān xìngmíng, cáinéng fángwēi-dùjiàn, bǎinián wěngù!',
        question: 'Biện pháp khắc tên quan giám tạo lên từng đoạn đá đê nhằm mục đích gì?',
        options: [
          'Trang trí cho bờ sông thêm đẹp',
          'Gắn trách nhiệm cá nhân lâu dài để phòng ngừa sai phạm ngay từ đầu (防微杜渐)',
          'Tính công theo số chữ khắc được',
        ],
        correctIndex: 1,
        explanation: '防微杜渐 = ngăn chặn sai sót ngay khi còn nhỏ bé, chưa thành tai họa lớn.',
      },
      {
        id: 'hsk5-h11-l3',
        audioHanzi: '王子犯法与庶民同罪！陛下大公无私，实乃天下表率！',
        pinyin: 'Wángzǐ fànfǎ yǔ shùmín tóngzuì! Bìxià dàgōng-wúsī, shínǎi tiānxià biǎoshuài!',
        question: 'Ngụy Đồng Trọng ca ngợi đức tính nào của Lý Triêu Tu qua vụ án đê Vị Thủy?',
        options: [
          'Khoan dung tha bổng người thân',
          'Chí công vô tư, xử nghiêm minh theo pháp luật không nể nang quyền quý',
          'Thích đi du ngoạn mùa mưa',
        ],
        correctIndex: 1,
        explanation: '大公无私 (đại công vô tư) là thước đo cao nhất của pháp trị công minh.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h11-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Cải trang vi hành kiểm tra đê sông Vị Thủy giữa cơn mưa bụi',
        hanzi: '民生工程一旦发现偷工减料，朕就依法严惩，绝不姑息！',
        pinyin: 'Mínshēng gōngchéng yídàn fāxiàn tōugōng-jiǎnliào, Zhèn jiù yīfǎ yánchéng, juébù gūxī!',
        vi: 'Công trình dân sinh một khi phát hiện rút ruột làm ẩu, Trẫm liền trừng trị nghiêm theo luật, tuyệt không dung thứ!',
        toneFocus: 'Đọc chắc cặp 一旦 (yídàn) — 就 (jiù) và 偷工减料.',
      },
      {
        id: 'hsk5-h11-s2',
        speaker: 'Tào Mạnh Linh',
        context: 'Đọc số liệu kiểm kho vạch trần khoản kê khai khống đá xanh',
        hanzi: '账上虚报一万块青石，工地却不到三千块，必须严肃追责！',
        pinyin: 'Zhàngshàng xūbào yíwàn kuài qīngshí, gōngdì què búdào sānqiān kuài, bìxū yánsù zhuīzé!',
        vi: 'Trên sổ khai khống một vạn tảng đá xanh, ngoài công trường chưa tới ba nghìn, phải truy cứu trách nhiệm nghiêm khắc!',
        toneFocus: 'Nhấn mạnh 虚报 (xūbào) và 追责 (zhuīzé).',
      },
      {
        id: 'hsk5-h11-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Ban hành Luật Giám Sát Công Trình Độc Lập tại thư phòng',
        hanzi: '建立独立督察与刻名制度，才能真正做到防微杜渐、清正廉明！',
        pinyin: 'Jiànlì dúlì dūchá yǔ kèmíng zhìdù, cáinéng zhēnzhèng zuòdào fángwēi-dùjiàn, qīngzhèng-liánmíng!',
        vi: 'Thiết lập chế độ thanh tra độc lập và khắc tên chịu trách nhiệm mới thực sự phòng họa từ gốc, trong sạch liêm minh!',
        toneFocus: 'Phát âm tròn thành ngữ 防微杜渐 (fángwēi-dùjiàn).',
      },
    ],
    reading: {
      title: 'Vi Hành Sông Vị Thủy & Luật Khắc Tên Trên Đá Đê',
      hanziPassage:
        '微服调查渭水大堤时，李朝修与曹孟灵核查账目，查实监造官竟敢虚报青石数量、偷工减料。尽管涉案者乃功臣远亲，皇帝依然大公无私、铁面无私地依法严惩。随后裴昭璃起草“堤石刻名”与独立审计法度，从制度上防微杜渐。夏初暴雨袭来，新建大堤纹丝不动，关中迎来大丰收。',
      pinyinPassage:
        'Wēifú diàochá Wèishuǐ dàdī shí, Lǐ Zhāoxiū yǔ Cáo Mènglíng héchá zhàngmù, cháshí jiānzàoguān jìnggǎn xūbào qīngshí shùliàng, tōugōng-jiǎnliào. Jǐnguǎn shè\'ànzhě nǎi gōngchén yuǎnqīn, Huángdì yīrán dàgōng-wúsī, tiěmiàn-wúsī de yīfǎ yánchéng. Suíhòu Péi Zhāolí qǐcǎo "dīshí kèmíng" yǔ dúlì shěnjì fǎdù, cóng zhìdù shàng fángwēi-dùjiàn. Xiàchū bàoyǔ xílái, xīnjiàn dàdī wénsī-búdòng, Guānzhōng yínglái dàfēngshōu.',
      viTranslation:
        'Khi vi hành điều tra đê sông Vị Thủy, Lý Triêu Tu cùng Tào Mạnh Linh đối chiếu sổ sách, phát hiện quan giám tạo dám khai khống số lượng đá xanh và làm ẩu rút ruột. Mặc dù kẻ vi phạm là họ hàng xa của công thần, Hoàng đế vẫn chí công vô tư, mặt sắt không vị nể mà xử nghiêm theo luật. Sau đó Bùi Chiêu Ly thảo phép "khắc tên trên đá đê" và kiểm toán độc lập để phòng họa từ lúc mới chớm. Mưa lớn đầu hạ ập đến, con đê mới xây vững như bàn thạch, Quan Trung đón vụ mùa bội thu.',
      questions: [
        {
          id: 'hsk5-h11-r1',
          prompt: 'Quan giám tạo đê Vị Thủy đã phạm sai lầm nghiêm trọng gì?',
          options: [
            'Khai khống số lượng đá xanh và rút ruột công trình (偷工减料)',
            'Làm việc quá chậm vì thiếu thợ đá',
            'Xây đê cao quá mức quy định',
          ],
          correctIndex: 0,
          explanation: '虚报青石数量、偷工减料.',
        },
        {
          id: 'hsk5-h11-r2',
          prompt: 'Đê mới đã thể hiện chất lượng thế nào trong trận mưa lớn đầu hạ?',
          options: [
            'Vỡ một đoạn phía hạ lưu',
            'Vững vàng không hề suy suyển (纹丝不动), giúp Quan Trung bội thu lớn',
            'Phải sơ tán toàn bộ nông dân',
          ],
          correctIndex: 1,
          explanation: '新建大堤纹丝不动，关中迎来大丰收.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h11-w1',
        promptVi: 'Sắp xếp câu với 一旦…就…: "Một khi phát hiện tham nhũng, liền trừng trị nghiêm khắc theo pháp luật."',
        targetHanzi: '一旦发现贪腐，就依法严惩。',
        pinyin: 'Yídàn fāxiàn tānfǔ, jiù yīfǎ yánchéng.',
        tokens: ['一旦', '发现贪腐', '，', '就', '依法严惩。'],
        focusChars: ['旦', '贪', '惩'],
      },
      {
        id: 'hsk5-h11-w2',
        promptVi: 'Sắp xếp câu với 防微杜渐: "Xây dựng chế độ thanh tra nhằm phòng họa từ lúc mới chớm."',
        targetHanzi: '建立督察制度，是为了防微杜渐。',
        pinyin: 'Jiànlì dūchá zhìdù, shì wèile fángwēi-dùjiàn.',
        tokens: ['建立督察制度', '，', '是为了', '防微杜渐。'],
        focusChars: ['防', '微', '杜'],
      },
    ],
  },

  12: {
    hoi: 12,
    examLabel: '4 Kỹ Năng HSK 5 · Hồi 12: Khai Nguyên Thịnh Thế (总而言之 · 政通人和 · 欣欣向荣)',
    coverageSummary: 'Tổng ôn trọn vẹn 600 từ HSK 5 cùng cụm tổng kết 总而言之 / 承上启下 & bộ thành ngữ 政通人和 / 欣欣向荣 / 名副其实.',
    listening: [
      {
        id: 'hsk5-h12-l1',
        audioHanzi: '今年国库充盈、农商两旺，大唐处处呈现欣欣向荣之象！',
        pinyin: 'Jīnnián guókù chōngyíng, nóngshāng liǎngwàng, Dàtáng chùchù chéngxiàn xīnxīn-xiàngróng zhī xiàng!',
        question: 'Bản báo cáo cuối năm cho thấy cục diện Đại Đường đang ra sao?',
        options: [
          'Ngân khố dồi dào, nông thương cùng thịnh vượng tràn đầy sức sống',
          'Phải vay thêm bạc từ thương nhân ngoài thành',
          'Hoạt động buôn bán tạm dừng vì tuyết',
        ],
        correctIndex: 0,
        explanation: '欣欣向荣 miêu tả cảnh tượng đang vươn lên phát triển mạnh mẽ.',
      },
      {
        id: 'hsk5-h12-l2',
        audioHanzi: '这部《大唐安民策》承上启下，为百年和平奠定了坚实根基！',
        pinyin: 'Zhè bù "Dàtáng Ānmíncè" chéngshàng-qǐxià, wèi bǎinián hépíng diàndìng le jiānshí gēnjī!',
        question: 'Thành ngữ 承上启下 nói về vai trò gì của bộ "An Dân Sách"?',
        options: [
          'Chỉ ghi chép chuyện xưa cũ',
          'Nối tiếp kinh nghiệm quá khứ và mở ra nền tảng cho tương lai',
          'Chỉ dùng riêng cho phủ nha',
        ],
        correctIndex: 1,
        explanation: '承上启下: thừa kế phần trước (上) và khai mở phần sau (下).',
      },
      {
        id: 'hsk5-h12-l3',
        audioHanzi: '总而言之，只要我们齐心协力，就没有跨不过去的难关！',
        pinyin: 'Zǒng\'éryánzhī, zhǐyào wǒmen qíxīn-xiélì, jiù méiyǒu kuàbúguòqù de nánguān!',
        question: 'Cụm 总而言之 thường dùng ở vị trí nào trong bài nói chuyện HSK 5?',
        options: [
          'Phần kết luận tổng hợp lại ý chính toàn bài',
          'Đặt sau một danh từ để đếm số lượng',
          'Dùng để hỏi giờ giấc',
        ],
        correctIndex: 0,
        explanation: '总而言之 (Nói tóm lại) là liên từ kết luận kinh điển của bài đọc và viết HSK 5.',
      },
    ],
    speaking: [
      {
        id: 'hsk5-h12-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Ngắm đêm hoa đăng Trường An và nhìn về Con đường Tơ lụa bình minh',
        hanzi: '政通人和、国泰民安，这就是朕与诸位携手绘就的盛唐画卷！',
        pinyin: 'Zhèngtōng-rénhé, guótài-mín\'ān, zhè jiùshì Zhèn yǔ zhūwèi xiéshǒu huìjiù de Shèngtáng huàjuàn!',
        vi: 'Chính thông nhân hòa, quốc thái dân an, đây chính là bức họa Thịnh Đường mà Trẫm cùng chư vị nắm tay vẽ nên!',
        toneFocus: 'Đọc vang tròn 政通人和 (zhèngtōng-rénhé) và 国泰民安.',
      },
      {
        id: 'hsk5-h12-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Giới thiệu tác phẩm Đại Đường An Dân Sách tại triều hội',
        hanzi: '此书承上启下、融会贯通，堪称海纳百川的盛世典范！',
        pinyin: 'Cǐshū chéngshàng-qǐxià, rónghuì-guàntōng, kānchēng hǎinà-bǎichuān de shèngshì diǎnfàn!',
        vi: 'Cuốn sách này nối trước mở sau, dung hợp nhuần nhuyễn, xứng đáng là điển phạm thịnh thế rộng mở bao dung!',
        toneFocus: 'Nhấn mạnh 承上启下 (chéngshàng-qǐxià) và 典范 (diǎnfàn).',
      },
      {
        id: 'hsk5-h12-s3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Cùng Ngũ Mỹ Nhân nâng chén trà xuân dưới vườn mẫu đơn',
        hanzi: '总而言之，丝路万商云集，长安已成为名副其实的世界中心！',
        pinyin: 'Zǒng\'éryánzhī, sīlù wànshāng-yúnjí, Cháng\'ān yǐ chéngwéi míngfù-qíshí de shìjiè zhōngxīn!',
        vi: 'Nói tóm lại, Tơ lụa muôn thương nhân tụ hội, Trường An đã trở thành trung tâm thế giới danh xứng với thực!',
        toneFocus: 'Phát âm rõ 总而言之 (zǒng\'éryánzhī) và 名副其实 (míngfù-qíshí).',
      },
    ],
    reading: {
      title: 'Khai Nguyên Sơ Thành & Khởi Hành Thiên 6 (HSK 6)',
      hanziPassage:
        '经过一年励精图治，长安呈现出政通人和、欣欣向荣的开元气象。帝后颁行承上启下的《大唐安民策》，使农工商医百业兴旺；西市再度万商云集，成为名副其实的世界中心。总而言之，从九品小吏到九五至尊的历程只是辉煌里程碑，诸位风华正茂的伙伴即将携手迈入第六篇《盛世长安》！',
      pinyinPassage:
        'Jīngguò yì nián lìjīng-túzhì, Cháng\'ān chéngxiàn chū zhèngtōng-rénhé, xīnxīn-xiàngróng de Kāiyuán qìxiàng. Dìhòu bānxíng chéngshàng-qǐxià de "Dàtáng Ānmíncè", shǐ nóng-gōng-shāng-yī bǎiyè-xīngwàng; Xīshì zàidù wànshāng-yúnjí, chéngwéi míngfù-qíshí de shìjiè zhōngxīn. Zǒng\'éryánzhī, cóng jiǔpǐn xiǎolì dào jiǔwǔ-zhīzūn de lìchéng zhǐshì huīhuáng lǐchéngbēi, zhūwèi fēnghuá-zhèngmào de huǒbàn jíjiāng xiéshǒu màirù dì-liù piān "Shèngshì Cháng\'ān"!',
      viTranslation:
        'Sau một năm dốc lòng trị nước, Trường An hiện lên khí tượng Khai Nguyên chính thông nhân hòa, phồn vinh hưng thịnh. Đế hậu ban hành bộ "Đại Đường An Dân Sách" nối trước mở sau giúp trăm nghề cùng phát triển; chợ Tây muôn thương nhân tụ hội trở thành trung tâm thế giới danh xứng với thực. Nói tóm lại, hành trình từ tiểu lại Cửu phẩm tới Cửu Ngũ Chí Tôn mới là một cột mốc huy hoàng, các bạn đồng hành đang độ thanh xuân rực rỡ sắp nắm tay bước tiếp vào Thiên 6 "Thịnh Thế Trường An"!',
      questions: [
        {
          id: 'hsk5-h12-r1',
          prompt: 'Đoạn văn miêu tả bộ "Đại Đường An Dân Sách" bằng thành ngữ nào?',
          options: [
            '承上启下 (nối tiếp quá khứ, mở ra tương lai)',
            '偷工减料',
            '颠倒黑白',
          ],
          correctIndex: 0,
          explanation: '颁行承上启下的《大唐安民策》.',
        },
        {
          id: 'hsk5-h12-r2',
          prompt: 'Sau cột mốc Hồi 12 Thiên 5, nhóm nhân vật chuẩn bị bước vào chặng đường nào tiếp theo?',
          options: [
            'Giải nghệ về ở ẩn',
            'Thiên 6: Thịnh Thế Trường An (HSK 6) với Đại hội Con đường Tơ lụa',
            'Quay lại làm Lục sự Cửu phẩm',
          ],
          correctIndex: 1,
          explanation: '携手迈入第六篇《盛世长安》!',
        },
      ],
    },
    writing: [
      {
        id: 'hsk5-h12-w1',
        promptVi: 'Sắp xếp câu tổng kết với 总而言之: "Nói tóm lại, mọi người đồng tâm hiệp lực ắt sẽ thành công."',
        targetHanzi: '总而言之，大家齐心协力必能成功。',
        pinyin: 'Zǒng\'éryánzhī, dàjiā qíxīn-xiélì bìnéng chénggōng.',
        tokens: ['总而言之', '，', '大家', '齐心协力', '必能成功。'],
        focusChars: ['总', '协', '功'],
      },
      {
        id: 'hsk5-h12-w2',
        promptVi: 'Sắp xếp câu thành ngữ HSK 5: "Chính sự thông suốt, lòng người hòa thuận, khắp nơi phồn vinh."',
        targetHanzi: '政通人和，处处呈现欣欣向荣之象。',
        pinyin: 'Zhèngtōng-rénhé, chùchù chéngxiàn xīnxīn-xiàngróng zhī xiàng.',
        tokens: ['政通人和', '，', '处处呈现', '欣欣向荣', '之象。'],
        focusChars: ['政', '欣', '荣'],
      },
    ],
  },
};

export const HSK5_12HOI_FOUR_SKILL_PACKS: Record<number, Hsk1FourSkillPack> = {
  ...HSK5_12HOI_FOUR_SKILL_PACKS_PART1,
  ...HSK5_12HOI_FOUR_SKILL_PACKS_PART2,
};
