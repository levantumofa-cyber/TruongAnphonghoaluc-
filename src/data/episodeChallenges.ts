import type { HeroineId } from './heroinesData';
import { HSK2_CHALLENGES } from './hsk2Data';
import { HSK5_SCRIPT_BIBLE } from './hsk5ScriptBible';
import { getHsk5MetaForHoi } from './hsk5EpisodesData';
import { HSK6_SCRIPT_BIBLE } from './hsk6ScriptBible';
import { getHsk6MetaForHoi } from './hsk6EpisodesData';

export interface EpisodeDialogueLine {
  speaker: string;
  pose: string;
  hanzi: string;
  pinyin: string;
  vi: string;
}

export interface EpisodeChallenge {
  episodeId: number;
  sceneLabel: string;
  setting: string;
  summary: string;
  npcs: HeroineId[];
  grammarFormula: string;
  dialogue: EpisodeDialogueLine[];
  prompt: string;
  options: string[];
  correctIndex: number;
  hintStep1: string;
  hintStep2: string;
  successLine: string;
}

export const EPISODE_CHALLENGES: Record<number, EpisodeChallenge> = {
  1: {
    episodeId: 1,
    sceneLabel: 'Thư phòng & Hành lang phủ nha Chu Tước Nhai · Bình minh Đại Đường',
    setting: 'Thư phòng cổ kính và hành lang phủ nha tại Trường An, sáng sớm',
    summary:
      'Lý Triêu Tu tỉnh dậy trong thư phòng cổ kính ở Trường An, không còn quyền thế hoàng tử, chỉ còn nửa miếng ngọc bội mây rồng; bước ra hành lang gặp Thẩm Thanh Loan và Bùi Chiêu Ly, ôn chiết tự & từ vựng, luyện ngữ pháp 是 / 不是 / 吗 và vượt qua thử thách giấu thân phận trước phong thư niêm phong.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: 'A + 是 + B  |  A + 不是 + B  |  ... + 吗？',
    dialogue: [
      { speaker: 'Thẩm Thanh Loan', pose: 'Lanh lợi · Dò hỏi', hanzi: '你好！你是新来的录事吗？', pinyin: 'Nǐ hǎo! Nǐ shì xīn lái de lùshì ma?', vi: 'Xin chào! Huynh là Lục sự mới tới phải không?' },
      { speaker: 'Lý Triêu Tu', pose: 'Chắp tay · Lễ phép', hanzi: '你好，我是李昭岫。谢谢你！', pinyin: 'Nǐ hǎo, wǒ shì Lǐ Zhāoxiù. Xièxie nǐ!', vi: 'Xin chào, ta là Lý Triêu Tu. Cảm ơn cô nương!' },
      { speaker: 'Bùi Chiêu Ly', pose: 'Đoan trang · Chào lễ', hanzi: '不客气。我叫裴昭璃，请多关照。', pinyin: 'Bú kèqi. Wǒ jiào Péi Zhāolí, qǐng duō guānzhào.', vi: 'Đừng khách sáo. Thiếp tên là Bùi Chiêu Ly, mong được chỉ giáo nhiều.' },
    ],
    prompt:
      'Bùi Chiêu Ly đưa một phong thư niêm phong và hỏi: "他不是王爷吗？" — Cách đáp khéo léo để giấu thân phận hoàng tử là:',
    options: [
      '他不是，他是新来的录事。',
      '他没有是王爷，他是新来的录事。',
      '他不是不王爷，他是新来的录事。',
    ],
    correctIndex: 0,
    hintStep1: 'Gợi ý 1: Phủ định của 是 dùng 不是, không dùng 没有.',
    hintStep2: 'Gợi ý 2: Khẳng định thân phận ẩn danh bằng 是新来的录事.',
    successLine: 'Vượt qua thử thách thăng phẩm! Thân phận hoàng tử được giữ kín an toàn (+15 Danh vọng).',
  },
  2: {
    episodeId: 2,
    sceneLabel: 'Kho công văn phủ nha Trường An · Sổ sách, trà cụ & trâm ngọc',
    setting: 'Kho công văn phủ nha tại Trường An',
    summary:
      'Để đứng vững ở nha môn, Lý Triêu Tu kiểm kê sổ sách, trà cụ và bảo vật trong kho công văn cùng Thẩm Thanh Loan, luyện trợ từ sở hữu 的 và phân biệt 不是 / 没有, vô tình phát hiện chiếc trâm ngọc liên quan đến Bùi Chiêu Ly và vượt qua thử thách phân loại 4 vật phẩm.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: 'Đại từ/Danh từ + 的 + Danh từ  |  是 → 不是  |  有 → 没有',
    dialogue: [
      { speaker: 'Lý Triêu Tu', pose: 'Hỏi về cuốn sách', hanzi: '沈姑娘，这是什么书？', pinyin: 'Shěn gūniang, zhè shì shénme shū?', vi: 'Thẩm cô nương, đây là sách gì vậy?' },
      { speaker: 'Thẩm Thanh Loan', pose: 'Giải thích luật thư', hanzi: '这是长安的律法书。那不是你的茶杯吗？', pinyin: "Zhè shì Cháng'ān de lǜfǎ shū. Nà bú shì nǐ de chábēi ma?", vi: 'Đây là sách luật lệ Trường An. Kia không phải chén trà của ngài sao?' },
      { speaker: 'Lý Triêu Tu', pose: 'Vận dụng sở hữu 的', hanzi: '这是裴小姐的玉佩。那是我的书。', pinyin: 'Zhè shì Péi xiǎojie de yùpèi. Nà shì wǒ de shū.', vi: 'Đây là ngọc bội của Bùi tiểu thư. Kia là sách của ta.' },
    ],
    prompt:
      "Thử thách thăng phẩm: Phân loại 4 vật phẩm trên bàn (chén trà của Lý Triêu Tu, tập hồ sơ, trâm ngọc của Bùi tiểu thư, cuốn sách lạ) bằng cấu trúc '这是谁的……？' — Đáp án đúng là:",
    options: [
      '这是我的茶，这是档案，这是裴小姐的玉簪，这是什么书？',
      '这是我不有茶，这是档案，这是裴小姐的玉簪，这是什么书？',
      '这是我书的，这是档案，这是玉簪裴小姐的，这是书什么？',
    ],
    correctIndex: 0,
    hintStep1:
      "Gợi ý 1: Chữ 有 không bao giờ đi cùng 不 — Thẩm Thanh Loan sẽ nhắc nhẹ: 'Chữ 有 không bao giờ đi cùng 不 đâu công tử!'",
    hintStep2:
      'Gợi ý 2: Trợ từ sở hữu 的 đặt giữa người sở hữu và danh từ: 裴小姐的玉簪 (trâm ngọc của Bùi tiểu thư).',
    successLine:
      'Vượt qua thử thách thăng phẩm Hồi 2! Manh mối chiếc trâm ngọc của Bùi Chiêu Ly đã được ghi nhận (+15 Danh vọng).',
  },
  3: {
    episodeId: 3,
    sceneLabel: 'Thư phòng phủ nha Trường An · Trâm ngọc, gia phả & thư tịch',
    setting: 'Thư phòng cổ kính tại phủ nha Trường An',
    summary:
      'Từ chiếc trâm ngọc của Bùi Chiêu Ly, Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly bàn về người thân và gia đình, luyện từ vựng danh xưng thân thuộc, cấu trúc hỏi sở hữu với 谁 và 的, phát hiện nét chữ ẩn trên trâm ngọc và vượt qua thử thách thăng phẩm.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: '这是谁的 + 家人/物品？  |  在 + Địa điểm + 有 / 没有',
    dialogue: [
      { speaker: 'Bùi Chiêu Ly', pose: 'Hỏi thăm ân cần', hanzi: '李公子，你在长安有家人吗？', pinyin: "Lǐ gōngzǐ, nǐ zài Cháng'ān yǒu jiārén ma?", vi: 'Lý công tử, ngài có người nhà ở Trường An không?' },
      { speaker: 'Lý Triêu Tu', pose: 'Chân thành · Cảm ơn', hanzi: '我没有家人在长安，谢谢你的关心。', pinyin: "Wǒ méiyǒu jiārén zài Cháng'ān, xièxie nǐ de guānxīn.", vi: 'Ta không có người nhà ở Trường An, cảm ơn sự quan tâm của cô nương.' },
      { speaker: 'Thẩm Thanh Loan', pose: 'Ấm áp · Rót trà', hanzi: '别客气，我们照顾你。', pinyin: 'Bié kèqi, wǒmen zhàogù nǐ.', vi: 'Đừng khách sáo, bọn ta sẽ chăm sóc ngài.' },
    ],
    prompt:
      "Thẩm Thanh Loan giơ thẻ gia phả hỏi: '这是谁的家人？' — Câu trả lời đúng để nói 'Đây là người nhà của Bùi tiểu thư, không phải người nhà của ta' là:",
    options: [
      '这是裴小姐的家人，不是我的家人。',
      '这是裴小姐家人，没有我的家人。',
      '这是谁的裴小姐家人，不是我家人。',
    ],
    correctIndex: 0,
    hintStep1:
      'Gợi ý 1: Sở hữu dùng 的: 裴小姐的家人 (người nhà của Bùi tiểu thư), 我的家人 (người nhà của ta).',
    hintStep2: 'Gợi ý 2: Phủ định của 是 dùng 不是, không dùng 没有.',
    successLine:
      'Vượt qua thử thách thăng phẩm Hồi 3! Manh mối từ chiếc trâm ngọc đã được nối tiếp (+15 Danh vọng).',
  },
  4: {
    episodeId: 4,
    sceneLabel: 'Thư phòng phủ nha Trường An · Lịch công văn, sổ trực & manh mối thời gian',
    setting: 'Thư phòng cổ kính tại phủ nha Trường An',
    summary:
      'Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly đối chiếu ngày tháng, thứ trong tuần và các mốc hôm qua – hôm nay – ngày mai trên sổ lịch công vụ, lần theo đầu mối thời gian liên quan đến chiếc trâm ngọc và vượt qua thử thách thăng phẩm.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: '今天几月几号？星期几？ · 年 → 月 → 日 / 号 → 星期',
    dialogue: [
      {
        speaker: 'Lý Triêu Tu',
        pose: 'Cẩn trọng · Đối chiếu lịch',
        hanzi: '沈姑娘，今天几月几号？星期几？',
        pinyin: 'Shěn gūniang, jīntiān jǐ yuè jǐ hào? Xīngqī jǐ?',
        vi: 'Thẩm cô nương, hôm nay tháng mấy ngày mấy? Thứ mấy vậy?',
      },
      {
        speaker: 'Thẩm Thanh Loan',
        pose: 'Rõ ràng · Chuẩn xác',
        hanzi: '今天十月十五号，星期三。',
        pinyin: 'Jīntiān shíyuè shíwǔ hào, xīngqī sān.',
        vi: 'Hôm nay ngày 15 tháng 10, thứ Tư.',
      },
      {
        speaker: 'Bùi Chiêu Ly',
        pose: 'Quan sát · Đối chiếu trâm ngọc',
        hanzi: '这是那支玉簪的记录吗？它是十月几号的？',
        pinyin: 'Zhè shì nà zhī yùzān de jìlù ma? Tā shì shíyuè jǐ hào de?',
        vi: 'Đây là ghi chép về chiếc trâm ngọc đó sao? Nó là ngày mấy tháng 10?',
      },
    ],
    prompt:
      "Biết hôm nay là '今天十月十五号，星期三' — Thẩm Thanh Loan hỏi: '明天几月几号？星期几？' — Câu trả lời đúng là:",
    options: [
      '明天十月十六号，星期四。',
      '明天十月十四号，星期二。',
      '明天十六号十月，四星期。',
    ],
    correctIndex: 0,
    hintStep1:
      'Gợi ý 1: Ngày mai của 15 tháng 10 là 16 tháng 10 (十月十六号), sau thứ Tư (星期三) là thứ Năm (星期四).',
    hintStep2:
      'Gợi ý 2: Trật tự thời gian luôn đi từ đơn vị lớn đến nhỏ: Tháng (月) → Ngày/mùng (号).',
    successLine:
      'Vượt qua thử thách thăng phẩm Hồi 4! Manh mối thời gian trên sổ công văn đã được xác lập (+15 Danh vọng).',
  },
  5: {
    episodeId: 5,
    sceneLabel: 'Thư phòng phủ nha Trường An · Bản đồ kho lưu trữ, chìa khóa & sổ công văn',
    setting: 'Thư phòng cổ kính tại phủ nha Trường An',
    summary:
      'Buổi sáng tại thư phòng phủ nha, Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly bàn lịch trình uống trà rồi sang kho lưu trữ tra cứu hồ sơ, luyện từ vựng hành động và địa điểm, đối chiếu nét chữ trên trâm ngọc với sổ công văn và vượt qua thử thách thăng phẩm.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: '在 + Địa điểm + Động từ · 去/来 + Địa điểm + Động từ · 先……再……',
    dialogue: [
      {
        speaker: 'Lý Triêu Tu',
        pose: 'Điềm đạm · Bàn lịch trình',
        hanzi: '沈姑娘，我们现在去档案库看书吗？',
        pinyin: "Shěn gūniang, wǒmen xiànzài qù dàng'ànkù kànshū ma?",
        vi: 'Thẩm cô nương, bây giờ chúng ta đi kho lưu trữ đọc sách sao?',
      },
      {
        speaker: 'Thẩm Thanh Loan',
        pose: 'Chu đáo · Sắp xếp công vụ',
        hanzi: '先喝茶，再去档案库工作。',
        pinyin: "Xiān hēchá, zài qù dàng'ànkù gōngzuò.",
        vi: 'Uống trà trước đã, rồi hẵng đi kho lưu trữ làm việc.',
      },
      {
        speaker: 'Bùi Chiêu Ly',
        pose: 'Sắc sảo · Tìm manh mối',
        hanzi: '你们从书房来吗？我去档案库找线索。',
        pinyin: "Nǐmen cóng shūfáng lái ma? Wǒ qù dàng'ànkù zhǎo xiànsuǒ.",
        vi: 'Hai người từ thư phòng tới sao? Ta đi kho lưu trữ tìm manh mối.',
      },
    ],
    prompt:
      "Thẩm Thanh Loan hỏi: '你今天在书房做什么？明天去哪儿？' — Câu trả lời đúng trật tự ngữ pháp tiếng Trung là:",
    options: [
      '我今天在书房看书，明天去档案库找物证。',
      '我今天看书在书房，明天找物证去档案库。',
      '我在书房今天看书，我去档案库明天找物证。',
    ],
    correctIndex: 0,
    hintStep1:
      'Gợi ý 1: Trong tiếng Trung, thời gian (今天 / 明天) đứng trước hoặc ngay sau chủ ngữ, tiếp đến là địa điểm (在书房) rồi mới tới hành động (看书).',
    hintStep2:
      'Gợi ý 2: Mẫu đi đâu làm gì luôn đặt điểm đến ngay sau 去: 去档案库找物证.',
    successLine:
      'Vượt qua thử thách thăng phẩm Hồi 5! Cánh cửa kho lưu trữ công văn Trường An đã mở ra (+15 Danh vọng).',
  },
  6: {
    episodeId: 6,
    sceneLabel: 'Hành lang & Tàng thư các lúc chạng vạng',
    setting: 'Hành lang, tàng thư các và sân vườn phủ nha lúc chạng vạng',
    summary:
      'Một kẻ lạ mặt lén đột nhập nha môn. Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly định vị từng khu vực để khóa chặt lối thoát của kẻ tình nghi.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: 'Chủ ngữ + 在 + (Danh từ + 上/下/里/前面/后面)',
    dialogue: [
      { speaker: 'Thẩm Thanh Loan', pose: 'Cảnh giác · Quan sát', hanzi: '李大人，那个人在哪儿？在桌子后面吗？', pinyin: 'Lǐ dàrén, nàge rén zài nǎr? Zài zhuōzi hòumiàn ma?', vi: 'Lý đại nhân, người kia ở đâu? Ở phía sau bàn phải không?' },
      { speaker: 'Lý Triêu Tu', pose: 'Quyết đoán · Chỉ vị trí', hanzi: '不在桌子后面，他在门前面！', pinyin: 'Bú zài zhuōzi hòumiàn, tā zài mén qiánmiàn!', vi: 'Không ở phía sau bàn, hắn đang ở phía trước cửa!' },
      { speaker: 'Bùi Chiêu Ly', pose: 'An tâm · Giữ vật tín', hanzi: '很好，东西就在这儿。', pinyin: 'Hěn hǎo, dōngxi jiù zài zhèr.', vi: 'Hay lắm, đồ vật ở ngay đây.' },
    ],
    prompt: 'Để nói "Mật thư ở trên mặt bàn", câu tiếng Trung đúng trật tự phương vị là:',
    options: ['密信在桌子上面。', '密信在上面桌子。', '密信是桌子上面。'],
    correctIndex: 0,
    hintStep1: 'Phương vị từ 上面 (trên mặt) đứng SAU danh từ 桌子 → 桌子上面.',
    hintStep2: 'Chỉ vị trí dùng 在, không dùng 是.',
    successLine: 'Chính xác! Lối rẽ trong phủ nha đã được khóa chặt kịp thời (+15 Danh vọng).',
  },
  7: {
    episodeId: 7,
    sceneLabel: 'Phố Trường An & Thư phòng nha môn',
    setting: 'Đường phố Trường An và thư phòng nha môn từ sáng tới tối',
    summary:
      'Lý Triêu Tu sắp xếp nhịp di chuyển giữa y quán, chợ Tây Thị và thư phòng để xử lý công vụ, luyện chữ và trao đổi manh mối cùng Bùi Chiêu Ly và Thẩm Thanh Loan.',
    npcs: ['shen_qingluan', 'pei_zhaoli'],
    grammarFormula: '在 + Địa điểm + Động từ | 去/来 + Địa điểm + Động từ',
    dialogue: [
      { speaker: 'Thẩm Thanh Loan', pose: 'Ân cần · Hỏi lịch', hanzi: '李大人，你今天去哪儿工作？什么时候回书房？', pinyin: 'Lǐ dàrén, nǐ jīntiān qù nǎr gōngzuò? Shénme shíhou huí shūfáng?', vi: 'Lý đại nhân, hôm nay ngài đi đâu làm việc? Khi nào về thư phòng?' },
      { speaker: 'Lý Triêu Tu', pose: 'Ung dung · Sắp xếp', hanzi: '我上午去医院看朋友，下午回书房写字。', pinyin: 'Wǒ shàngwǔ qù yīyuàn kàn péngyou, xiàwǔ huí shūfáng xiězì.', vi: 'Buổi sáng ta đi y quán thăm bạn, buổi chiều về thư phòng viết chữ.' },
      { speaker: 'Bùi Chiêu Ly', pose: 'Dịu dàng · Chờ đợi', hanzi: '我在书房里等你，我们一起喝茶。', pinyin: 'Wǒ zài shūfáng lǐ děng nǐ, wǒmen yìqǐ hē chá.', vi: 'Thiếp ở trong thư phòng đợi ngài, chúng ta cùng uống trà.' },
    ],
    prompt: 'Để nói "Ta ở trong thư phòng đọc sách và viết chữ", câu đúng là:',
    options: ['我在书房里看书和写字。', '我看书在书房里和写字。', '我在看书书房里。'],
    correctIndex: 0,
    hintStep1: 'Cụm địa điểm "在书房里" luôn đặt TRƯỚC động từ hành động "看书".',
    hintStep2: 'Dùng "和" nối hai hành động đồng cấp 看书 và 写字.',
    successLine: 'Chuẩn xác! Nhịp công vụ và sinh hoạt của Lý Triêu Tu ngày càng nhịp nhàng (+15 Danh vọng).',
  },
  8: {
    episodeId: 8,
    sceneLabel: 'Đình thưởng trà phủ nha · Chiều tà rực sắc thu',
    setting: 'Đình thưởng trà phủ nha Trường An, buổi chiều tà',
    summary:
      'Trong yến trà khảo sát quan viên trẻ, Lý Triêu Tu đối đáp tự tin về sở thích, năng lực thư pháp và dự định sắp tới trước Bùi Chiêu Ly và Tô Minh Nguyệt.',
    npcs: ['pei_zhaoli', 'su_mingyue', 'shen_qingluan'],
    grammarFormula: '会 (kỹ năng học) · 能 (khả năng/điều kiện) · 想 / 要',
    dialogue: [
      { speaker: 'Bùi Chiêu Ly', pose: 'Thanh nhã · Mời trà', hanzi: '李公子，你会写汉字吗？你想喝什么茶？', pinyin: 'Lǐ gōngzǐ, nǐ huì xiě Hànzì ma? Nǐ xiǎng hē shénme chá?', vi: 'Lý công tử, ngài biết viết chữ Hán không? Ngài muốn uống trà gì?' },
      { speaker: 'Lý Triêu Tu', pose: 'Khiêm tốn · Tài hoa', hanzi: '我会写一点儿汉字，我想喝茶。', pinyin: 'Wǒ huì xiě yìdiǎnr Hànzì, wǒ xiǎng hē chá.', vi: 'Ta biết viết một chút chữ Hán, ta muốn uống trà.' },
      { speaker: 'Tô Minh Nguyệt', pose: 'Mến mộ · Kết giao', hanzi: '认识你很高兴！以后我们一起喝茶。', pinyin: 'Rènshi nǐ hěn gāoxìng! Yǐhòu wǒmen yìqǐ hē chá.', vi: 'Quen biết ngài rất vui! Sau này chúng ta cùng uống trà.' },
    ],
    prompt: 'Khi nói "Ta biết viết chữ Hán, nhưng hôm nay không thể tới", câu đúng là:',
    options: ['我会写汉字，但是今天不能来。', '我能写汉字，但是今天不会来。', '我想写汉字，但是今天没有来。'],
    correctIndex: 0,
    hintStep1: 'Kỹ năng viết chữ Hán qua học tập dùng 会; khả năng/điều kiện có thể tới dùng 能.',
    hintStep2: 'Phủ định của 能 là 不能 (không thể).',
    successLine: 'Ứng đối chuẩn mực! Lý Triêu Tu ghi điểm lớn trong yến trà (+15 Danh vọng).',
  },
  9: {
    episodeId: 9,
    sceneLabel: 'Hành lang gió tuyết & Trà thất ấm áp',
    setting: 'Hành lang gió tuyết và trà thất ấm áp tại Trường An',
    summary:
      'Gió lạnh tràn về Trường An. Bùi Chiêu Ly và Thẩm Thanh Loan ân cần hỏi thăm sức khỏe, tâm trạng và cảm nhận của Lý Triêu Tu bên chén trà nóng.',
    npcs: ['pei_zhaoli', 'shen_qingluan', 'ye_qingyao'],
    grammarFormula: 'Chủ ngữ + 很 + Tính từ | 太 + Tính từ + 了！',
    dialogue: [
      { speaker: 'Bùi Chiêu Ly', pose: 'Quan tâm · Ấm áp', hanzi: '今天天气很冷，李公子身体怎么样？', pinyin: 'Jīntiān tiānqì hěn lěng, Lǐ gōngzǐ shēntǐ zěnmeyàng?', vi: 'Hôm nay thời tiết rất lạnh, sức khỏe Lý công tử ra sao?' },
      { speaker: 'Lý Triêu Tu', pose: 'Cảm kích · Vững vàng', hanzi: '我身体很好，只有一点儿冷。谢谢裴小姐！', pinyin: 'Wǒ shēntǐ hěn hǎo, zhǐyǒu yìdiǎnr lěng. Xièxie Péi xiǎojie!', vi: 'Thân thể ta rất khỏe, chỉ hơi lạnh một chút. Cảm ơn Bùi tiểu thư!' },
      { speaker: 'Thẩm Thanh Loan', pose: 'Tươi tắn · Dâng trà', hanzi: '这杯热茶太好了！大人快喝一点儿吧。', pinyin: 'Zhè bēi rè chá tài hǎo le! Dàrén kuài hē yìdiǎnr ba.', vi: 'Chén trà nóng này tuyệt quá rồi! Đại nhân mau uống một chút đi.' },
    ],
    prompt: 'Để khen "Trà này ngon quá rồi!", câu cảm thán đúng là:',
    options: ['这杯茶太好喝了！', '这杯茶是很喝好。', '这杯茶是太好喝。'],
    correctIndex: 0,
    hintStep1: 'Cảm thán mức độ cao dùng cấu trúc 太 + Tính từ + 了.',
    hintStep2: 'Không thêm 是 trước cấu trúc cảm thán.',
    successLine: 'Chính xác! Hơi ấm chén trà giúp Lý Triêu Tu thêm phần vững tâm (+15 Danh vọng).',
  },
  10: {
    episodeId: 10,
    sceneLabel: 'Thư phòng học sĩ · Đêm trước khảo hạch',
    setting: 'Thư phòng học sĩ phủ nha đêm trước khảo hạch',
    summary:
      'Thẩm Thanh Loan và Bùi Chiêu Ly cùng Lý Triêu Tu rà soát quy tắc biến điệu thanh điệu (不, 一, thanh 3) và trật tự từ 都 / 和 / 请 / 呢 trước giờ khảo hạch.',
    npcs: ['shen_qingluan', 'pei_zhaoli', 'su_mingyue'],
    grammarFormula: 'A 和 B + 都 + Động từ / Tính từ · Biến điệu 不 & 一',
    dialogue: [
      { speaker: 'Thẩm Thanh Loan', pose: 'Hoạt bát · Hỏi ngược', hanzi: '我喜欢喝茶，你呢？裴小姐呢？', pinyin: 'Wǒ xǐhuan hē chá, nǐ ne? Péi xiǎojie ne?', vi: 'Ta thích uống trà, còn ngài thì sao? Còn Bùi tiểu thư thì sao?' },
      { speaker: 'Bùi Chiêu Ly', pose: 'Đồng lòng · Mời trà', hanzi: '我和沈姑娘都很喜欢，请李公子一起喝。', pinyin: 'Wǒ hé Shěn gūniang dōu hěn xǐhuan, qǐng Lǐ gōngzǐ yìqǐ hē.', vi: 'Thiếp và Thẩm cô nương đều rất thích, mời Lý công tử cùng uống.' },
      { speaker: 'Lý Triêu Tu', pose: 'Vui vẻ · Hưởng ứng', hanzi: '好，我们一起喝！', pinyin: 'Hǎo, wǒmen yìqǐ hē!', vi: 'Được, chúng ta cùng uống!' },
    ],
    prompt: 'Để nói "Ta và Thẩm cô nương đều thích đọc sách", câu đúng là:',
    options: ['我和沈姑娘都喜欢看书。', '都我和沈姑娘喜欢看书。', '我和沈姑娘都喜欢看书呢。'],
    correctIndex: 0,
    hintStep1: 'Nối hai người bằng 和, sau đó đặt 都 trước động từ 喜欢看书.',
    hintStep2: 'Câu khẳng định bình thường không thêm từ hỏi 呢 ở cuối.',
    successLine: 'Rất chuẩn xác! Trật tự ngữ pháp và biến điệu đã rất vững (+15 Danh vọng).',
  },
  11: {
    episodeId: 11,
    sceneLabel: 'Đình thưởng trà đèn lồng đỏ · Đêm trước đại khảo',
    setting: 'Đình thưởng trà & hành lang phủ nha đêm trước khảo hạch',
    summary:
      'Lý Triêu Tu, Bùi Chiêu Ly, Thẩm Thanh Loan và Tô Minh Nguyệt xâu chuỗi toàn bộ manh mối và kiến thức từ Hồi 1 đến Hồi 10 trước giờ đại khảo.',
    npcs: ['pei_zhaoli', 'shen_qingluan', 'su_mingyue'],
    grammarFormula: 'A 是 B | A 有/没有 B | A 在 Địa điểm | A 很/想/会/能 + Vị ngữ',
    dialogue: [
      { speaker: 'Tô Minh Nguyệt', pose: 'Lanh lợi · Kiểm tra', hanzi: '李公子，今天几号？这个茶多少钱？', pinyin: 'Lǐ gōngzǐ, jīntiān jǐ hào? Zhège chá duōshao qián?', vi: 'Lý công tử, hôm nay ngày mấy? Trà này bao nhiêu tiền?' },
      { speaker: 'Thẩm Thanh Loan', pose: 'Nhắc khéo · Báo tin', hanzi: '今天十月十五号。裴小姐在书房里等你呢！', pinyin: 'Jīntiān shí yuè shíwǔ hào. Péi xiǎojie zài shūfáng lǐ děng nǐ ne!', vi: 'Hôm nay ngày 15 tháng 10. Bùi tiểu thư đang ở thư phòng đợi ngài đấy!' },
      { speaker: 'Bùi Chiêu Ly', pose: 'Tự tin · Đồng hành', hanzi: '我们都准备好了，明天一起去参加考核吧！', pinyin: 'Wǒmen dōu zhǔnbèi hǎo le, míngtiān yìqǐ qù cānjiā kǎohé ba!', vi: 'Chúng ta đều đã chuẩn bị sẵn sàng, ngày mai cùng đi dự khảo hạch nhé!' },
    ],
    prompt:
      'Để nói "Hôm nay ngày 15 tháng 10, ta ở trong thư phòng đọc sách, Bùi tiểu thư cũng ở đây", câu đúng là:',
    options: [
      '今天十月十五号，我在书房里看书，裴小姐也在这儿。',
      '十月十五号今天，我看书在书房里，裴小姐也是这儿。',
      '今天十五月十号，我在看书书房里，裴小姐也在这儿。',
    ],
    correctIndex: 0,
    hintStep1: 'Tháng trước Ngày (十月十五号), cụm nơi chốn 在书房里 đứng trước động từ 看书.',
    hintStep2: '"Cũng ở đây" dùng 也在这儿 (không dùng 也是这儿).',
    successLine: 'Xuất sắc! Mọi kiến thức HSK 1 đã sẵn sàng cho bài khảo hạch cuối kỳ (+15 Danh vọng).',
  },
  12: {
    episodeId: 12,
    sceneLabel: 'Đêm trừ tịch Trường An · Thăng Thất phẩm Phán quan',
    setting: 'Vườn trà phủ nha Trường An đêm giao thừa',
    summary:
      'Lý Triêu Tu vượt qua khảo hạch xuất sắc, chính thức thăng từ Cửu phẩm Lục sự lên Thất phẩm Phán quan và nhận mật chiếu mở đầu Thiên 2 (HSK 2: Phủ Doãn Kỳ Án).',
    npcs: ['pei_zhaoli', 'shen_qingluan', 'su_mingyue'],
    grammarFormula: 'Tổng kết HSK 1 → Cầu nối 以后 / 一起 / 准备 sang HSK 2',
    dialogue: [
      { speaker: 'Bùi Chiêu Ly', pose: 'Chúc mừng · Rạng rỡ', hanzi: '恭喜你，李大人！今天天气很冷，但是你做得很棒！', pinyin: 'Gōngxǐ nǐ, Lǐ dàrén! Jīntiān tiānqì hěn lěng, dànshì nǐ zuò de hěn bàng!', vi: 'Chúc mừng ngài, Lý đại nhân! Hôm nay thời tiết rất lạnh, nhưng ngài làm xuất sắc lắm!' },
      { speaker: 'Thẩm Thanh Loan', pose: 'Hân hoan · Tôn kính', hanzi: '太好了！以后我们都听七品判官李大人的！', pinyin: 'Tài hǎo le! Yǐhòu wǒmen dōu tīng qīpǐn pànguān Lǐ dàrén de!', vi: 'Tuyệt quá rồi! Sau này chúng ta đều nghe theo Thất phẩm Phán quan Lý đại nhân!' },
      { speaker: 'Tô Minh Nguyệt', pose: 'Hẹn ước · Sẵn sàng', hanzi: '西市的消息我都准备好了，明天见，李大人！', pinyin: 'Xīshì de xiāoxi wǒ dōu zhǔnbèi hǎo le, míngtiān jiàn, Lǐ dàrén!', vi: 'Tin tức chợ Tây Thị ta đều chuẩn bị sẵn sàng, ngày mai gặp lại, Lý đại nhân!' },
    ],
    prompt: 'Để nói "Chúc mừng Lý đại nhân, sau này chúng ta cùng nhau làm việc nhé!", câu đúng là:',
    options: [
      '恭喜李大人！以后我们一起工作吧！',
      '恭喜李大人！一起以后我们工作吧！',
      '恭喜李大人！以后我们没有一起工作吧！',
    ],
    correctIndex: 0,
    hintStep1: 'Thời gian "以后" đứng trước "我们", sau đó tới "一起" và động từ "工作".',
    hintStep2: 'Câu rủ rê tích cực dùng trợ từ 吧 và không thêm phủ định 没有.',
    successLine: 'Thăng phẩm thành công! Hãy làm Đại Khảo Cuối Kỳ để chính thức mở khóa Thiên 2 (HSK 2) (+15 Danh vọng).',
  },
};

