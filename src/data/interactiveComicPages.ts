export type ComicAmbientType = 'lantern' | 'leaf' | 'snow';
export type ComicDifficultyLevel = 'beginner' | 'classical';

export interface ComicPanelVocab {
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip: string;
}

export interface ComicDialogueVariant {
  hanzi: string;
  pinyin: string;
  vi: string;
  vocab: ComicPanelVocab[];
}

export interface ComicHotspotBox {
  left: string;
  top: string;
  width: string;
  height: string;
  clipPath?: string;
  isCircle?: boolean;
  pillPosition?: 'bottom' | 'bottom-left' | 'bottom-right' | 'top-left';
}

export interface InteractiveComicPanel {
  id: string;
  label: string;
  speaker: string;
  mood: string;
  rhythm: string;
  ambientType: ComicAmbientType;
  hanzi: string;
  pinyin: string;
  vi: string;
  beginner: ComicDialogueVariant;
  box: ComicHotspotBox;
  vocab: ComicPanelVocab[];
}

export interface InteractiveComicPage {
  id: string;
  pageNumber: number;
  tabTitle: string;
  shortTitle: string;
  subtitle: string;
  arcBadge: string;
  image: string;
  panels: InteractiveComicPanel[];
}

export const INTERACTIVE_COMIC_PAGES: InteractiveComicPage[] = [
  {
    id: 'comic-page-1',
    pageNumber: 1,
    tabTitle: 'Trang 1: Hồ Sơ & Ngọc Bội',
    shortTitle: 'Hồ Sơ & Ngọc Bội',
    subtitle: 'Khai mở hồ sơ phủ nha, mật thư cổ và mảnh ngọc bội vân rồng của Lý Triêu Tu',
    arcBadge: 'HSK 1 · Hồi 1–3',
    image: '/assets/aistudio/comic-page-1_0303c561.webp',
    panels: [
      {
        id: 'p1-k1',
        label: 'Khung 1 · Ngọc Bội Vân Rồng',
        speaker: 'Lý Triêu Tu',
        mood: 'Trầm tư · Khám phá manh mối',
        rhythm: 'Điềm tĩnh · Chậm rãi',
        ambientType: 'lantern',
        hanzi: '这块龙纹玉佩上的刻痕，似乎与旧档里的记载有关。',
        pinyin: 'Zhè kuài lóngwén yùpèi shàng de kèhén, sìhū yǔ jiùdàng lǐ de jìzǎi yǒuguān.',
        vi: 'Vết khắc trên mảnh ngọc bội vân rồng này dường như có liên quan tới ghi chép trong hồ sơ cũ.',
        beginner: {
          hanzi: '这块玉佩很特别，它是谁的？',
          pinyin: 'Zhè kuài yùpèi hěn tèbié, tā shì shéi de?',
          vi: 'Miếng ngọc bội này rất đặc biệt, nó là của ai vậy?',
          vocab: [
            {
              hanzi: '特别',
              pinyin: 'tèbié',
              meaning: 'Đặc biệt',
              tip: 'Từ HSK 2 quen thuộc: 很特别 (rất đặc biệt).',
            },
            {
              hanzi: '谁的',
              pinyin: 'shéi de',
              meaning: 'Của ai',
              tip: 'Mẫu hỏi sở hữu cơ bản HSK 1: 这是谁的？',
            },
          ],
        },
        box: {
          left: '36.5%',
          top: '3%',
          width: '43%',
          height: '45%',
          pillPosition: 'top-left',
        },
        vocab: [
          {
            hanzi: '玉佩',
            pinyin: 'yùpèi',
            meaning: 'Ngọc bội',
            tip: 'Bộ 玉 (ngọc) gợi vật báu đeo bên người.',
          },
          {
            hanzi: '线索',
            pinyin: 'xiànsuǒ',
            meaning: 'Manh mối',
            tip: 'Lần theo từng sợi chỉ (线索) để phá án.',
          },
        ],
      },
      {
        id: 'p1-k2',
        label: 'Khung 2 · Mật Thư Cổ Tịch',
        speaker: 'Bùi Chiêu Ly',
        mood: 'Đoan trang · Tra cứu thư tịch',
        rhythm: 'Khoan thai · Rõ chữ',
        ambientType: 'lantern',
        hanzi: '这份旧卷宗的字迹十分工整，里面藏着当年的线索。',
        pinyin: 'Zhè fèn jiù juànzōng de zìjì shífēn gōngzhěng, lǐmiàn cángzhe dāngnián de xiànsuǒ.',
        vi: 'Nét chữ trên bản hồ sơ cũ này vô cùng ngay ngắn, bên trong cất giấu manh mối năm xưa.',
        beginner: {
          hanzi: '这本旧书里写着很多字。',
          pinyin: 'Zhè běn jiù shū lǐ xiězhe hěn duō zì.',
          vi: 'Trong cuốn sách cũ này có viết rất nhiều chữ.',
          vocab: [
            {
              hanzi: '旧书',
              pinyin: 'jiù shū',
              meaning: 'Sách cũ',
              tip: '旧 (cũ) trái nghĩa với 新 (mới).',
            },
            {
              hanzi: '里面',
              pinyin: 'lǐmiàn',
              meaning: 'Bên trong',
              tip: 'Từ chỉ phương vị HSK 1: 书里面 (bên trong sách).',
            },
          ],
        },
        box: {
          left: '2%',
          top: '28.5%',
          width: '34%',
          height: '68.5%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '卷宗',
            pinyin: 'juànzōng',
            meaning: 'Hồ sơ, công văn',
            tip: 'Tài liệu lưu trữ trong phủ nha Trường An.',
          },
          {
            hanzi: '记载',
            pinyin: 'jìzǎi',
            meaning: 'Ghi chép, lưu sử',
            tip: 'Bộ 言 (ngôn) gợi lời ghi chép sử sách.',
          },
        ],
      },
      {
        id: 'p1-k3',
        label: 'Khung 3 · Đối Chiếu Công Văn',
        speaker: 'Thẩm Thanh Loan',
        mood: 'Lanh lợi · Soi dấu ấn son',
        rhythm: 'Nhanh nhẹn · Rành mạch',
        ambientType: 'lantern',
        hanzi: '我们把这两份卷宗放在一起核对，果然发现了隐藏的印记！',
        pinyin: 'Wǒmen bǎ zhè liǎng fèn juànzōng fàng zài yìqǐ héduì, guǒrán fāxiàn le yǐncáng de yìnjì!',
        vi: 'Chúng ta đặt hai bản hồ sơ này cạnh nhau đối chiếu, quả nhiên phát hiện dấu ấn ẩn giấu!',
        beginner: {
          hanzi: '你看！这两个名字是一样的！',
          pinyin: 'Nǐ kàn! Zhè liǎng gè míngzi shì yíyàng de!',
          vi: 'Ngài nhìn xem! Hai cái tên này giống hệt nhau!',
          vocab: [
            {
              hanzi: '名字',
              pinyin: 'míngzi',
              meaning: 'Tên gọi',
              tip: 'Từ vựng cốt lõi HSK 1: 你叫什么名字？',
            },
            {
              hanzi: '一样',
              pinyin: 'yíyàng',
              meaning: 'Giống nhau',
              tip: 'Mẫu câu HSK 2: A 和 B 一样 (A và B giống nhau).',
            },
          ],
        },
        box: {
          left: '43%',
          top: '48%',
          width: '35%',
          height: '49%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '核对',
            pinyin: 'héduì',
            meaning: 'Đối chiếu, kiểm tra',
            tip: 'Dùng khi rà soát số liệu và chữ ký.',
          },
          {
            hanzi: '印记',
            pinyin: 'yìnjì',
            meaning: 'Dấu ấn, vết tích',
            tip: 'Dấu ấn triện son trên mật chiếu cổ.',
          },
        ],
      },
      {
        id: 'p1-k4',
        label: 'Khung 4 · Ghép Ngọc & Ấn Son',
        speaker: 'Lý Triêu Tu',
        mood: 'Quả quyết · Ghép trọn tín vật',
        rhythm: 'Trầm hùng · Khẳng định',
        ambientType: 'lantern',
        hanzi: '玉佩与朱印完全吻合，当年的真相终于浮出水面了！',
        pinyin: 'Yùpèi yǔ zhūyìn wánquán wěnhé, dāngnián de zhēnxiàng zhōngyú fúchū-shuǐmiàn le!',
        vi: 'Ngọc bội và ấn son hoàn toàn khớp nhau, chân tướng năm xưa cuối cùng cũng lộ diện!',
        beginner: {
          hanzi: '太好了！我们找到答案了！',
          pinyin: 'Tài hǎo le! Wǒmen zhǎodào dá’àn le!',
          vi: 'Tuyệt quá rồi! Chúng ta tìm thấy đáp án rồi!',
          vocab: [
            {
              hanzi: '太好了',
              pinyin: 'tài hǎo le',
              meaning: 'Tuyệt quá rồi',
              tip: 'Cấu trúc cảm thán HSK 1: 太 + tính từ + 了.',
            },
            {
              hanzi: '找到',
              pinyin: 'zhǎodào',
              meaning: 'Tìm thấy',
              tip: '找 (tìm) + 到 (đạt kết quả = thấy).',
            },
          ],
        },
        box: {
          left: '78.5%',
          top: '42.5%',
          width: '18.5%',
          height: '54.5%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '吻合',
            pinyin: 'wěnhé',
            meaning: 'Khớp nhau, ăn khớp',
            tip: 'Chỉ hai mảnh ngọc hoặc lời khai trùng khớp.',
          },
          {
            hanzi: '真相',
            pinyin: 'zhēnxiàng',
            meaning: 'Chân tướng, sự thật',
            tip: 'Thành ngữ: 真相大白 (chân tướng sáng tỏ).',
          },
        ],
      },
    ],
  },
  {
    id: 'comic-page-2',
    pageNumber: 2,
    tabTitle: 'Trang 2: Tây Thị & Đêm Điều Tra',
    shortTitle: 'Tây Thị & Đêm Điều Tra',
    subtitle: 'Thương lộ phồn hoa Tây Thị, lệnh bài đồng cùng hành trình lần dấu trong đêm đèn lồng',
    arcBadge: 'HSK 1 · Hồi 4–6',
    image: '/assets/aistudio/comic-page-2_9004777f.webp',
    panels: [
      {
        id: 'p2-k1',
        label: 'Khung 1 · Thương Hội Tây Thị',
        speaker: 'Tô Minh Nguyệt',
        mood: 'Rạng rỡ · Nhạy bén thương trường',
        rhythm: 'Sắc sảo · Hoạt bát',
        ambientType: 'lantern',
        hanzi: '西市往来商旅络绎不绝，每一笔账目我都算得清清楚楚。',
        pinyin: 'Xīshì wǎnglái shānglǚ luòyì-bùjué, měi yì bǐ zhàngmù wǒ dōu suàn de qīngqīng-chǔchǔ.',
        vi: 'Thương lữ qua lại Tây Thị nườm nượp không dứt, từng khoản sổ sách ta đều tính toán rõ ràng.',
        beginner: {
          hanzi: '西市人很多，这本账我写得很清楚。',
          pinyin: 'Xīshì rén hěn duō, zhè běn zhàng wǒ xiě de hěn qīngchu.',
          vi: 'Tây Thị đông người lắm, quyển sổ này ta ghi rất rõ ràng.',
          vocab: [
            {
              hanzi: '很多',
              pinyin: 'hěn duō',
              meaning: 'Rất nhiều',
              tip: 'Đứng trước danh từ: 很多人 (rất nhiều người).',
            },
            {
              hanzi: '清楚',
              pinyin: 'qīngchu',
              meaning: 'Rõ ràng',
              tip: 'Từ HSK 2 rất hay dùng: 听清楚 (nghe rõ), 写清楚 (viết rõ).',
            },
          ],
        },
        box: {
          left: '0.5%',
          top: '1%',
          width: '51%',
          height: '98%',
          clipPath: 'polygon(0% 0%, 100% 0%, 79% 100%, 0% 100%)',
          pillPosition: 'bottom-left',
        },
        vocab: [
          {
            hanzi: '账目',
            pinyin: 'zhàngmù',
            meaning: 'Sổ sách, khoản mục',
            tip: 'Tính toán thu chi tại thương hội Tây Thị.',
          },
          {
            hanzi: '络绎不绝',
            pinyin: 'luòyì-bùjué',
            meaning: 'Nườm nượp không dứt',
            tip: 'Thành ngữ tả phố chợ Đại Đường đông vui.',
          },
        ],
      },
      {
        id: 'p2-k2',
        label: 'Khung 2 · Lệnh Bài & Sổ Bạc',
        speaker: 'Lý Triêu Tu & Tô Minh Nguyệt',
        mood: 'Ăn ý · Phân tích chứng cứ',
        rhythm: 'Tập trung · Song thoại',
        ambientType: 'lantern',
        hanzi: '这枚铜牌虽然不起眼，但是能通行各处货栈。',
        pinyin: 'Zhè méi tóngpái suīrán bù qǐyǎn, dànshì néng tōngxíng gèchù huòzhàn.',
        vi: 'Tấm lệnh bài đồng này tuy không bắt mắt, nhưng có thể thông hành qua các kho hàng.',
        beginner: {
          hanzi: '这个铜牌很小，但是很有用。',
          pinyin: 'Zhège tóngpái hěn xiǎo, dànshì hěn yǒuyòng.',
          vi: 'Tấm đồng bài này rất nhỏ, nhưng lại rất hữu ích.',
          vocab: [
            {
              hanzi: '但是',
              pinyin: 'dànshì',
              meaning: 'Nhưng mà',
              tip: 'Liên từ chuyển ý quan trọng bậc nhất HSK 2.',
            },
            {
              hanzi: '有用',
              pinyin: 'yǒuyòng',
              meaning: 'Hữu ích, có tác dụng',
              tip: '有 (có) + 用 (công dụng).',
            },
          ],
        },
        box: {
          left: '47.5%',
          top: '1%',
          width: '49.5%',
          height: '51%',
          clipPath: 'polygon(14% 0%, 100% 0%, 100% 100%, 0% 100%)',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '铜牌',
            pinyin: 'tóngpái',
            meaning: 'Lệnh bài đồng',
            tip: 'Tín vật thông hành của thương hội.',
          },
          {
            hanzi: '虽然...但是...',
            pinyin: 'suīrán... dànshì...',
            meaning: 'Tuy... nhưng...',
            tip: 'Cấu trúc chuyển ý cốt lõi HSK 2.',
          },
        ],
      },
      {
        id: 'p2-k3',
        label: 'Khung 3 · Đêm Đèn Lồng Tây Thị',
        speaker: 'Lý Triêu Tu & Tô Minh Nguyệt',
        mood: 'Cảnh giác · Lần theo dấu vết',
        rhythm: 'Khẽ khàng · Thận trọng',
        ambientType: 'lantern',
        hanzi: '夜深灯静，我们顺着这条长街慢慢查下去。',
        pinyin: 'Yè shēn dēng jìng, wǒmen shùnzhe zhè tiáo chángjiē mànmàn chá xiàqù.',
        vi: 'Đêm khuya đèn tĩnh, chúng ta men theo con phố dài này từ từ điều tra tiếp.',
        beginner: {
          hanzi: '晚上了，我们慢慢往前走吧。',
          pinyin: 'Wǎnshang le, wǒmen mànmàn wǎng qián zǒu ba.',
          vi: 'Tối rồi, chúng ta cứ từ từ đi về phía trước nhé.',
          vocab: [
            {
              hanzi: '晚上',
              pinyin: 'wǎnshang',
              meaning: 'Buổi tối',
              tip: 'Từ chỉ thời gian HSK 1: 晚上好 (chào buổi tối).',
            },
            {
              hanzi: '往前走',
              pinyin: 'wǎng qián zǒu',
              meaning: 'Đi về phía trước',
              tip: '往 (hướng về) + 前 (trước) + 走 (đi).',
            },
          ],
        },
        box: {
          left: '41%',
          top: '53%',
          width: '56%',
          height: '46%',
          clipPath: 'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '顺着',
            pinyin: 'shùnzhe',
            meaning: 'Men theo, thuận theo',
            tip: 'Chỉ hướng di chuyển dọc theo phố hoặc manh mối.',
          },
          {
            hanzi: '调查',
            pinyin: 'diàochá',
            meaning: 'Điều tra, xem xét',
            tip: 'Từ khóa chính trong các hồi phá án.',
          },
        ],
      },
    ],
  },
  {
    id: 'comic-page-3',
    pageNumber: 3,
    tabTitle: 'Trang 3: Dược Trà & Biên Cương',
    shortTitle: 'Dược Trà & Biên Cương',
    subtitle: 'Khung quạt gấp dưỡng trà của Diệp Thanh Dao, vọng lâu tuyết rơi Mộ Dung Sương và tầm nhìn Trường An',
    arcBadge: 'HSK 1 · Hồi 7–9',
    image: '/assets/aistudio/comic-page-3_d82cbcfa.webp',
    panels: [
      {
        id: 'p3-k1',
        label: 'Khung 1 · Quạt Gấp Dược Trà',
        speaker: 'Diệp Thanh Dao',
        mood: 'Dịu dàng · Chăm sóc tận tâm',
        rhythm: 'Êm ái · Ấm áp',
        ambientType: 'leaf',
        hanzi: '秋风渐凉，先喝一盏宁神草药茶，调理好精神。',
        pinyin: 'Qiūfēng jiàn liáng, xiān hē yì zhǎn níngshén cǎoyàochá, tiáolǐ hǎo jīngshén.',
        vi: 'Gió thu dần se lạnh, hãy uống một chén trà thảo dược an thần trước để điều dưỡng tinh thần.',
        beginner: {
          hanzi: '天气冷了，请先喝一杯热茶。',
          pinyin: 'Tiānqì lěng le, qǐng xiān hē yì bēi rè chá.',
          vi: 'Trời lạnh rồi, xin hãy uống một chén trà nóng trước đã.',
          vocab: [
            {
              hanzi: '天气',
              pinyin: 'tiānqì',
              meaning: 'Thời tiết',
              tip: 'Từ vựng HSK 1: 今天天气很冷 (hôm nay trời rất lạnh).',
            },
            {
              hanzi: '热茶',
              pinyin: 'rè chá',
              meaning: 'Trà nóng',
              tip: '热 (nóng) + 茶 (trà). Lượng từ: 一杯茶.',
            },
          ],
        },
        box: {
          left: '1%',
          top: '2%',
          width: '37.5%',
          height: '96%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '草药',
            pinyin: 'cǎoyào',
            meaning: 'Thảo dược, thuốc nam',
            tip: 'Bộ 艹 (thảo) đứng đầu chỉ cây cỏ dược liệu.',
          },
          {
            hanzi: '调理',
            pinyin: 'tiáolǐ',
            meaning: 'Điều dưỡng, chăm sóc',
            tip: 'Giữ gìn sức khỏe và cân bằng khí huyết.',
          },
        ],
      },
      {
        id: 'p3-k2',
        label: 'Khung 2 · Vọng Lâu Tuyết Rơi',
        speaker: 'Mộ Dung Sương',
        mood: 'Hào sảng · Khí phách nữ tướng',
        rhythm: 'Dứt khoát · Kiên nghị',
        ambientType: 'snow',
        hanzi: '边关防线稳如泰山，请殿下与长安百姓放心！',
        pinyin: "Biānguān fángxiàn wěn-rú-Tàishān, qǐng diànxià yǔ Cháng'ān bǎixìng fàngxīn!",
        vi: 'Tuyến phòng thủ biên ải vững như núi Thái Sơn, xin Điện hạ và bách tính Trường An yên tâm!',
        beginner: {
          hanzi: '这里下雪了，很冷，请大家放心！',
          pinyin: 'Zhèlǐ xiàxuě le, hěn lěng, qǐng dàjiā fàngxīn!',
          vi: 'Ở đây tuyết rơi rồi, rất lạnh, xin mọi người cứ yên tâm!',
          vocab: [
            {
              hanzi: '下雪',
              pinyin: 'xiàxuě',
              meaning: 'Tuyết rơi',
              tip: 'Giống 下雨 (mưa rơi), 下雪 là tuyết rơi (HSK 2).',
            },
            {
              hanzi: '放心',
              pinyin: 'fàngxīn',
              meaning: 'Yên tâm',
              tip: '放 (đặt xuống) + 心 (tấm lòng) = yên tâm.',
            },
          ],
        },
        box: {
          left: '38.5%',
          top: '2%',
          width: '37%',
          height: '96%',
          clipPath: 'polygon(0% 0%, 100% 0%, 44% 100%, 0% 100%)',
          pillPosition: 'top-left',
        },
        vocab: [
          {
            hanzi: '边关',
            pinyin: 'biānguān',
            meaning: 'Biên ải, cửa ải biên giới',
            tip: 'Nơi tuyến đầu bảo vệ kinh thành Trường An.',
          },
          {
            hanzi: '稳如泰山',
            pinyin: 'wěn-rú-Tàishān',
            meaning: 'Vững như núi Thái Sơn',
            tip: 'Thành ngữ diễn tả sự kiên cố tuyệt đối.',
          },
        ],
      },
      {
        id: 'p3-k3',
        label: 'Khung 3 · Thu Trọn Đại Cục',
        speaker: 'Lý Triêu Tu',
        mood: 'Điềm tĩnh · Tầm nhìn thiên hạ',
        rhythm: 'Thư thái · Sâu lắng',
        ambientType: 'leaf',
        hanzi: '内有良医知己，外有忠勇将士，长安盛世可期。',
        pinyin: "Nèi yǒu liángyī zhījǐ, wài yǒu zhōngyǒng jiàngshì, Cháng'ān shèngshì kě qī.",
        vi: 'Trong có lương y tri kỷ, ngoài có tướng sĩ trung dũng, thịnh thế Trường An thật đáng mong đợi.',
        beginner: {
          hanzi: '长安真美，有好朋友帮我真好。',
          pinyin: "Cháng'ān zhēn měi, yǒu hǎo péngyou bāng wǒ zhēn hǎo.",
          vi: 'Trường An đẹp thật, có bạn tốt giúp đỡ ta thật quý biết bao.',
          vocab: [
            {
              hanzi: '好朋友',
              pinyin: 'hǎo péngyou',
              meaning: 'Bạn tốt',
              tip: 'Từ vựng HSK 1 quen thuộc: 我的好朋友.',
            },
            {
              hanzi: '帮助',
              pinyin: 'bāngzhù',
              meaning: 'Giúp đỡ',
              tip: 'Động từ HSK 2 rất hay dùng khi nhờ hoặc cảm ơn.',
            },
          ],
        },
        box: {
          left: '55%',
          top: '2%',
          width: '42%',
          height: '96%',
          clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%)',
          pillPosition: 'bottom-right',
        },
        vocab: [
          {
            hanzi: '知己',
            pinyin: 'zhījǐ',
            meaning: 'Tri kỷ, người thấu hiểu',
            tip: 'Người đồng hành tâm đầu ý hợp.',
          },
          {
            hanzi: '盛世',
            pinyin: 'shèngshì',
            meaning: 'Thịnh thế, thời thái bình',
            tip: 'Đỉnh cao hành trình Trường An Phong Hoa Lục.',
          },
        ],
      },
    ],
  },
  {
    id: 'comic-page-4',
    pageNumber: 4,
    tabTitle: 'Trang 4: Đêm Đèn Lồng & Manh Mối',
    shortTitle: 'Đêm Đèn Lồng Tri Kỷ',
    subtitle: 'Toàn cảnh phố đèn lồng Lý Triêu Tu & Bùi Chiêu Ly, mật thư Thẩm Thanh Loan, bàn tính Tô Minh Nguyệt & trà đêm hội tụ ấn tín',
    arcBadge: 'HSK 1 · Hồi 10–12',
    image: '/assets/aistudio/comic-page-4_29e34675.webp',
    panels: [
      {
        id: 'p4-k1',
        label: 'Khung 1 · Phố Đèn Lồng Tri Kỷ',
        speaker: 'Lý Triêu Tu & Bùi Chiêu Ly',
        mood: 'Ấm áp · Tri kỷ đồng hành',
        rhythm: 'Dịu nhẹ · Gần gũi',
        ambientType: 'lantern',
        hanzi: '长安夜色灯火辉煌，有你同行，前路再难也不觉孤单。',
        pinyin: "Cháng'ān yèsè dēnghuǒ huīhuáng, yǒu nǐ tóngxíng, qiánlù zài nán yě bù jué gūdān.",
        vi: 'Đêm Trường An đèn hoa rực rỡ, có nàng đồng hành, đường phía trước dẫu khó cũng chẳng thấy cô đơn.',
        beginner: {
          hanzi: '今天晚上很漂亮，谢谢你陪我。',
          pinyin: 'Jīntiān wǎnshang hěn piàoliang, xièxie nǐ péi wǒ.',
          vi: 'Tối hôm nay đẹp quá, cảm ơn nàng đã đi cùng ta.',
          vocab: [
            {
              hanzi: '漂亮',
              pinyin: 'piàoliang',
              meaning: 'Đẹp, xinh đẹp',
              tip: 'Tính từ HSK 1 dùng khen cảnh đẹp lẫn người đẹp.',
            },
            {
              hanzi: '陪',
              pinyin: 'péi',
              meaning: 'Đi cùng, bầu bạn',
              tip: '陪我 (đi cùng ta / ở bên ta).',
            },
          ],
        },
        box: {
          left: '1.5%',
          top: '2%',
          width: '95.5%',
          height: '36%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '灯火辉煌',
            pinyin: 'dēnghuǒ huīhuáng',
            meaning: 'Đèn đuốc huy hoàng',
            tip: 'Thành ngữ miêu tả đêm kinh thành rực rỡ ánh đèn.',
          },
          {
            hanzi: '同行',
            pinyin: 'tóngxíng',
            meaning: 'Đồng hành, đi cùng nhau',
            tip: '同 (cùng) + 行 (bước đi).',
          },
        ],
      },
      {
        id: 'p4-k2',
        label: 'Khung 2 · Mật Thư Đêm Khuya',
        speaker: 'Thẩm Thanh Loan',
        mood: 'Hào hứng · Phát hiện mấu chốt',
        rhythm: 'Tươi sáng · Nhanh nhẹn',
        ambientType: 'lantern',
        hanzi: '太好了！密信里的时间和地点，正好与府衙旧档完全一致！',
        pinyin: 'Tài hǎo le! Mìxìn lǐ de shíjiān hé dìdiǎn, zhènghǎo yǔ fǔyá jiùdàng wánquán yízhì!',
        vi: 'Tuyệt quá rồi! Thời gian và địa điểm trong mật thư khớp hoàn toàn với hồ sơ cũ của phủ nha!',
        beginner: {
          hanzi: '这封信写着时间和地方，全对了！',
          pinyin: 'Zhè fēng xìn xiězhe shíjiān hé dìfang, quán duì le!',
          vi: 'Bức thư này ghi rõ thời gian và địa điểm, đúng hết rồi!',
          vocab: [
            {
              hanzi: '时间',
              pinyin: 'shíjiān',
              meaning: 'Thời gian',
              tip: 'Từ HSK 2 quen thuộc: 你有时间吗？',
            },
            {
              hanzi: '地方',
              pinyin: 'dìfang',
              meaning: 'Địa điểm, nơi chốn',
              tip: '这是什么地方？(Đây là nơi nào?)',
            },
          ],
        },
        box: {
          left: '1.5%',
          top: '40%',
          width: '34%',
          height: '57.5%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '密信',
            pinyin: 'mìxìn',
            meaning: 'Mật thư, thư bí mật',
            tip: '密 (bí mật) + 信 (thư tín).',
          },
          {
            hanzi: '一致',
            pinyin: 'yízhì',
            meaning: 'Nhất trí, trùng khớp',
            tip: 'Dùng khi hai thông tin khớp nhau hoàn toàn.',
          },
        ],
      },
      {
        id: 'p4-k3',
        label: 'Khung 3 · Bàn Tính & Sổ Sách',
        speaker: 'Tô Minh Nguyệt',
        mood: 'Sắc sảo · Chốt số liệu ngân khố',
        rhythm: 'Gọn gàng · Tự tin',
        ambientType: 'lantern',
        hanzi: '算盘一响，账本里的差额立刻水落石出，谁也瞒不过去。',
        pinyin: 'Suànpán yì xiǎng, zhàngběn lǐ de chā’é lìkè shuǐluò-shíchū, shéi yě mán bu guòqù.',
        vi: 'Tiếng bàn tính vừa vang, khoản chênh lệch trong sổ sách lập tức lộ rõ, chẳng ai giấu nổi.',
        beginner: {
          hanzi: '我算好了，这里少了一百两银子。',
          pinyin: 'Wǒ suànhǎo le, zhèlǐ shǎo le yìbǎi liǎng yínzi.',
          vi: 'Ta tính xong rồi, ở đây bị thiếu một trăm lượng bạc.',
          vocab: [
            {
              hanzi: '算好',
              pinyin: 'suànhǎo',
              meaning: 'Tính xong',
              tip: 'Động từ + 好 diễn tả làm xong xuôi (做好, 写好).',
            },
            {
              hanzi: '少',
              pinyin: 'shǎo',
              meaning: 'Thiếu, ít',
              tip: 'Trái nghĩa với 多 (nhiều).',
            },
          ],
        },
        box: {
          left: '36%',
          top: '40%',
          width: '44%',
          height: '57.5%',
          clipPath: 'polygon(0% 0%, 100% 0%, 56% 100%, 0% 100%)',
          pillPosition: 'bottom-left',
        },
        vocab: [
          {
            hanzi: '算盘',
            pinyin: 'suànpán',
            meaning: 'Bàn tính cổ',
            tip: 'Dụng cụ tính toán gắn liền với thương hội Đại Đường.',
          },
          {
            hanzi: '水落石出',
            pinyin: 'shuǐluò-shíchū',
            meaning: 'Nước rút đá lộ (sự thật phơi bày)',
            tip: 'Thành ngữ HSK cao cấp cực hay dùng khi phá án.',
          },
        ],
      },
      {
        id: 'p4-k4',
        label: 'Khung 4 · Trà Đêm & Ấn Tín',
        speaker: 'Diệp Thanh Dao',
        mood: 'Điềm tĩnh · Hội tụ manh mối',
        rhythm: 'Nhẹ nhàng · Vững lòng',
        ambientType: 'lantern',
        hanzi: '茶已温好，玉佩与朱印的线索既已汇合，今夜定能守得云开见月明。',
        pinyin: 'Chá yǐ wēn hǎo, yùpèi yǔ zhūyìn de xiànsuǒ jì yǐ huìhé, jīnyè dìng néng shǒu dé yúnkāi-jiànyuèmíng.',
        vi: 'Trà đã ủ ấm, manh mối ngọc bội và ấn son nay đã hội tụ, đêm nay ắt sẽ mây tan trăng sáng.',
        beginner: {
          hanzi: '茶好了，喝一点休息一下吧。',
          pinyin: 'Chá hǎo le, hē yìdiǎn xiūxi yíxià ba.',
          vi: 'Trà pha xong rồi, uống một chút rồi nghỉ ngơi nhé.',
          vocab: [
            {
              hanzi: '一点',
              pinyin: 'yìdiǎn',
              meaning: 'Một chút',
              tip: 'Từ HSK 1: 喝一点茶 (uống một chút trà).',
            },
            {
              hanzi: '休息',
              pinyin: 'xiūxi',
              meaning: 'Nghỉ ngơi',
              tip: 'Động từ HSK 2: 休息一下 (nghỉ một lát).',
            },
          ],
        },
        box: {
          left: '61%',
          top: '40%',
          width: '36%',
          height: '57.5%',
          clipPath: 'polygon(52% 0%, 100% 0%, 100% 100%, 0% 100%)',
          pillPosition: 'bottom-right',
        },
        vocab: [
          {
            hanzi: '汇合',
            pinyin: 'huìhé',
            meaning: 'Hội tụ, hợp nhất',
            tip: 'Chỉ nhiều đầu mối quy tụ về một chỗ.',
          },
          {
            hanzi: '云开见月明',
            pinyin: 'yúnkāi-jiànyuèmíng',
            meaning: 'Mây tan trăng sáng',
            tip: 'Ví nỗi oan hoặc màn sương bí ẩn được giải tỏa.',
          },
        ],
      },
    ],
  },
  {
    id: 'comic-page-5',
    pageNumber: 5,
    tabTitle: 'Trang 5: Tuyết Sơn & Khải Hoàn',
    shortTitle: 'Tuyết Sơn & Khải Hoàn',
    subtitle: 'Vòm tuyết sơn biên ải Mộ Dung Sương, mề đay ngọc bội rồng phát sáng Lý Triêu Tu & Bùi Chiêu Ly, khải hoàn Trường An',
    arcBadge: 'HSK 2 · Phủ Doãn Kỳ Án',
    image: '/assets/aistudio/comic-page-5_dc1fbaa0.webp',
    panels: [
      {
        id: 'p5-k1',
        label: 'Khung 1 · Vòm Tuyết Sơn Biên Ải',
        speaker: 'Mộ Dung Sương',
        mood: 'Rạng rỡ · Khải hoàn thắng trận',
        rhythm: 'Hào khí · Vang dội',
        ambientType: 'snow',
        hanzi: '雪山捷报已经传回长安，这一战我们大获全胜！',
        pinyin: "Xuěshān jiébào yǐjīng chuánhuí Cháng'ān, zhè yí zhàn wǒmen dàhuò-quánshèng!",
        vi: 'Tin thắng trận từ tuyết sơn đã truyền về Trường An, trận này chúng ta toàn thắng rực rỡ!',
        beginner: {
          hanzi: '好消息！我们赢了，可以回长安了！',
          pinyin: "Hǎo xiāoxi! Wǒmen yíng le, kěyǐ huí Cháng'ān le!",
          vi: 'Tin vui đây! Chúng ta thắng rồi, có thể trở về Trường An rồi!',
          vocab: [
            {
              hanzi: '好消息',
              pinyin: 'hǎo xiāoxi',
              meaning: 'Tin tốt, tin vui',
              tip: '好 (tốt) + 消息 (tin tức).',
            },
            {
              hanzi: '可以',
              pinyin: 'kěyǐ',
              meaning: 'Có thể',
              tip: 'Động từ năng nguyện HSK 2: 可以回长安 (có thể về Trường An).',
            },
          ],
        },
        box: {
          left: '2%',
          top: '2%',
          width: '33.5%',
          height: '95%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '捷报',
            pinyin: 'jiébào',
            meaning: 'Tin thắng trận',
            tip: 'Bản báo tin chiến thắng gửi từ biên ải về kinh đô.',
          },
          {
            hanzi: '大获全胜',
            pinyin: 'dàhuò-quánshèng',
            meaning: 'Đại thắng toàn diện',
            tip: 'Thành ngữ chúc mừng chiến thắng vẻ vang.',
          },
        ],
      },
      {
        id: 'p5-k2',
        label: 'Khung 2 · Mề Đay Ngọc Rồng',
        speaker: 'Lý Triêu Tu & Bùi Chiêu Ly',
        mood: 'Sâu lắng · Ngọc rồng hội tụ',
        rhythm: 'Trịnh trọng · Giao tâm',
        ambientType: 'lantern',
        hanzi: '双玉合璧，金龙生辉，这一路风云幸好始终有你相伴。',
        pinyin: 'Shuāngyù hébì, jīnlóng shēnghuī, zhè yílù fēngyún xìnghǎo shǐzhōng yǒu nǐ xiāngbàn.',
        vi: 'Song ngọc hợp bích, rồng vàng tỏa sáng, suốt chặng phong ba này may sao luôn có nàng bầu bạn.',
        beginner: {
          hanzi: '谢谢你一直和我在一起。',
          pinyin: 'Xièxie nǐ yìzhí hé wǒ zài yìqǐ.',
          vi: 'Cảm ơn nàng đã luôn ở bên cạnh ta.',
          vocab: [
            {
              hanzi: '一直',
              pinyin: 'yìzhí',
              meaning: 'Luôn luôn, suốt',
              tip: 'Phó từ HSK 2: 一直学习 (luôn chăm chỉ học).',
            },
            {
              hanzi: '一起',
              pinyin: 'yìqǐ',
              meaning: 'Cùng nhau',
              tip: 'Mẫu câu HSK 2: 和你在一起 (ở bên cạnh bạn).',
            },
          ],
        },
        box: {
          left: '31.5%',
          top: '15%',
          width: '37.5%',
          height: '69%',
          isCircle: true,
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '合璧',
            pinyin: 'hébì',
            meaning: 'Hợp bích (hai mảnh ngọc ghép trọn)',
            tip: 'Chỉ hai vật quý hoặc hai người tâm đầu ý hợp ghép lại hoàn mỹ.',
          },
          {
            hanzi: '相伴',
            pinyin: 'xiāngbàn',
            meaning: 'Bầu bạn, đồng hành',
            tip: '相 (lẫn nhau) + 伴 (bạn đồng hành).',
          },
        ],
      },
      {
        id: 'p5-k3',
        label: 'Khung 3 · Khải Hoàn Trường An',
        speaker: 'Thẩm Thanh Loan & Tô Minh Nguyệt',
        mood: 'Hân hoan · Ăn mừng đại cục',
        rhythm: 'Rộn ràng · Phấn khởi',
        ambientType: 'lantern',
        hanzi: '奇案告破，账册清明，今天大家一起好好庆祝一番吧！',
        pinyin: 'Qí’àn gàopò, zhàngcè qīngmíng, jīntiān dàjiā yìqǐ hǎohǎo qìngzhù yìfān ba!',
        vi: 'Kỳ án đã phá, sổ sách sáng tỏ, hôm nay mọi người cùng nhau ăn mừng một bữa thật vui nhé!',
        beginner: {
          hanzi: '今天大家都很高兴，我们一起吃饭吧！',
          pinyin: 'Jīntiān dàjiā dōu hěn gāoxìng, wǒmen yìqǐ chīfàn ba!',
          vi: 'Hôm nay mọi người đều rất vui, chúng ta cùng ăn cơm nhé!',
          vocab: [
            {
              hanzi: '高兴',
              pinyin: 'gāoxìng',
              meaning: 'Vui mừng',
              tip: 'Tính từ HSK 1: 认识你很高兴 (rất vui được quen bạn).',
            },
            {
              hanzi: '吃饭',
              pinyin: 'chīfàn',
              meaning: 'Ăn cơm',
              tip: 'Động từ HSK 1 cực kỳ thông dụng.',
            },
          ],
        },
        box: {
          left: '64%',
          top: '4%',
          width: '33%',
          height: '93%',
          pillPosition: 'bottom',
        },
        vocab: [
          {
            hanzi: '奇案',
            pinyin: 'qí’àn',
            meaning: 'Kỳ án, vụ án ly kỳ',
            tip: 'Chủ đề chính của Thiên 2: Phủ Doãn Kỳ Án (HSK 2).',
          },
          {
            hanzi: '庆祝',
            pinyin: 'qìngzhù',
            meaning: 'Ăn mừng, chúc mừng',
            tip: 'Dùng khi hoàn thành mục tiêu hoặc ngày hội.',
          },
        ],
      },
    ],
  },
];

export function wrapComicPanelIndex(currentIdx: number, delta: number, totalPanels: number): number {
  if (totalPanels <= 0) return 0;
  return (((currentIdx + delta) % totalPanels) + totalPanels) % totalPanels;
}

export function getComicStoryPageForEpisode(episodeId: number): number {
  if (episodeId <= 3) return 0;
  if (episodeId <= 6) return 1;
  if (episodeId <= 9) return 2;
  if (episodeId <= 12) return 3;
  return 4;
}
