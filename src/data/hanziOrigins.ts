export interface RadicalPart {
  id: string;
  symbol: string;
  vietnameseName: string;
  color: string;
  meaningCue: string;
}

export interface HanziOriginEntry {
  char: string;
  word: string;
  pinyin: string;
  meaning: string;
  tagline: string;
  timeTravelStory: string;
  visualExplanation: string;
  eraSteps: [string, string, string];
  parts: RadicalPart[];
  strokes: string[];
  svgPaths: string[];
}

export const HANZI_ORIGINS: HanziOriginEntry[] = [
  {
    char: '茶',
    word: '喝茶',
    pinyin: 'chá',
    meaning: 'Trà (Uống trà)',
    tagline: 'Người ngồi dưới tán cỏ cây thưởng trà',
    timeTravelStory:
      'Vừa xuyên không xuống phố Trường An đang khát khô cổ, bạn thấy ngay bóng người ngồi dưới mái lá cây xanh rì nhâm nhi chén trà nóng — đó chính là chữ 茶!',
    visualExplanation:
      'Ghép từ trên xuống dưới: búp cỏ non (艹) ở trên cùng, mái nhà che nắng hình chữ Nhân (人) ở giữa, và thân cây gỗ mộc (木) nâng đỡ bên dưới.',
    eraSteps: [
      'Cảnh thật: Búp lá non trên mái lều cạnh gốc cây trà cổ thụ',
      'Tách hình: 艹 (cỏ lá) + 人 (mái che / người) + 木 (cây gỗ)',
      'Chữ Hán chuẩn: 茶 — 9 nét gọn gàng, nhìn là nhớ hương trà!',
    ],
    parts: [
      {
        id: 'cao',
        symbol: '艹',
        vietnameseName: 'Bộ Thảo (Cỏ lá)',
        color: '#5F7A61',
        meaningCue: 'Hai mầm lá trà non vừa hái trên đồi sương sớm.',
      },
      {
        id: 'ren',
        symbol: '人',
        vietnameseName: 'Bộ Nhân (Người / Mái lều)',
        color: '#C88A2E',
        meaningCue: 'Vừa giống mái trà đình che nắng, vừa là dáng người ghé nghỉ chân.',
      },
      {
        id: 'mu',
        symbol: '木',
        vietnameseName: 'Bộ Mộc (Cây gỗ)',
        color: '#B84233',
        meaningCue: 'Thân cây trà cổ thụ cắm rễ vững chãi bên hiên.',
      },
    ],
    strokes: ['Ngang thảo', 'Sổ trái', 'Sổ phải', 'Phẩy mái', 'Mác mái', 'Ngang mộc', 'Sổ móc', 'Phẩy trái', 'Chấm phải'],
    svgPaths: [
      'M 22 24 L 78 24',
      'M 38 15 L 38 33',
      'M 62 15 L 62 33',
      'M 50 35 L 22 58',
      'M 50 35 L 78 58',
      'M 30 62 L 70 62',
      'M 50 48 L 50 86 L 44 81',
      'M 38 70 L 26 82',
      'M 62 70 L 74 82',
    ],
  },
  {
    char: '好',
    word: '你好',
    pinyin: 'hǎo',
    meaning: 'Tốt lành · Xinh đẹp',
    tagline: 'Mẹ dịu dàng ôm bé con trong vòng tay',
    timeTravelStory:
      'Người xưa không có nút "Thả tim" như thời hiện đại, nên họ vẽ hình người phụ nữ mỉm cười ôm em bé nhỏ xíu vào lòng để diễn tả điều gì tốt đẹp, ấm áp nhất!',
    visualExplanation:
      'Bên trái là dáng người phụ nữ uyển chuyển (女), bên phải là em bé đội mũ quấn tã vươn hai tay (子). Có mẹ có con quây quần gọi là "Tốt lành"!',
    eraSteps: [
      'Cảnh thật: Cô nương thời Đường mỉm cười bế bé con bầu bĩnh',
      'Tách hình: 女 (phụ nữ) đứng cạnh 子 (em bé)',
      'Chữ Hán chuẩn: 好 — 6 nét mềm mại, gặp ai cũng chào "你好"!',
    ],
    parts: [
      {
        id: 'nv',
        symbol: '女',
        vietnameseName: 'Bộ Nữ (Phụ nữ)',
        color: '#B84233',
        meaningCue: 'Dáng người phụ nữ khoanh tay dịu dàng, tà áo lụa thướt tha.',
      },
      {
        id: 'zi',
        symbol: '子',
        vietnameseName: 'Bộ Tử (Em bé)',
        color: '#C88A2E',
        meaningCue: 'Em bé đầu tròn xoe, dang hai cánh tay nhỏ xíu đòi bế.',
      },
    ],
    strokes: ['Phẩy chấm nữ', 'Phẩy nữ', 'Ngang nữ', 'Ngang phẩy tử', 'Cong móc tử', 'Ngang tử'],
    svgPaths: [
      'M 32 18 L 22 52 L 42 74',
      'M 42 36 L 20 80',
      'M 16 44 L 46 38',
      'M 54 22 L 78 22 L 66 40',
      'M 66 40 L 66 84 L 57 77',
      'M 48 54 L 84 54',
    ],
  },
  {
    char: '你',
    word: '你好',
    pinyin: 'nǐ',
    meaning: 'Bạn · Ngươi',
    tagline: 'Một người đứng trước mặt vẫy tay chào bạn',
    timeTravelStory:
      'Khoảnh khắc Thẩm Thanh Loan tròn mắt hỏi "Ngươi từ đâu đến?", chữ 你 hiện ra như hình một người bạn đứng ngay bên trái (亻) nghiêng người vẫy tay trò chuyện.',
    visualExplanation:
      'Bên trái là bộ Nhân đứng (亻 — hình người nhìn nghiêng), bên phải là chữ 尔 (âm đọc gần giống nǐ, gợi dáng chiếc ô/mái hiên che cho người đối diện).',
    eraSteps: [
      'Cảnh thật: Người lữ khách đứng nghiêng vẫy tay trước hiên trà đình',
      'Tách hình: 亻 (người đứng) + 尔 (mái hiên & âm đọc "nǐ")',
      'Chữ Hán chuẩn: 你 — 7 nét cân đối, dùng khi nói chuyện trực tiếp.',
    ],
    parts: [
      {
        id: 'ren_side',
        symbol: '亻',
        vietnameseName: 'Nhân đứng (Con người)',
        color: '#5F7A61',
        meaningCue: 'Hình một người đang đứng thẳng nhìn sang đối phương — chỉ ngôi thứ hai.',
      },
      {
        id: 'er',
        symbol: '尔',
        vietnameseName: 'Phần âm 尔 (Nhĩ)',
        color: '#C88A2E',
        meaningCue: 'Tượng trưng cho người ở ngay trước mắt, gắn kết hai bên trò chuyện.',
      },
    ],
    strokes: ['Phẩy đứng', 'Sổ thẳng', 'Phẩy ngắn', 'Ngang móc', 'Sổ móc', 'Chấm trái', 'Chấm phải'],
    svgPaths: [
      'M 34 18 L 20 48',
      'M 28 36 L 28 84',
      'M 56 16 L 44 38',
      'M 49 30 L 80 30 L 73 42',
      'M 62 34 L 62 82 L 54 76',
      'M 48 52 L 40 70',
      'M 73 52 L 83 70',
    ],
  },
  {
    char: '问',
    word: '请问',
    pinyin: 'wèn',
    meaning: 'Hỏi · Hỏi thăm',
    tagline: 'Thò miệng qua khe cửa gỗ để hỏi đường',
    timeTravelStory:
      'Lạc giữa phố Trường An chẳng có Google Maps, bạn đành gõ nhẹ cánh cổng gỗ (门) rồi ghé miệng (口) vào hỏi nhỏ: "Cho hỏi đường vào nội các đi lối nào?"',
    visualExplanation:
      'Khung ngoài là hai cánh cửa lớn (门 — môn), nằm gọn ngay chính giữa là cái miệng đang mở lời (口 — khẩu). Gõ cửa cất tiếng là "Hỏi"!',
    eraSteps: [
      'Cảnh thật: Cổng gỗ cổ kính hé mở, có người ghé miệng hỏi thăm',
      'Tách hình: 门 (cánh cửa) bao ngoài + 口 (cái miệng) ở giữa',
      'Chữ Hán chuẩn: 问 — 6 nét siêu dễ nhớ chỉ sau 3 giây!',
    ],
    parts: [
      {
        id: 'men',
        symbol: '门',
        vietnameseName: 'Bộ Môn (Cánh cổng)',
        color: '#B84233',
        meaningCue: 'Khung hai cánh cửa gỗ lớn của phủ đệ thời Thịnh Đường.',
      },
      {
        id: 'kou',
        symbol: '口',
        vietnameseName: 'Bộ Khẩu (Cái miệng)',
        color: '#C88A2E',
        meaningCue: 'Cái miệng nho nhỏ ghé qua cửa cất tiếng "Xin hỏi~".',
      },
    ],
    strokes: ['Chấm khóa cửa', 'Sổ khung trái', 'Ngang gập móc phải', 'Sổ miệng trái', 'Ngang gập miệng', 'Ngang đóng miệng'],
    svgPaths: [
      'M 26 18 L 32 25',
      'M 22 30 L 22 84',
      'M 38 22 L 78 22 L 78 84 L 69 78',
      'M 38 46 L 38 68',
      'M 38 46 L 62 46 L 62 68',
      'M 38 68 L 62 68',
    ],
  },
  {
    char: '安',
    word: '长安',
    pinyin: 'ān',
    meaning: 'Bình an · Yên ổn',
    tagline: 'Có mái nhà ấm áp che chở cô nương bên trong',
    timeTravelStory:
      'Tên kinh thành "Trường An" (长安) mang nghĩa bình yên dài lâu! Nhìn chữ 安 xem: bên trên là mái ngói cong (宀), bên dưới là cô nương ngồi thảnh thơi (女) — chẳng sợ mưa gió!',
    visualExplanation:
      'Bộ Miên (宀) vẽ mái nhà có ống khói nhỏ trên đỉnh, che chở cho bộ Nữ (女) ngồi yên bình phía dưới. Ở trong nhà ấm áp chính là "An"!',
    eraSteps: [
      'Cảnh thật: Mái nhà ngói cong che chở tiểu thư bình yên thưởng trà',
      'Tách hình: 宀 (mái nhà) ở trên + 女 (phụ nữ) ở dưới',
      'Chữ Hán chuẩn: 安 — 6 nét gọn gàng, cốt lõi của tên Trường An.',
    ],
    parts: [
      {
        id: 'mian',
        symbol: '宀',
        vietnameseName: 'Bộ Miên (Mái nhà)',
        color: '#5F7A61',
        meaningCue: 'Mái nhà cong vững chãi che mưa nắng cho cả gia đình.',
      },
      {
        id: 'nv_an',
        symbol: '女',
        vietnameseName: 'Bộ Nữ (Người ngồi yên)',
        color: '#B84233',
        meaningCue: 'Cô nương ngồi an nhiên dưới mái hiên không chút âu lo.',
      },
    ],
    strokes: ['Chấm đỉnh mái', 'Chấm mái trái', 'Ngang móc mái', 'Phẩy chấm nữ', 'Phẩy nữ', 'Ngang dài'],
    svgPaths: [
      'M 50 14 L 50 24',
      'M 24 26 L 20 38',
      'M 24 27 L 78 27 L 72 36',
      'M 48 36 L 34 62 L 66 80',
      'M 64 48 L 32 82',
      'M 18 54 L 82 54',
    ],
  },
  {
    char: '我',
    word: '我是',
    pinyin: 'wǒ',
    meaning: 'Tôi · Ta',
    tagline: 'Chàng lữ khách cầm cây giáo cổ chỉ vào mình',
    timeTravelStory:
      'Ngày xưa chữ 我 vẽ bàn tay cầm cây giáo dài (戈) để tự bảo vệ mình — kiểu "Đừng lại gần, TA đây!". Lữ khách xuyên không cầm chiếc bút lông dài cũng oai hệt vậy!',
    visualExplanation:
      'Bên trái là dáng bàn tay cầm cán (手 biến thể), bên phải là cây giáo cổ có mũi nhọn và tua rua (戈 — qua). Tay cầm vũ khí bảo vệ bản thân = "Ta"!',
    eraSteps: [
      'Cảnh thật: Bàn tay nắm chặt cây giáo cổ có dải lụa đỏ bảo vệ mình',
      'Tách hình: 手 (bàn tay trái) + 戈 (cây giáo dài bên phải)',
      'Chữ Hán chuẩn: 我 — 7 nét dứt khoát, chữ đại từ dùng nhiều nhất!',
    ],
    parts: [
      {
        id: 'shou',
        symbol: '扌',
        vietnameseName: 'Bàn tay cầm cán',
        color: '#C88A2E',
        meaningCue: 'Bàn tay phía bên trái nắm chắc cán gậy tự tin giới thiệu bản thân.',
      },
      {
        id: 'ge',
        symbol: '戈',
        vietnameseName: 'Bộ Qua (Cây giáo cổ)',
        color: '#B84233',
        meaningCue: 'Cây giáo dài có mũi cong móc lên — biểu tượng tự vệ "Chính là ta!".',
      },
    ],
    strokes: ['Phẩy đỉnh trái', 'Ngang xuyên suốt', 'Sổ móc trái', 'Hất lên', 'Nghiêng móc giáo', 'Phẩy chéo', 'Chấm tua rua'],
    svgPaths: [
      'M 42 20 L 22 28',
      'M 18 44 L 82 38',
      'M 34 26 L 34 82 L 24 76',
      'M 18 64 L 46 52',
      'M 54 16 L 68 78 L 82 82 L 84 68',
      'M 76 48 L 48 76',
      'M 66 20 L 76 28',
    ],
  },
];