function getHsk5ChallengeByEpisodeId(episodeId: number): EpisodeChallenge | null {
  if (episodeId < 49 || episodeId > 60) return null;
  const hoi = episodeId - 48;
  const bible = HSK5_SCRIPT_BIBLE[hoi - 1];
  if (!bible) return null;
  const meta = getHsk5MetaForHoi(hoi);
  return {
    episodeId,
    sceneLabel: `${bible.chineseTitle} · ${bible.setting}`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: ['pei_zhaoli', 'shen_qingluan', 'murong_shuang'],
    grammarFormula: bible.grammarFormula,
    dialogue: bible.scenes.slice(0, 3).map((scene, idx) => ({
      speaker: scene.dialogue.speaker,
      pose: `Cảnh ${idx + 1} · ${scene.title}`,
      hanzi: scene.dialogue.hanzi,
      pinyin: scene.dialogue.pinyin,
      vi: scene.dialogue.vi,
    })),
    prompt: meta.challenge.prompt,
    options: meta.challenge.options,
    correctIndex: meta.challenge.correctIndex,
    hintStep1: meta.challenge.hints[0],
    hintStep2: meta.challenge.hints[1],
    successLine: meta.challenge.successLine,
  };
}

function getHsk6ChallengeByEpisodeId(episodeId: number): EpisodeChallenge | null {
  if (episodeId < 61 || episodeId > 72) return null;
  const hoi = episodeId - 60;
  const bible = HSK6_SCRIPT_BIBLE[hoi - 1];
  if (!bible) return null;
  const meta = getHsk6MetaForHoi(hoi);
  return {
    episodeId,
    sceneLabel: `${bible.chineseTitle} · ${bible.setting}`,
    setting: bible.setting,
    summary: bible.synopsis,
    npcs: ['pei_zhaoli', 'su_mingyue', 'ye_qingyao'],
    grammarFormula: bible.grammarFormula,
    dialogue: bible.scenes.slice(0, 3).map((scene, idx) => ({
      speaker: scene.dialogue.speaker,
      pose: `Cảnh ${idx + 1} · ${scene.title}`,
      hanzi: scene.dialogue.hanzi,
      pinyin: scene.dialogue.pinyin,
      vi: scene.dialogue.vi,
    })),
    prompt: meta.challenge.prompt,
    options: meta.challenge.options,
    correctIndex: meta.challenge.correctIndex,
    hintStep1: meta.challenge.hints[0],
    hintStep2: meta.challenge.hints[1],
    successLine: meta.challenge.successLine,
  };
}

export function getEpisodeChallenge(episodeId: number): EpisodeChallenge {
  return (
    EPISODE_CHALLENGES[episodeId] ??
    HSK2_CHALLENGES[episodeId] ??
    getHsk5ChallengeByEpisodeId(episodeId) ??
    getHsk6ChallengeByEpisodeId(episodeId) ??
    EPISODE_CHALLENGES[1]
  );
}
