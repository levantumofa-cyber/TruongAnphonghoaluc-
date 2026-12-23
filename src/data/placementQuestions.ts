import type { AnyHskLevel } from './hskLevelBundles';

export type PlacementSkill = 'word' | 'grammar' | 'reading';

export interface PlacementQuestion {
  id: string;
  level: AnyHskLevel;
  skill: PlacementSkill;
  /** Chinese shown large: a word, a sentence with ＿＿, or a short passage. */
  text: string;
  /** Shown while answering on HSK 1–2 only, where learners may still rely on pinyin. */
  pinyin?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  /** Shown in the review after the test. */
  explain: string;
}

type Draft = Omit<PlacementQuestion, 'id' | 'level' | 'skill' | 'prompt' | 'correctIndex'> & { prompt?: string };

const SKILLS: PlacementSkill[] = ['word', 'word', 'grammar', 'grammar', 'reading'];
/** A level can end after three or four answers, so each skill comes up in the first three. */
const ASK_ORDER = [0, 2, 4, 1, 3];
const DEFAULT_PROMPT: Record<PlacementSkill, string> = {
  word: 'Từ này nghĩa là gì?',
  grammar: 'Chọn từ đúng để điền vào chỗ trống.',
  reading: 'Đọc đoạn ngắn rồi trả lời.',
};

/**
 * Two parallel sets per level, so a second attempt gets new questions. Every set is
 * 2 words + 2 grammar gaps + 1 reading. The correct answer is written first here and
 * moved to a stable random slot by shuffleChoice when the question is shown.
 */
