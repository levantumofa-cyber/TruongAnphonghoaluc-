import type { Hsk1FourSkillPack } from './hsk1Complete150Data';

/**
 * 12 GÓI LUYỆN 4 KỸ NĂNG CHUẨN HSK 6 — QUYỂN HẠ (HỒI 7–12)
 */
export const HSK6_12HOI_FOUR_SKILL_PACKS_PART2: Record<number, Hsk1FourSkillPack> = {
  7: {
    hoi: 7,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 7: Nam Hải Phá Sóng (表面上…实质上… · 乘风破浪 · 标本兼治)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 7: cấu trúc bóc tách bản chất 表面上…实质上…, thành ngữ 乘风破浪 & sách lược 标本兼治 tại thương cảng Quảng Châu.',
    listening: [
      {
        id: 'hsk6-h7-l1',
        audioHanzi: '表面上看是海盗肆虐，实质上是渔民因灾失去生计、被逼无奈！',
        pinyin: 'Biǎomiàn shàng kàn shì hǎidào sìnüè, shízhì shàng shì yúmín yīnzāi shīqù shēngjì, bèibī-wúnài!',
        question: 'Lý Triêu Tu phát hiện bản chất thực sự đằng sau vụ cướp biển là gì?',
        options: [
          'Bọn cướp là lính đánh thuê từ phương Bắc',
          'Đa phần thủy thủ thực chất là ngư dân mất kế sinh nhai sau bão nên bị ép phải theo giặc',
          'Ngư dân thích bỏ nghề cá để đi đánh nhau',
        ],
        correctIndex: 1,
        explanation: '表面上…，实质上… dùng để lật mở bản chất sâu xa ẩn sau hiện tượng bên ngoài.',
      },
      {
        id: 'hsk6-h7-l2',
        audioHanzi: '严惩首恶、招抚渔民做领航员，此举真正做到了标本兼治！',
        pinyin: 'Yánchéng shǒu\'è, zhāofǔ yúmín zuò lǐnghángyuán, cǐjǔ zhēnzhèng zuòdào le biāoběn-jiānzhì!',
        question: 'Giải pháp 标本兼治 (trị cả ngọn lẫn gốc) của triều đình được thực thi thế nào?',
        options: [
          'Bắt giam toàn bộ cư dân ven biển',
          'Trừng trị nghiêm kẻ đầu sỏ (trị ngọn) đồng thời thu dụng ngư dân rành luồng lạch làm hoa tiêu biển (trị gốc sinh kế)',
          'Cấm tàu buôn ra vào cảng Quảng Châu',
        ],
        correctIndex: 1,
        explanation: '标本兼治 giải quyết song song hành vi vi phạm và căn nguyên kinh tế xã hội.',
      },
      {
        id: 'hsk6-h7-l3',
        audioHanzi: '这封信竟是胡红绒寄来的——西域绿洲突发瘟疫，她请求太医院驰援！',
        pinyin: 'Zhè fēng xìn jìng shì Hú Hóngróng jìlái de — Xīyù lǜzhōu tūfā wēnyì, tā qǐngqiú Tàiyīyuàn chíyuán!',
        question: 'Cuối Hồi 7 xuất hiện bức thư bất ngờ từ ai và vì việc gì?',
        options: [
          'Từ Hồ Hồng Nhung cầu cứu Thái y viện chi viện dập dịch sốt tại ốc đảo Tây Vực',
          'Từ tên cướp biển đòi tiền chuộc',
          'Từ một thương nhân quên nộp thuế',
        ],
        correctIndex: 0,
        explanation: 'Bức thư mở ra cuộc hội ngộ hóa giải hận thù tại ốc đảo Đôn Hoàng ở Hồi 8.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h7-s1',
        speaker: 'Mộ Dung Sương',
        context: 'Đứng mũi kỳ hạm gió biển điều động thủy sư phong tỏa vịnh cướp biển',
        hanzi: '大唐水师乘风破浪！只擒首恶，不伤无辜！',
        pinyin: 'Dàtáng shuǐshī chéngfēng-pòlàng! Zhǐ qín shǒu\'è, bùshāng wúgū!',
        vi: 'Thủy sư Đại Đường cưỡi gió rẽ sóng! Chỉ bắt kẻ đầu sỏ, không hại người vô tội!',
        toneFocus: 'Bật hơi rõ 乘 (chéng) và 破 (pò).',
      },
      {
        id: 'hsk6-h7-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Thẩm vấn ngư dân bị ép trên boong tàu, nhìn thấu nguyên nhân gốc rễ',
        hanzi: '表面上看是海盗肆虐，实质上是渔民失去生计、被逼无奈！',
        pinyin: 'Biǎomiàn shàng kàn shì hǎidào sìnüè, shízhì shàng shì yúmín shīqù shēngjì, bèibī-wúnài!',
        vi: 'Nhìn bề ngoài là hải tặc hoành hành, nhưng thực chất là ngư dân mất kế sinh nhai bị ép vào đường cùng!',
        toneFocus: 'Nhấn đối lập giữa 表面上 và 实质上.',
      },
      {
        id: 'hsk6-h7-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đứng cạnh ngọn hải đăng đá rực sáng giữa biển đêm Quảng Châu',
        hanzi: '灯塔长明，海波澄澈，从此商船再无后顾之忧！',
        pinyin: 'Dēngtǎ chángmíng, hǎibō chéngchè, cóngcǐ shāngchuán zàiwú hòugù-zhīyōu!',
        vi: 'Hải đăng sáng mãi, sóng biển trong xanh, từ nay thương thuyền không còn nỗi lo phía sau nữa!',
        toneFocus: 'Đọc rõ cụm 澄澈 (chéngchè) và 后顾之忧.',
      },
    ],
    reading: {
      title: 'Bình Định Hải Đạo & Bức Thư Nơi Biển Cát',
      hanziPassage:
        '广州商港百舸争流，唯有外海盗匪屡屡劫掠引起商帮不安。慕容霜率领旗舰趁夜包抄封闭海湾，以免夜长梦多，且严令军士秋毫无犯、只擒顽固首恶。审讯揭示：表面上看似凶悍的劫船团伙，实质上大半是被飓风摧毁渔船后走投无路的胁从渔民。苏明月遂与天子制定标本兼治之策：由市舶司招安渔民担任熟悉暗礁的领航员，并筑起灯塔保障航道安宁。海疆刚平，一封求救急信竟从昔日对手胡红绒手下快马传到。',
      pinyinPassage:
        'Guǎngzhōu shānggǎng bǎigě-zhēngliú, wéiyǒu wàihǎi dàofěi lǚlǚ jiélüè yǐnqǐ shāngbāng bù\'ān. Mùróng Shuāng shuàilǐng qíjiàn chènyè bāochāo fēngbì hǎiwān, yǐmiǎn yècháng-mèngduō, qiě yánlìng jūnshì qiūháo-wúfàn, zhǐ qín wángù shǒu\'è. Shěnxùn jiēshì: biǎomiàn shàng kànsì xiōnghàn de jiéchuán tuánhuǒ, shízhì shàng dàbàn shì bèi jùfēng cuīhuǐ yúchuán hòu zǒutóuwúlù de xiécóng yúmín. Sū Míngyuè suí yǔ tiānzǐ zhìdìng biāoběn-jiānzhì zhī cè: yóu Shìbósī zhāo\'ān yúmín dānrèn shúxī ànjiāo de lǐnghángyuán, bìng zhùqǐ dēngtǎ bǎozhàng hángdào ānníng. Hǎijiāng gāng píng, yì fēng qiújiù jíxìn jìng cóng xīrì duìshǒu Hú Hóngróng shǒuxià kuàimǎ chuándào.',
      viTranslation:
        'Thương cảng Quảng Châu trăm thuyền đua sóng, chỉ có giặc biển ngoài khơi hay cướp bóc gây bất an cho các thương bang. Mộ Dung Sương dẫn kỳ hạm thừa lúc đêm tối đánh bọc hậu phong tỏa vịnh biển để tránh đêm dài lắm mộng, lại nghiêm lệnh quân sĩ không xâm phạm dân lành, chỉ bắt kẻ cầm đầu ngoan cố. Quá trình thẩm vấn hé lộ: bề ngoài trông như băng cướp hung hãn, thực chất hơn nửa là ngư dân bị bão đánh vỡ thuyền nên cùng đường bị ép buộc theo. Tô Minh Nguyệt liền cùng Thiên tử đặt ra sách lược trị cả ngọn lẫn gốc: giao Thị Bạc Ty chiêu an ngư dân rành đá ngầm làm hoa tiêu dẫn tàu, đồng thời xây hải đăng giữ cho hải lộ bình yên. Biển Nam vừa lặng sóng, một bức thư cầu cứu khẩn cấp lại từ chỗ đối thủ năm xưa Hồ Hồng Nhung phi ngựa chuyển tới.',
      questions: [
        {
          id: 'hsk6-h7-r1',
          prompt: 'Vì sao các ngư dân rành đá ngầm lại là nhân sự lý tưởng cho vai trò 领航员?',
          options: [
            'Vì họ nắm rõ luồng lạch và đá ngầm như lòng bàn tay (了如指掌), lại giúp họ có nghề lương thiện nuôi gia đình',
            'Vì họ không cần nhận thù lao',
            'Vì họ biết phép bay qua bão',
          ],
          correctIndex: 0,
          explanation: 'Chuyển hóa điểm mạnh địa phương của ngư dân thành công việc chính quy bền vững.',
        },
        {
          id: 'hsk6-h7-r2',
          prompt: 'Thành ngữ nào mô tả kỷ luật thép của thủy sư khi tiến vào làng chài?',
          options: ['夜长梦多', '秋毫无犯', '百舸争流'],
          correctIndex: 1,
          explanation: '秋毫无犯 = không đụng chạm dù chỉ một sợi lông tơ của dân lành.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h7-w1',
        promptVi: 'Sắp xếp câu bóc tách bản chất 表面上…实质上…: "Nhìn bề ngoài là hải tặc hoành hành, thực chất là ngư dân mất kế sinh nhai."',
        targetHanzi: '表面上是海盗肆虐，实质上是渔民失去生计。',
        pinyin: 'Biǎomiàn shàng shì hǎidào sìnüè, shízhì shàng shì yúmín shīqù shēngjì.',
        tokens: ['表面上是', '海盗肆虐，', '实质上是', '渔民失去生计。'],
        focusChars: ['实', '质', '澄'],
      },
      {
        id: 'hsk6-h7-w2',
        promptVi: 'Sắp xếp câu với 标本兼治: "Trừng trị kẻ cầm đầu và chiêu an ngư dân làm hoa tiêu mới thực sự trị cả ngọn lẫn gốc."',
        targetHanzi: '严惩首恶并招安渔民做领航员，方为标本兼治。',
        pinyin: 'Yánchéng shǒu\'è bìng zhāo\'ān yúmín zuò lǐnghángyuán, fāngwéi biāoběn-jiānzhì.',
        tokens: ['严惩首恶', '并招安渔民', '做领航员，', '方为标本兼治。'],
        focusChars: ['标', '威', '安'],
      },
    ],
  },

  8: {
    hoi: 8,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 8: Y Tâm Vượt Biên Giới (纵然…仍… · 不计前嫌 · 宽容/纵容)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 8: cấu trúc nhượng bộ 纵然…仍…, tinh thần bao dung 冰释前嫌 và phân biệt 宽容 (khoan dung) với 纵容 (dung túng).',
    listening: [
      {
        id: 'hsk6-h8-l1',
        audioHanzi: '纵然昔日有所纠葛，大灾当前人命关天，大唐必当不计前嫌、全力驰援！',
        pinyin: 'Zòngrán xīrì yǒusuǒ jiūgé, dàzāi dāngqián rénmìng-guāntiān, Dàtáng bìdāng bújì-qiánxián, quánlì chíyuán!',
        question: 'Lý Triêu Tu dùng từ 纵然 để khẳng định nguyên tắc hành xử nào?',
        options: [
          'Nếu từng có mâu thuẫn thì không bao giờ giúp đỡ',
          'Dẫu quá khứ từng có ân oán, trước sinh mạng nhân dân vẫn gác bỏ hiềm khích chi viện hết mình',
          'Chờ người khác xin lỗi ba tháng rồi mới xuất phát',
        ],
        correctIndex: 1,
        explanation: '纵然 (dẫu cho) đi với 必当 / 仍 tạo mệnh đề nhượng bộ nhân văn sâu sắc.',
      },
      {
        id: 'hsk6-h8-l2',
        audioHanzi: '宽容真心悔改并救人赎罪者，绝不等于纵容往昔恶行重演。',
        pinyin: 'Kuānróng zhēnxīn huǐgǎi bìng jiùrén shúzuì zhě, juébù děngyú zòngróng wǎngxī èxíng chóngyǎn.',
        question: 'Điểm khác nhau cốt lõi giữa cặp cận nghĩa 宽容 và 纵容 là gì?',
        options: [
          '宽容 mang nghĩa tích cực (bao dung có nguyên tắc với người biết sửa sai); 纵容 mang nghĩa xấu (dung túng làm hư cho cái sai tiếp diễn)',
          'Cả hai đều có nghĩa là trừng phạt nặng nề',
          '纵容 dùng để khen ngợi lòng nhân ái',
        ],
        correctIndex: 0,
        explanation: 'Đây là cặp cận nghĩa kinh điển trong đề thi HSK 6 đọc hiểu & điền từ.',
      },
      {
        id: 'hsk6-h8-l3',
        audioHanzi: '往事如沙随风去，冰释前嫌之后，愿你在绿洲守护更多平安！',
        pinyin: 'Wǎngshì rúshā suífēng qù, bīngshì-qiánxián zhīhòu, yuàn nǐ zài lǜzhōu shǒuhù gèngduō píng\'ān!',
        question: 'Lời nhắn của Bùi Chiêu Ly bên hồ Nguyệt Nha Tuyền thể hiện điều gì?',
        options: [
          'Sự hòa giải thanh thản, khép lại hoàn toàn ân oán nhiều thiên với Hồ Hồng Nhung',
          'Yêu cầu Hồ Hồng Nhung rời bỏ ốc đảo ngay lập tức',
          'Từ chối lập trạm y tế hữu nghị',
        ],
        correctIndex: 0,
        explanation: '冰释前嫌 (băng tan hết hiềm khích cũ) đánh dấu cái kết nhân văn trọn vẹn cho nhân vật đối trọng.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h8-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Lập tức điều đoàn ngự y lên đường tới Đôn Hoàng ngay khi nhận thư cầu cứu',
        hanzi: '纵然昔日有所纠葛，大灾当前，必当不计前嫌全力驰援！',
        pinyin: 'Zòngrán xīrì yǒusuǒ jiūgé, dàzāi dāngqián, bìdāng bújì-qiánxián quánlì chíyuán!',
        vi: 'Dẫu năm xưa có nhiều ân oán, nhưng trước đại nạn ắt gác bỏ hiềm khích dốc sức chi viện!',
        toneFocus: 'Nhấn mạnh giọng nhân ái ở 不计前嫌 (bújì-qiánxián).',
      },
      {
        id: 'hsk6-h8-s2',
        speaker: 'Diệp Thanh Dao',
        context: 'Cùng Hồ Hồng Nhung và Ngụy Hồng Linh dập tắt ổ dịch sốt sa mạc',
        hanzi: '医者之心不分疆界，齐心救治很快就能控制疫情！',
        pinyin: 'Yīzhě zhī xīn bùfēn jiāngjiè, qíxīn jiùzhì hěnkuài jiù néng kòngzhì yìqíng!',
        vi: 'Tấm lòng thầy thuốc không phân biên giới, đồng tâm cứu chữa trận dịch này sẽ sớm khống chế!',
        toneFocus: 'Đọc rõ cặp thanh 1-4 ở 疆界 (jiāngjiè) và 疫情 (yìqíng).',
      },
      {
        id: 'hsk6-h8-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Trong ánh trăng bạc hồ Nguyệt Nha Tuyền hóa giải mọi ân oán cũ',
        hanzi: '往事如沙随风去，冰释前嫌之后愿你守护更多平安！',
        pinyin: 'Wǎngshì rúshā suífēng qù, bīngshì-qiánxián zhīhòu yuàn nǐ shǒuhù gèngduō píng\'ān!',
        vi: 'Chuyện cũ như cát bay theo gió, sau khi hóa giải hiềm khích, chúc nàng giữ gìn thêm nhiều bình an!',
        toneFocus: 'Ngữ điệu ấm áp, nhẹ nhàng ở 冰释前嫌 (bīngshì-qiánxián).',
      },
    ],
    reading: {
      title: 'Ánh Trăng Hồ Nguyệt Nha Tuyền & Lòng Nhân Không Biên Giới',
      hanziPassage:
        '收到急信后，李朝修不计前嫌，命叶青瑶与魏红灵率御医队日夜兼程万里驰援敦煌。绿洲棚屋内，昔日工于心计的胡红绒早已脱去紫衣换上朴素青布素衣，正彻夜照料染疫孩童。在拯救生灵面前，两人化干戈为玉帛、默契配合阻断疫情，令本地居民深为感佩。月牙泉银色月光下，裴昭璃赞许胡红绒真诚救赎与蜕变——宽容从来不是纵容，而是对向善之心的大度接纳。随着丝路常驻医疗站挂牌，三十六国深受感召提议共签和约。',
      pinyinPassage:
        'Shōudào jíxìn hòu, Lǐ Zhāoxiū bújì-qiánxián, mìng Yè Qīngyáo yǔ Wèi Hónglíng shuài yùyīduì rìyè-jiānchéng wànlǐ chíyuán Dūnhuáng. Lǜzhōu péngwū nèi, xīrì gōngyú xīnjì de Hú Hóngróng zǎoyǐ tuōqù zǐyī huànshàng pǔsù qīngbù sùyī, zhèng chèyè zhàoliào rǎnyì háitóng. Zài zhěngjiù shēnglíng miànqián, liǎngrén huàgāngē-wéiyùbó, mòqì pèihé zǔduàn yìqíng, lìng běndì jūmín shēnwéi gǎnpèi. Yuèyáquán yínsè yuèguāng xià, Péi Zhāolí zànxǔ Hú Hóngróng zhēnchéng jiùshú yǔ tuìbiàn — kuānróng cónglái búshì zòngróng, érshì duì xiàngshàn zhī xīn de dàdù jiēnà. Suízhe sīlù chángzhù yīliáozhàn guàpái, sānshíliù guó shēnshòu gǎnzhào tíyì gòngqiān héyuē.',
      viTranslation:
        'Sau khi nhận thư khẩn, Lý Triêu Tu không chấp nhặt thù cũ, sai Diệp Thanh Dao cùng Ngụy Hồng Linh dẫn đội ngự y đi ngày đêm vượt vạn dặm chi viện Đôn Hoàng. Trong lều tranh ốc đảo, Hồ Hồng Nhung mưu mô năm xưa nay đã cởi bỏ gấm tía khoác bộ áo vải thô mộc mạc, đang thức trắng chăm sóc trẻ nhỏ nhiễm bệnh. Trước sinh mạng muôn dân, hai người biến can qua thành ngọc lụa, phối hợp ăn ý chặn đứng dịch bệnh khiến cư dân địa phương vô cùng cảm phục. Dưới ánh trăng bạc hồ Nguyệt Nha Tuyền, Bùi Chiêu Ly ghi nhận sự cứu rỗi và lột xác chân thành của Hồ Hồng Nhung — khoan dung chưa bao giờ là dung túng, mà là sự rộng lượng đón nhận tấm lòng hướng thiện. Khi trạm y tế thường trực trên Con đường Tơ lụa được treo biển, 36 quốc gia xúc động cảm hóa cùng đề nghị ký hiệp ước hòa bình.',
      questions: [
        {
          id: 'hsk6-h8-r1',
          prompt: 'Chi tiết trang phục nào cho thấy sự lột xác nội tâm (蜕变) của Hồ Hồng Nhung?',
          options: [
            'Mặc lại bộ gấm tía kiêu ngạo hơn xưa',
            'Cởi bỏ y phục xa hoa, khoác bộ áo vải thô mộc mạc (素衣) ngày đêm cứu người ở ốc đảo',
            'Đeo đầy ngọc ngà châu báu đi dự tiệc',
          ],
          correctIndex: 1,
          explanation: '脱去紫衣换上朴素青布素衣 là dấu ấn trực quan của quá trình 救赎 & 蜕变.',
        },
        {
          id: 'hsk6-h8-r2',
          prompt: 'Từ nhân sự y tế khẩn cấp, đoàn đã để lại di sản lâu dài gì tại Đôn Hoàng?',
          options: [
            'Lập Trạm Y Tế Thường Trực Hữu Nghị phục vụ lâu dài lữ khách Tơ lụa',
            'Đóng cửa lối đi qua sa mạc',
            'Mang hết thuốc về kinh thành',
          ],
          correctIndex: 0,
          explanation: '设立大唐西域医疗常驻站 giúp thương đoàn vĩnh viễn được chăm sóc an toàn.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h8-w1',
        promptVi: 'Sắp xếp câu với 纵然…仍…: "Dẫu năm xưa từng có ân oán, trước đại nạn ta vẫn không chấp nhặt thù cũ dốc sức chi viện."',
        targetHanzi: '纵然昔日有所纠葛，大灾前仍须不计前嫌全力驰援。',
        pinyin: 'Zòngrán xīrì yǒusuǒ jiūgé, dàzāi qián réngxū bújì-qiánxián quánlì chíyuán.',
        tokens: ['纵然昔日', '有所纠葛，', '大灾前仍须', '不计前嫌', '全力驰援。'],
        focusChars: ['纵', '嫌', '救'],
      },
      {
        id: 'hsk6-h8-w2',
        promptVi: 'Sắp xếp câu cận nghĩa 宽容 / 纵容: "Khoan dung với người biết hối cải tuyệt đối không phải dung túng cho lỗi lầm."',
        targetHanzi: '宽容真心悔改者，绝非纵容昔日恶行。',
        pinyin: 'Kuānróng zhēnxīn huǐgǎi zhě, juéfēi zòngróng xīrì èxíng.',
        tokens: ['宽容', '真心悔改者，', '绝非纵容', '昔日恶行。'],
        focusChars: ['宽', '蜕', '仁'],
      },
    ],
  },

  9: {
    hoi: 9,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 9: Hiệp Ước Hòa Bình Vạn Quốc (秉承 · 致力于 · 休戚与共 · 和而不同)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 9: ngôn ngữ văn kiện ngoại giao cấp cao 秉承…原则, 致力于, 休戚与共, 求同存异 và 和而不同.',
    listening: [
      {
        id: 'hsk6-h9-l1',
        audioHanzi: '各方秉承平等互信原则，致力于共同守护这条繁荣与和平之路！',
        pinyin: 'Gèfāng bǐngchéng píngděng hùxìn yuánzé, zhìlìyú gòngtóng shǒuhù zhè tiáo fánróng yǔ hépíng zhī lù!',
        question: 'Cặp động từ ngoại giao trang trọng nào kết nối "nguyên tắc bình đẳng" với "mục tiêu bảo vệ hòa bình"?',
        options: [
          '秉承……原则 (giữ vững nguyên tắc) và 致力于…… (dốc sức cống hiến cho)',
          '拒绝…… và 离开……',
          '假如…… và 虽然……',
        ],
        correctIndex: 0,
        explanation: 'Đây là cặp cấu trúc vàng trong diễn văn, thông cáo báo chí và hiệp ước chuẩn HSK 6.',
      },
      {
        id: 'hsk6-h9-l2',
        audioHanzi: '国无大小皆以礼相待，唯有求同存异、和而不同，方能长治久安！',
        pinyin: 'Guó wú dàxiǎo jiē yǐlǐ-xiāngdài, wéiyǒu qiútóng-cúnyì, hé\'ér-bùtóng, fāngnéng chángzhì-jiǔ\'ān!',
        question: 'Triết lý 和而不同 trong tuyên ngôn tại Điện Lân Đức khẳng định điều gì?',
        options: [
          'Mọi nước phải từ bỏ hoàn toàn phong tục riêng để giống hệt nhau',
          'Hòa hợp thân ái nhưng vẫn tôn trọng bản sắc văn hóa riêng biệt của từng quốc gia',
          'Nước lớn có quyền áp đặt luật lệ lên nước nhỏ',
        ],
        correctIndex: 1,
        explanation: '求同存异 (tìm điểm chung gác khác biệt) đi đôi với 和而不同 (hòa hợp mà không đồng hóa).',
      },
      {
        id: 'hsk6-h9-l3',
        audioHanzi: '四海休戚与共，愿今日之欢歌化作世代相传的和平佳话！',
        pinyin: 'Sìhǎi xiūqī-yǔgòng, yuàn jīnrì zhī huāngē huàzuò shìdài-xiāngchuán de hépíng jiāhuà!',
        question: 'Thành ngữ 休戚与共 diễn tả mối liên kết nào giữa các quốc gia Tơ lụa?',
        options: [
          'Đèn nhà ai nấy rạng không liên quan nhau',
          'Cùng chia sẻ vinh nhục, họa phúc và vận mệnh gắn bó chặt chẽ',
          'Cạnh tranh gay gắt triệt tiêu lẫn nhau',
        ],
        correctIndex: 1,
        explanation: '休 = vui mừng/lợi ích; 戚 = lo âu/hoạn nạn -> 休戚与共 = gắn bó chung vận mệnh.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h9-s1',
        speaker: 'Lý Triêu Tu',
        context: 'Phát biểu khai mạc Thượng đỉnh Vạn Quốc quanh bàn tròn gỗ đàn hương',
        hanzi: '国无大小皆以礼相待；唯有和而不同方能长治久安！',
        pinyin: 'Guó wú dàxiǎo jiē yǐlǐ-xiāngdài; wéiyǒu hé\'ér-bùtóng fāngnéng chángzhì-jiǔ\'ān!',
        vi: 'Nước không phân lớn nhỏ đều lấy lễ đối đãi; chỉ khi hòa mà không đồng nhất mới thái bình dài lâu!',
        toneFocus: 'Đọc rõ ràng dõng dạc 和而不同 (hé\'ér-bùtóng).',
      },
      {
        id: 'hsk6-h9-s2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đọc bản Tuyên ngôn Bốn Trụ Cột Hữu Nghị tại Điện Lân Đức',
        hanzi: '各方秉承平等互信原则，致力于守护丝路繁荣与和平！',
        pinyin: 'Gèfāng bǐngchéng píngděng hùxìn yuánzé, zhìlìyú shǒuhù sīlù fánróng yǔ hépíng!',
        vi: 'Các bên giữ vững nguyên tắc bình đẳng tin cậy, dốc sức bảo vệ phồn vinh và hòa bình trên Con đường Tơ lụa!',
        toneFocus: 'Nhấn mạnh 秉承 (bǐngchéng) và 致力于 (zhìlìyú).',
      },
      {
        id: 'hsk6-h9-s3',
        speaker: 'Thẩm Thanh Loan',
        context: 'Chứng giám 36 quốc gia đóng ấn tín lên cuộn lụa hoàng kim',
        hanzi: '三十六国印信齐聚一卷，今日之约必将永载史册！',
        pinyin: 'Sānshíliù guó yìnxìn qíjù yíjuàn, jīnrì zhī yuē bìjiāng yǒngzǎi-shǐcè!',
        vi: 'Ấn tín ba mươi sáu nước hội tụ trong một cuộn, minh ước hôm nay ắt sẽ lưu danh sử sách muôn đời!',
        toneFocus: 'Ngắt mạch hào hùng ở 永载史册 (yǒngzǎi-shǐcè).',
      },
    ],
    reading: {
      title: 'Bản Minh Ước Trên Cuộn Lụa Hoàng Kim',
      hanziPassage:
        '麟德殿峰会桌案呈圆形摆放，意在彻底彰显不分强弱的平等主权尊严。三十六国特使秉承相互尊重原则，反复推敲五种文字译本以消除措辞歧义，最终庄严缔结《万国和约》。条约确立止息兵戈、公正互市、学术共研与灾害互助四大支柱，承诺彼此以礼相待、绝不背信弃义，致力于构建休戚与共的丝路和平格局。夜晚众人手植常青树于御园，随即开启十年《开元大典》典章之编纂。',
      pinyinPassage:
        'Líndépiàn fēnghuì zhuō\'àn chéng yuánxíng bǎifàng, yìzài chèdǐ zhāngxiǎn bùfēn qiángruò de píngděng zhǔquán zūnyán. Sānshíliù guó tèshǐ bǐngchéng xiānghù zūnzhòng yuánzé, fǎnfù tuīqiāo wǔzhǒng wénzì yìběn yǐ xiāochú cuòcí qíyì, zuìzhōng zhuāngyán dìjié "Wànguó Héyuē". Tiáoyuē quèlì zhǐxī bīnggē, gōngzhèng hùshì, xuéshù gòngyán yǔ zāihài hùzhù sì dà zhīzhù, chéngnuò bǐcǐ yǐlǐ-xiāngdài, juébù bèixìn-qìyì, zhìlìyú gòujiàn xiūqī-yǔgòng de sīlù hépíng géjú. Yèwǎn zhòngrén shǒuzhí chángqīngshù yú yùyuán, suíjí kāiqǐ shínián "Kāiyuán Dàdiǎn" diǎnzhāng zhī biānzuǎn.',
      viTranslation:
        'Bàn hội nghị tại Điện Lân Đức được đặt theo hình tròn nhằm thể hiện trọn vẹn phẩm giá chủ quyền bình đẳng không phân mạnh yếu. Đặc sứ 36 quốc gia giữ vững nguyên tắc tôn trọng lẫn nhau, cân nhắc kỹ lưỡng bản dịch năm thứ chữ để xóa bỏ mọi mơ hồ trong câu chữ, cuối cùng trang nghiêm ký kết "Hiệp ước Hòa bình Vạn Quốc". Hiệp ước xác lập bốn trụ cột: dứt bỏ binh đao, thông thương công bằng, đồng nghiên cứu học thuật và tương trợ thiên tai; cam kết lấy lễ đối đãi, tuyệt không bội tín, dốc sức kiến tạo cục diện hòa bình chung vận mệnh trên Con đường Tơ lụa. Đêm đó mọi người tự tay trồng hàng cây xanh mãi trong ngự uyển rồi bắt tay biên soạn bộ điển chế 10 năm "Khai Nguyên Đại Điển".',
      questions: [
        {
          id: 'hsk6-h9-r1',
          prompt: 'Chi tiết sắp xếp bàn tròn trong Điện Lân Đức mang ý nghĩa biểu tượng gì?',
          options: [
            'Để tiết kiệm chỗ ngồi',
            'Khẳng định vị thế bình đẳng chủ quyền và tôn nghiêm ngang hàng giữa các quốc gia bất kể lớn nhỏ',
            'Để chia phe mạnh yếu rõ rệt',
          ],
          correctIndex: 1,
          explanation: '意在彻底彰显不分强弱的平等主权尊严.',
        },
        {
          id: 'hsk6-h9-r2',
          prompt: 'Vì sao ban soạn thảo phải đối chiếu kỹ cả 5 văn tự cổ khi viết văn kiện?',
          options: [
            'Để loại bỏ mọi sự mơ hồ câu chữ (消除措辞歧义), tránh hiểu nhầm khi thi hành lâu dài',
            'Vì thiếu giấy viết chữ Hán',
            'Để kéo dài lễ hội thêm nửa năm',
          ],
          correctIndex: 0,
          explanation: '反复推敲五种文字译本以消除措辞歧义.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h9-w1',
        promptVi: 'Sắp xếp câu văn kiện ngoại giao 秉承…致力于…: "Các bên giữ vững nguyên tắc bình đẳng, dốc sức xây dựng Con đường Tơ lụa hòa bình bền vững."',
        targetHanzi: '各方秉承平等原则，致力于构建永续和平丝路。',
        pinyin: 'Gèfāng bǐngchéng píngděng yuánzé, zhìlìyú gòujiàn yǒngxù hépíng sīlù.',
        tokens: ['各方秉承', '平等原则，', '致力于构建', '永续和平丝路。'],
        focusChars: ['秉', '致', '缔'],
      },
      {
        id: 'hsk6-h9-w2',
        promptVi: 'Sắp xếp câu với 和而不同 / 休戚与共: "Chỉ khi hòa mà không đồng nhất, bốn biển gắn bó chung vận mệnh mới thái bình dài lâu."',
        targetHanzi: '唯有和而不同、休戚与共，天下方能长治久安。',
        pinyin: 'Wéiyǒu hé\'ér-bùtóng, xiūqī-yǔgòng, tiānxià fāngnéng chángzhì-jiǔ\'ān.',
        tokens: ['唯有', '和而不同、', '休戚与共，', '天下方能', '长治久安。'],
        focusChars: ['尊', '戚', '典'],
      },
    ],
  },

  10: {
    hoi: 10,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 10: Khai Nguyên Đại Điển & Kế Thừa (薪火相传 · 潜移默化 · 铭记/缅怀)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 10: thành ngữ 薪火相传 / 潜移默化 / 蔚然成风, giữ trọn 初心 và phân biệt 铭记 vs 缅怀.',
    listening: [
      {
        id: 'hsk6-h10-l1',
        audioHanzi: '晚辈定当铭记陛下与皇后教诲，不负厚望，让大唐文脉绵延不绝！',
        pinyin: 'Wǎnbèi dìngdāng míngjì Bìxià yǔ Huánghòu jiàohuì, búfù hòuwàng, ràng Dàtáng wénmài miányán-bùjué!',
        question: 'Trong lời thề của Lâm An Nhược, động từ 铭记 mang sắc thái khác gì với 缅怀?',
        options: [
          '铭记 là khắc sâu ghi nhớ lời dạy/công đức để hành động tiếp nối; 缅怀 là tưởng nhớ hoài niệm về quá khứ hoặc người đã khuất',
          '铭记 nghĩa là quên ngay lập tức',
          'Cả hai đều có nghĩa là viết nháp vội vàng',
        ],
        correctIndex: 0,
        explanation: '铭记 thường đi với 教诲 / 历史 / 初心; 缅怀 thường đi với 先烈 / 往昔岁月.',
      },
      {
        id: 'hsk6-h10-l2',
        audioHanzi: '无论站得多高，都不应忘记当年初到长安西门时的那份初心！',
        pinyin: 'Wúlùn zhàn de duō gāo, dōu bùyīng wàngjì dāngnián chūdào Cháng\'ān Xīmén shí de nà fèn chūxīn!',
        question: 'Lý Triêu Tu nhìn kỷ vật Hồi 1 (nửa ngọc bội & cây bút lông đầu tiên) để nhắc nhở điều gì?',
        options: [
          'Giữ nguyên tấm lòng trong sáng thuở ban đầu (初心) dẫu đứng ở ngôi vị cao nhất',
          'Quên hết chuyện xưa ở quán trà',
          'Bán đấu giá bộ ngọc bội',
        ],
        correctIndex: 0,
        explanation: '不忘初心 là thông điệp triết lý xuyên suốt giai đoạn kết HSK 6.',
      },
      {
        id: 'hsk6-h10-l3',
        audioHanzi: '如今读书明理在长安蔚然成风，潜移默化地涵养了整代青年！',
        pinyin: 'Rújīn dúshū mínglǐ zài Cháng\'ān wèirán-chéngfēng, qiányí-mòhuà de hányǎng le zhěngdài qīngnián!',
        question: 'Hai thành ngữ 蔚然成风 và 潜移默化 mô tả thành quả giáo dục nào của Trường An?',
        options: [
          'Hiếu học lan thành phong trào rộng khắp và thấm nhuần âm thầm sâu sắc vào nếp sống thế hệ trẻ',
          'Chỉ quan lại cao cấp mới được mượn sách',
          'Trẻ em bỏ học hết đi buôn',
        ],
        correctIndex: 0,
        explanation: '蔚然成风 (thành nếp tốt phổ biến) + 潜移默化 (tác động âm thầm bền bỉ).',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h10-s1',
        speaker: 'Lâm An Nhược',
        context: 'Đại diện thế hệ trẻ nhận ấn truyền thừa trước Quốc Tử Giám',
        hanzi: '晚辈定当铭记前辈教诲，薪火相传，让文脉绵延不绝！',
        pinyin: 'Wǎnbèi dìngdāng míngjì qiánbèi jiàohuì, xīnhuǒ-xiāngchuán, ràng wénmài miányán-bùjué!',
        vi: 'Hậu bối nhất định khắc ghi lời dạy của tiền bối, truyền lửa nối đời để mạch văn hóa nối dài bất tận!',
        toneFocus: 'Đọc rõ ràng khí phách 薪火相传 (xīnhuǒ-xiāngchuán).',
      },
      {
        id: 'hsk6-h10-s2',
        speaker: 'Lý Triêu Tu',
        context: 'Ngắm cây bút lông tre Hồi 1 và Song Ngọc Mây Rồng trong Ngự thư phòng',
        hanzi: '无论站得多高，都不应忘记当年西门初遇的那份初心！',
        pinyin: 'Wúlùn zhàn de duō gāo, dōu bùyīng wàngjì dāngnián Xīmén chūyù de nà fèn chūxīn!',
        vi: 'Dù đứng ở vị trí cao đến đâu cũng không bao giờ quên tấm lòng thuở ban đầu ngày mới gặp ở Cổng Tây!',
        toneFocus: 'Nhấn dịu nhẹ nhưng kiên định ở 初心 (chūxīn).',
      },
      {
        id: 'hsk6-h10-s3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Hưởng ứng lời mời mặc thường phục vi hành về quán trà cũ',
        hanzi: '好主意！明天换上便服，再去西门老茶馆喝一壶早茶吧！',
        pinyin: 'Hǎo zhǔyi! Míngtiān huànshàng biànfú, zài qù Xīmén lǎocháguǎn hē yì hú zǎochá ba!',
        vi: 'Ý hay lắm! Ngày mai mặc thường phục, quay lại quán trà cũ Cửa Tây uống một ấm trà sớm nhé!',
        toneFocus: 'Ngữ điệu tươi vui, gần gũi đời thường.',
      },
    ],
    reading: {
      title: 'Bộ Đại Điển Sáu Mươi Quyển & Ngọn Lửa Truyền Đời',
      hanziPassage:
        '六十卷《开元大典》付梓之际，白发翰林楷模林文荀欣言此生无憾。紧接着在朝气蓬勃的国子监，林安若、林俊明与林秀英正式接过重任——寒门才俊与世家弟子通过公平考核脱颖而出，逐步独当一面、青出于蓝。重教尚礼之风如春雨润物无声般潜移默化，令读书学汉在长安百坊蔚然成风。次日清晨，李朝修与五位红颜脱下朝服换回便服信物，乘微凉秋风重返十年前一切缘起的长安西门故地。',
      pinyinPassage:
        'Liùshí juàn "Kāiyuán Dàdiǎn" fùzǐ zhī jì, báifà Hànlín kǎimó Lín Wénxún xīnyán cǐshēng wúhàn. Jǐnjiēzhe zài zhāoqì-péngbó de Guózǐjiàn, Lín Ānruò, Lín Jùnmíng yǔ Lín Xiùyīng zhèngshì jiēguò zhòngrèn — hánmén cáijùn yǔ shìjiā dìzǐ tōngguò gōngpíng kǎohé tuōyǐng-érchū, zhúbù dúdāng-yímiàn, qīngchū-yúlán. Chóngjiào shànglǐ zhī fēng rú chūnyǔ rùnwù-wúshēng bān qiányí-mòhuà, lìng dúshū xué Hàn zài Cháng\'ān bǎifāng wèirán-chéngfēng. Cìrì qīngchén, Lǐ Zhāoxiū yǔ wǔ wèi hóngyán tuōxià cháofú huànhuí biànfú xìnwù, chéng wēiliáng qiūfēng chóngfǎn shínián qián yíqiè yuánqǐ de Cháng\'ān Xīmén gùdì.',
      viTranslation:
        'Khi sáu mươi quyển "Khai Nguyên Đại Điển" chính thức khắc in hoàn tất, tấm gương Hàn Lâm tóc bạc Lâm Văn Tuân mãn nguyện nói đời này không còn gì hối tiếc. Liền đó tại Quốc Tử Giám tràn đầy sức sống thanh xuân, Lâm An Nhược, Lâm Tuấn Minh và Lâm Tú Anh chính thức tiếp nhận trọng trách — tuấn kiệt nhà nghèo lẫn con em thế gia đều qua thi cử công bằng vượt trội vươn lên, từng bước gánh vác một phương, trò giỏi hơn thầy. Nếp sống trọng học chuộng lễ như mưa xuân thấm âm thầm vào đất, giúp phong trào đọc sách học chữ Hán lan rộng khắp trăm phường Trường An. Sáng hôm sau, Lý Triêu Tu cùng ngũ mỹ nhân cởi triều phục mặc lại thường phục kỷ niệm năm xưa, xuôi theo gió thu dịu mát quay về chốn cũ Cổng Tây — nơi khởi nguồn mọi câu chuyện mười năm trước.',
      questions: [
        {
          id: 'hsk6-h10-r1',
          prompt: 'Động từ cổ điển 付梓 trong đoạn văn có nghĩa là gì?',
          options: [
            'Hoàn tất khắc ván gỗ in và chính thức xuất bản sách',
            'Đem sách đi đốt hủy',
            'Giấu sách vào hầm tối không cho ai đọc',
          ],
          correctIndex: 0,
          explanation: '梓 là gỗ cây tử dùng khắc ván in -> 付梓 là giao khắc bản in thành sách.',
        },
        {
          id: 'hsk6-h10-r2',
          prompt: 'Nhóm thanh niên thế hệ mới được trưởng thành qua cơ chế nào?',
          options: [
            'Nhờ người quen tiến cử không cần thi',
            'Qua thi cử công bằng thực học nên cả con em nhà nghèo (寒门才俊) đều vươn lên gánh vác trọng trách',
            'Chỉ nhận người biết cưỡi ngựa',
          ],
          correctIndex: 1,
          explanation: '寒门才俊通过公平考核脱颖而出，逐步独当一面.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h10-w1',
        promptVi: 'Sắp xếp câu truyền lửa nối đời 薪火相传: "Hậu bối khắc ghi lời dặn dò của tiền bối, để ngọn lửa văn hóa truyền đời bất tận."',
        targetHanzi: '晚辈铭记嘱托，让中华文脉薪火相传、绵延不绝。',
        pinyin: 'Wǎnbèi míngjì zhǔtuō, ràng Zhōnghuá wénmài xīnhuǒ-xiāngchuán, miányán-bùjué.',
        tokens: ['晚辈铭记嘱托，', '让中华文脉', '薪火相传、', '绵延不绝。'],
        focusChars: ['薪', '铭', '嘱'],
      },
      {
        id: 'hsk6-h10-w2',
        promptVi: 'Sắp xếp câu triết lý 初心: "Dù đứng ở đâu cũng không quên tấm lòng thuở ban đầu và mài giũa tiến bước."',
        targetHanzi: '无论身居何位，皆须铭记初心、砥砺前行。',
        pinyin: 'Wúlùn shēnjū héwèi, jiēxū míngjì chūxīn, dǐlì qiánxíng.',
        tokens: ['无论身居何位，', '皆须铭记', '初心、', '砥砺前行。'],
        focusChars: ['初', '默', '风'],
      },
    ],
  },

  11: {
    hoi: 11,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 11: Quán Trà Cửa Tây & Chén Trà Tri Âm (恍如昨日 · 历历在目 · 感慨/欣慰)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 11: thành ngữ văn học hoài niệm 恍如昨日, 历历在目, 莫逆之交 và cặp cận nghĩa 感慨 / 欣慰.',
    listening: [
      {
        id: 'hsk6-h11-l1',
        audioHanzi: '当年您在门口问“这是哪里”的情景，如今想起来还恍如昨日呢！',
        pinyin: 'Dāngnián nín zài ménkǒu wèn "Zhè shì nǎlǐ" de qíngjǐng, rújīn xiǎngqǐlái hái huǎngrú-zuórì ne!',
        question: 'Câu nói của Trương Phương Hà gợi nhắc trực tiếp đến chi tiết kinh điển nào của Hồi 1 HSK 1?',
        options: [
          'Ngày Lý Triêu Tu vừa xuyên không đứng trước cửa quán trà hỏi "Đây là đâu?"',
          'Ngày đánh trận ngoài biển Nam Hải',
          'Ngày duyệt quân trên núi tuyết',
        ],
        correctIndex: 0,
        explanation: '恍如昨日 (ngỡ như mới hôm qua) tạo cầu nối cảm xúc tuyệt đẹp về lại Hồi 1.',
      },
      {
        id: 'hsk6-h11-l2',
        audioHanzi: '看到边关无战事、百姓安然乐业，我这把长剑就算归鞘也倍感欣慰！',
        pinyin: 'Kàndào biānguān wú zhànshì, bǎixìng ānrán lèyè, wǒ zhè bǎ chángjiàn jiùsuàn guīqiào yě bèigǎn xīnwèi!',
        question: 'Điểm khác nhau giữa 欣慰 và 感慨 khi đặt trong lời Mộ Dung Sương là gì?',
        options: [
          '欣慰 nghiêng về niềm vui mãn nguyện an lòng khi thấy kết quả tốt đẹp; 感慨 là cảm xúc bùi ngùi sâu lắng trước dòng thời gian',
          '欣慰 nghĩa là buồn bã khóc lóc',
          '感慨 nghĩa là tức giận bỏ đi',
        ],
        correctIndex: 0,
        explanation: '倍感欣慰 = vô cùng mãn nguyện vui lòng; 感慨万千 = trăm mối cảm xúc dâng trào.',
      },
      {
        id: 'hsk6-h11-l3',
        audioHanzi: '当初撞掉公文卷、一句“对不起、没关系”结下的缘分，至今历历在目！',
        pinyin: 'Dāngchū zhuàngdiào gōngwénjuàn, yí jù "duìbuqǐ, méiguānxi" jiéxià de yuánfèn, zhìjīn lìlì-zàimù!',
        question: 'Thành ngữ 历历在目 trong lời Thẩm Thanh Loan diễn tả ký ức như thế nào?',
        options: [
          'Đã quên sạch hoàn toàn',
          'Hiện lên rõ ràng từng chi tiết như ngay trước mắt dù đã nhiều năm trôi qua',
          'Chỉ nhớ mang máng tên thành phố',
        ],
        correctIndex: 1,
        explanation: '历历 = rõ ràng rành rọt từng nét một.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h11-s1',
        speaker: 'Thẩm Thanh Loan',
        context: 'Cười tít mắt diễn lại cú va rơi cuộn công văn ngày đầu ở Cửa Tây',
        hanzi: '当初一句“对不起、没关系”结下的缘分，至今历历在目！',
        pinyin: 'Dāngchū yí jù "duìbuqǐ, méiguānxi" jiéxià de yuánfèn, zhìjīn lìlì-zàimù!',
        vi: 'Mối duyên từ câu "xin lỗi, không sao đâu" thuở ấy tới nay vẫn rõ mồn một như in!',
        toneFocus: 'Đọc thanh thoát nhịp 历历在目 (lìlì-zàimù thanh 4-4-4-4).',
      },
      {
        id: 'hsk6-h11-s2',
        speaker: 'Mộ Dung Sương',
        context: 'Đặt thanh trường kiếm bọc gấm bên cạnh chén trà hoa cúc thanh bình',
        hanzi: '看到边关无战事、百姓安然乐业，长剑归鞘也倍感欣慰！',
        pinyin: 'Kàndào biānguān wú zhànshì, bǎixìng ānrán lèyè, chángjiàn guīqiào yě bèigǎn xīnwèi!',
        vi: 'Thấy biên ải không chiến sự, bách tính an vui lạc nghiệp, trường kiếm tra vỏ cũng vô cùng mãn nguyện!',
        toneFocus: 'Giọng trầm ấm dịu dàng ở 安然 (ānrán) và 欣慰 (xīnwèi).',
      },
      {
        id: 'hsk6-h11-s3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Sóng đôi đứng cạnh Lý Triêu Tu trên cầu đá trong ráng chiều hoàng hôn',
        hanzi: '岁月虽流转，有这群莫逆之交围炉品茗，夫复何求！',
        pinyin: 'Suìyuè suī liúzhuǎn, yǒu zhèqún mònì-zhījiāo wéilú pǐnmíng, fūfù-héqiú!',
        vi: 'Năm tháng dẫu xoay vần, có nhóm bạn tri âm này ngồi bên lò thưởng trà, còn cầu mong gì hơn nữa!',
        toneFocus: 'Đọc rõ thành ngữ 莫逆之交 (mònì-zhījiāo).',
      },
    ],
    reading: {
      title: 'Ấm Trà Sớm Nơi Quán Cũ & Tình Tri Âm Muôn Thuở',
      hanziPassage:
        '踏进张芳河修葺一新的西门老茶楼，滚烫茶香扑面而来，抚今追昔令十二位故人感慨万千。曹孟灵端碗自嘲当年审平准署账本的较真往事，逗得同桌老少哄堂大笑；当年在朱雀街头擦肩的惶恐与风尘仆仆的西行路，如今皆化作笑谈一片释然。历经风雨同舟的考验，昔日同僚早已成心照不宣的莫逆之交。晚霞漫天时李朝修与裴昭璃执手立于石桥，见炊烟袅袅的烟火气，心中无比安然知足，只觉这盏老茶情韵醇厚隽永。',
      pinyinPassage:
        'Tàjìn Zhāng Fānghé xiūqì-yìxīn de Xīmén lǎo chálóu, gǔntàng cháxiāng pūmiàn-érlái, fǔjīn-zhuīxī lìng shí\'èr wèi gùrén gǎnkǎi-wànqiān. Cáo Mènglíng duānwǎn zìcháo dāngnián shěn Píngzhǔnshǔ zhàngběn de jiàozhēn wǎngshì, dòudé tóngzhuō lǎoshào hōngtáng-dàxiào; dāngnián zài Zhūquè jiētóu cājiān de huángkǒng yǔ fēngchén-púpú de xīxínglù, rújīn jiē huàzuò xiàotán yípiàn shìrán. Lìjīng fēngyǔ-tóngzhōu de kǎoyàn, xīrì tóngliáo zǎoyǐ chéng xīnzhào-bùxuān de mònì-zhījiāo. Wǎnxiá màntiān shí Lǐ Zhāoxiū yǔ Péi Zhāolí zhíshǒu lìyú shíqiáo, jiàn chuīyān niǎoniǎo de yānhuǒqì, xīnzhōng wúbǐ ānrán zhīzú, zhǐjué zhè zhǎn lǎochá qíngyùn chúnhòu juànyǒng.',
      viTranslation:
        'Bước vào trà lâu Cửa Tây được Trương Phương Hà sửa sang khang trang, hương trà nóng tỏa ra ngào ngạt, nhìn nay nhớ xưa khiến 12 cố nhân trăm mối cảm khái. Tào Mạnh Linh nâng chén tự trêu chuyện năm xưa xét sổ Bình Chuẩn Thự quá nghiêm làm cả bàn lớn nhỏ bật cười sảng khoái; nỗi bỡ ngỡ ngày mới chạm mặt nơi phố Chu Tước hay chặng đường Tây hành dãi dầu gió bụi nay đều hóa thành câu chuyện vui nhẹ nhõm. Trải qua thử thách cùng chung con thuyền vượt sóng gió, đồng liêu năm nào từ lâu đã trở thành bạn tri âm hiểu nhau không cần nói thành lời. Khi ráng chiều nhuộm hồng bầu trời, Lý Triêu Tu và Bùi Chiêu Ly nắm tay đứng trên cầu đá, ngắm làn khói bếp bình dị nhân gian mà lòng vô cùng an nhiên mãn nguyện, chỉ thấy chén trà cũ mang tình nghĩa thuần hậu sâu lắng dài lâu.',
      questions: [
        {
          id: 'hsk6-h11-r1',
          prompt: 'Động thái của Tào Mạnh Linh tại bàn trà (自嘲) cho thấy mối quan hệ của cả nhóm hiện nay như thế nào?',
          options: [
            'Vẫn còn căng thẳng ghen ghét lẫn nhau',
            'Cởi mở chân thành, hoàn toàn nhẹ lòng cười đùa như người một nhà (莫逆之交)',
            'Chỉ giả vờ lịch sự ngoài mặt',
          ],
          correctIndex: 1,
          explanation: '自嘲当年往事惹得哄堂大笑 phản ánh tình bằng hữu gắn bó thoải mái sau mọi thử thách.',
        },
        {
          id: 'hsk6-h11-r2',
          prompt: 'Hình ảnh 烟火气 trong đoạn văn gợi lên điều gì về lý tưởng trị quốc của Lý Triêu Tu?',
          options: [
            'Đỉnh cao thịnh thế nằm ngay ở cuộc sống bình dị ấm no của từng mái nhà dân thường',
            'Khói lửa chiến tranh ngoài biên ải',
            'Bụi mù trong công trường thủy lợi',
          ],
          correctIndex: 0,
          explanation: '炊烟袅袅的烟火气 tượng trưng cho sự no ấm thanh bình của nhân gian.',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h11-w1',
        promptVi: 'Sắp xếp câu hoài niệm Hồi 11: "Chuyện cũ rõ ràng như in ngay trước mắt, ngỡ như mới xảy ra ngày hôm qua."',
        targetHanzi: '昔日往事至今历历在目，想起来仍恍如昨日。',
        pinyin: 'Xīrì wǎngshì zhìjīn lìlì-zàimù, xiǎngqǐlái réng huǎngrú-zuórì.',
        tokens: ['昔日往事', '至今历历在目，', '想起来仍', '恍如昨日。'],
        focusChars: ['恍', '历', '慨'],
      },
      {
        id: 'hsk6-h11-w2',
        promptVi: 'Sắp xếp câu cận nghĩa 欣慰 / 情谊: "Thấy bách tính bình an và tình nghĩa bền lâu, lòng thực sự mãn nguyện biết đủ."',
        targetHanzi: '见百姓安然与情谊醇厚，心中倍感欣慰知足。',
        pinyin: 'Jiàn bǎixìng ānrán yǔ qíngyì chúnhòu, xīnzhōng bèigǎn xīnwèi zhīzú.',
        tokens: ['见百姓安然', '与情谊醇厚，', '心中倍感', '欣慰知足。'],
        focusChars: ['慰', '逢', '隽'],
      },
    ],
  },

  12: {
    hoi: 12,
    examLabel: '4 Kỹ Năng HSK 6 · Hồi 12: Trường An Phong Hoa Lục — Đại Kết Cục (源远流长 · 熠熠生辉 · 前程似锦)',
    coverageSummary: 'Luyện trọn 50 từ HSK 6 Hồi 12: tổng kết toàn bộ 6 Thiên (2.400 từ) với 源远流长, 熠熠生辉, 前程似锦 và lời chúc tốt nghiệp.',
    listening: [
      {
        id: 'hsk6-h12-l1',
        audioHanzi: '六篇风华圆满落幕，每一句汉语都已成为你心中熠熠生辉的宝藏！',
        pinyin: 'Liùpiān fēnghuá yuánmǎn luòmù, měi yí jù Hànyǔ dōu yǐ chéngwéi nǐ xīnzhōng yìyì-shēnghuī de bǎozàng!',
        question: 'Hoàng hậu Bùi Chiêu Ly ví điều gì là kho báu tỏa sáng rực rỡ (熠熠生辉的宝藏) trong lòng người học?',
        options: [
          'Từng câu chữ và trí tuệ tiếng Hán đã chinh phục suốt 6 Thiên',
          'Một rương tiền đồng bỏ quên ngoài chợ',
          'Chỉ riêng 5 câu chào hỏi cơ bản',
        ],
        correctIndex: 0,
        explanation: '熠熠生辉 nghĩa là lấp lánh phát sáng rực rỡ như châu báu.',
      },
      {
        id: 'hsk6-h12-l2',
        audioHanzi: '从九品录事到盛世天子，这段长安传奇终究由坚持与智慧铸就！',
        pinyin: 'Cóng jiǔpǐn lùshì dào shèngshì tiānzǐ, zhè duàn Cháng\'ān chuánqí zhōngjiū yóu jiānchí yǔ zhìhuì zhùjiù!',
        question: 'Phó từ 终究 trong lời Ngụy Đồng Trọng nhấn mạnh chân lý gì về thành công?',
        options: [
          'Mọi thứ chỉ do may mắn ngẫu nhiên mà có',
          'Rốt cuộc thành tựu lớn lao nào cũng được hun đúc (铸就) từ sự kiên trì và trí tuệ',
          'Không cần học tập vẫn có thể thăng phẩm',
        ],
        correctIndex: 1,
        explanation: '终究 = rốt cuộc rồi cũng; 铸就 = hun đúc tạo thành công trình bền vững.',
      },
      {
        id: 'hsk6-h12-l3',
        audioHanzi: '愿这盏孔明灯带去我们的祝福：祝你前程似锦，岁岁安康！',
        pinyin: 'Yuàn zhè zhǎn Kǒngmíngdēng dàiqù wǒmen de zhùfú: zhù nǐ qiánchéng-sìjǐn, suìsuì ānkāng!',
        question: 'Khi thả đèn trời Khổng Minh lên bầu trời đêm Đại Minh Cung, các nhân vật gửi lời chúc gì tới người học?',
        options: [
          'Chúc tiền đồ rực rỡ như gấm vóc (前程似锦) và năm năm bình an khỏe mạnh',
          'Chúc phải ở lại trong tranh mãi không ra ngoài',
          'Chúc quên hết chữ Hán sau khi tốt nghiệp',
        ],
        correctIndex: 0,
        explanation: '前程似锦 là thành ngữ chúc tụng trang trọng và đẹp đẽ nhất của tiếng Hán HSK 6.',
      },
    ],
    speaking: [
      {
        id: 'hsk6-h12-s1',
        speaker: 'Bùi Chiêu Ly',
        context: 'Ngũ Mỹ Nhân cùng đứng trên lầu ngọc giữa pháo hoa chúc mừng tốt nghiệp HSK 6',
        hanzi: '六篇风华圆满落幕，每一句汉语都是熠熠生辉的宝藏！',
        pinyin: 'Liùpiān fēnghuá yuánmǎn luòmù, měi yí jù Hànyǔ dōu shì yìyì-shēnghuī de bǎozàng!',
        vi: 'Sáu thiên phong hoa khép lại viên mãn, mỗi câu tiếng Hán đều là kho báu tỏa sáng rực rỡ!',
        toneFocus: 'Đọc thanh 4 vang sáng ở 熠熠生辉 (yìyì-shēnghuī).',
      },
      {
        id: 'hsk6-h12-s2',
        speaker: 'Diệp Thanh Dao',
        context: 'Cùng nâng chiếc đèn trời viết chữ 前程似锦 thả lên bầu trời sao',
        hanzi: '愿这盏孔明灯带去祝福：祝你前程似锦，岁岁安康！',
        pinyin: 'Yuàn zhè zhǎn Kǒngmíngdēng dàiqù zhùfú: zhù nǐ qiánchéng-sìjǐn, suìsuì ānkāng!',
        vi: 'Nguyện ngọn đèn trời này mang theo lời chúc: chúc bạn tiền đồ như gấm, năm năm an khang!',
        toneFocus: 'Ngắt nhịp ấm áp trước 前程似锦 (qiánchéng-sìjǐn).',
      },
      {
        id: 'hsk6-h12-s3',
        speaker: 'Lý Triêu Tu',
        context: 'Đại đoàn viên toàn thể 18 nhân vật chào tạm biệt, mở ra chương mới ngoài đời thực',
        hanzi: '此卷虽终，新篇方启！愿你在现实世界继续书写盛世风华！',
        pinyin: 'Cǐjuàn suī zhōng, xīnpiān fāngqǐ! Yuàn nǐ zài xiànshí shìjiè jìxù shūxiě shèngshì fēnghuá!',
        vi: 'Cuộn sách này tuy khép lại, nhưng trang mới vừa mở ra! Chúc bạn giữa đời thực tiếp tục viết nên phong hoa thịnh thế!',
        toneFocus: 'Khép lại giọng trang trọng mà chan chứa tin yêu.',
      },
    ],
    reading: {
      title: 'Khúc Khải Hoàn Vạn Quốc Hoa Đăng & Lời Hẹn Đời Thực',
      hanziPassage:
        '万盏莲花凤灯化作璀璨星河映照大明宫，这场贯穿全城的毕业盛典标志着六篇七十二回中文史诗画下圆满句号。回望昔日西门青涩起步，到如今从容驾驭两千四百词汇融通古今、登峰造极，每一步皆由锲而不舍与智慧耐心终究铸就。中华文脉源远流长、生生不息，五位红颜与十二位伙伴将写有“前程似锦”的孔明灯放飞天际，恭贺你学以致用、满载而归。此卷虽终而余韵长存，属于你现实世界的汉语新篇正熠熠生辉、永不落幕！',
      pinyinPassage:
        'Wànzhǎn liánhuā fèngdēng huàzuò cuǐcàn xīnghé yìngzhào Dàmínggōng, zhè chǎng guànchuān quánchéng de bìyè shèngdiǎn biāozhìzhe liùpiān qīshí\'èr huí Zhōngwén shǐshī huàxià yuánmǎn jùhào. Huíwàng xīrì Xīmén qīngsè qǐbù, dào rújīn cóngróng jiàyù liǎngqiān sìbǎi cíhuì róngtōng-gǔjīn, dēngfēng-zàojí, měi yí bù jiē yóu qiè\'ér-bùshě yǔ zhìhuì nàixīn zhōngjiū zhùjiù. Zhōnghuá wénmài yuányuǎn-liúcháng, shēngshēng-bùxī, wǔ wèi hóngyán yǔ shí\'èr wèi huǒbàn jiāng xiěyǒu "qiánchéng-sìjǐn" de Kǒngmíngdēng fàngfēi tiānjì, gōnghè nǐ xuéyǐ-zhìyòng, mǎnzài-érguī. Cǐjuàn suī zhōng ér yúyùn chángcún, shǔyú nǐ xiànshí shìjiè de Hànyǔ xīnpiān zhèng yìyì-shēnghuī, yǒngbù luòmù!',
      viTranslation:
        'Muôn ngọn đèn hoa sen chim phượng hóa thành dải ngân hà rực rỡ soi sáng Đại Minh Cung, đại lễ tốt nghiệp khắp thành này đánh dấu bộ sử thi tiếng Trung 6 Thiên 72 Hồi đã khép lại với dấu chấm tròn viên mãn. Ngoái nhìn bước khởi đầu non nớt nơi Cổng Tây năm nào tới hôm nay tự tin làm chủ 2.400 từ vựng thông hiểu cổ kim đạt tới đỉnh cao, mỗi bước tiến rốt cuộc đều được hun đúc từ sự kiên trì bền bỉ và trí tuệ. Mạch văn hóa nguồn sâu chảy dài, sinh sôi bất tận; Ngũ Mỹ Nhân cùng 12 người bạn thả lên bầu trời ngọn đèn Khổng Minh viết chữ "Tiền trình như gấm", chúc mừng bạn học đi đôi với hành, gặt hái đầy ắp thành quả. Cuộn truyện này tuy khép lại nhưng dư âm còn mãi, trang mới tiếng Trung giữa đời thực của chính bạn đang lấp lánh tỏa sáng và mãi không hạ màn!',
      questions: [
        {
          id: 'hsk6-h12-r1',
          prompt: 'Tổng cộng 6 Thiên từ HSK 1 đến HSK 6 đã trang bị cho người học quy mô tri thức nào?',
          options: [
            '120 từ cơ bản',
            'Trọn vẹn 72 Hồi (432 cảnh truyện) với 2.400 từ vựng từ sơ cấp đến đỉnh cao HSK 6',
            'Chỉ học phiên âm không học chữ Hán',
          ],
          correctIndex: 1,
          explanation: '六篇七十二回 & 两千四百词汇 (600 từ HSK 6 + 1.800 từ HSK 1–5 = 2.400 từ).',
        },
        {
          id: 'hsk6-h12-r2',
          prompt: 'Ý nghĩa của câu kết "此卷虽终，新篇方启" muốn nhắn nhủ điều gì?',
          options: [
            'Hoàn thành game là điểm khởi đầu tự tin bước ra đời thực dùng tiếng Trung như bậc thầy',
            'Ngừng không nên đọc hay nói tiếng Trung nữa',
            'Quay lại xóa toàn bộ tiến độ',
          ],
          correctIndex: 0,
          explanation: 'Chúc người học 学以致用 (vận dụng linh hoạt vào công việc và cuộc sống thực tế).',
        },
      ],
    },
    writing: [
      {
        id: 'hsk6-h12-w1',
        promptVi: 'Sắp xếp câu tổng kết HSK 6: "Mạch văn hóa nguồn sâu chảy dài, mỗi câu tiếng Hán đều tỏa sáng rực rỡ."',
        targetHanzi: '中华文脉源远流长，每句汉语皆熠熠生辉。',
        pinyin: 'Zhōnghuá wénmài yuányuǎn-liúcháng, měijù Hànyǔ jiē yìyì-shēnghuī.',
        tokens: ['中华文脉', '源远流长，', '每句汉语', '皆熠熠生辉。'],
        focusChars: ['源', '熠', '终'],
      },
      {
        id: 'hsk6-h12-w2',
        promptVi: 'Sắp xếp lời chúc tốt nghiệp: "Chúc bạn tiền đồ rực rỡ như gấm vóc, giữa đời thực viết tiếp chương mới!"',
        targetHanzi: '祝你前程似锦，在现实世界续写璀璨新篇！',
        pinyin: 'Zhù nǐ qiánchéng-sìjǐn, zài xiànshí shìjiè xùxiě cuǐcàn xīnpiān!',
        tokens: ['祝你前程似锦，', '在现实世界', '续写', '璀璨新篇！'],
        focusChars: ['锦', '圆', '篇'],
      },
    ],
  },
};