const SETS: Record<AnyHskLevel, [Draft[], Draft[]]> = {
  1: [
    [
      { text: '朋友', pinyin: 'péngyou', options: ['Bạn bè', 'Thầy giáo', 'Học sinh', 'Gia đình'], explain: '朋友 (péngyou) là bạn bè.' },
      { text: '昨天', pinyin: 'zuótiān', options: ['Hôm qua', 'Hôm nay', 'Ngày mai', 'Bây giờ'], explain: '昨天 (zuótiān) là hôm qua, 今天 là hôm nay, 明天 là ngày mai.' },
      { text: '你叫什么＿＿？', pinyin: 'Nǐ jiào shénme ＿＿?', options: ['名字', '朋友', '老师', '汉语'], explain: '你叫什么名字？ (Nǐ jiào shénme míngzi?) nghĩa là "Bạn tên là gì?".' },
      { text: '桌子上有三＿＿书。', pinyin: 'Zhuōzi shang yǒu sān ＿＿ shū.', options: ['本', '岁', '块', '点'], explain: '本 (běn) là lượng từ dùng cho sách: 三本书 là ba quyển sách.' },
      { text: '今天下雨，很冷。我不想去商店，我想在家看书。', pinyin: 'Jīntiān xià yǔ, hěn lěng. Wǒ bù xiǎng qù shāngdiàn, wǒ xiǎng zài jiā kàn shū.', prompt: 'Người nói muốn làm gì?', options: ['Ở nhà đọc sách', 'Đi cửa hàng', 'Đi xem phim', 'Ra ngoài uống trà'], explain: '我想在家看书: tôi muốn ở nhà đọc sách. 不想去商店: không muốn đi cửa hàng.' },
    ],
    [
      { text: '苹果', pinyin: 'píngguǒ', options: ['Quả táo', 'Cái cốc', 'Cơm trắng', 'Nước'], explain: '苹果 (píngguǒ) là quả táo.' },
      { text: '漂亮', pinyin: 'piàoliang', options: ['Đẹp', 'Vui vẻ', 'Lạnh', 'Nhỏ'], explain: '漂亮 (piàoliang) là đẹp, xinh đẹp.' },
      { text: '你是中国人＿＿？', pinyin: 'Nǐ shì Zhōngguó rén ＿＿?', options: ['吗', '哪', '几', '谁'], explain: '吗 (ma) đặt cuối câu để hỏi có hay không: "Bạn là người Trung Quốc phải không?".' },
      { text: 'A：你＿＿去学校？\nB：我坐出租车去。', pinyin: 'A: Nǐ ＿＿ qù xuéxiào?\nB: Wǒ zuò chūzūchē qù.', options: ['怎么', '谁', '什么', '多少'], explain: '怎么 (zěnme) hỏi cách thức: "Bạn đi đến trường bằng gì?", trả lời "Tôi đi taxi".' },
      { text: '我爸爸是医生，他在北京工作。我妈妈是老师，她在学校工作。', pinyin: 'Wǒ bàba shì yīshēng, tā zài Běijīng gōngzuò. Wǒ māma shì lǎoshī, tā zài xuéxiào gōngzuò.', prompt: 'Mẹ của người nói làm nghề gì?', options: ['Giáo viên', 'Bác sĩ', 'Học sinh', 'Người bán hàng'], explain: '我妈妈是老师: mẹ tôi là giáo viên. Bác sĩ (医生) là bố.' },
    ],
  ],
  2: [
    [
      { text: '便宜', pinyin: 'piányi', options: ['Rẻ', 'Đắt', 'Mới', 'Gần'], explain: '便宜 (piányi) là rẻ, trái nghĩa với 贵 (guì).' },
      { text: '告诉', pinyin: 'gàosu', options: ['Nói cho biết', 'Đặt câu hỏi', 'Giúp đỡ', 'Chờ đợi'], explain: '告诉 (gàosu) là nói cho ai đó biết.' },
      { text: '今天＿＿昨天冷。', pinyin: 'Jīntiān ＿＿ zuótiān lěng.', options: ['比', '离', '从', '往'], explain: 'A 比 (bǐ) B + tính từ: hôm nay lạnh hơn hôm qua.' },
      { text: '因为他生病了，＿＿没来上班。', pinyin: 'Yīnwèi tā shēng bìng le, ＿＿ méi lái shàng bān.', options: ['所以', '但是', '虽然', '一起'], explain: '因为… 所以… (yīnwèi… suǒyǐ…): vì anh ấy ốm nên không đi làm.' },
      { text: '火车站离我家很远，坐公共汽车要一个小时，所以我每次都坐出租车去。虽然有点儿贵，但是很快。', pinyin: 'Huǒchēzhàn lí wǒ jiā hěn yuǎn, zuò gōnggòng qìchē yào yí gè xiǎoshí, suǒyǐ wǒ měi cì dōu zuò chūzūchē qù. Suīrán yǒudiǎnr guì, dànshì hěn kuài.', prompt: 'Vì sao người nói đi taxi?', options: ['Vì nhanh hơn', 'Vì rẻ hơn', 'Vì ga ở gần nhà', 'Vì không có xe buýt'], explain: '虽然有点儿贵，但是很快: tuy hơi đắt nhưng nhanh.' },
    ],
    [
      { text: '旁边', pinyin: 'pángbiān', options: ['Bên cạnh', 'Phía sau', 'Bên ngoài', 'Bên trong'], explain: '旁边 (pángbiān) là bên cạnh.' },
      { text: '准备', pinyin: 'zhǔnbèi', options: ['Chuẩn bị', 'Nghỉ ngơi', 'Giới thiệu', 'Trả lời'], explain: '准备 (zhǔnbèi) là chuẩn bị.' },
      { text: '我去＿＿北京，没去过上海。', pinyin: 'Wǒ qù ＿＿ Běijīng, méi qùguo Shànghǎi.', options: ['过', '着', '得', '吧'], explain: 'Động từ + 过 (guo) chỉ việc đã từng trải qua: tôi từng đi Bắc Kinh.' },
      { text: '他汉字写＿＿很好。', pinyin: 'Tā Hànzì xiě ＿＿ hěn hǎo.', options: ['得', '着', '过', '吧'], explain: 'Động từ + 得 (de) + mức độ: anh ấy viết chữ Hán rất đẹp.' },
      { text: '明天是我妹妹的生日。她说不要新衣服，因为去年我已经送过了。她想要一只小猫，但是妈妈说不可以。所以我准备送她一本书。', pinyin: 'Míngtiān shì wǒ mèimei de shēngrì. Tā shuō bú yào xīn yīfu, yīnwèi qùnián wǒ yǐjīng sòngguo le. Tā xiǎng yào yì zhī xiǎo māo, dànshì māma shuō bù kěyǐ. Suǒyǐ wǒ zhǔnbèi sòng tā yì běn shū.', prompt: 'Người nói định tặng em gái món gì?', options: ['Một quyển sách', 'Quần áo mới', 'Một con mèo', 'Một chiếc bánh'], explain: '所以我准备送她一本书: vì vậy tôi định tặng em một quyển sách.' },
    ],
  ],
  3: [
    [
      { text: '突然', options: ['Đột nhiên', 'Cuối cùng', 'Luôn luôn', 'Dần dần'], explain: '突然 (tūrán) là đột nhiên, bỗng nhiên.' },
      { text: '照顾', options: ['Chăm sóc', 'Lo lắng', 'Tham gia', 'Kiểm tra'], explain: '照顾 (zhàogù) là chăm sóc. Lo lắng là 担心.' },
      { text: '请你＿＿门关上。', options: ['把', '被', '对', '从'], explain: '把 (bǎ) + vật + động từ + kết quả: xin hãy đóng cửa lại.' },
      { text: '＿＿每天练习，你的汉语就会越来越好。', options: ['只要', '只有', '虽然', '不但'], explain: '只要… 就… (zhǐyào… jiù…): chỉ cần luyện mỗi ngày. 只有 phải đi với 才.' },
      { text: '我刚到公司就发现手机不见了。我以为忘在地铁上了，非常着急。后来同事告诉我，手机就在我的椅子下面。', prompt: 'Điện thoại thật ra ở đâu?', options: ['Dưới ghế của người nói', 'Trên tàu điện ngầm', 'Ở nhà', 'Trong túi của đồng nghiệp'], explain: '手机就在我的椅子下面: điện thoại ở ngay dưới ghế của tôi. 以为 cho biết suy nghĩ ban đầu là sai.' },
    ],
    [
      { text: '解决', options: ['Giải quyết', 'Quyết định', 'Giải thích', 'Phát hiện'], explain: '解决 (jiějué) là giải quyết. 决定 là quyết định, 解释 là giải thích.' },
      { text: '附近', options: ['Khu vực gần đây', 'Nơi rất xa', 'Phương hướng', 'Môi trường'], explain: '附近 (fùjìn) là gần đây, vùng lân cận.' },
      { text: '我的自行车＿＿弟弟骑走了。', options: ['被', '把', '向', '对'], explain: '被 (bèi) tạo câu bị động: xe đạp của tôi bị em trai đi mất rồi.' },
      { text: '他不但会说汉语，＿＿会写汉字。', options: ['而且', '但是', '或者', '因为'], explain: '不但… 而且… (búdàn… érqiě…): không những… mà còn…' },
      { text: '医生说我感冒了，不用住院，但是要多喝水、多休息。他还让我这个星期别去游泳。', prompt: 'Bác sĩ khuyên điều gì?', options: ['Uống nhiều nước và nghỉ ngơi', 'Nhập viện để theo dõi', 'Đi bơi cho khỏe người', 'Quay lại khám mỗi ngày'], explain: '要多喝水、多休息: cần uống nhiều nước và nghỉ nhiều. 不用住院: không cần nhập viện.' },
    ],
  ],
  4: [
    [
      { text: '误会', options: ['Hiểu lầm', 'Bàn bạc', 'Đồng ý', 'Từ chối'], explain: '误会 (wùhuì) là hiểu lầm.' },
      { text: '浪费', options: ['Lãng phí', 'Tiết kiệm', 'Đầu tư', 'Giảm bớt'], explain: '浪费 (làngfèi) là lãng phí, trái nghĩa với 节约.' },
      { text: '＿＿天气多么不好，他都坚持跑步。', options: ['无论', '尽管', '既然', '由于'], explain: '无论 (wúlùn) + 多么… 都…: dù thời tiết xấu thế nào anh ấy vẫn chạy bộ.' },
      { text: '＿＿你已经决定了，我就不再说什么了。', options: ['既然', '即使', '尽管', '无论'], explain: '既然… 就… (jìrán… jiù…): bạn đã quyết định rồi thì tôi không nói gì thêm.' },
      { text: '很多人以为，加班越多，工作效率越高。其实，长时间工作会让人疲劳，反而容易出错。合理安排休息，才能把工作做得更好。', prompt: 'Ý chính của đoạn này là gì?', options: ['Nghỉ ngơi hợp lý giúp làm việc tốt hơn', 'Càng làm thêm giờ càng hiệu quả', 'Người hay mắc lỗi nên làm thêm giờ', 'Thấy mệt thì nên đổi việc'], explain: '其实 và 反而 đảo lại suy nghĩ ở câu đầu; câu cuối nêu ý chính: sắp xếp nghỉ ngơi hợp lý mới làm việc tốt.' },
    ],
    [
      { text: '后悔', options: ['Hối hận', 'Thất vọng', 'Do dự', 'Ngưỡng mộ'], explain: '后悔 (hòuhuǐ) là hối hận.' },
      { text: '熟悉', options: ['Quen thuộc', 'Xa lạ', 'Nghiêm túc', 'Kiên nhẫn'], explain: '熟悉 (shúxī) là quen thuộc, biết rõ.' },
      { text: '＿＿明天下大雨，比赛也会按时举行。', options: ['即使', '既然', '由于', '因此'], explain: '即使… 也… (jíshǐ… yě…): dù ngày mai mưa to, trận đấu vẫn diễn ra đúng giờ.' },
      { text: '我不是不想去，＿＿没有时间。', options: ['而是', '不如', '因此', '于是'], explain: '不是… 而是… (bú shì… ér shì…): không phải tôi không muốn đi, mà là không có thời gian.' },
      { text: '面试的时候，经理没有问我的成绩，而是让我谈谈以前工作中遇到的困难和解决的方法。他说，对这个职位来说，经验比专业更重要。', prompt: 'Người quản lý coi trọng điều gì hơn?', options: ['Kinh nghiệm', 'Điểm số', 'Chuyên ngành', 'Ngoại hình'], explain: '经验比专业更重要: kinh nghiệm quan trọng hơn chuyên ngành.' },
    ],
  ],
  5: [
    [
      { text: '谨慎', options: ['Thận trọng', 'Hấp tấp', 'Nhiệt tình', 'Khiêm tốn'], explain: '谨慎 (jǐnshèn) là thận trọng, cẩn thận.' },
      { text: '澄清', options: ['Làm sáng tỏ', 'Che giấu', 'Vu khống', 'Khen ngợi'], explain: '澄清 (chéngqīng) là làm sáng tỏ, đính chính.' },
      { text: '＿＿只有一线希望，我们也不能放弃。', options: ['哪怕', '除非', '凡是', '从此'], explain: '哪怕… 也… (nǎpà… yě…): dù chỉ còn một tia hy vọng cũng không được bỏ cuộc.' },
      { text: '请把重要文件保存好，＿＿丢失。', options: ['以免', '从而', '进而', '以便'], explain: '以免 (yǐmiǎn) là để tránh điều không mong muốn: hãy cất kỹ tài liệu để khỏi mất.' },
      { text: '小镇过去靠卖木材生活，树越砍越少，河水也常常泛滥。近年来，居民改为种茶和发展旅游，不仅收入提高了，山也重新绿了起来。', prompt: 'Điều gì làm thị trấn thay đổi?', options: ['Chuyển sang trồng chè và làm du lịch', 'Bán được nhiều gỗ hơn', 'Xây đê ngăn lũ', 'Người dân chuyển lên thành phố'], explain: '居民改为种茶和发展旅游: người dân chuyển sang trồng chè và phát triển du lịch, nhờ đó thu nhập tăng và núi xanh trở lại.' },
    ],
    [
      { text: '隐患', options: ['Mối nguy tiềm ẩn', 'Lợi ích lâu dài', 'Chuyện riêng của gia đình', 'Thành tích ít người biết'], explain: '隐患 (yǐnhuàn) là mối nguy còn ẩn, chưa lộ ra.' },
      { text: '分歧', options: ['Bất đồng', 'Đồng thuận', 'Nhượng bộ', 'Cam kết'], explain: '分歧 (fēnqí) là sự bất đồng, khác biệt ý kiến.' },
      { text: '他＿＿成功，是因为从不轻易放弃。', options: ['之所以', '与其', '除非', '固然'], explain: '之所以… 是因为… (zhīsuǒyǐ… shì yīnwèi…): sở dĩ anh ấy thành công là vì không dễ bỏ cuộc.' },
      { text: '＿＿他亲自来道歉，否则我不会原谅他。', options: ['除非', '哪怕', '只要', '凡是'], explain: '除非… 否则… (chúfēi… fǒuzé…): trừ khi anh ta đích thân xin lỗi, nếu không tôi sẽ không tha thứ.' },
      { text: '有人觉得网上的消息传得快，就一定可靠。实际上，不少谣言正是因为没有人核对才迅速传开的。转发之前先查一查来源，既是对自己负责，也是对别人负责。', prompt: 'Tác giả khuyên người đọc làm gì?', options: ['Kiểm tra nguồn tin trước khi chia sẻ', 'Chia sẻ tin càng nhanh càng tốt', 'Không đọc tin trên mạng nữa', 'Tin những tin lan truyền nhanh'], explain: '转发之前先查一查来源: trước khi chia sẻ, hãy kiểm tra nguồn.' },
    ],
  ],
  6: [
    [
      { text: '摒弃', options: ['Gạt bỏ', 'Gìn giữ', 'Tiếp thu', 'Sao chép'], explain: '摒弃 (bìngqì) là gạt bỏ dứt khoát, thường dùng với thành kiến, thói quen cũ.' },
      { text: '因噎废食', options: ['Sợ rủi ro nhỏ mà bỏ cả việc cần làm', 'Ăn uống quá độ mà sinh bệnh', 'Tiết kiệm từng chút một', 'Mải làm việc đến quên ăn'], explain: '因噎废食 (yīn yē fèi shí): vì sợ nghẹn mà bỏ ăn, ý nói vì trở ngại nhỏ mà bỏ luôn việc lớn.' },
      { text: '最让人感动的，＿＿他对陌生人的那份真诚。', options: ['莫过于', '致力于', '不至于', '有助于'], explain: '最… 莫过于… (mòguòyú): điều cảm động nhất không gì hơn sự chân thành của anh ấy với người lạ.' },
      { text: '＿＿遇到紧急情况，请立即拨打这个电话。', options: ['倘若', '纵然', '岂非', '进而'], explain: '倘若 (tǎngruò) là nếu như, văn viết. 纵然 là dẫu cho, không hợp với lời hướng dẫn này.' },
      { text: '父母总想用道理说服孩子，却常常忽略了自己的一举一动。孩子未必记得你说过什么，却会在日复一日的相处中，不知不觉地活成你的样子。所谓教育，多半发生在无声之处。', prompt: 'Đoạn văn muốn nói điều gì?', options: ['Cách sống của cha mẹ dạy con nhiều hơn lời nói', 'Cha mẹ cần giảng giải cho con nhiều hơn', 'Trường học quan trọng hơn gia đình', 'Trẻ học tốt hơn ở nơi yên tĩnh'], explain: '无声之处 chỉ việc làm hằng ngày của cha mẹ: con cái noi theo cách sống hơn là nhớ lời dạy.' },
    ],
    [
      { text: '络绎不绝', options: ['Nối nhau không dứt', 'Thưa thớt vắng vẻ', 'Do dự không quyết', 'Nói mãi không thôi'], explain: '络绎不绝 (luòyì bù jué) tả người, xe qua lại nối nhau không ngớt.' },
      { text: '隔阂', options: ['Sự xa cách trong lòng', 'Sự đồng cảm', 'Lời hứa hẹn', 'Lòng biết ơn'], explain: '隔阂 (géhé) là khoảng cách về tình cảm hoặc suy nghĩ giữa người với người.' },
      { text: '＿＿前路艰难，他也绝不回头。', options: ['纵然', '岂非', '进而', '鉴于'], explain: '纵然… 也… (zòngrán… yě…): dẫu đường phía trước gian nan, anh ấy cũng không quay đầu.' },
      { text: '多年来，她一直＿＿保护传统戏曲。', options: ['致力于', '莫过于', '来源于', '不亚于'], explain: '致力于 (zhìlìyú) là dốc sức cho một việc: nhiều năm nay cô ấy dốc sức bảo vệ hí khúc truyền thống.' },
      { text: '这座老城的改造，没有一味拆旧建新，而是先听取居民的意见，把能修的房子修好，把该留的街巷留下。有人嫌进度太慢，可正是这份“慢”，让老城保住了自己的底蕴。', prompt: 'Tác giả đánh giá cái "chậm" ấy thế nào?', options: ['Đáng giá, vì giữ được chiều sâu văn hóa', 'Lãng phí thời gian và tiền bạc', 'Là do người dân phản đối', 'Cần được khắc phục sớm'], explain: '正是这份"慢"，让老城保住了自己的底蕴: chính sự chậm rãi ấy giúp thành cổ giữ được chiều sâu văn hóa.' },
    ],
  ],
};

/** The five questions of a level; odd and even attempts alternate between the two sets. */
export function getPlacementSet(level: AnyHskLevel, attempt: number): PlacementQuestion[] {
  const setIndex = Math.abs(Math.trunc(attempt)) % 2;
  const questions = SETS[level][setIndex].map((draft, i) => ({
    ...draft,
    id: `placement-hsk${level}-${setIndex === 0 ? 'a' : 'b'}${i + 1}`,
    level,
    skill: SKILLS[i],
    prompt: draft.prompt ?? DEFAULT_PROMPT[SKILLS[i]],
    correctIndex: 0,
  }));
  return ASK_ORDER.map((i) => questions[i]);
}
