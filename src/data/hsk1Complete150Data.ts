/**
 * TRƯỜNG AN PHONG HOA LỤC — BỘ PHỦ KÍN 100% HSK 1 (150 TỪ + NGỮ PHÁP + 4 KỸ NĂNG)
 * Kiến trúc thống nhất: Mỗi cấp HSK = 2 Hồi (Hồi lẻ Giữa kỳ · Hồi chẵn Cuối kỳ), mỗi Hồi 12 Cảnh (2 Chặng 6+6).
 * - Hồi 1 (Giữa kỳ HSK 1): 75 từ HSK 1 (38 từ trong 12 cảnh + 37 từ Tầng 2 phủ kín chủ đề) + 4 kỹ năng.
 * - Hồi 2 (Cuối kỳ HSK 1): 75 từ HSK 1 còn lại (38 từ trong 12 cảnh + 37 từ Tầng 2 phủ kín chủ đề) + 4 kỹ năng.
 * Tổng cộng: Đúng 150/150 từ HSK 1 chuẩn không trùng lặp.
 */

export type VocabTier = 'story' | 'coverage';

export interface Hsk1MasterWord {
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip: string;
  tier: VocabTier;
  topic: string;
  hoi: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface ListeningDrillItem {
  id: string;
  audioHanzi: string;
  pinyin: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SpeakingDrillItem {
  id: string;
  speaker: string;
  context: string;
  hanzi: string;
  pinyin: string;
  vi: string;
  toneFocus: string;
}

export interface ReadingDrillBlock {
  title: string;
  hanziPassage: string;
  pinyinPassage: string;
  viTranslation: string;
  questions: {
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface WritingDrillItem {
  id: string;
  promptVi: string;
  targetHanzi: string;
  pinyin: string;
  tokens: string[];
  focusChars: string[];
}

export interface Hsk1FourSkillPack {
  hoi: number;
  examLabel: string;
  coverageSummary: string;
  listening: ListeningDrillItem[];
  speaking: SpeakingDrillItem[];
  reading: ReadingDrillBlock;
  writing: WritingDrillItem[];
}

export const HSK1_HOI1_WORDS_75: Hsk1MasterWord[] = [
  // TẦNG 1: 38 TỪ TRONG 12 CẢNH HỒI 1
  { hanzi: '我', pinyin: 'wǒ', meaning: 'Tôi, ta', tip: 'Đại từ ngôi thứ nhất: 我是李朝修.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn, cô, huynh', tip: 'Đại từ ngôi thứ hai: 你好！你叫什么名字？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '他', pinyin: 'tā', meaning: 'Anh ấy, ông ấy', tip: 'Bộ nhân đứng (亻) chỉ nam giới.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '她', pinyin: 'tā', meaning: 'Cô ấy, nàng ấy', tip: 'Bộ nữ (女) chỉ nữ giới: 她是我的朋友.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '我们', pinyin: 'wǒmen', meaning: 'Chúng ta, chúng tôi', tip: 'Thêm 们 sau đại từ nhân xưng để thành số nhiều.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '这', pinyin: 'zhè', meaning: 'Đây, này', tip: 'Chỉ vật/nơi ở gần: 这是长安西门茶馆.', tier: 'story', topic: 'Địa điểm & Chỉ thị', hoi: 1 },
  { hanzi: '那', pinyin: 'nà', meaning: 'Đó, kia', tip: 'Chỉ vật/nơi ở xa: 那个客人是谁？', tier: 'story', topic: 'Địa điểm & Chỉ thị', hoi: 1 },
  { hanzi: '哪', pinyin: 'nǎ', meaning: 'Nào', tip: 'Dùng hỏi lựa chọn: 哪位是李公子？', tier: 'story', topic: 'Địa điểm & Chỉ thị', hoi: 1 },
  { hanzi: '哪儿', pinyin: 'nǎr', meaning: 'Ở đâu (đồng nghĩa 哪里)', tip: 'Khẩu ngữ hay dùng 哪儿, văn viết/lịch sự dùng 哪里.', tier: 'story', topic: 'Địa điểm & Chỉ thị', hoi: 1 },
  { hanzi: '谁', pinyin: 'shéi', meaning: 'Ai', tip: 'Hỏi người: 你是谁？那个客人是谁？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '什么', pinyin: 'shénme', meaning: 'Cái gì', tip: 'Đặt đúng vị trí tân ngữ: 这是什么？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '怎么', pinyin: 'zěnme', meaning: 'Thế nào, sao lại', tip: 'Hỏi cách thức hoặc nguyên nhân: 我怎么在这里？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt, khỏe, được', tip: 'Bộ nữ (女) + tử (子) ghép thành tốt đẹp: 你好！', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '请', pinyin: 'qǐng', meaning: 'Xin mời, xin hỏi', tip: 'Đặt đầu câu để lịch sự: 请坐、请喝茶、请问.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '谢谢', pinyin: 'xièxie', meaning: 'Cảm ơn, đa tạ', tip: 'Âm tiết thứ hai đọc thanh nhẹ.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '不客气', pinyin: 'bú kèqi', meaning: 'Đừng khách sáo', tip: 'Đáp lại 谢谢; 不 biến điệu thanh 2 trước 客 (thanh 4).', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '对不起', pinyin: 'duìbuqǐ', meaning: 'Xin lỗi', tip: 'Lời xin lỗi khi va chạm hay làm phiền.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '没关系', pinyin: 'méiguānxi', meaning: 'Không sao đâu', tip: 'Đáp lại nhẹ nhàng sau 对不起.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '再见', pinyin: 'zàijiàn', meaning: 'Tạm biệt, hẹn gặp lại', tip: '再 (lại) + 见 (gặp).', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '叫', pinyin: 'jiào', meaning: 'Tên là, gọi', tip: 'Giới thiệu họ tên: 我叫沈清鸾.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '名字', pinyin: 'míngzi', meaning: 'Tên gọi', tip: '请问，你叫什么名字？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '是', pinyin: 'shì', meaning: 'Là', tip: 'Nối A = B, phủ định bằng 不是.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '不', pinyin: 'bù', meaning: 'Không', tip: 'Đọc thanh 2 (bú) trước âm tiết thanh 4: 不是, 不去.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '吗', pinyin: 'ma', meaning: 'Phải không? (trợ từ)', tip: 'Thêm cuối câu trần thuật để tạo câu hỏi Có/Không.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '呢', pinyin: 'ne', meaning: 'Còn... thì sao?', tip: 'Hỏi ngược gọn nhẹ: 我叫沈清鸾，你呢？', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '的', pinyin: 'de', meaning: 'Của (trợ từ định ngữ)', tip: 'Chủ sở hữu + 的 + Danh từ: 我的朋友.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '在', pinyin: 'zài', meaning: 'Ở tại', tip: 'Chủ ngữ + 在 + Nơi chốn: 书房在那边.', tier: 'story', topic: 'Địa điểm & Chỉ thị', hoi: 1 },
  { hanzi: '有', pinyin: 'yǒu', meaning: 'Có', tip: '我有东西要给您; phủ định luôn dùng 没有.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },
  { hanzi: '去', pinyin: 'qù', meaning: 'Đi (tới nơi khác)', tip: '我们先去书房，不去客栈.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '来', pinyin: 'lái', meaning: 'Đến, tới', tip: '欢迎再来！(Hoan nghênh lần sau lại tới).', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '坐', pinyin: 'zuò', meaning: 'Ngồi / đi (phương tiện)', tip: 'Hai người (人人) ngồi trên đất (土): 请坐！', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '喝', pinyin: 'hē', meaning: 'Uống', tip: 'Có bộ khẩu (口): 请喝茶！', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '茶', pinyin: 'chá', meaning: 'Trà', tip: 'Thảo đầu (艹) + nhân (人) + mộc (木): người giữa cỏ cây.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '水', pinyin: 'shuǐ', meaning: 'Nước', tip: 'Chữ tượng hình dòng nước chảy: 喝水.', tier: 'story', topic: 'Quán trà & Lễ nghi', hoi: 1 },
  { hanzi: '小姐', pinyin: 'xiǎojiě', meaning: 'Tiểu thư, cô', tip: 'Cách gọi lịch sự nữ giới: 这位小姐，请坐！', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '朋友', pinyin: 'péngyou', meaning: 'Bạn bè, bằng hữu', tip: '她是我的朋友，沈清鸾.', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '人', pinyin: 'rén', meaning: 'Người', tip: '你们是长安人吗？', tier: 'story', topic: 'Xưng hô & Giao tiếp', hoi: 1 },
  { hanzi: '很', pinyin: 'hěn', meaning: 'Rất', tip: 'Đặt trước tính từ làm vị ngữ: 这茶很香、很近.', tier: 'story', topic: 'Cấu trúc cốt lõi', hoi: 1 },

  // TẦNG 2: 37 TỪ PHỦ KÍN HSK 1 (CHỦ ĐỀ SỐ ĐẾM, NGHỀ NGHIỆP & 4 KỸ NĂNG)
  { hanzi: '一', pinyin: 'yī', meaning: 'Số 1', tip: 'Một nét ngang duy nhất; biến điệu theo âm sau.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '二', pinyin: 'èr', meaning: 'Số 2', tip: 'Dùng khi đếm số: 一、二、三 (trước lượng từ dùng 两).', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '三', pinyin: 'sān', meaning: 'Số 3', tip: 'Ba nét ngang xếp tầng.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '四', pinyin: 'sì', meaning: 'Số 4', tip: 'Thanh 4 đọc dứt khoát.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '五', pinyin: 'wǔ', meaning: 'Số 5', tip: 'Thanh 3 xuống thấp rồi lên.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '六', pinyin: 'liù', meaning: 'Số 6', tip: 'Số may mắn, thanh 4.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '七', pinyin: 'qī', meaning: 'Số 7', tip: 'Thanh 1 đọc ngang cao.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '八', pinyin: 'bā', meaning: 'Số 8', tip: 'Hai nét phẩy mác đối xứng.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '九', pinyin: 'jiǔ', meaning: 'Số 9', tip: 'Thanh 3: 九岁 (chín tuổi).', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '十', pinyin: 'shí', meaning: 'Số 10', tip: 'Hình chữ thập (+): 十五 (mười lăm).', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '零', pinyin: 'líng', meaning: 'Số 0', tip: 'Dùng đọc số phòng, năm, giờ lẻ.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '个', pinyin: 'gè', meaning: 'Cái, chiếc, người', tip: 'Lượng từ thông dụng nhất trong tiếng Trung: 一个人.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '多少', pinyin: 'duōshao', meaning: 'Bao nhiêu', tip: 'Hỏi số lượng lớn (thường > 10) hoặc giá tiền.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },
  { hanzi: '几', pinyin: 'jǐ', meaning: 'Mấy', tip: 'Hỏi số lượng nhỏ (< 10), đi kèm lượng từ: 几个人.', tier: 'coverage', topic: 'Số đếm & Lượng từ', hoi: 1 },

  { hanzi: '先生', pinyin: 'xiānsheng', meaning: 'Tiên sinh, ông, ngài', tip: 'Cách gọi tôn kính nam giới: 李先生.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'Thầy giáo, cô giáo', tip: 'Xưng hô trang trọng với người dạy học.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '学生', pinyin: 'xuésheng', meaning: 'Học sinh, môn sinh', tip: '我是学生 (Ta là học trò).', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '同学', pinyin: 'tóngxué', meaning: 'Bạn học, đồng môn', tip: '同 (cùng) + 学 (học).', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '医生', pinyin: 'yīshēng', meaning: 'Bác sĩ, lang y', tip: 'Gắn với tuyến lang y Ngụy Hồng Linh ở Trường An.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '中国', pinyin: 'Zhōngguó', meaning: 'Trung Quốc', tip: '中 (giữa) + 国 (nước): 中国人.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '北京', pinyin: 'Běijīng', meaning: 'Bắc Kinh', tip: '北 (bắc) + 京 (kinh đô).', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '学校', pinyin: 'xuéxiào', meaning: 'Trường học, học đường', tip: '我去学校学习汉语.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'Bệnh viện, y quán', tip: '医生在医院工作.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '学习', pinyin: 'xuéxí', meaning: 'Học tập', tip: '学习汉语 (học tiếng Hán).', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'Công việc, làm việc', tip: 'Vừa là động từ vừa là danh từ: 你在哪儿工作？', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },
  { hanzi: '汉语', pinyin: 'Hànyǔ', meaning: 'Tiếng Hán', tip: '我会说一点儿汉语.', tier: 'coverage', topic: 'Nghề nghiệp & Học tập', hoi: 1 },

  { hanzi: '怎么样', pinyin: 'zěnmeyàng', meaning: 'Thế nào, ra sao', tip: 'Hỏi cảm nhận/ý kiến: 这茶怎么样？', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '太', pinyin: 'tài', meaning: 'Quá, lắm', tip: 'Thường đi cặp 太……了: 太好了！', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '都', pinyin: 'dōu', meaning: 'Đều', tip: 'Đặt trước động từ: 我们都是朋友.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '和', pinyin: 'hé', meaning: 'Và', tip: 'Nối 2 danh từ (không nối 2 mệnh đề): 茶和水.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '了', pinyin: 'le', meaning: 'Rồi (trợ từ động thái)', tip: 'Biểu thị sự việc hoàn thành hoặc thay đổi trạng thái.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '喂', pinyin: 'wèi', meaning: 'Alo, này', tip: 'Mở đầu khi gọi điện hoặc cất tiếng gọi từ xa.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '爱', pinyin: 'ài', meaning: 'Yêu, thích', tip: '我爱喝茶 (Ta rất thích uống trà).', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '听', pinyin: 'tīng', meaning: 'Nghe', tip: 'Kỹ năng Nghe (听力): 请听！', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '说', pinyin: 'shuō', meaning: 'Nói', tip: 'Kỹ năng Nói: 说汉语.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '读', pinyin: 'dú', meaning: 'Đọc thành tiếng', tip: 'Kỹ năng Đọc: 请读这个词.', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
  { hanzi: '写', pinyin: 'xiě', meaning: 'Viết', tip: 'Kỹ năng Viết: 写汉字 (viết chữ Hán).', tier: 'coverage', topic: 'Cấu trúc & 4 Kỹ năng', hoi: 1 },
];

export const HSK1_HOI2_WORDS_75: Hsk1MasterWord[] = [
  // TẦNG 1: 38 TỪ TRONG 12 CẢNH HỒI 2
  { hanzi: '书', pinyin: 'shū', meaning: 'Sách, cổ thư', tip: '桌上有五本书.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '东西', pinyin: 'dōngxi', meaning: 'Đồ vật, thứ', tip: '东 + 西 nghĩa bóng là đồ đạc, 西 đọc thanh nhẹ.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '钱', pinyin: 'qián', meaning: 'Tiền bạc', tip: '我没有很多钱.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '衣服', pinyin: 'yīfu', meaning: 'Quần áo, y phục', tip: '新衣服 (y phục mới).', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '没有', pinyin: 'méiyǒu', meaning: 'Không có', tip: 'Phủ định duy nhất của 有 (tuyệt đối không nói 不有).', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '没', pinyin: 'méi', meaning: 'Không, chưa', tip: 'Phủ định quá khứ hoặc rút gọn của 没有: 我没看见.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '本', pinyin: 'běn', meaning: 'Quyển, cuốn', tip: 'Lượng từ cho sách vở: 五本书.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '桌子', pinyin: 'zhuōzi', meaning: 'Cái bàn', tip: '桌子上 (trên mặt bàn).', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '椅子', pinyin: 'yǐzi', meaning: 'Cái ghế', tip: 'Bộ mộc (木): đồ gỗ trong thư phòng.', tier: 'story', topic: 'Thư phòng & Đồ vật', hoi: 2 },
  { hanzi: '上', pinyin: 'shàng', meaning: 'Trên, lên', tip: 'Phương vị từ đặt sau danh từ: 桌子上.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '下', pinyin: 'xià', meaning: 'Dưới, xuống', tip: '下面有东西 (phía dưới có đồ vật).', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '里', pinyin: 'lǐ', meaning: 'Bên trong', tip: '书里没有那张纸 (trong sách không có tờ giấy đó).', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '前面', pinyin: 'qiánmiàn', meaning: 'Phía trước', tip: 'Chỉ vị trí không gian trước mặt.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '后面', pinyin: 'hòumiàn', meaning: 'Phía sau', tip: 'Chỉ vị trí phía sau lưng.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '家', pinyin: 'jiā', meaning: 'Nhà, gia đình', tip: '你家有几口人？(Nhà muội có mấy người?).', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '爸爸', pinyin: 'bàba', meaning: 'Bố, phụ thân', tip: 'Âm tiết sau đọc thanh nhẹ.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '妈妈', pinyin: 'māma', meaning: 'Mẹ, mẫu thân', tip: 'Có bộ nữ (女) bên trái.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '儿子', pinyin: 'érzi', meaning: 'Con trai', tip: '子 đọc thanh nhẹ.', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '女儿', pinyin: 'nǚ\'ér', meaning: 'Con gái', tip: '女 (nữ) + 儿 (con).', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '岁', pinyin: 'suì', meaning: 'Tuổi', tip: '我今年七岁！(Năm nay đệ bảy tuổi!).', tier: 'story', topic: 'Phương vị & Gia đình', hoi: 2 },
  { hanzi: '认识', pinyin: 'rènshi', meaning: 'Quen biết', tip: '认识你们很高兴.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '高兴', pinyin: 'gāoxìng', meaning: 'Vui vẻ, hân hoan', tip: '认识大家我太高兴了！', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'Xinh đẹp, đẹp đẽ', tip: '这里很漂亮，也很大！', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '大', pinyin: 'dà', meaning: 'Lớn, rộng', tip: 'Hình người dang rộng hai tay.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '小', pinyin: 'xiǎo', meaning: 'Nhỏ, bé', tip: 'Trái nghĩa với 大: 小妹妹.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '会', pinyin: 'huì', meaning: 'Biết (kỹ năng), sẽ', tip: '你会写汉字吗？(Ngài biết viết chữ Hán không?).', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '能', pinyin: 'néng', meaning: 'Có thể (năng lực/cho phép)', tip: '我能看这本书吗？', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '想', pinyin: 'xiǎng', meaning: 'Muốn, nghĩ, nhớ', tip: '我想喝热茶，也想吃一点儿点心.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'Thích', tip: '他很喜欢看书.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '看', pinyin: 'kàn', meaning: 'Xem, đọc, nhìn', tip: 'Tay (手) che trên mắt (目): 看书 (đọc sách).', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '看见', pinyin: 'kànjiàn', meaning: 'Nhìn thấy (kết quả)', tip: 'Phủ định: 我没有看见.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '一点儿', pinyin: 'yìdiǎnr', meaning: 'Một chút, một ít', tip: 'Đặt sau động từ: 会写一点儿汉字.', tier: 'story', topic: 'Kỹ năng & Cảm nhận', hoi: 2 },
  { hanzi: '现在', pinyin: 'xiànzài', meaning: 'Bây giờ, hiện tại', tip: '现在几点了？', tier: 'story', topic: 'Thời gian & Hẹn ước', hoi: 2 },
  { hanzi: '点', pinyin: 'diǎn', meaning: 'Giờ (trên đồng hồ)', tip: '上午十点 (10 giờ sáng).', tier: 'story', topic: 'Thời gian & Hẹn ước', hoi: 2 },
  { hanzi: '上午', pinyin: 'shàngwǔ', meaning: 'Buổi sáng', tip: '明天上午九点，我们去西市.', tier: 'story', topic: 'Thời gian & Hẹn ước', hoi: 2 },
  { hanzi: '中午', pinyin: 'zhōngwǔ', meaning: 'Buổi trưa', tip: '中午十二点一起吃饭.', tier: 'story', topic: 'Thời gian & Hẹn ước', hoi: 2 },
  { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'Buổi chiều', tip: 'Thứ tự tiếng Trung luôn từ lớn đến nhỏ: 明天下午三点.', tier: 'story', topic: 'Thời gian & Hẹn ước', hoi: 2 },
  { hanzi: '吃', pinyin: 'chī', meaning: 'Ăn', tip: 'Có bộ khẩu (口): 吃饭、吃点心.', tier: 'story', topic: 'Ẩm thực & Mua sắm', hoi: 2 },

  // TẦNG 2: 37 TỪ PHỦ KÍN HSK 1 (NGÀY THÁNG, ẨM THỰC, THỜI TIẾT & DI CHUYỂN)
  { hanzi: '年', pinyin: 'nián', meaning: 'Năm', tip: '今年 (năm nay), 明年 (năm sau).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '月', pinyin: 'yuè', meaning: 'Tháng / Mặt trăng', tip: 'Số + 月 = tên tháng: 五月 (tháng 5).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '号', pinyin: 'hào', meaning: 'Ngày (trong tháng)', tip: 'Khẩu ngữ: 五月十号 (ngày 10 tháng 5).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '星期', pinyin: 'xīngqī', meaning: 'Tuần, thứ', tip: '星期一 (Thứ 2) → 星期六 (Thứ 7), 星期天 (Chủ nhật).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '今天', pinyin: 'jīntiān', meaning: 'Hôm nay', tip: '今天的午饭很好吃！', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '明天', pinyin: 'míngtiān', meaning: 'Ngày mai', tip: '明天上午九点见！', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'Hôm qua', tip: '昨天我去书房了.', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '分钟', pinyin: 'fēnzhōng', meaning: 'Phút', tip: '十分钟 (10 phút).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '时候', pinyin: 'shíhou', meaning: 'Lúc, khi', tip: '什么时候？(Khi nào?).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '睡觉', pinyin: 'shuìjiào', meaning: 'Đi ngủ', tip: 'Động từ ly hợp: 晚上十点睡觉.', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '打电话', pinyin: 'dǎ diànhuà', meaning: 'Gọi điện thoại', tip: '给朋友打电话 (gọi điện cho bạn).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },
  { hanzi: '住', pinyin: 'zhù', meaning: 'Sống, ở tại', tip: '我住在长安 (Ta sống ở Trường An).', tier: 'coverage', topic: 'Lịch & Sinh hoạt', hoi: 2 },

  { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'Quán ăn, khách sạn', tip: 'Tương đương tửu điếm / khách điếm.', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'Cơm trắng', tip: '吃米饭 (ăn cơm).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '菜', pinyin: 'cài', meaning: 'Món ăn, rau', tip: '中国菜很好吃！', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'Hoa quả, trái cây', tip: '买水果 (mua hoa quả).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'Quả táo', tip: '三个苹果 (ba quả táo).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '杯子', pinyin: 'bēizi', meaning: 'Cái chén, cái cốc', tip: 'Lượng từ rút gọn là 杯: 一杯茶.', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '块', pinyin: 'kuài', meaning: 'Đồng (tiền), miếng', tip: '十块钱 (10 tệ) / 一块玉 (một miếng ngọc).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '买', pinyin: 'mǎi', meaning: 'Mua', tip: '去商店买衣服 (đi tiệm mua quần áo).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'Cửa hàng, phố tiệm', tip: '西市有很多商店.', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '少', pinyin: 'shǎo', meaning: 'Ít', tip: 'Trái nghĩa với 多.', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '多', pinyin: 'duō', meaning: 'Nhiều', tip: '有很多书 (có rất nhiều sách).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '猫', pinyin: 'māo', meaning: 'Con mèo', tip: '小猫 (chú mèo nhỏ).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },
  { hanzi: '狗', pinyin: 'gǒu', meaning: 'Con chó', tip: '小狗 (chú chó nhỏ).', tier: 'coverage', topic: 'Ẩm thực & Mua sắm', hoi: 2 },

  { hanzi: '天气', pinyin: 'tiānqì', meaning: 'Thời tiết', tip: '今天天气怎么样？', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '下雨', pinyin: 'xiàyǔ', meaning: 'Trời mưa', tip: '今天下雨了 (Hôm nay trời mưa rồi).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '冷', pinyin: 'lěng', meaning: 'Lạnh', tip: 'Bộ băng 2 chấm (冫): 今天很冷.', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '热', pinyin: 'rè', meaning: 'Nóng', tip: '热茶 (trà nóng), 天气很热.', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '飞机', pinyin: 'fēijī', meaning: 'Máy bay', tip: '坐飞机 (đi máy bay).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'Xe taxi', tip: '坐出租车去火车站.', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '火车站', pinyin: 'huǒchēzhàn', meaning: 'Ga tàu hỏa', tip: '火 (lửa) + 车 (xe) + 站 (trạm).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '开', pinyin: 'kāi', meaning: 'Mở, lái (xe)', tip: '开门 (mở cửa), 开车 (lái xe).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '回', pinyin: 'huí', meaning: 'Quay về, trở về', tip: '回家 (về nhà).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '做', pinyin: 'zuò', meaning: 'Làm, chế biến', tip: '做饭 (nấu cơm), 做什么工作？', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '电影', pinyin: 'diànyǐng', meaning: 'Phim ảnh, điện ảnh', tip: '看电影 (xem phim).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
  { hanzi: '电视', pinyin: 'diànshì', meaning: 'Tivi, truyền hình', tip: '看电视 (xem tivi); mở rộng 电脑 (diànnǎo - máy tính).', tier: 'coverage', topic: 'Thời tiết & Di chuyển', hoi: 2 },
];

export const HSK1_ALL_150_WORDS: Hsk1MasterWord[] = [
  ...HSK1_HOI1_WORDS_75,
  ...HSK1_HOI2_WORDS_75,
];

export const HSK1_FOUR_SKILL_PACKS: Record<1 | 2, Hsk1FourSkillPack> = {
  1: {
    hoi: 1,
    examLabel: 'Gói 4 Kỹ Năng Giữa Kỳ HSK 1 (Phủ 75/150 Từ)',
    coverageSummary:
      'Kết hợp 12 cảnh truyện Hồi 1 (38 từ) + 37 từ Tầng 2 (Số đếm 0–10, Nghề nghiệp, Học tập & 4 kỹ năng) để hoàn tất trọn vẹn nửa đầu HSK 1.',
    listening: [
      {
        id: 'h1-listen-1',
        audioHanzi: '你们今天去客栈还是去书房？',
        pinyin: 'Nǐmen jīntiān qù kèzhàn háishi qù shūfáng?',
        question: 'Trương Phương Hà đang hỏi hai vị điều gì?',
        options: [
          'Hôm nay hai vị đi khách điếm hay đi thư phòng?',
          'Hai vị muốn uống trà hay uống nước?',
          'Hôm nay hai vị là người Trường An phải không?',
        ],
        correctIndex: 0,
        explanation: '还是 dùng trong câu hỏi lựa chọn A hay B: 去客栈 (đi khách điếm) 还是 去书房 (đi thư phòng).',
      },
      {
        id: 'h1-listen-2',
        audioHanzi: '我不是长安人，她是我的朋友。',
        pinyin: 'Wǒ bú shì Cháng\'ān rén, tā shì wǒ de péngyou.',
        question: 'Nghe kỹ và chọn thông tin đúng về Lý Triêu Tu:',
        options: [
          'Chàng là tiểu nhị quán trà Trường An.',
          'Chàng không phải người Trường An và giới thiệu bạn của mình.',
          'Chàng là thầy giáo ở Bắc Kinh.',
        ],
        correctIndex: 1,
        explanation: '不是 (không phải) + 长安人; 她是我的朋友 (nàng là bạn của ta).',
      },
      {
        id: 'h1-listen-3',
        audioHanzi: '王老师在学校工作，医生在医院工作。',
        pinyin: 'Wáng lǎoshī zài xuéxiào gōngzuò, yīshēng zài yīyuàn gōngzuò.',
        question: 'Câu Tầng 2 này nhắc tới 2 nghề nghiệp nào?',
        options: [
          'Học sinh và bạn học',
          'Thầy giáo ở trường học và bác sĩ ở bệnh viện',
          'Tiểu thư và tiên sinh ở quán trà',
        ],
        correctIndex: 1,
        explanation: '老师 (thầy giáo) — 学校 (trường học); 医生 (bác sĩ) — 医院 (bệnh viện); 工作 (làm việc).',
      },
    ],
    speaking: [
      {
        id: 'h1-speak-1',
        speaker: 'Lý Triêu Tu',
        context: 'Xin lỗi & xưng họ tên rõ ràng',
        hanzi: '对不起！我姓李，叫李朝修。请问，你叫什么名字？',
        pinyin: 'Duìbuqǐ! Wǒ xìng Lǐ, jiào Lǐ Zhāoxiū. Qǐngwèn, nǐ jiào shénme míngzi?',
        vi: 'Xin lỗi! Ta họ Lý, tên Lý Triêu Tu. Xin hỏi, cô tên là gì?',
        toneFocus: 'Chú ý thanh nhẹ ở 名字 (míngzi) và 对不起 (duìbuqǐ).',
      },
      {
        id: 'h1-speak-2',
        speaker: 'Trương Phương Hà',
        context: 'Mời trà & đáp lời không khách sáo',
        hanzi: '这位小姐，请坐，请喝茶！不客气！',
        pinyin: 'Zhè wèi xiǎojiě, qǐng zuò, qǐng hē chá! Bú kèqi!',
        vi: 'Vị tiểu thư này, mời ngồi, mời uống trà! Đừng khách sáo!',
        toneFocus: 'Biến điệu 不客气 đọc thành bú kèqi (thanh 2 + thanh 4).',
      },
      {
        id: 'h1-speak-3',
        speaker: 'Luyện 4 kỹ năng (Tầng 2)',
        context: 'Nói về việc học tiếng Hán',
        hanzi: '我们都是学生，我们在学校学习听、说、读、写汉语。',
        pinyin: 'Wǒmen dōu shì xuésheng, wǒmen zài xuéxiào xuéxí tīng, shuō, dú, xiě Hànyǔ.',
        vi: 'Chúng ta đều là học trò, chúng ta học nghe, nói, đọc, viết tiếng Hán ở trường.',
        toneFocus: 'Rèn 4 động từ kỹ năng liên tiếp: 听 (1) · 说 (1) · 读 (2) · 写 (3).',
      },
    ],
    reading: {
      title: 'Bản Ghi Quán Trà Cửa Tây (Đọc hiểu HSK 1 — Nửa đầu)',
      hanziPassage:
        '你好！我叫李朝修，我不是长安人。今天我和我的朋友沈清鸾去西门茶馆喝茶。茶馆的伙计叫张芳河，他很热情。九岁的林秀英来茶馆，她有东西要给我。我们都是好朋友，我也爱学习汉语！',
      pinyinPassage:
        'Nǐ hǎo! Wǒ jiào Lǐ Zhāoxiū, wǒ bú shì Cháng\'ān rén. Jīntiān wǒ hé wǒ de péngyou Shěn Qīngluán qù Xīmén cháguǎn hē chá. Cháguǎn de huǒji jiào Zhāng Fānghé, tā hěn rèqíng. Jiǔ suì de Lín Xiùyīng lái cháguǎn, tā yǒu dōngxi yào gěi wǒ. Wǒmen dōu shì hǎo péngyou, wǒ yě ài xuéxí Hànyǔ!',
      viTranslation:
        'Xin chào! Ta tên là Lý Triêu Tu, ta không phải người Trường An. Hôm nay ta và bạn Thẩm Thanh Loan tới quán trà Cửa Tây uống trà. Tiểu nhị quán trà tên Trương Phương Hà, huynh ấy rất nhiệt tình. Bé Lâm Tú Anh 9 tuổi tới quán trà, bé có đồ vật muốn đưa cho ta. Chúng ta đều là bạn tốt, ta cũng thích học tiếng Hán!',
      questions: [
        {
          id: 'h1-read-q1',
          prompt: 'Lý Triêu Tu cùng ai tới quán trà Cửa Tây uống trà?',
          options: ['沈清鸾 (Thẩm Thanh Loan)', '王老师 (Thầy Vương)', '北京医生 (Bác sĩ Bắc Kinh)'],
          correctIndex: 0,
          explanation: 'Đoạn văn nêu rõ: 我和我的朋友沈清鸾去西门茶馆喝茶.',
        },
        {
          id: 'h1-read-q2',
          prompt: 'Bé Lâm Tú Anh năm nay mấy tuổi và tới quán trà để làm gì?',
          options: [
            '七岁 · Đi học ở trường',
            '九岁 · Có đồ vật muốn đưa cho Lý Triêu Tu',
            '十岁 · Tới tìm bác sĩ ở y quán',
          ],
          correctIndex: 1,
          explanation: '九岁的林秀英来茶馆，她有东西要给我 (Lâm Tú Anh 9 tuổi tới đưa đồ vật).',
        },
      ],
    },
    writing: [
      {
        id: 'h1-write-1',
        promptVi: 'Ghép câu: "Xin hỏi, thư phòng ở đâu?"',
        targetHanzi: '请问，书房在哪里？',
        pinyin: 'Qǐngwèn, shūfáng zài nǎlǐ?',
        tokens: ['请问，', '书房', '在', '哪里？'],
        focusChars: ['请', '问', '在'],
      },
      {
        id: 'h1-write-2',
        promptVi: 'Ghép câu: "Chúng tôi đều là học sinh Trung Quốc."',
        targetHanzi: '我们都是中国学生。',
        pinyin: 'Wǒmen dōu shì Zhōngguó xuésheng.',
        tokens: ['我们', '都', '是', '中国', '学生。'],
        focusChars: ['我', '是', '学'],
      },
    ],
  },
  2: {
    hoi: 2,
    examLabel: 'Gói 4 Kỹ Năng Cuối Kỳ HSK 1 (Phủ Đủ 150/150 Từ)',
    coverageSummary:
      'Kết hợp 12 cảnh truyện Hồi 2 (38 từ) + 37 từ Tầng 2 (Ngày tháng, Ẩm thực, Thời tiết & Phương tiện) — chạm mốc 100% HSK 1 trước khi lên HSK 2!',
    listening: [
      {
        id: 'h2-listen-1',
        audioHanzi: '上面没有书，但是下面有东西！',
        pinyin: 'Shàngmiàn méiyǒu shū, dànshì xiàmiàn yǒu dōngxi!',
        question: 'Lý Triêu Tu vừa phát hiện điều gì trong chiếc hộp gỗ?',
        options: [
          'Phía trên không có sách, nhưng phía dưới có đồ vật.',
          'Phía trên có năm quyển sách và một cái chén.',
          'Trong hộp không có gì cả.',
        ],
        correctIndex: 0,
        explanation: '上面没有书 (phía trên không có sách) + 下面有东西 (phía dưới có đồ vật).',
      },
      {
        id: 'h2-listen-2',
        audioHanzi: '明天上午九点，我们去西市，好吗？',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen qù Xīshì, hǎo ma?',
        question: 'Bùi Chiêu Ly hẹn mọi người đi Tây Thị vào lúc nào?',
        options: [
          '12 giờ trưa hôm nay',
          '9 giờ sáng ngày mai',
          '10 giờ sáng hôm qua',
        ],
        correctIndex: 1,
        explanation: '明天 (ngày mai) + 上午 (buổi sáng) + 九点 (9 giờ).',
      },
      {
        id: 'h2-listen-3',
        audioHanzi: '今天天气很冷，下午下雨了，我们坐出租车回家吧。',
        pinyin: 'Jīntiān tiānqì hěn lěng, xiàwǔ xiàyǔ le, wǒmen zuò chūzūchē huíjiā ba.',
        question: 'Câu Tầng 2 này mô tả thời tiết và cách di chuyển ra sao?',
        options: [
          'Trời rất nóng, đi máy bay tới Bắc Kinh.',
          'Trời rất lạnh, buổi chiều mưa rồi, đi taxi về nhà.',
          'Trời đẹp, đi bộ tới cửa hàng mua táo.',
        ],
        correctIndex: 1,
        explanation: '冷 (lạnh), 下雨 (trời mưa), 坐出租车 (đi taxi), 回家 (về nhà).',
      },
    ],
    speaking: [
      {
        id: 'h2-speak-1',
        speaker: 'Lâm An Nhược',
        context: 'Giới thiệu gia đình & tuổi tác',
        hanzi: '我家有五口人：爸爸、妈妈、我、妹妹和弟弟。弟弟今年七岁！',
        pinyin: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, wǒ, mèimei hé dìdi. Dìdi jīnnián qī suì!',
        vi: 'Nhà muội có 5 người: cha, mẹ, muội, em gái và em trai. Em trai năm nay 7 tuổi!',
        toneFocus: 'Nhấn rõ lượng từ 口 (kǒu) và từ nối 和 (hé) trước thành viên cuối.',
      },
      {
        id: 'h2-speak-2',
        speaker: 'Lý Triêu Tu',
        context: 'Nói về kỹ năng & sở thích với 会 / 想',
        hanzi: '我会说一点儿汉语，也会写一点儿汉字。我想喝热茶！',
        pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě yìdiǎnr Hànzì. Wǒ xiǎng hē rè chá!',
        vi: 'Ta biết nói một chút tiếng Hán, cũng biết viết một chút chữ Hán. Ta muốn uống trà nóng!',
        toneFocus: 'Phân biệt 会 (biết kỹ năng qua học tập) và 想 (mong muốn).',
      },
      {
        id: 'h2-speak-3',
        speaker: 'Luyện ngày tháng & mua sắm (Tầng 2)',
        context: 'Hẹn lịch & mua hoa quả',
        hanzi: '今天是五月十号星期三，我去商店买苹果和水果，十块钱！',
        pinyin: 'Jīntiān shì wǔ yuè shí hào xīngqīsān, wǒ qù shāngdiàn mǎi píngguǒ hé shuǐguǒ, shí kuài qián!',
        vi: 'Hôm nay là Thứ Tư ngày 10 tháng 5, ta đi cửa hàng mua táo và hoa quả, giá 10 đồng!',
        toneFocus: 'Thứ tự thời gian chuẩn Trung: Tháng (五月) → Ngày (十号) → Thứ (星期三).',
      },
    ],
    reading: {
      title: 'Nhật Ký Thư Phòng Lâm Gia (Đọc hiểu HSK 1 — Nửa sau)',
      hanziPassage:
        '今天上午十点，我们在林家书房认识了林安若和七岁的弟弟林俊明。桌子上有五本书，书里没有那张纸。中午十二点，大家一起吃米饭、中国菜和一点儿热茶，太好吃了！明天星期四，如果不下雨，上午九点我们去西市商店买东西。',
      pinyinPassage:
        'Jīntiān shàngwǔ shí diǎn, wǒmen zài Línjiā shūfáng rènshi le Lín Ānruò hé qī suì de dìdi Lín Jùnmíng. Zhuōzi shàng yǒu wǔ běn shū, shū lǐ méiyǒu nà zhāng zhǐ. Zhōngwǔ shí\'èr diǎn, dàjiā yìqǐ chī mǐfàn, Zhōngguó cài hé yìdiǎnr rè chá, tài hǎochī le! Míngtiān xīngqīsì, rúguǒ bú xiàyǔ, shàngwǔ jiǔ diǎn wǒmen qù Xīshì shāngdiàn mǎi dōngxi.',
      viTranslation:
        '10 giờ sáng nay, chúng tôi quen biết Lâm An Nhược và em trai 7 tuổi Lâm Tuấn Minh tại thư phòng Lâm gia. Trên bàn có 5 quyển sách, trong sách không có tờ giấy đó. 12 giờ trưa, mọi người cùng ăn cơm, món ăn Trung Hoa và uống chút trà nóng, ngon tuyệt! Ngày mai là Thứ Năm, nếu trời không mưa, 9 giờ sáng chúng tôi sẽ tới cửa tiệm Tây Thị mua đồ.',
      questions: [
        {
          id: 'h2-read-q1',
          prompt: 'Trên bàn trong thư phòng có mấy quyển sách và thứ gì không thấy bên trong?',
          options: [
            '3 quyển sách · Thiếu chén trà',
            '5 quyển sách · Không có tờ giấy mật thư đó',
            '10 quyển sách · Không có quần áo mới',
          ],
          correctIndex: 1,
          explanation: '桌子上有五本书，书里没有那张纸 (Có 5 quyển sách, trong sách không có tờ giấy đó).',
        },
        {
          id: 'h2-read-q2',
          prompt: 'Ngày mai là thứ mấy và 9 giờ sáng mọi người dự định làm gì?',
          options: [
            'Thứ Năm · Nếu không mưa sẽ đi cửa tiệm Tây Thị mua đồ',
            'Thứ Hai · Ở nhà ngủ và xem tivi',
            'Thứ Bảy · Đi ga tàu hỏa đón bạn',
          ],
          correctIndex: 0,
          explanation: '明天星期四 (ngày mai thứ Năm), 如果不下雨 (nếu không mưa), 上午九点去西市商店买东西.',
        },
      ],
    },
    writing: [
      {
        id: 'h2-write-1',
        promptVi: 'Ghép câu: "Tôi không có nhiều tiền, nhưng tôi thích đọc sách."',
        targetHanzi: '我没有很多钱，但是我喜欢看书。',
        pinyin: 'Wǒ méiyǒu hěn duō qián, dànshì wǒ xǐhuan kànshū.',
        tokens: ['我', '没有', '很多钱，', '但是', '我喜欢', '看书。'],
        focusChars: ['没', '有', '书'],
      },
      {
        id: 'h2-write-2',
        promptVi: 'Ghép câu: "9 giờ sáng mai, chúng ta đi Tây Thị nhé?"',
        targetHanzi: '明天上午九点，我们去西市，好吗？',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen qù Xīshì, hǎo ma?',
        tokens: ['明天', '上午九点，', '我们', '去西市，', '好吗？'],
        focusChars: ['明', '天', '点'],
      },
    ],
  },
};

export interface Hsk1CoverageStats {
  totalUniqueWords: number;
  hoi1Count: number;
  hoi2Count: number;
  storyTierCount: number;
  coverageTierCount: number;
  duplicateCount: number;
}

export function getHsk1CoverageStats(): Hsk1CoverageStats {
  const seen = new Set<string>();
  let duplicates = 0;
  let storyTierCount = 0;
  let coverageTierCount = 0;

  for (const w of HSK1_ALL_150_WORDS) {
    if (seen.has(w.hanzi)) {
      duplicates += 1;
    } else {
      seen.add(w.hanzi);
    }
    if (w.tier === 'story') storyTierCount += 1;
    else coverageTierCount += 1;
  }

  return {
    totalUniqueWords: seen.size,
    hoi1Count: HSK1_HOI1_WORDS_75.length,
    hoi2Count: HSK1_HOI2_WORDS_75.length,
    storyTierCount,
    coverageTierCount,
    duplicateCount: duplicates,
  };
}

export function getHsk1WordsByHoi(hoi: 1 | 2): Hsk1MasterWord[] {
  return hoi === 1 ? HSK1_HOI1_WORDS_75 : HSK1_HOI2_WORDS_75;
}

/**
 * Phân bổ chuẩn 150 từ HSK 1 cho lộ trình 12 Hồi × 6 Cảnh (72 cảnh/cấp HSK):
 * - Quyển Thượng (Hồi 1–6 · Giữa kỳ HSK 1): 6 Hồi × 13 từ = 78 từ
 * - Quyển Hạ (Hồi 7–12 · Cuối kỳ HSK 1): 6 Hồi × 12 từ = 72 từ
 * Tổng cộng phủ kín 150/150 từ HSK 1 không trùng lặp, mỗi buổi học nhẹ nhàng ~12–13 từ!
 */
export function getHsk1WordsForHoi12(hoi: number): Hsk1MasterWord[] {
  const clamped = Math.max(1, Math.min(12, Math.floor(hoi)));
  let start = 0;
  for (let h = 1; h < clamped; h += 1) {
    start += h <= 6 ? 13 : 12;
  }
  const size = clamped <= 6 ? 13 : 12;
  return HSK1_ALL_150_WORDS.slice(start, start + size);
}

/**
 * Gói luyện 4 Kỹ Năng (Nghe – Nói – Đọc – Viết) riêng cho từng Hồi (mỗi Hồi 6 cảnh)
 * trong cấu trúc chuẩn 12 Hồi × 6 Cảnh (72 cảnh/HSK 1): Quyển Thượng (Hồi 1–6) & Quyển Hạ (Hồi 7–10+).
 */
export const HSK1_12HOI_FOUR_SKILL_PACKS: Record<
  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12,
  Hsk1FourSkillPack
> = {
  1: {
    hoi: 1,
    examLabel: '4 Kỹ Năng Hồi 1 · Quyển Thượng (6 Cảnh · 13/150 Từ HSK 1)',
    coverageSummary:
      'Luyện Nghe–Nói–Đọc–Viết ngay trên bối cảnh cổng thành Tây & quán trà Trường An: chào hỏi, xin lỗi, hỏi tên và chọn hướng đi với 还是.',
    listening: [
      {
        id: 'h1-listen-1',
        audioHanzi: '对不起，我撞到你了！— 没关系！',
        pinyin: 'Duìbuqǐ, wǒ zhuàngdào nǐ le! — Méiguānxi!',
        question: 'Lý Triêu Tu vừa nói gì khi va vào Thẩm Thanh Loan và nàng đáp lại ra sao?',
        options: [
          'Cảm ơn nàng — Đừng khách sáo!',
          'Xin lỗi, ta đụng trúng cô rồi — Không sao đâu!',
          'Tạm biệt — Hẹn gặp ngày mai!',
        ],
        correctIndex: 1,
        explanation: '对不起 (xin lỗi) luôn đi cặp lịch sự với 没关系 (không sao đâu).',
      },
      {
        id: 'h1-listen-2',
        audioHanzi: '两位，你们今天去客栈还是去书房？',
        pinyin: 'Liǎng wèi, nǐmen jīntiān qù kèzhàn háishi qù shūfáng?',
        question: 'Tiểu nhị Trương Phương Hà đang hỏi hai vị khách chọn đi đâu?',
        options: [
          'Đi khách điếm hay đi thư phòng?',
          'Uống trà nóng hay uống nước lạnh?',
          'Đi bệnh viện hay đi trường học?',
        ],
        correctIndex: 0,
        explanation: 'A 还是 B là câu hỏi lựa chọn: 去客栈 (đi khách điếm) 还是 去书房 (hay đi thư phòng).',
      },
      {
        id: 'h1-listen-3',
        audioHanzi: '你好！请问，你叫什么名字？— 我叫沈清鸾。',
        pinyin: 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi? — Wǒ jiào Shěn Qīngluán.',
        question: 'Đoạn hội thoại trên bàn trà dùng để làm gì?',
        options: [
          'Hỏi đường ra cổng thành Tây',
          'Hỏi giá một ấm trà hoa cúc',
          'Lịch sự chào hỏi và hỏi tên nhau',
        ],
        correctIndex: 2,
        explanation: '请问，你叫什么名字？ là mẫu câu chuẩn HSK 1 để hỏi tên lịch sự.',
      },
    ],
    speaking: HSK1_FOUR_SKILL_PACKS[1].speaking.slice(0, 2).concat([
      {
        id: 'h1-speak-3',
        speaker: 'Lý Triêu Tu',
        context: 'Chọn đi thư phòng thay vì khách điếm',
        hanzi: '我们先去书房，不去客栈。',
        pinyin: 'Wǒmen xiān qù shūfáng, bú qù kèzhàn.',
        vi: 'Chúng ta đi thư phòng trước, không đi khách điếm.',
        toneFocus: 'Chú ý biến điệu 不去 đọc thành bú qù (thanh 2 + thanh 4).',
      },
    ]),
    reading: {
      title: 'Gặp Gỡ Tại Quán Trà Cửa Tây (Đọc hiểu Hồi 1)',
      hanziPassage:
        '你好！我叫李朝修。今天我在长安西门遇到一位姑娘，她叫沈清鸾。我们一起去西门茶馆喝茶。茶馆的伙计张芳河很热情，他说：“两位请坐，请喝茶！”今天我们先去书房，不去客栈。',
      pinyinPassage:
        "Nǐ hǎo! Wǒ jiào Lǐ Zhāoxiū. Jīntiān wǒ zài Cháng'ān Xīmén yùdào yí wèi gūniang, tā jiào Shěn Qīngluán. Wǒmen yìqǐ qù Xīmén cháguǎn hē chá. Cháguǎn de huǒji Zhāng Fānghé hěn rèqíng, tā shuō: “Liǎng wèi qǐng zuò, qǐng hē chá!” Jīntiān wǒmen xiān qù shūfáng, bú qù kèzhàn.",
      viTranslation:
        'Xin chào! Ta tên là Lý Triêu Tu. Hôm nay ta gặp một cô nương ở cửa Tây Trường An, nàng tên Thẩm Thanh Loan. Chúng ta cùng tới quán trà Cửa Tây uống trà. Tiểu nhị Trương Phương Hà rất nhiệt tình, huynh ấy nói: “Mời hai vị ngồi, mời uống trà!” Hôm nay chúng ta đi thư phòng trước, không đi khách điếm.',
      questions: [
        {
          id: 'h1-read-q1',
          prompt: 'Lý Triêu Tu cùng ai tới quán trà Cửa Tây uống trà?',
          options: ['沈清鸾 (Thẩm Thanh Loan)', '裴昭璃 (Bùi Chiêu Ly)', '林安若 (Lâm An Nhược)'],
          correctIndex: 0,
          explanation: 'Đoạn văn nêu rõ: 她叫沈清鸾。我们一起去西门茶馆喝茶.',
        },
        {
          id: 'h1-read-q2',
          prompt: 'Sau khi uống trà, hai người quyết định đi đâu trước?',
          options: ['Đi khách điếm nghỉ ngơi', 'Đi thư phòng trước', 'Ra ngoài cổng thành'],
          correctIndex: 1,
          explanation: '今天我们先去书房，不去客栈 (Hôm nay đi thư phòng trước, không đi khách điếm).',
        },
      ],
    },
    writing: [
      {
        id: 'h1-write-1',
        promptVi: 'Ghép câu: "Xin hỏi, cô tên là gì?"',
        targetHanzi: '请问，你叫什么名字？',
        pinyin: 'Qǐngwèn, nǐ jiào shénme míngzi?',
        tokens: ['请问，', '你', '叫', '什么', '名字？'],
        focusChars: ['请', '叫', '名'],
      },
      {
        id: 'h1-write-2',
        promptVi: 'Ghép câu: "Chúng ta đi thư phòng trước."',
        targetHanzi: '我们先去书房。',
        pinyin: 'Wǒmen xiān qù shūfáng.',
        tokens: ['我们', '先', '去', '书房。'],
        focusChars: ['我', '去', '书'],
      },
    ],
  },

  2: {
    hoi: 2,
    examLabel: '4 Kỹ Năng Hồi 2 · Quyển Thượng (6 Cảnh · 26/150 Từ HSK 1)',
    coverageSummary:
      'Luyện Nghe–Nói–Đọc–Viết xoay quanh phủ định 不是, đại từ 谁/哪里, nhận chiếc trâm gỗ từ bé Lâm Tú Anh và hỏi đường tới thư phòng.',
    listening: [
      {
        id: 'h2-listen-1',
        audioHanzi: '我不是长安人，她是我的朋友沈清鸾。',
        pinyin: "Wǒ bú shì Cháng'ān rén, tā shì wǒ de péngyou Shěn Qīngluán.",
        question: 'Lý Triêu Tu trả lời Trương Phương Hà điều gì?',
        options: [
          'Ta là người Trường An, nàng là em gái ta.',
          'Ta không phải người Trường An, nàng là bạn của ta Thẩm Thanh Loan.',
          'Ta không quen ai ở Trường An cả.',
        ],
        correctIndex: 1,
        explanation: '不是 (không phải) + 我的朋友 (bạn của ta).',
      },
      {
        id: 'h2-listen-2',
        audioHanzi: '我叫林秀英！我有东西要给您。',
        pinyin: 'Wǒ jiào Lín Xiùyīng! Wǒ yǒu dōngxi yào gěi nín.',
        question: 'Bé Lâm Tú Anh chạy vào quán trà để làm gì?',
        options: [
          'Gọi một ấm trà nóng mang về nhà',
          'Hỏi thăm đường tới Tây Thị',
          'Đưa một món đồ vật (trâm gỗ) cho Lý công tử',
        ],
        correctIndex: 2,
        explanation: '我有东西要给您 (Muội có đồ vật cần đưa cho ngài).',
      },
      {
        id: 'h2-listen-3',
        audioHanzi: '书房在那边，很近！我带你们去吧！',
        pinyin: 'Shūfáng zài nàbiān, hěn jìn! Wǒ dài nǐmen qù ba!',
        question: 'Thư phòng Lâm gia nằm ở đâu theo lời Lâm Tú Anh?',
        options: [
          'Ở đằng kia, rất gần, bé sẽ dẫn hai người đi',
          'Rất xa ngoài cổng Đông',
          'Hôm nay thư phòng đóng cửa',
        ],
        correctIndex: 0,
        explanation: '在那边 (ở đằng kia) + 很近 (rất gần).',
      },
    ],
    speaking: [
      {
        id: 'h2-speak-1',
        speaker: 'Lý Triêu Tu',
        context: 'Xác nhận thân phận với 不是 & giới thiệu bạn',
        hanzi: '我不是长安人。她是我的朋友，沈清鸾。',
        pinyin: "Wǒ bú shì Cháng'ān rén. Tā shì wǒ de péngyou, Shěn Qīngluán.",
        vi: 'Ta không phải người Trường An. Nàng là bạn của ta, Thẩm Thanh Loan.',
        toneFocus: 'Biến điệu 不是 đọc là bú shì; 朋友 đọc thanh nhẹ ở 友 (péngyou).',
      },
      {
        id: 'h2-speak-2',
        speaker: 'Lâm Tú Anh',
        context: 'Tìm đúng Lý công tử và trao trâm gỗ',
        hanzi: '请问，哪位是李公子？这是一支木簪，留给您的！',
        pinyin: 'Qǐngwèn, nǎ wèi shì Lǐ gōngzǐ? Zhè shì yì zhī mùzān, liú gěi nín de!',
        vi: 'Xin hỏi vị nào là Lý công tử? Đây là một chiếc trâm gỗ để lại cho ngài!',
        toneFocus: 'Phân biệt rõ thanh 3 ở 哪 (nǎ) và thanh 2 ở 您 (nín).',
      },
      {
        id: 'h2-speak-3',
        speaker: 'Thẩm Thanh Loan',
        context: 'Hỏi vị trí thư phòng & chào tạm biệt',
        hanzi: '秀英，书房在哪里？张大哥，再见！',
        pinyin: 'Xiùyīng, shūfáng zài nǎlǐ? Zhāng dàgē, zàijiàn!',
        vi: 'Tú Anh, thư phòng ở đâu? Trương đại ca, tạm biệt!',
        toneFocus: 'Luyện 哪里 (nǎlǐ) thanh 3 biến điệu thành ná lǐ và 再见 (zàijiàn) hai thanh 4.',
      },
    ],
    reading: {
      title: 'Chiếc Trâm Gỗ & Cô Bé Đưa Tin (Đọc hiểu Hồi 2)',
      hanziPassage:
        '张芳河问：“你们是长安人吗？”李朝修说：“我不是长安人，沈清鸾是我的朋友。”这时，九岁的林秀英跑进茶馆，她说：“请问，哪位是李公子？林家书房的一位客人留下一支木簪给您！”沈清鸾问书房在哪里，秀英笑着带他们一起去书房。',
      pinyinPassage:
        "Zhāng Fānghé wèn: “Nǐmen shì Cháng'ān rén ma?” Lǐ Zhāoxiū shuō: “Wǒ bú shì Cháng'ān rén, Shěn Qīngluán shì wǒ de péngyou.” Zhè shí, jiǔ suì de Lín Xiùyīng pǎo jìn cháguǎn, tā shuō: “Qǐngwèn, nǎ wèi shì Lǐ gōngzǐ? Línjiā shūfáng de yí wèi kèrén liúxià yì zhī mùzān gěi nín!” Shěn Qīngluán wèn shūfáng zài nǎlǐ, Xiùyīng xiàozhe dài tāmen yìqǐ qù shūfáng.",
      viTranslation:
        'Trương Phương Hà hỏi: “Các vị là người Trường An phải không?” Lý Triêu Tu đáp: “Ta không phải người Trường An, Thẩm Thanh Loan là bạn của ta.” Đúng lúc đó, bé Lâm Tú Anh 9 tuổi chạy vào quán trà nói: “Xin hỏi vị nào là Lý công tử? Một vị khách ở thư phòng Lâm gia để lại một chiếc trâm gỗ cho ngài!” Thẩm Thanh Loan hỏi thư phòng ở đâu, Tú Anh cười tươi dẫn hai người cùng đi tới thư phòng.',
      questions: [
        {
          id: 'h2-read-q1',
          prompt: 'Bé Lâm Tú Anh mang món đồ gì từ thư phòng Lâm gia tới?',
          options: ['Một quyển sách cũ', 'Một chiếc trâm gỗ (一支木簪)', 'Một chén trà nóng'],
          correctIndex: 1,
          explanation: 'Đoạn văn nêu rõ: 留下一支木簪给您 (để lại một chiếc trâm gỗ cho ngài).',
        },
        {
          id: 'h2-read-q2',
          prompt: 'Cuối đoạn, ai là người dẫn đường tới thư phòng?',
          options: ['Lâm Tú Anh (林秀英)', 'Trương Phương Hà (张芳河)', 'Lâm Văn Tuân'],
          correctIndex: 0,
          explanation: '秀英笑着带他们一起去书房 (Tú Anh cười dẫn họ cùng tới thư phòng).',
        },
      ],
    },
    writing: [
      {
        id: 'h2-write-1',
        promptVi: 'Ghép câu: "Xin hỏi, thư phòng ở đâu?"',
        targetHanzi: '请问，书房在哪里？',
        pinyin: 'Qǐngwèn, shūfáng zài nǎlǐ?',
        tokens: ['请问，', '书房', '在', '哪里？'],
        focusChars: ['在', '哪', '里'],
      },
      {
        id: 'h2-write-2',
        promptVi: 'Ghép câu: "Nàng là bạn của ta."',
        targetHanzi: '她是我的朋友。',
        pinyin: 'Tā shì wǒ de péngyou.',
        tokens: ['她', '是', '我的', '朋友。'],
        focusChars: ['她', '的', '友'],
      },
    ],
  },

  3: {
    hoi: 3,
    examLabel: '4 Kỹ Năng Hồi 3 · Quyển Thượng (6 Cảnh · 39/150 Từ HSK 1)',
    coverageSummary:
      'Luyện Nghe–Nói–Đọc–Viết trọng tâm quy tắc vàng 没有 (cấm dùng 不有), sở hữu 的, phân biệt 这/那/哪 và diện kiến Bùi Chiêu Ly.',
    listening: [
      {
        id: 'h3-listen-1',
        audioHanzi: '上面没有书，但是下面有东西！',
        pinyin: 'Shàngmiàn méiyǒu shū, dànshì xiàmiàn yǒu dōngxi!',
        question: 'Lý Triêu Tu phát hiện điều gì trong chiếc hộp gỗ đáy kép?',
        options: [
          'Phía trên không có sách, nhưng phía dưới có đồ vật.',
          'Phía trên có ba quyển sách, phía dưới trống rỗng.',
          'Trong hộp có một ấm trà nóng.',
        ],
        correctIndex: 0,
        explanation: '上面没有书 (trên không có sách) đối lập với 下面有东西 (dưới có đồ vật).',
      },
      {
        id: 'h3-listen-2',
        audioHanzi: '那支玉簪是我的。我姓裴，叫裴昭璃。',
        pinyin: 'Nà zhī yùzān shì wǒ de. Wǒ xìng Péi, jiào Péi Zhāolí.',
        question: 'Ai là chủ nhân thực sự của chiếc trâm ngọc hạc mây?',
        options: ['Lâm An Nhược', 'Thẩm Thanh Loan', 'Bùi Chiêu Ly (裴昭璃)'],
        correctIndex: 2,
        explanation: '那支玉簪是我的 — Bùi Chiêu Ly tự xưng họ Bùi, tên Chiêu Ly.',
      },
      {
        id: 'h3-listen-3',
        audioHanzi: '这是我的茶，这是裴小姐的玉簪。那是什么书？',
        pinyin: 'Zhè shì wǒ de chá, zhè shì Péi xiǎojiě de yùzān. Nà shì shénme shū?',
        question: 'Lý Triêu Tu đang phân loại các đồ vật nào trên bàn?',
        options: [
          'Trà của chàng, trâm ngọc của Bùi tiểu thư và cuốn sách cũ',
          'Bánh hoa quế và bản đồ Tây Thị',
          'Áo mới và tiền bạc',
        ],
        correctIndex: 0,
        explanation: 'Luyện kết hợp sở hữu 我的 / 裴小姐的 cùng chỉ thị 这 / 那.',
      },
    ],
    speaking: [
      {
        id: 'h3-speak-1',
        speaker: 'Lý Triêu Tu',
        context: 'Sửa lỗi vàng 没有 thay cho 不有',
        hanzi: '明白了！上面没有书，但是下面有东西！',
        pinyin: 'Míngbai le! Shàngmiàn méiyǒu shū, dànshì xiàmiàn yǒu dōngxi!',
        vi: 'Hiểu rồi! Phía trên không có sách, nhưng phía dưới có đồ vật!',
        toneFocus: 'Đọc rõ 没有 (méiyǒu: thanh 2 + thanh 3) — tuyệt đối không ghép 不有.',
      },
      {
        id: 'h3-speak-2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Nhận vật tín & xưng danh',
        hanzi: '那支玉簪是我的。我姓裴，叫裴昭璃。',
        pinyin: 'Nà zhī yùzān shì wǒ de. Wǒ xìng Péi, jiào Péi Zhāolí.',
        vi: 'Chiếc trâm ngọc kia là của ta. Ta họ Bùi, tên Bùi Chiêu Ly.',
        toneFocus: 'Nhấn mạnh 的 cuối câu biểu thị sở hữu: 是我的 (là của ta).',
      },
      {
        id: 'h3-speak-3',
        speaker: 'Lâm An Nhược',
        context: 'Mời khách chọn món đồ trong hộp gỗ',
        hanzi: '桌上有三件东西，公子先看哪一件？',
        pinyin: 'Zhuō shàng yǒu sān jiàn dōngxi, gōngzǐ xiān kàn nǎ yí jiàn?',
        vi: 'Trên bàn có ba món đồ, công tử xem món nào trước?',
        toneFocus: 'Biến điệu 一件 đọc là yí jiàn (thanh 2 trước thanh 4).',
      },
    ],
    reading: {
      title: 'Chiếc Hộp Đáy Kép Tại Thư Phòng Lâm Gia (Đọc hiểu Hồi 3)',
      hanziPassage:
        '林安若请李朝修和沈清鸾进书房。桌子上有一个木盒。盒子的上面没有书，但是下面有一支玉簪和一本旧档案。这时，裴昭璃走进书房说：“那支玉簪和那支木簪都是我的。我不是坏人，我找的人就是李公子。”',
      pinyinPassage:
        "Lín Ānruò qǐng Lǐ Zhāoxiū hé Shěn Qīngluán jìn shūfáng. Zhuōzi shàng yǒu yí ge mùhé. Hézi de shàngmiàn méiyǒu shū, dànshì xiàmiàn yǒu yì zhī yùzān hé yì běn jiù dàng'àn. Zhè shí, Péi Zhāolí zǒu jìn shūfáng shuō: “Nà zhī yùzān hé nà zhī mùzān dōu shì wǒ de. Wǒ bú shì huàirén, wǒ zhǎo de rén jiù shì Lǐ gōngzǐ.”",
      viTranslation:
        'Lâm An Nhược mời Lý Triêu Tu và Thẩm Thanh Loan vào thư phòng. Trên bàn có một chiếc hộp gỗ. Phía trên hộp không có sách, nhưng phía dưới có một chiếc trâm ngọc và một tập hồ sơ cũ. Đúng lúc ấy, Bùi Chiêu Ly bước vào nói: “Chiếc trâm ngọc kia và chiếc trâm gỗ kia đều là của ta. Ta không phải người xấu, người ta tìm chính là Lý công tử.”',
      questions: [
        {
          id: 'h3-read-q1',
          prompt: 'Phía dưới đáy kép của chiếc hộp gỗ có những gì?',
          options: [
            'Một chiếc trâm ngọc và một tập hồ sơ cũ',
            'Năm quyển sách luật và bánh hoa quế',
            'Không có gì cả',
          ],
          correctIndex: 0,
          explanation: '下面有一支玉簪和一本旧档案 (bên dưới có 1 trâm ngọc và 1 tập hồ sơ cũ).',
        },
        {
          id: 'h3-read-q2',
          prompt: 'Bùi Chiêu Ly đến thư phòng để tìm ai?',
          options: ['Tìm Trương Phương Hà', 'Tìm Lý công tử (Lý Triêu Tu)', 'Tìm bé Tuấn Minh'],
          correctIndex: 1,
          explanation: '我找的人就是李公子 (Người ta tìm chính là Lý công tử).',
        },
      ],
    },
    writing: [
      {
        id: 'h3-write-1',
        promptVi: 'Ghép câu: "Phía trên không có sách."',
        targetHanzi: '上面没有书。',
        pinyin: 'Shàngmiàn méiyǒu shū.',
        tokens: ['上面', '没有', '书。'],
        focusChars: ['没', '有', '书'],
      },
      {
        id: 'h3-write-2',
        promptVi: 'Ghép câu: "Đây là sách của ai?"',
        targetHanzi: '这是谁的书？',
        pinyin: 'Zhè shì shéi de shū?',
        tokens: ['这', '是', '谁的', '书？'],
        focusChars: ['这', '谁', '的'],
      },
    ],
  },

  4: {
    hoi: 4,
    examLabel: '4 Kỹ Năng Hồi 4 · Quyển Thượng (6 Cảnh · 52/150 Từ HSK 1)',
    coverageSummary:
      'Luyện Nghe–Nói–Đọc–Viết về gia đình 5 người, tuổi tác (岁), kỹ năng viết chữ Hán (会), đếm số (五本书), giờ giấc và hẹn 9h sáng mai Tây Thị.',
    listening: [
      {
        id: 'h4-listen-1',
        audioHanzi: '我家有五口人。我今年七岁，秀英九岁，姐姐十五岁！',
        pinyin: 'Wǒ jiā yǒu wǔ kǒu rén. Wǒ jīnnián qī suì, Xiùyīng jiǔ suì, jiějie shíwǔ suì!',
        question: 'Nhà bé Lâm Tuấn Minh có mấy người và năm nay bé mấy tuổi?',
        options: [
          'Có 3 người · Bé 9 tuổi',
          'Có 5 người · Bé 7 tuổi',
          'Có 5 người · Bé 15 tuổi',
        ],
        correctIndex: 1,
        explanation: '五口人 (5 người trong gia đình) · 七岁 (7 tuổi).',
      },
      {
        id: 'h4-listen-2',
        audioHanzi: '我会说一点儿汉语，也会写一点儿汉字。',
        pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě yìdiǎnr Hànzì.',
        question: 'Lý Triêu Tu trả lời Bùi Chiêu Ly về khả năng tiếng Hán như thế nào?',
        options: [
          'Biết nói một chút tiếng Hán và cũng biết viết một chút chữ Hán.',
          'Không biết viết chữ Hán chút nào.',
          'Chỉ biết đọc sách, không biết nói.',
        ],
        correctIndex: 0,
        explanation: '会 + động từ diễn tả kỹ năng học được (会说 / 会写).',
      },
      {
        id: 'h4-listen-3',
        audioHanzi: '明天上午九点，我们去西市，好吗？— 太好了！',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen qù Xīshì, hǎo ma? — Tài hǎo le!',
        question: 'Cả nhóm hẹn nhau đi Tây Thị vào lúc mấy giờ?',
        options: ['10 giờ sáng hôm nay', '9 giờ sáng ngày mai', '5 giờ chiều ngày mai'],
        correctIndex: 1,
        explanation: '明天 (ngày mai) + 上午 (buổi sáng) + 九点 (9 giờ) theo thứ tự Lớn → Nhỏ.',
      },
    ],
    speaking: [
      {
        id: 'h4-speak-1',
        speaker: 'Lâm Tuấn Minh',
        context: 'Giới thiệu tuổi 3 chị em Lâm gia',
        hanzi: '我今年七岁！秀英九岁，姐姐十五岁！',
        pinyin: 'Wǒ jīnnián qī suì! Xiùyīng jiǔ suì, jiějie shíwǔ suì!',
        vi: 'Năm nay đệ bảy tuổi! Chị Tú Anh chín tuổi, đại tỷ mười lăm tuổi!',
        toneFocus: 'Rèn số đếm 七 (1), 九 (3), 十五 (2+3) cùng 岁 (suì, thanh 4).',
      },
      {
        id: 'h4-speak-2',
        speaker: 'Lý Triêu Tu',
        context: 'Nói về khả năng dùng 会 + 一点儿',
        hanzi: '我会说一点儿汉语，也会写一点儿汉字。',
        pinyin: 'Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě yìdiǎnr Hànzì.',
        vi: 'Ta biết nói một chút tiếng Hán, cũng biết viết một chút chữ Hán.',
        toneFocus: 'Chú ý cuốn lưỡi nhẹ ở 一点儿 (yìdiǎnr) và âm bật hơi ở 汉字 (Hànzì).',
      },
      {
        id: 'h4-speak-3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Đặt lịch hẹn chuẩn trật tự thời gian tiếng Trung',
        hanzi: '明天上午九点，我们去西市，好吗？',
        pinyin: 'Míngtiān shàngwǔ jiǔ diǎn, wǒmen qù Xīshì, hǎo ma?',
        vi: 'Chín giờ sáng mai chúng ta đi Tây Thị, được không?',
        toneFocus: 'Ngắt nhịp nhẹ sau 明天上午九点 để câu hẹn mềm mại, tự nhiên.',
      },
    ],
    reading: HSK1_FOUR_SKILL_PACKS[2].reading,
    writing: HSK1_FOUR_SKILL_PACKS[2].writing,
  },

  5: {
    hoi: 5,
    examLabel: '4 Kỹ Năng Hồi 5 · Quyển Thượng (6 Cảnh · 65/150 Từ HSK 1)',
    coverageSummary:
      'Luyện Nghe–Nói–Đọc–Viết tại phiên chợ Tây Thị cùng Trình Vân Lăng và Tô Minh Nguyệt: hỏi giá (多少钱/块), mua sắm (买/商店/水果/杯子) và so sánh 多/少.',
    listening: [
      {
        id: 'h5-listen-1',
        audioHanzi: '请问，三个苹果多少钱？— 三个苹果五块钱。',
        pinyin: 'Qǐngwèn, sān ge píngguǒ duōshao qián? — Sān ge píngguǒ wǔ kuài qián.',
        question: 'Ba quả táo ở sạp hoa quả Tây Thị có giá bao nhiêu?',
        options: ['3 đồng (三块钱)', '5 đồng (五块钱)', '10 đồng (十块钱)'],
        correctIndex: 1,
        explanation: '三个苹果五块钱 (Ba quả táo năm đồng).',
      },
      {
        id: 'h5-listen-2',
        audioHanzi: '老板娘，这个青瓷杯子很漂亮，多少钱？',
        pinyin: 'Lǎobǎnniáng, zhège qīngcí bēizi hěn piàoliang, duōshao qián?',
        question: 'Lý Triêu Tu đang hỏi chưởng quỹ Trình Vân Lăng giá của món đồ nào?',
        options: ['Chiếc chén sứ thanh từ (杯子)', 'Bộ y phục gấm mới (衣服)', 'Quyển nhạc phổ cổ'],
        correctIndex: 0,
        explanation: '这个青瓷杯子 (chiếc chén sứ thanh từ này) + 多少钱 (bao nhiêu tiền).',
      },
      {
        id: 'h5-listen-3',
        audioHanzi: '我叫苏明月。这张纸上的印章很像长安府档案库的！',
        pinyin: "Wǒ jiào Sū Míngyuè. Zhè zhāng zhǐ shàng de yìnzhāng hěn xiàng Cháng'ānfǔ dàng'ànkù de!",
        question: 'Tô Minh Nguyệt phát hiện dấu triện đỏ trên trang nhạc phổ giống với nơi nào?',
        options: [
          'Quán trà Cửa Tây',
          'Thư phòng nhà họ Lâm',
          'Kho lưu trữ Phủ Nha Trường An (长安府档案库)',
        ],
        correctIndex: 2,
        explanation: 'Đầu mối dẫn thẳng cả nhóm sang Hồi 6 tại kho công văn Phủ Nha Trường An.',
      },
    ],
    speaking: [
      {
        id: 'h5-speak-1',
        speaker: 'Thẩm Thanh Loan',
        context: 'Hỏi giá hoa quả tại phiên chợ Tây Thị',
        hanzi: '请问，水果多少钱？我想买三个苹果。',
        pinyin: 'Qǐngwèn, shuǐguǒ duōshao qián? Wǒ xiǎng mǎi sān ge píngguǒ.',
        vi: 'Xin hỏi hoa quả bao nhiêu tiền? Ta muốn mua ba quả táo.',
        toneFocus: 'Đọc rõ 多少 (duōshao: thanh 1 + thanh nhẹ) và 买 (mǎi: thanh 3 trầm).',
      },
      {
        id: 'h5-speak-2',
        speaker: 'Trình Vân Lăng',
        context: 'Chào mời khách chọn đồ trong tiệm cổ vật Tây Thị',
        hanzi: '西市商店很多！公子想买衣服还是买杯子？',
        pinyin: 'Xīshì shāngdiàn hěn duō! Gōngzǐ xiǎng mǎi yīfu háishi mǎi bēizi?',
        vi: 'Tây Thị có rất nhiều cửa tiệm! Công tử muốn mua y phục hay mua chén trà?',
        toneFocus: 'Phân biệt âm bật hơi nhẹ ở 还是 (háishi) và thanh nhẹ ở 衣服 (yīfu), 杯子 (bēizi).',
      },
      {
        id: 'h5-speak-3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Chia sẻ sở thích âm nhạc và chỉ đường sang phủ nha',
        hanzi: '我很喜欢听音乐。下午两点，你们去长安府档案库吧！',
        pinyin: "Wǒ hěn xǐhuan tīng yīnyuè. Xiàwǔ liǎng diǎn, nǐmen qù Cháng'ānfǔ dàng'ànkù ba!",
        vi: 'Ta rất thích nghe nhạc. Hai giờ chiều, mọi người hãy tới kho lưu trữ Phủ Nha Trường An đi!',
        toneFocus: 'Chú ý hai giờ dùng 两点 (liǎng diǎn), không dùng 二点.',
      },
    ],
    reading: {
      title: 'Phiên Chợ Tây Thị & Gác Trà Tô Minh Nguyệt (Đọc hiểu Hồi 5)',
      hanziPassage:
        '上午九点，李朝修、沈清鸾和裴昭璃来到西市。西市人很多，商店也很多。沈清鸾在水果店买了三个苹果，一共五块钱。后来他们在程云凌的店里看杯子，又在楼上认识了苏明月。苏明月说，那张纸上的红印章和长安府档案库有关！',
      pinyinPassage:
        "Shàngwǔ jiǔ diǎn, Lǐ Zhāoxiū, Shěn Qīngluán hé Péi Zhāolí láidào Xīshì. Xīshì rén hěn duō, shāngdiàn yě hěn duō. Shěn Qīngluán zài shuǐguǒdiàn mǎi le sān ge píngguǒ, yígòng wǔ kuài qián. Hòulái tāmen zài Chéng Yúnlíng de diàn lǐ kàn bēizi, yòu zài lóushàng rènshi le Sū Míngyuè. Sū Míngyuè shuō, nà zhāng zhǐ shàng de hóng yìnzhāng hé Cháng'ānfǔ dàng'ànkù yǒuguān!",
      viTranslation:
        'Chín giờ sáng, Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly đến Tây Thị. Tây Thị rất đông người, cửa hàng cũng rất nhiều. Thẩm Thanh Loan mua ba quả táo ở sạp hoa quả, tổng cộng hết năm đồng. Sau đó họ xem chén trà ở tiệm của Trình Vân Lăng, rồi quen biết Tô Minh Nguyệt trên lầu hai. Tô Minh Nguyệt nói dấu triện đỏ trên tờ giấy có liên quan tới kho lưu trữ Phủ Nha Trường An!',
      questions: [
        {
          id: 'h5-read-q1',
          prompt: 'Thẩm Thanh Loan đã mua gì ở sạp hoa quả và hết bao nhiêu tiền?',
          options: [
            'Ba quả táo, hết năm đồng (五块钱)',
            'Năm cái chén sứ, hết ba đồng',
            'Một bộ y phục mới, hết mười đồng',
          ],
          correctIndex: 0,
          explanation: '买了三个苹果，一共五块钱 (mua ba quả táo, tổng cộng 5 đồng).',
        },
        {
          id: 'h5-read-q2',
          prompt: 'Ai là người nhận ra dấu triện đỏ liên quan tới kho lưu trữ Phủ Nha Trường An?',
          options: ['Trương Phương Hà', 'Tô Minh Nguyệt (苏明月)', 'Lâm Tuấn Minh'],
          correctIndex: 1,
          explanation: '苏明月说，那张纸上的红印章和长安府档案库有关！',
        },
      ],
    },
    writing: [
      {
        id: 'h5-write-1',
        promptVi: 'Ghép câu: "Xin hỏi, cái chén này bao nhiêu tiền?"',
        targetHanzi: '请问，这个杯子多少钱？',
        pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?',
        tokens: ['请问，', '这个', '杯子', '多少钱？'],
        focusChars: ['杯', '多', '少'],
      },
      {
        id: 'h5-write-2',
        promptVi: 'Ghép câu: "Ta muốn mua ba quả táo."',
        targetHanzi: '我想买三个苹果。',
        pinyin: 'Wǒ xiǎng mǎi sān ge píngguǒ.',
        tokens: ['我', '想', '买', '三个', '苹果。'],
        focusChars: ['买', '三', '果'],
      },
    ],
  },

  6: {
    hoi: 6,
    examLabel: '4 Kỹ Năng Hồi 6 · Khép Quyển Thượng (6 Cảnh · 78/150 Từ HSK 1)',
    coverageSummary:
      'Tổng duyệt 4 kỹ năng khép Quyển Thượng (Hồi 1–6) tại Kho Công Văn Phủ Nha cùng Trình Nhật Linh & Ngụy Đồng Trọng: 在 + Địa điểm + Động từ, 先……再……, phương vị 前面/后面/里 và 都.',
    listening: [
      {
        id: 'h6-listen-1',
        audioHanzi: '书房在前面，档案库在后面。我们一起去吧！',
        pinyin: "Shūfáng zài qiánmiàn, dàng'ànkù zài hòumiàn. Wǒmen yìqǐ qù ba!",
        question: 'Theo lời Thẩm Thanh Loan, kho lưu trữ nằm ở vị trí nào trong Phủ Nha?',
        options: ['Ở phía trước cổng', 'Ở phía sau thư phòng (在后面)', 'Ở ngoài Tây Thị'],
        correctIndex: 1,
        explanation: '书房在前面 (thư phòng ở phía trước), 档案库在后面 (kho lưu trữ ở phía sau).',
      },
      {
        id: 'h6-listen-2',
        audioHanzi: '我们先看目录，再打开木箱找记录。',
        pinyin: 'Wǒmen xiān kàn mùlù, zài dǎkāi mùxiāng zhǎo jìlù.',
        question: 'Thủ thư Trình Nhật Linh dặn cả nhóm làm việc theo thứ tự nào?',
        options: [
          'Mở hòm gỗ trước rồi mới uống trà',
          'Đọc sách trước rồi về nhà ngủ',
          'Xem mục lục trước, sau đó mới mở hòm gỗ tìm ghi chép',
        ],
        correctIndex: 2,
        explanation: '先……再…… biểu thị trình tự hành động: 先看目录 (xem mục lục trước), 再打开木箱 (rồi mới mở hòm gỗ).',
      },
      {
        id: 'h6-listen-3',
        audioHanzi: '我每天学习汉语，先在书房看书，再去档案库工作。',
        pinyin: "Wǒ měitiān xuéxí Hànyǔ, xiān zài shūfáng kànshū, zài qù dàng'ànkù gōngzuò.",
        question: 'Lý Triêu Tu trình bày lịch trình công vụ mỗi ngày của mình như thế nào?',
        options: [
          'Đọc sách ở thư phòng trước, sau đó sang kho lưu trữ làm việc',
          'Chỉ ở nhà uống trà không đi làm',
          'Đi Tây Thị mua táo cả ngày',
        ],
        correctIndex: 0,
        explanation: 'Kết hợp chuẩn hai mẫu HSK 1: 在书房看书 và 去档案库工作 cùng cặp 先……再…….',
      },
    ],
    speaking: [
      {
        id: 'h6-speak-1',
        speaker: 'Thẩm Thanh Loan',
        context: 'Chỉ vị trí thư phòng & kho lưu trữ với 前面 / 后面',
        hanzi: '书房在前面，档案库在后面。',
        pinyin: "Shūfáng zài qiánmiàn, dàng'ànkù zài hòumiàn.",
        vi: 'Thư phòng ở phía trước, kho lưu trữ ở phía sau.',
        toneFocus: 'Đọc rõ thanh 2 của 前 (qián) và thanh 4 của 后 (hòu).',
      },
      {
        id: 'h6-speak-2',
        speaker: 'Trình Nhật Linh',
        context: 'Hướng dẫn quy trình tra hồ sơ với 先……再……',
        hanzi: '请进！我们先看目录，再打开木箱。',
        pinyin: 'Qǐng jìn! Wǒmen xiān kàn mùlù, zài dǎkāi mùxiāng.',
        vi: 'Mời vào! Chúng ta xem mục lục trước, rồi hãy mở hòm gỗ.',
        toneFocus: 'Nhấn rõ 先 (xiān, thanh 1) và 再 (zài, thanh 4) để tạo nhịp câu mạch lạc.',
      },
      {
        id: 'h6-speak-3',
        speaker: 'Lý Triêu Tu',
        context: 'Tổng kết Quyển Thượng trước Trình Nhật Linh & Ngụy Đồng Trọng',
        hanzi: '我们在档案库工作，大家都是好朋友！',
        pinyin: "Wǒmen zài dàng'ànkù gōngzuò, dàjiā dōu shì hǎo péngyou!",
        vi: 'Chúng ta làm việc ở kho lưu trữ, mọi người đều là bằng hữu tốt!',
        toneFocus: 'Phó từ 都 (dōu, thanh 1) luôn đặt trước động từ 是.',
      },
    ],
    reading: {
      title: 'Kho Công Văn Phủ Nha & Mật Chiếu Quyển Thượng (Đọc hiểu Hồi 6)',
      hanziPassage:
        '下午两点，李朝修、沈清鸾和裴昭璃来到长安府。书房在前面，档案库在后面。管理员程日灵请他们进去，并说：“我们先看目录，再打开木箱。”李朝修认真读记录，找到了带红印章的密卷。上司魏同仲笑着说：“你们都在这里认真工作，做得太好了！”',
      pinyinPassage:
        "Xiàwǔ liǎng diǎn, Lǐ Zhāoxiū, Shěn Qīngluán hé Péi Zhāolí láidào Cháng'ānfǔ. Shūfáng zài qiánmiàn, dàng'ànkù zài hòumiàn. Guǎnlǐyuán Chéng Rìlíng qǐng tāmen jìnqù, bìng shuō: “Wǒmen xiān kàn mùlù, zài dǎkāi mùxiāng.” Lǐ Zhāoxiū rènzhēn dú jìlù, zhǎodào le dài hóng yìnzhāng de mìjuàn. Shàngsī Wèi Tóngzhòng xiàozhe shuō: “Nǐmen dōu zài zhèlǐ rènzhēn gōngzuò, zuò de tài hǎo le!”",
      viTranslation:
        'Hai giờ chiều, Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly đến Phủ Nha Trường An. Thư phòng ở phía trước, kho lưu trữ ở phía sau. Thủ thư Trình Nhật Linh mời họ vào và nói: “Chúng ta xem mục lục trước, rồi hãy mở hòm gỗ.” Lý Triêu Tu chăm chú đọc ghi chép, tìm thấy cuộn mật văn có dấu triện đỏ. Thượng cấp Ngụy Đồng Trọng mỉm cười khen: “Các vị đều đang chăm chỉ làm việc ở đây, làm tốt lắm!”',
      questions: [
        {
          id: 'h6-read-q1',
          prompt: 'Ai là thủ thư tiếp đón cả nhóm tại kho lưu trữ Phủ Nha Trường An?',
          options: ['Trình Nhật Linh (程日灵)', 'Trình Vân Lăng (程云凌)', 'Trương Phương Hà'],
          correctIndex: 0,
          explanation: '管理员程日灵请他们进去 (Thủ thư Trình Nhật Linh mời họ vào).',
        },
        {
          id: 'h6-read-q2',
          prompt: 'Cả nhóm đã tìm thấy vật chứng gì bên trong hòm gỗ?',
          options: [
            'Một chiếc trâm gỗ cũ',
            'Cuộn mật văn có dấu triện đỏ (带红印章的密卷)',
            'Năm quả táo Tây Thị',
          ],
          correctIndex: 1,
          explanation: '找到了带红印章的密卷 (tìm thấy cuộn mật văn mang dấu triện đỏ).',
        },
      ],
    },
    writing: [
      {
        id: 'h6-write-1',
        promptVi: 'Ghép câu: "Ta đọc sách ở trong thư phòng."',
        targetHanzi: '我在书房看书。',
        pinyin: 'Wǒ zài shūfáng kànshū.',
        tokens: ['我', '在', '书房', '看书。'],
        focusChars: ['在', '书', '看'],
      },
      {
        id: 'h6-write-2',
        promptVi: 'Ghép câu: "Chúng ta đều là bạn tốt."',
        targetHanzi: '我们都是好朋友。',
        pinyin: 'Wǒmen dōu shì hǎo péngyou.',
        tokens: ['我们', '都', '是', '好朋友。'],
        focusChars: ['都', '是', '友'],
      },
    ],
  },

  7: {
    hoi: 7,
    examLabel: '4 Kỹ Năng Hồi 7 · Mở Quyển Hạ (6 Cảnh · 90/150 Từ HSK 1)',
    coverageSummary:
      'Mở màn Quyển Hạ tại Trà Lâu & Tửu Điếm Cửa Tây cùng bé Lâm Tú Anh và tiểu nhị vạm vỡ Trương Phương Hà: 回/住/坐, ẩm thực (饭店/米饭/菜/吃), thời gian (时候/分钟/睡觉) & thú cưng (猫/狗).',
    listening: [
      {
        id: 'h7-listen-1',
        audioHanzi: '李公子！我刚回茶馆，张大哥这里有新消息！',
        pinyin: 'Lǐ gōngzǐ! Wǒ gāng huí cháguǎn, Zhāng dàgē zhèlǐ yǒu xīn xiāoxi!',
        question: 'Bé Lâm Tú Anh chạy vào quán trà báo tin gì cho Lý Triêu Tu?',
        options: [
          'Bé vừa về quán trà, chỗ Trương đại ca có tin tức mới.',
          'Quán trà hôm nay đóng cửa không bán trà.',
          'Bé muốn mượn năm quyển sách mang về nhà.',
        ],
        correctIndex: 0,
        explanation: '刚回茶馆 (vừa quay về quán trà) + 张大哥这里有新消息 (chỗ Trương đại ca có tin mới).',
      },
      {
        id: 'h7-listen-2',
        audioHanzi: '大家请坐！十分钟后米饭和热菜就来了！',
        pinyin: 'Dàjiā qǐng zuò! Shí fēnzhōng hòu mǐfàn hé rè cài jiù lái le!',
        question: 'Trương Phương Hà hẹn bao lâu nữa cơm trắng và món nóng sẽ dọn ra?',
        options: ['5 phút nữa', '10 phút nữa (十分钟后)', '2 giờ nữa'],
        correctIndex: 1,
        explanation: '十分钟后 (sau 10 phút nữa) + 米饭和热菜 (cơm trắng và món ăn nóng).',
      },
      {
        id: 'h7-listen-3',
        audioHanzi: '吃饭的时候，桌子下面有一只小狗，椅子上有一只小猫！',
        pinyin: 'Chīfàn de shíhou, zhuōzi xiàmiàn yǒu yì zhī xiǎogǒu, yǐzi shàng yǒu yì zhī xiǎomāo!',
        question: 'Lúc ăn cơm ở tửu điếm, Thẩm Thanh Loan nhìn thấy hai con vật nhỏ ở đâu?',
        options: [
          'Chó con ở dưới bàn, mèo con ở trên ghế.',
          'Mèo con ở ngoài cổng, chó con trong thư phòng.',
          'Cả hai đều đang ngủ trên mái nhà.',
        ],
        correctIndex: 0,
        explanation: '吃饭的时候 (lúc ăn cơm) + 桌子下面有小狗 (dưới bàn có chó con) + 椅子上有小猫 (trên ghế có mèo con).',
      },
    ],
    speaking: [
      {
        id: 'h7-speak-1',
        speaker: 'Trương Phương Hà',
        context: 'Đón khách vạm vỡ hào sảng & mời ngồi ăn tối',
        hanzi: '李公子回来了！请坐，今晚在我们饭店吃米饭和中国菜吧！',
        pinyin: 'Lǐ gōngzǐ huílái le! Qǐng zuò, jīnwǎn zài wǒmen fàndiàn chī mǐfàn hé Zhōngguó cài ba!',
        vi: 'Lý công tử quay lại rồi! Mời ngồi, tối nay dùng cơm và món Trung Hoa ở quán ta nhé!',
        toneFocus: 'Đọc chắc thanh 2 ở 回 (huí) và thanh 4 ở 坐 (zuò), 饭店 (fàndiàn), 菜 (cài).',
      },
      {
        id: 'h7-speak-2',
        speaker: 'Lý Triêu Tu',
        context: 'Hỏi thời điểm xuất hiện khách lạ với 什么时候',
        hanzi: '请问张大哥，那个客人什么时候来过饭店？',
        pinyin: 'Qǐngwèn Zhāng dàgē, nàge kèrén shénme shíhou láiguo fàndiàn?',
        vi: 'Xin hỏi Trương đại ca, vị khách đó đã tới quán vào lúc nào vậy?',
        toneFocus: 'Nhấn gọn cụm 什么时候 (shénme shíhou — khi nào) với 候 đọc thanh nhẹ.',
      },
      {
        id: 'h7-speak-3',
        speaker: 'Bùi Chiêu Ly',
        context: 'Nhắc lịch về nhà nghỉ ngơi để chuẩn bị sáng mai',
        hanzi: '时间不早了，我们回家睡觉吧，明天还要去茶园！',
        pinyin: 'Shíjiān bù zǎo le, wǒmen huíjiā shuìjiào ba, míngtiān hái yào qù cháyuán!',
        vi: 'Không còn sớm nữa rồi, chúng ta về nhà đi ngủ thôi, ngày mai còn phải tới vườn trà!',
        toneFocus: 'Phân biệt thanh 2 ở 回 (huí) và hai thanh 4 liên tiếp ở 睡觉 (shuìjiào).',
      },
    ],
    reading: {
      title: 'Bữa Tối Tửu Điếm & Túi Hương Bí Ẩn (Đọc hiểu Hồi 7)',
      hanziPassage:
        '晚上七点，李朝修、沈清鸾和裴昭璃回到西门茶馆。九岁的林秀英高兴地跑进来，说张芳河大哥找到了新线索。张大哥请大家坐下，十分钟后送来热米饭和好吃的菜。吃饭的时候，一只小猫坐在椅子上，一只小狗在桌子下面睡觉。最后张大哥拿出一只药香袋和一张茶园请帖，大家约定回家睡觉，明天上午一起去林家茶园。',
      pinyinPassage:
        "Wǎnshang qī diǎn, Lǐ Zhāoxiū, Shěn Qīngluán hé Péi Zhāolí huídào Xīmén cháguǎn. Jiǔ suì de Lín Xiùyīng gāoxìng de pǎo jìnlái, shuō Zhāng Fānghé dàgē zhǎodào le xīn xiànsuǒ. Zhāng dàgē qǐng dàjiā zuòxià, shí fēnzhōng hòu sònglái rè mǐfàn hé hǎochī de cài. Chīfàn de shíhou, yì zhī xiǎomāo zuò zài yǐzi shàng, yì zhī xiǎogǒu zài zhuōzi xiàmiàn shuìjiào. Zuìhòu Zhāng dàgē náchū yì zhī yàoxiāngdài hé yì zhāng cháyuán qǐngtiě, dàjiā yuēdìng huíjiā shuìjiào, míngtiān shàngwǔ yìqǐ qù Línjiā cháyuán.",
      viTranslation:
        'Bảy giờ tối, Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly quay về quán trà Cửa Tây. Bé Lâm Tú Anh 9 tuổi vui vẻ chạy vào báo đại ca Trương Phương Hà tìm được manh mối mới. Trương đại ca mời mọi người ngồi xuống, mười phút sau bưng ra cơm nóng và món ăn ngon. Lúc ăn cơm, một chú mèo con ngồi trên ghế, còn chú chó con ngủ dưới gầm bàn. Cuối buổi, Trương đại ca lấy ra một túi thơm thảo dược cùng tấm thiếp mời vườn trà; cả nhóm hẹn về nhà ngủ sớm để sáng mai cùng tới vườn trà Lâm gia.',
      questions: [
        {
          id: 'h7-read-q1',
          prompt: 'Trong lúc mọi người ăn cơm tại quán, chú mèo con và chú chó con ở đâu?',
          options: [
            'Mèo con ngồi trên ghế, chó con ngủ dưới gầm bàn.',
            'Cả hai đều chạy ra ngoài cổng Tây Thị.',
            'Chó con ngồi trên ghế, mèo con trèo lên nóc nhà.',
          ],
          correctIndex: 0,
          explanation: '小猫坐在椅子上，小狗在桌子下面睡觉.',
        },
        {
          id: 'h7-read-q2',
          prompt: 'Trương Phương Hà đã trao hai manh mối nào dẫn cả nhóm sang Hồi 8?',
          options: [
            'Một quyển sách cũ và năm quả táo',
            'Một túi thơm thảo dược và một tấm thiếp mời vườn trà',
            'Một chiếc trâm gỗ và chìa khóa kho hồ sơ',
          ],
          correctIndex: 1,
          explanation: '张大哥拿出一只药香袋和一张茶园请帖 (một túi thơm thảo dược và một tấm thiếp mời vườn trà).',
        },
      ],
    },
    writing: [
      {
        id: 'h7-write-1',
        promptVi: 'Ghép câu: "Chúng ta ở quán ăn dùng cơm và món ăn."',
        targetHanzi: '我们在饭店吃米饭和菜。',
        pinyin: 'Wǒmen zài fàndiàn chī mǐfàn hé cài.',
        tokens: ['我们', '在饭店', '吃', '米饭', '和菜。'],
        focusChars: ['饭', '吃', '菜'],
      },
      {
        id: 'h7-write-2',
        promptVi: 'Ghép câu: "Mấy giờ rồi? Ta muốn về nhà đi ngủ."',
        targetHanzi: '几点了？我想回家睡觉。',
        pinyin: 'Jǐ diǎn le? Wǒ xiǎng huíjiā shuìjiào.',
        tokens: ['几点了？', '我', '想', '回家', '睡觉。'],
        focusChars: ['回', '家', '睡'],
      },
    ],
  },

  8: {
    hoi: 8,
    examLabel: '4 Kỹ Năng Hồi 8 · Quyển Hạ (6 Cảnh · 102/150 Từ HSK 1)',
    coverageSummary:
      'Yến tiệc Vườn Trà cùng trưởng bối Lâm Văn Tuân, Trình Minh Hà và thần y Diệp Thanh Dao: phân biệt 会/能/想, cảm xúc 喜欢/认识/高兴, miêu tả 漂亮/大/小 & gia đình 爸爸/妈妈/岁.',
    listening: [
      {
        id: 'h8-listen-1',
        audioHanzi: '欢迎来到林家茶园！认识各位年轻人，我很高兴！',
        pinyin: 'Huānyíng láidào Línjiā cháyuán! Rènshi gèwèi niánqīngrén, wǒ hěn gāoxìng!',
        question: 'Lão quan trí sĩ Lâm Văn Tuân bày tỏ tâm trạng gì khi đón cả nhóm tại vườn trà?',
        options: [
          'Rất vui mừng khi được quen biết các vị trẻ tuổi.',
          'Đang bận việc không thể tiếp khách.',
          'Muốn mua thêm chén trà ở Tây Thị.',
        ],
        correctIndex: 0,
        explanation: '认识……我很高兴 (Quen biết ... ta rất vui mừng).',
      },
      {
        id: 'h8-listen-2',
        audioHanzi: '李公子会写漂亮的汉字，也会说流利的汉语！',
        pinyin: 'Lǐ gōngzǐ huì xiě piàoliang de Hànzì, yě huì shuō liúlì de Hànyǔ!',
        question: 'Bùi Chiêu Ly khen ngợi Lý Triêu Tu có những kỹ năng nào?',
        options: [
          'Biết cưỡi ngựa và bắn cung',
          'Biết viết chữ Hán đẹp và biết nói tiếng Hán trôi chảy',
          'Biết nấu cơm và pha rượu',
        ],
        correctIndex: 1,
        explanation: '会写漂亮的汉字 (biết viết chữ Hán đẹp) + 会说流利的汉语 (biết nói tiếng Hán trôi chảy).',
      },
      {
        id: 'h8-listen-3',
        audioHanzi: '我叫叶青瑶，我能闻出这个香袋里的草药！',
        pinyin: 'Wǒ jiào Yè Qīngyáo, wǒ néng wénchū zhège xiāngdài lǐ de cǎoyào!',
        question: 'Y nữ Diệp Thanh Dao có thể giúp cả nhóm làm việc gì?',
        options: [
          'Có thể nhận biết vị thảo dược bên trong chiếc túi thơm bí ẩn.',
          'Có thể vẽ bản đồ đường ra cổng Đông.',
          'Có thể dẫn đường tới phủ nha.',
        ],
        correctIndex: 0,
        explanation: '能 (có thể, đủ khả năng trong tình huống cụ thể) + 闻出草药 (ngửi nhận ra thảo dược).',
      },
    ],
    speaking: [
      {
        id: 'h8-speak-1',
        speaker: 'Lý Triêu Tu',
        context: 'Vấn an trưởng bối & khen vườn trà rộng đẹp',
        hanzi: '林老先生、程老夫人好！这个茶园又大又漂亮，认识您二位我很高兴！',
        pinyin: 'Lín lǎoxiānsheng, Chéng lǎofūrén hǎo! Zhège cháyuán yòu dà yòu piàoliang, rènshi nín èr wèi wǒ hěn gāoxìng!',
        vi: 'Kính chào Lâm lão tiên sinh và Trình lão phu nhân! Vườn trà này vừa rộng vừa đẹp, quen biết hai vị vãn bối rất vui!',
        toneFocus: 'Nhấn rõ 漂亮 (piàoliang: thanh 4 + thanh nhẹ) và 高兴 (gāoxìng: thanh 1 + thanh 4).',
      },
      {
        id: 'h8-speak-2',
        speaker: 'Lý Triêu Tu',
        context: 'Phân biệt 会 (kỹ năng) và 能 (khả năng thực hiện)',
        hanzi: '我会写汉字，也能读古书！我很喜欢喝菊花茶。',
        pinyin: 'Wǒ huì xiě Hànzì, yě néng dú gǔshū! Wǒ hěn xǐhuan hē júhuā chá.',
        vi: 'Ta biết viết chữ Hán, cũng có thể đọc sách cổ! Ta rất thích uống trà hoa cúc.',
        toneFocus: '会 (huì, thanh 4) chỉ kỹ năng học được; 能 (néng, thanh 2) chỉ năng lực/điều kiện thực hiện.',
      },
      {
        id: 'h8-speak-3',
        speaker: 'Diệp Thanh Dao',
        context: 'Y nữ xuất hiện & nhận diện dược hương trong túi gấm',
        hanzi: '认识大家我很高兴！明天你们能来我的药房吗？',
        pinyin: 'Rènshi dàjiā wǒ hěn gāoxìng! Míngtiān nǐmen néng lái wǒ de yàofáng ma?',
        vi: 'Quen biết mọi người ta rất vui! Ngày mai các vị có thể tới dược phòng của ta không?',
        toneFocus: 'Câu hỏi xin phép/khả năng với 能……吗？ lên giọng tự nhiên ở cuối câu.',
      },
    ],
    reading: {
      title: 'Yến Tiệc Vườn Trà Hoa Quế & Thần Y Diệp Thanh Dao (Đọc hiểu Hồi 8)',
      hanziPassage:
        '今天上午，大家来到林文荀老先生的大茶园。茶园很漂亮，花香满院。程明霞老夫人今年六十六岁，她亲切地请大家喝茶吃月饼，还聊起爸爸妈妈和家人的故事。席间，李朝修展示书法，大家夸他会写很漂亮的汉字。这时，太医院的叶青瑶姑娘走进竹门。她仔细闻了闻张芳河给的香袋，说她能辨认里面的草药，请大家明天去药房查明真相！',
      pinyinPassage:
        "Jīntiān shàngwǔ, dàjiā láidào Lín Wénxún lǎoxiānsheng de dà cháyuán. Cháyuán hěn piàoliang, huāxiāng mǎnyuàn. Chéng Míngxiá lǎofūrén jīnnián liùshíliù suì, tā qīnqiè de qǐng dàjiā hē chá chī yuèbǐng, hái liáoqǐ bàba māma hé jiārén de gùshi. Xíjiān, Lǐ Zhāoxiū zhǎnshì shūfǎ, dàjiā kuā tā huì xiě hěn piàoliang de Hànzì. Zhè shí, Tàiyīyuàn de Yè Qīngyáo gūniang zǒu jìn zhúmén. Tā zǐxì wén le wén Zhāng Fānghé gěi de xiāngdài, shuō tā néng biànrèn lǐmiàn de cǎoyào, qǐng dàjiā míngtiān qù yàofáng chámíng zhēnxiàng!",
      viTranslation:
        'Sáng nay, mọi người tới khu vườn trà rộng lớn của lão tiên sinh Lâm Văn Tuân. Vườn trà vô cùng xinh đẹp, hương hoa ngập tràn sân viện. Trình Minh Hà lão phu nhân năm nay 66 tuổi, bà niềm nở mời mọi người uống trà ăn bánh trung thu, còn trò chuyện về cha mẹ và gia đình. Trong tiệc, Lý Triêu Tu trổ tài thư pháp, ai nấy đều khen chàng biết viết chữ Hán rất đẹp. Đúng lúc ấy, cô nương Diệp Thanh Dao của Thái Y Viện bước qua cổng trúc. Nàng cẩn thận ngửi chiếc túi thơm do Trương Phương Hà đưa, nói rằng nàng có thể nhận diện thảo dược bên trong và mời mọi người ngày mai tới dược phòng tra rõ chân tướng!',
      questions: [
        {
          id: 'h8-read-q1',
          prompt: 'Trình Minh Hà lão phu nhân năm nay bao nhiêu tuổi và bà đã mời khách dùng gì?',
          options: [
            '66 tuổi · Mời uống trà và ăn bánh trung thu',
            '70 tuổi · Mời ăn cơm trắng và vịt quay',
            '46 tuổi · Mời xem đồ sứ Tây Thị',
          ],
          correctIndex: 0,
          explanation: '程明霞老夫人今年六十六岁，请大家喝茶吃月饼.',
        },
        {
          id: 'h8-read-q2',
          prompt: 'Sau khi xem chiếc túi thơm thảo dược, Diệp Thanh Dao hẹn cả nhóm ngày mai đi đâu?',
          options: [
            'Tới cổng Phủ Nha Trường An',
            'Tới dược phòng của nàng (药房) để tra rõ chân tướng thảo dược',
            'Quay lại quán trà Cửa Tây',
          ],
          correctIndex: 1,
          explanation: '请大家明天去药房查明真相 (mời mọi người ngày mai tới dược phòng tra rõ chân tướng) — mở lối sang Hồi 9!',
        },
      ],
    },
    writing: [
      {
        id: 'h8-write-1',
        promptVi: 'Ghép câu: "Quen biết mọi người ta rất vui!"',
        targetHanzi: '认识大家我很高兴！',
        pinyin: 'Rènshi dàjiā wǒ hěn gāoxìng!',
        tokens: ['认识', '大家', '我', '很高兴！'],
        focusChars: ['认', '高', '兴'],
      },
      {
        id: 'h8-write-2',
        promptVi: 'Ghép câu: "Ta biết viết chữ Hán, cũng có thể đọc sách."',
        targetHanzi: '我会写汉字，也能看书。',
        pinyin: 'Wǒ huì xiě Hànzì, yě néng kànshū.',
        tokens: ['我', '会写', '汉字，', '也能', '看书。'],
        focusChars: ['会', '能', '写'],
      },
    ],
  },

  9: {
    hoi: 9,
    examLabel: '4 Kỹ Năng Hồi 9 · Quyển Hạ (6 Cảnh · 114/150 Từ HSK 1)',
    coverageSummary:
      'Dược Phòng Thái Y giữa cơn mưa thu cùng thần y Diệp Thanh Dao & lang y Ngụy Hồng Linh: thời tiết (天气/下雨/冷/热), y quán (医生/医院), bổ ngữ kết quả 看见/没有看见 & 一点儿.',
    listening: [
      {
        id: 'h9-listen-1',
        audioHanzi: '今天天气太冷了，而且下雨了！我们快进药房吧！',
        pinyin: 'Jīntiān tiānqì tài lěng le, érqiě xiàyǔ le! Wǒmen kuài jìn yàofáng ba!',
        question: 'Thời tiết sáng hôm nay tại Trường An như thế nào?',
        options: [
          'Trời quá lạnh và đã đổ mưa rồi.',
          'Trời rất nóng và có nắng to.',
          'Trời không mưa, gió nhẹ ấm áp.',
        ],
        correctIndex: 0,
        explanation: '天气太冷了 (thời tiết quá lạnh rồi) + 下雨了 (trời mưa rồi).',
      },
      {
        id: 'h9-listen-2',
        audioHanzi: '魏医生好！外面很冷，请大家喝一点儿热姜茶吧！',
        pinyin: 'Wèi yīshēng hǎo! Wàimiàn hěn lěng, qǐng dàjiā hē yìdiǎnr rè jiāngchá ba!',
        question: 'Diệp Thanh Dao mời mọi người dùng thức uống gì cho ấm người?',
        options: [
          'Một chút nước lạnh',
          'Một chút trà gừng nóng (一点儿热姜茶)',
          'Hai bát cơm trắng và vịt quay',
        ],
        correctIndex: 1,
        explanation: '喝一点儿热姜茶 (uống một chút trà gừng nóng).',
      },
      {
        id: 'h9-listen-3',
        audioHanzi: '我刚才看见一个黑衣人在门口！— 我没有看见他。',
        pinyin: 'Wǒ gāngcái kànjiàn yí ge hēiyīrén zài ménkǒu! — Wǒ méiyǒu kànjiàn tā.',
        question: 'Thẩm Thanh Loan và Lý Triêu Tu vừa trao đổi điều gì?',
        options: [
          'Thanh Loan nhìn thấy người áo đen ngoài cổng, nhưng Lý Triêu Tu không nhìn thấy.',
          'Cả hai đều nhìn thấy Trương Phương Hà mang trà tới.',
          'Cả hai đều tìm thấy chiếc trâm ngọc trên mặt đất.',
        ],
        correctIndex: 0,
        explanation: '看见 (nhìn thấy) đối lập với phủ định chuẩn HSK 1 没有看见 (không nhìn thấy).',
      },
    ],
    speaking: [
      {
        id: 'h9-speak-1',
        speaker: 'Thẩm Thanh Loan',
        context: 'Cảm thán thời tiết lạnh và trời mưa với 太……了',
        hanzi: '今天天气怎么样？下雨了，天气太冷了！',
        pinyin: 'Jīntiān tiānqì zěnmeyàng? Xiàyǔ le, tiānqì tài lěng le!',
        vi: 'Thời tiết hôm nay thế nào? Trời mưa rồi, lạnh quá đi mất!',
        toneFocus: 'Nhấn rõ 冷 (lěng, thanh 3 trầm) và cấu trúc cảm thán 太冷了.',
      },
      {
        id: 'h9-speak-2',
        speaker: 'Ngụy Hồng Linh',
        context: 'Lang y mời khách uống chút trà nóng trong y quán',
        hanzi: '我是魏医生，欢迎来药房！先喝一点儿热茶吧。',
        pinyin: 'Wǒ shì Wèi yīshēng, huānyíng lái yàofáng! Xiān hē yìdiǎnr rè chá ba.',
        vi: 'Ta là Ngụy lang y, hoan nghênh tới dược phòng! Uống trước một chút trà nóng đi.',
        toneFocus: 'Đọc gọn âm cuốn lưỡi 一点儿 (yìdiǎnr) và thanh 4 dứt khoát ở 热 (rè).',
      },
      {
        id: 'h9-speak-3',
        speaker: 'Lý Triêu Tu',
        context: 'Phủ định kết quả quan sát bằng 没有看见',
        hanzi: '刚才下雨的时候，我没有看见那个黑衣人。',
        pinyin: 'Gāngcái xiàyǔ de shíhou, wǒ méiyǒu kànjiàn nàge hēiyīrén.',
        vi: 'Vừa nãy lúc trời mưa, ta không nhìn thấy người mặc áo đen kia.',
        toneFocus: 'Phủ định bổ ngữ kết quả 看见 luôn dùng 没有看见, không dùng 不看见.',
      },
    ],
    reading: {
      title: 'Cơn Mưa Thu Tại Dược Phòng Thái Y (Đọc hiểu Hồi 9)',
      hanziPassage:
        '今天上午下雨了，长安的天气很冷。李朝修、沈清鸾和裴昭璃打伞来到太医院药房。魏红灵医生和叶青瑶请大家喝一点儿热姜茶。他们仔细看香袋里的草药，发现里面有宫廷红花。这时沈清鸾大叫：“我刚才看见一个黑衣人在门口！”李朝修往外看，却没有看见。雨停后，叶青瑶递给他们一张写着日期的出药记录！',
      pinyinPassage:
        "Jīntiān shàngwǔ xiàyǔ le, Cháng'ān de tiānqì hěn lěng. Lǐ Zhāoxiū, Shěn Qīngluán hé Péi Zhāolí dǎsǎn láidào Tàiyīyuàn yàofáng. Wèi Hónglíng yīshēng hé Yè Qīngyáo qǐng dàjiā hē yìdiǎnr rè jiāngchá. Tāmen zǐxì kàn xiāngdài lǐ de cǎoyào, fāxiàn lǐmiàn yǒu gōngtíng hónghuā. Zhè shí Shěn Qīngluán dàjiào: “Wǒ gāngcái kànjiàn yí ge hēiyīrén zài ménkǒu!” Lǐ Zhāoxiū wǎngwài kàn, què méiyǒu kànjiàn. Yǔ tíng hòu, Yè Qīngyáo dìgěi tāmen yì zhāng xiězhe rìqī de chūyào jìlù!",
      viTranslation:
        'Sáng nay trời đổ mưa, thời tiết Trường An rất lạnh. Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly che ô tới Dược Phòng Thái Y Viện. Lang y Ngụy Hồng Linh và Diệp Thanh Dao mời mọi người uống một chút trà gừng nóng. Họ cẩn thận xem thảo dược trong túi thơm, phát hiện có cánh hồng hoa cung đình. Đúng lúc đó Thẩm Thanh Loan kêu lên: “Vừa nãy muội nhìn thấy một người áo đen ở ngoài cổng!” Lý Triêu Tu nhìn ra nhưng không thấy. Khi mưa tạnh, Diệp Thanh Dao trao cho họ một tờ ghi chép xuất dược có ghi rõ ngày tháng!',
      questions: [
        {
          id: 'h9-read-q1',
          prompt: 'Ngụy Hồng Linh và Diệp Thanh Dao đã phát hiện vật gì bất thường bên trong túi thảo dược?',
          options: [
            'Một cánh hồng hoa cung đình hiếm (宫廷红花)',
            'Một đồng tiền Tây Thị',
            'Một chiếc trâm gỗ nhỏ',
          ],
          correctIndex: 0,
          explanation: '发现里面有宫廷红花 (phát hiện bên trong có hồng hoa cung đình).',
        },
        {
          id: 'h9-read-q2',
          prompt: 'Sau khi mưa tạnh, Diệp Thanh Dao trao cho cả nhóm manh mối nào dẫn sang Hồi 10?',
          options: [
            'Một chiếc ô giấy dầu mới',
            'Tờ ghi chép xuất dược có ghi rõ ngày tháng (出药记录)',
            'Một giỏ táo tươi',
          ],
          correctIndex: 1,
          explanation: '叶青瑶递给他们一张写着日期的出药记录 (tờ ghi chép xuất dược ghi rõ ngày tháng).',
        },
      ],
    },
    writing: [
      {
        id: 'h9-write-1',
        promptVi: 'Ghép câu: "Hôm nay trời mưa rồi, thời tiết rất lạnh."',
        targetHanzi: '今天下雨了，天气很冷。',
        pinyin: 'Jīntiān xiàyǔ le, tiānqì hěn lěng.',
        tokens: ['今天', '下雨了，', '天气', '很冷。'],
        focusChars: ['下', '雨', '冷'],
      },
      {
        id: 'h9-write-2',
        promptVi: 'Ghép câu: "Ta không nhìn thấy người kia."',
        targetHanzi: '我没有看见那个人。',
        pinyin: 'Wǒ méiyǒu kànjiàn nàge rén.',
        tokens: ['我', '没有', '看见', '那个人。'],
        focusChars: ['没', '看', '见'],
      },
    ],
  },

  10: {
    hoi: 10,
    examLabel: '4 Kỹ Năng Hồi 10 · Quyển Hạ (6 Cảnh · 126/150 Từ HSK 1)',
    coverageSummary:
      'Tra niên lịch & truy vết tại Dịch Trạm Trường An cùng Lâm Văn Tuân, Lâm An Nhược, Ngụy Đồng Trọng, Trình Vân Lăng & Tô Minh Nguyệt: ngày tháng (年/月/号/星期/今天/明天/昨天), báo tin (打电话) & di chuyển (出租车/火车站/飞机/开).',
    listening: [
      {
        id: 'h10-listen-1',
        audioHanzi: '今天是五月十一号星期四，这批药是昨天五月十号运走的！',
        pinyin: 'Jīntiān shì wǔ yuè shíyī hào xīngqīsì, zhè pī yào shì zuótiān wǔ yuè shí hào yùnzǒu de!',
        question: 'Lô thảo dược cung đình đã bị chuyển đi vào ngày nào?',
        options: [
          'Hôm qua, ngày 10 tháng 5 (昨天五月十号)',
          'Ngày mai, ngày 12 tháng 5',
          'Hôm nay, ngày 11 tháng 5',
        ],
        correctIndex: 0,
        explanation: '昨天五月十号 (hôm qua, ngày 10 tháng 5) theo trật tự chuẩn Tháng → Ngày.',
      },
      {
        id: 'h10-listen-2',
        audioHanzi: '时间很紧，我们坐出租车去火车站吧！',
        pinyin: 'Shíjiān hěn jǐn, wǒmen zuò chūzūchē qù huǒchēzhàn ba!',
        question: 'Cả nhóm quyết định di chuyển bằng cách nào để kịp tới trạm?',
        options: [
          'Đi bộ về quán trà nghỉ ngơi',
          'Thuê xe (坐出租车) đi tới ga/dịch trạm (去火车站)',
          'Ở nhà xem tivi',
        ],
        correctIndex: 1,
        explanation: '坐 + phương tiện + 去 + địa điểm: 坐出租车去火车站.',
      },
      {
        id: 'h10-listen-3',
        audioHanzi: '我先给魏大人打电话报信，明天再决定要不要坐飞机去远方！',
        pinyin: 'Wǒ xiān gěi Wèi dàrén dǎ diànhuà bàoxìn, míngtiān zài juédìng yào bu yào zuò fēijī qù yuǎnfāng!',
        question: 'Hành động đầu tiên Lý Triêu Tu muốn làm là gì?',
        options: [
          'Gọi điện / cấp báo tin cho Ngụy đại nhân trước (给魏大人打电话)',
          'Đi mua hoa quả ở Tây Thị',
          'Ngủ một giấc tới sáng mai',
        ],
        correctIndex: 0,
        explanation: '给 + Ai đó + 打电话 (gọi điện thoại / nhắn tin cấp báo cho ai đó).',
      },
    ],
    speaking: [
      {
        id: 'h10-speak-1',
        speaker: 'Lâm An Nhược',
        context: 'Đọc chuẩn trật tự Năm – Tháng – Ngày – Thứ trong tiếng Trung',
        hanzi: '今天是五月十一号星期四，昨天是五月十号星期三！',
        pinyin: 'Jīntiān shì wǔ yuè shíyī hào xīngqīsì, zuótiān shì wǔ yuè shí hào xīngqīsān!',
        vi: 'Hôm nay là Thứ Năm ngày 11 tháng 5, hôm qua là Thứ Tư ngày 10 tháng 5!',
        toneFocus: 'Giữ vững thứ tự Lớn → Nhỏ: 月 (tháng) → 号 (ngày) → 星期 (thứ).',
      },
      {
        id: 'h10-speak-2',
        speaker: 'Lý Triêu Tu',
        context: 'Hỏi cách đi & gọi xe tới dịch trạm với 怎么去 / 坐出租车',
        hanzi: '请问，去驿站和火车站怎么去？我们坐出租车去吧！',
        pinyin: 'Qǐngwèn, qù yìzhàn hé huǒchēzhàn zěnme qù? Wǒmen zuò chūzūchē qù ba!',
        vi: 'Xin hỏi đi dịch trạm / ga tàu hỏa đi thế nào? Chúng ta bắt xe thuê đi nhé!',
        toneFocus: 'Phân biệt âm uốn lưỡi 车 (chē) và 站 (zhàn) rõ ràng, chắc nhịp.',
      },
      {
        id: 'h10-speak-3',
        speaker: 'Tô Minh Nguyệt',
        context: 'Gửi tin liên lạc với 给……打电话 & kiểm tra chuyến hàng',
        hanzi: '我已经给朋友打电话了！红莲印章的木箱就在这里！',
        pinyin: 'Wǒ yǐjīng gěi péngyou dǎ diànhuà le! Hónglián yìnzhāng de mùxiāng jiù zài zhèlǐ!',
        vi: 'Ta đã gọi điện báo cho bằng hữu rồi! Thùng gỗ có dấu hoa sen đỏ ở ngay đây!',
        toneFocus: 'Chú ý cụm ly hợp 打电话 (dǎ diànhuà: thanh 3 + thanh 4 + thanh 4).',
      },
    ],
    reading: {
      title: 'Nhật Ký Tháng Năm & Thùng Gỗ Ấn Sen Đỏ (Đọc hiểu Hồi 10)',
      hanziPassage:
        '五月十一号星期四上午，林文荀老先生和林安若核对记录，发现药材是昨天五月十号运去长安驿站的。李朝修立刻飞鸽报信（就像给朋友打电话一样），通知魏同仲大人和程云凌。接着大家坐出租车赶到车站，在苏明月的帮助下找到了盖着红莲印章的木箱！傍晚时分，神秘女子胡红绒掀开车帘冷冷一笑，一场大对决即将开始！',
      pinyinPassage:
        "Wǔ yuè shíyī hào xīngqīsì shàngwǔ, Lín Wénxún lǎoxiānsheng hé Lín Ānruò héduì jìlù, fāxiàn yàocái shì zuótiān wǔ yuè shí hào yùnqù Cháng'ān yìzhàn de. Lǐ Zhāoxiū lìkè fēigē bàoxìn (jiù xiàng gěi péngyou dǎ diànhuà yíyàng), tōngzhī Wèi Tóngzhòng dàrén hé Chéng Yúnlíng. Jiēzhe dàjiā zuò chūzūchē gǎndào chēzhàn, zài Sū Míngyuè de bāngzhù xià zhǎodào le gàizhe hónglián yìnzhāng de mùxiāng! Bàngwǎn shífēn, shénmì nǚzǐ Hú Hóngróng xiānkāi chēlián lěnglěng yí xiào, yì chǎng dà duìjué jíjiāng kāishǐ!",
      viTranslation:
        'Sáng Thứ Năm ngày 11 tháng 5, lão tiên sinh Lâm Văn Tuân và Lâm An Nhược đối chiếu sổ sách, phát hiện dược liệu bị chuyển tới Dịch Trạm Trường An vào hôm qua 10 tháng 5. Lý Triêu Tu lập tức thả bồ câu cấp báo (giống như gọi điện thoại cho bạn bè), thông báo tới Ngụy Đồng Trọng đại nhân và Trình Vân Lăng. Sau đó mọi người thuê xe chạy gấp tới bến trạm, được Tô Minh Nguyệt giúp tìm ra thùng gỗ đóng dấu hoa sen đỏ! Lúc hoàng hôn, nữ nhân bí ẩn Hồ Hồng Nhung vén rèm xe mỉm cười lạnh lùng — một màn đấu trí lớn sắp bắt đầu!',
      questions: [
        {
          id: 'h10-read-q1',
          prompt: 'Nhờ ai giúp đỡ tại Dịch Trạm mà cả nhóm tìm được thùng gỗ mang ấn dấu hoa sen đỏ?',
          options: ['Tô Minh Nguyệt (苏明月)', 'Trương Phương Hà', 'Lâm Tuấn Minh'],
          correctIndex: 0,
          explanation: '在苏明月的帮助下找到了盖着红莲印章的木箱.',
        },
        {
          id: 'h10-read-q2',
          prompt: 'Cuối ngày hoàng hôn, nhân vật đối trọng bí ẩn nào đã vén rèm xe xuất hiện?',
          options: ['Diệp Thanh Dao', 'Hồ Hồng Nhung (胡红绒)', 'Trình Minh Hà'],
          correctIndex: 1,
          explanation: '神秘女子胡红绒掀开车帘冷冷一笑 — mở màn cao trào Hồi 11–12!',
        },
      ],
    },
    writing: [
      {
        id: 'h10-write-1',
        promptVi: 'Ghép câu: "Hôm nay là Thứ Tư ngày 10 tháng 5."',
        targetHanzi: '今天是五月十号星期三。',
        pinyin: 'Jīntiān shì wǔ yuè shí hào xīngqīsān.',
        tokens: ['今天是', '五月', '十号', '星期三。'],
        focusChars: ['月', '号', '星'],
      },
      {
        id: 'h10-write-2',
        promptVi: 'Ghép câu: "Chúng ta đi xe thuê (taxi) tới ga tàu hỏa."',
        targetHanzi: '我们坐出租车去火车站。',
        pinyin: 'Wǒmen zuò chūzūchē qù huǒchēzhàn.',
        tokens: ['我们', '坐出租车', '去', '火车站。'],
        focusChars: ['坐', '车', '火'],
      },
    ],
  },

  11: {
    hoi: 11,
    examLabel: '4 Kỹ Năng Hồi 11 · Quyển Hạ (6 Cảnh · 138/150 Từ HSK 1)',
    coverageSummary:
      'Mật hội đèn lồng phá án cùng Mộ Dung Sương, Hồ Hồng Nhung & Ngụy Đồng Trọng: quá khứ 了 / 没, hỏi nguyên nhân 怎么 / 怎么样, phương vị 桌子 / 椅子 / 上 / 下, sổ ngân lượng 本 / 钱 & mua sắm lễ hội 水果 / 苹果 / 杯子.',
    listening: [
      {
        id: 'h11-listen-1',
        audioHanzi: '喂！桌子上面有账本，桌子下面还有秘密！',
        pinyin: 'Wèi! Zhuōzi shàngmiàn yǒu zhàngběn, zhuōzi xiàmiàn hái yǒu mìmì!',
        question: 'Mộ Dung Sương và Lý Triêu Tu vừa phát hiện điều gì tại đình đèn lồng?',
        options: [
          'Trên mặt bàn có sổ sách, còn dưới gầm bàn giấu bí mật',
          'Trên ghế có chén trà, còn ngoài cửa có tuyết rơi',
          'Trong kho không có sổ sách nào cả',
        ],
        correctIndex: 0,
        explanation: '桌子上面 (trên bàn) và 桌子下面 (dưới bàn) đặt phương vị từ SAU danh từ.',
      },
      {
        id: 'h11-listen-2',
        audioHanzi: '我没拿那笔钱，真正的坏人已经逃出去了！',
        pinyin: 'Wǒ méi ná nà bǐ qián, zhēnzhèng de huàirén yǐjīng táochūqù le!',
        question: 'Hồ Hồng Nhung khẳng định điều gì trong buổi đối chất?',
        options: [
          'Ả đã lấy hết số ngân lượng đó rồi',
          'Ả không hề lấy số tiền đó, kẻ gian thật sự đã bỏ chạy ra ngoài rồi',
          'Ả muốn mua thêm ba quả táo ngoài chợ',
        ],
        correctIndex: 1,
        explanation: 'Phủ định hành động quá khứ dùng 没 + Động từ (我没拿 — Ta không lấy).',
      },
      {
        id: 'h11-listen-3',
        audioHanzi: '案子查清了！我们去商店买水果和杯子庆祝一下怎么样？',
        pinyin: 'Ànzi cháqīng le! Wǒmen qù shāngdiàn mǎi shuǐguǒ hé bēizi qìngzhù yíxià zěnmeyàng?',
        question: 'Sau khi phá án xong, cả nhóm rủ nhau làm gì?',
        options: [
          'Về nhà đi ngủ ngay lập tức',
          'Đi tới cửa hàng mua trái cây và chén sứ ăn mừng',
          'Đi tới bệnh viện khám bệnh',
        ],
        correctIndex: 1,
        explanation: '……怎么样？ dùng để hỏi ý kiến, đề nghị lịch sự (làm vậy thì thế nào?).',
      },
    ],
    speaking: [
      {
        id: 'h11-speak-1',
        speaker: 'Mộ Dung Sương',
        context: 'Cất tiếng cảnh báo & chỉ rõ vị trí vật chứng với 喂 + 上/下',
        hanzi: '喂！别动！那本账本就在桌子上，卷轴在桌子下！',
        pinyin: 'Wèi! Bié dòng! Nà běn zhàngběn jiù zài zhuōzi shàng, juànzhóu zài zhuōzi xià!',
        vi: 'Này! Đứng yên! Quyển sổ đó ở ngay trên bàn, còn cuộn thư ở dưới bàn!',
        toneFocus: 'Nhấn mạnh 喂 (wèi thanh 4) dứt khoát và lượng từ 本 (běn thanh 3).',
      },
      {
        id: 'h11-speak-2',
        speaker: 'Hồ Hồng Nhung',
        context: 'Phủ định quá khứ chuẩn HSK 1 bằng 没 (không dùng 不 + 了)',
        hanzi: '我没做那件事，也没拿一分钱！',
        pinyin: 'Wǒ méi zuò nà jiàn shì, yě méi ná yì fēn qián!',
        vi: 'Ta không làm chuyện đó, cũng không hề lấy một đồng nào!',
        toneFocus: 'Nhớ tuyệt đối dùng 没做 / 没拿 khi phủ định việc đã xảy ra.',
      },
      {
        id: 'h11-speak-3',
        speaker: 'Lý Triêu Tu',
        context: 'Báo tin hoàn thành với 了 & hỏi ý kiến đồng đội với 怎么样',
        hanzi: '真相查清了！这个办法怎么样？',
        pinyin: 'Zhēnxiàng cháqīng le! Zhège bànfǎ zěnmeyàng?',
        vi: 'Chân tướng đã tra rõ rồi! Cách này thế nào?',
        toneFocus: 'Trợ từ 了 đọc thanh nhẹ gọn cuối câu; 怎么样 nối mượt 3 âm tiết.',
      },
    ],
    reading: {
      title: 'Mật Hội Đình Đèn Lồng & Nữ Hiệp Mộ Dung Sương (Đọc hiểu Hồi 11)',
      hanziPassage:
        '灯笼夜，李朝修和裴昭璃来到小亭，遇见了神秘的胡红绒。突然，女侠慕容霜从屋檐跃下保护大家！他们在桌子上发现了账本，又在桌子下找到了藏着的密卷。胡红绒笑着说：“我没拿钱，也没做坏事，我一直在暗中查那个贪官！”魏同仲大人带人抓住了真正的坏人。破案以后，大家高兴地去夜市商店买了苹果、水果和漂亮杯子，还接到了除夕升官的诏书！',
      pinyinPassage:
        'Dēnglong yè, Lǐ Zhāoxiū hé Péi Zhāolí láidào xiǎotíng, yùjiàn le shénmì de Hú Hóngróng. Tūrán, nǚxiá Mùróng Shuāng cóng wūyán yuèxià bǎohù dàjiā! Tāmen zài zhuōzi shàng fāxiàn le zhàngběn, yòu zài zhuōzi xià zhǎodào le cángzhe de mìjuàn. Hú Hóngróng xiàozhe shuō: "Wǒ méi ná qián, yě méi zuò huàishì, wǒ yìzhí zài ànzhōng chá nàge tānguān!" Wèi Tóngzhòng dàrén dài rén zhuāzhù le zhēnzhèng de huàirén. Pò\'àn yǐhòu, dàjiā gāoxìng de qù yèshì shāngdiàn mǎi le píngguǒ, shuǐguǒ hé piàoliang bēizi, hái jiēdào le Chúxī shēngguān de zhàoshū!',
      viTranslation:
        'Đêm đèn lồng, Lý Triêu Tu và Bùi Chiêu Ly tới tiểu đình gặp Hồ Hồng Nhung bí ẩn. Bất ngờ nữ hiệp Mộ Dung Sương từ mái hiên nhảy xuống bảo vệ mọi người! Họ phát hiện quyển sổ trên bàn, lại tìm thấy mật quyển giấu dưới gầm bàn. Hồ Hồng Nhung mỉm cười nói: "Ta không lấy tiền, cũng không làm việc xấu, ta vẫn luôn âm thầm điều tra tên tham quan kia!" Ngụy Đồng Trọng đại nhân dẫn người bắt gọn hung thủ thật sự. Phá án xong, cả nhóm vui vẻ ra phố chợ đêm mua táo, trái cây cùng chén sứ đẹp, và đón nhận chiếu chỉ thăng phẩm đêm Giao Thừa!',
      questions: [
        {
          id: 'h11-read-q1',
          prompt: 'Mọi người đã tìm thấy cuộn mật thư bị giấu ở vị trí nào?',
          options: ['Trên mái nhà', 'Dưới gầm bàn (桌子下)', 'Trong chiếc chén trà'],
          correctIndex: 1,
          explanation: '又在桌子下找到了藏着的密卷 (lại tìm thấy mật quyển giấu dưới bàn).',
        },
        {
          id: 'h11-read-q2',
          prompt: 'Hồ Hồng Nhung thật sự đã làm gì đằng sau vụ án?',
          options: [
            'Ả không lấy tiền mà âm thầm điều tra tên tham quan thật sự',
            'Ả bỏ trốn khỏi Trường An',
            'Ả mở tiệm bán táo ở chợ đêm',
          ],
          correctIndex: 0,
          explanation: '我没拿钱，也没做坏事，我一直在暗中查那个贪官！',
        },
      ],
    },
    writing: [
      {
        id: 'h11-write-1',
        promptVi: 'Ghép câu: "Ta không làm chuyện đó (phủ định quá khứ)."',
        targetHanzi: '我没做那件事。',
        pinyin: 'Wǒ méi zuò nà jiàn shì.',
        tokens: ['我', '没', '做', '那件事。'],
        focusChars: ['没', '做', '那'],
      },
      {
        id: 'h11-write-2',
        promptVi: 'Ghép câu: "Trên bàn có một quyển sách."',
        targetHanzi: '桌子上有一本书。',
        pinyin: 'Zhuōzi shàng yǒu yì běn shū.',
        tokens: ['桌子上', '有', '一本', '书。'],
        focusChars: ['桌', '上', '本'],
      },
    ],
  },

  12: {
    hoi: 12,
    examLabel: '4 Kỹ Năng Hồi 12 · Tổng Kết Cuối Kỳ HSK 1 (Đủ 150/150 Từ)',
    coverageSummary:
      'Đại kết cục Quyển Hạ & tổng ôn toàn bộ 150 từ HSK 1: cảm thán 太……了, liên từ 和, tỉnh lược ……呢？, buổi trong ngày 上午/中午/下午, văn hóa ảnh kịch 电影/电视, tình cảm 爱 & 4 kỹ năng 听·说·读·写 汉语 mở cửa HSK 2!',
    listening: [
      {
        id: 'h12-listen-1',
        audioHanzi: '上午我升官了，中午和朋友们一起吃饭，下午还看电影！',
        pinyin: 'Shàngwǔ wǒ shēngguān le, zhōngwǔ hé péngyoumen yìqǐ chīfàn, xiàwǔ hái kàn diànyǐng!',
        question: 'Lịch trình ngày Giao Thừa của Lý Triêu Tu diễn ra theo thứ tự nào?',
        options: [
          'Sáng thăng quan, trưa ăn cơm cùng bạn bè, chiều xem ảnh kịch (电影)',
          'Sáng đi ngủ, trưa khám bệnh, chiều ra ga tàu',
          'Sáng mua quần áo, trưa uống nước lạnh, chiều về nhà',
        ],
        correctIndex: 0,
        explanation: '上午 (buổi sáng) → 中午 (buổi trưa) → 下午 (buổi chiều).',
      },
      {
        id: 'h12-listen-2',
        audioHanzi: '太好了！我爱长安，也爱和大家一起学习汉语！',
        pinyin: "Tài hǎo le! Wǒ ài Cháng'ān, yě ài hé dàjiā yìqǐ xuéxí Hànyǔ!",
        question: 'Câu cảm thán trên thể hiện cảm xúc gì của Lý Triêu Tu?',
        options: [
          'Chàng thấy thời tiết quá lạnh không muốn ra ngoài',
          'Chàng vô cùng hân hoan, yêu Trường An và yêu việc cùng mọi người học tiếng Hán',
          'Chàng nói mình không biết viết chữ Hán',
        ],
        correctIndex: 1,
        explanation: '太好了！(Tuyệt quá!) + 爱 (yêu thích) + 和……一起 (cùng với...).',
      },
      {
        id: 'h12-listen-3',
        audioHanzi: '我已经学完一百五十个词了，你呢？准备好去HSK二级了吗？',
        pinyin: 'Wǒ yǐjīng xuéwán yìbǎi wǔshí ge cí le, nǐ ne? Zhǔnbèi hǎo qù HSK èrjí le ma?',
        question: 'Cụm từ "你呢？" trong câu hỏi cuối mang ý nghĩa gì?',
        options: [
          'Bạn đang ở đâu?',
          'Còn bạn thì sao? (hỏi ngược lại cùng chủ đề đã nêu trước đó)',
          'Bạn bao nhiêu tuổi rồi?',
        ],
        correctIndex: 1,
        explanation: 'Danh từ/Đại từ + 呢？ dùng để hỏi tỉnh lược theo ngữ cảnh trước.',
      },
    ],
    speaking: [
      {
        id: 'h12-speak-1',
        speaker: 'Lý Triêu Tu',
        context: 'Đáp lễ khi được chúc mừng thăng phẩm với 不客气 & 太……了',
        hanzi: '谢谢大家！不客气，今天真是太高兴了！',
        pinyin: 'Xièxie dàjiā! Bú kèqi, jīntiān zhēn shì tài gāoxìng le!',
        vi: 'Đa tạ mọi người! Đừng khách sáo, hôm nay thật sự quá vui mừng!',
        toneFocus: 'Chú ý biến điệu 不客气 (bú kèqi: thanh 2 + thanh 4 + thanh nhẹ).',
      },
      {
        id: 'h12-speak-2',
        speaker: 'Bùi Chiêu Ly',
        context: 'Kể hoạt động ngày lễ kết hợp 上午/中午/下午 & 电影/电视',
        hanzi: '中午我们一起做饭，下午看灯影戏，就像看电影和电视一样热闹！',
        pinyin: 'Zhōngwǔ wǒmen yìqǐ zuòfàn, xiàwǔ kàn dēngyǐngxì, jiù xiàng kàn diànyǐng hé diànshì yíyàng rènào!',
        vi: 'Buổi trưa chúng ta cùng nấu cơm, buổi chiều xem ảnh kịch đèn kéo quân, rộn ràng như xem phim và tivi vậy!',
        toneFocus: 'Phát âm tròn vành rõ chữ 电影 (diànyǐng) và 电视 (diànshì).',
      },
      {
        id: 'h12-speak-3',
        speaker: 'Lý Triêu Tu',
        context: 'Tuyên ngôn tốt nghiệp HSK 1 đủ 4 kỹ năng mở Mật Chiếu HSK 2',
        hanzi: '现在我会听、说、读、写汉语了！明天我们一起出发去HSK二级吧！',
        pinyin: 'Xiànzài wǒ huì tīng, shuō, dú, xiě Hànyǔ le! Míngtiān wǒmen yìqǐ chūfā qù HSK èrjí ba!',
        vi: 'Bây giờ ta đã biết nghe, nói, đọc, viết tiếng Hán rồi! Ngày mai chúng ta cùng xuất phát sang HSK 2 nhé!',
        toneFocus: 'Nhịp 4 thanh rõ rệt cho 4 kỹ năng: 听(1) · 说(1) · 读(2) · 写(3)!',
      },
    ],
    reading: {
      title: 'Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2 (Đọc hiểu Tổng kết Hồi 12)',
      hanziPassage:
        '除夕上午，长安下着小雪，天气很冷，但大殿里很暖和。魏同仲大人亲自为李朝修升官！中午，沈清鸾、裴昭璃、苏明月、慕容霜和叶青瑶五位红颜一起在梅花亭做饭庆祝。下午大家看灯影戏，就像看电影和电视一样精彩！傍晚，一封金色密诏送来——长安外府出现新奇案！在漫天烟花下，李朝修微笑着说：“我爱长安，我也会听、说、读、写汉语了！明天一起开启HSK二级吧！”',
      pinyinPassage:
        "Chúxī shàngwǔ, Cháng'ān xiàzhe xiǎoxuě, tiānqì hěn lěng, dàn dàdiàn lǐ hěn nuǎnhuo. Wèi Tóngzhòng dàrén qīnzì wèi Lǐ Zhāoxiū shēngguān! Zhōngwǔ, Shěn Qīngluán, Péi Zhāolí, Sū Míngyuè, Mùróng Shuāng hé Yè Qīngyáo wǔ wèi hóngyán yìqǐ zài Méihuātíng zuòfàn qìngzhù. Xiàwǔ dàjiā kàn dēngyǐngxì, jiù xiàng kàn diànyǐng hé diànshì yíyàng jīngcǎi! Bàngwǎn, yì fēng jīnsè mìzhào sònglái — Cháng'ān wàifǔ chūxiàn xīn qí'àn! Zài màntiān yānhuā xià, Lǐ Zhāoxiū wēixiàozhe shuō: \"Wǒ ài Cháng'ān, wǒ yě huì tīng, shuō, dú, xiě Hànyǔ le! Míngtiān yìqǐ kāiqǐ HSK èrjí ba!\"",
      viTranslation:
        'Sáng Giao Thừa, Trường An rơi tuyết nhẹ, trời rất lạnh nhưng trong đại điện vô cùng ấm áp. Ngụy Đồng Trọng đại nhân đích thân làm lễ thăng phẩm cho Lý Triêu Tu! Buổi trưa, năm vị hồng nhan Thẩm Thanh Loan, Bùi Chiêu Ly, Tô Minh Nguyệt, Mộ Dung Sương và Diệp Thanh Dao cùng quây quần nấu tiệc mừng dưới Đình Hoa Mai. Buổi chiều mọi người thưởng thức ảnh kịch đèn kéo quân, đặc sắc như xem phim và truyền hình vậy! Lúc chập tối, một phong Mật Chiếu hoàng kim được đưa tới — ngoại phủ Trường An xuất hiện kỳ án mới! Dưới bầu trời pháo hoa rực rỡ, Lý Triêu Tu mỉm cười nói: "Ta yêu Trường An, ta cũng đã biết nghe, nói, đọc, viết tiếng Hán rồi! Ngày mai cùng mở ra HSK 2 nhé!"',
      questions: [
        {
          id: 'h12-read-q1',
          prompt: 'Lễ thăng phẩm của Lý Triêu Tu diễn ra vào buổi nào trong ngày Giao Thừa?',
          options: ['Buổi sáng (上午)', 'Buổi trưa (中午)', 'Nửa đêm'],
          correctIndex: 0,
          explanation: '除夕上午……魏同仲大人亲自为李朝修升官！(Sáng Giao Thừa được thăng phẩm).',
        },
        {
          id: 'h12-read-q2',
          prompt: 'Phong Mật Chiếu hoàng kim gửi tới vào buổi chập tối báo hiệu điều gì?',
          options: [
            'Kỳ nghỉ kéo dài cả năm',
            'Kỳ án mới ở ngoại phủ Trường An — mở màn hành trình HSK 2: Phủ Doãn Kỳ Án',
            'Mời cả nhóm đi mua trà ở chợ Tây',
          ],
          correctIndex: 1,
          explanation: '一封金色密诏送来——长安外府出现新奇案！→ Kết nối thẳng sang HSK 2.',
        },
      ],
    },
    writing: [
      {
        id: 'h12-write-1',
        promptVi: 'Ghép câu: "Ta rất thích cùng bạn bè xem phim."',
        targetHanzi: '我爱和朋友看电影。',
        pinyin: 'Wǒ ài hé péngyou kàn diànyǐng.',
        tokens: ['我爱', '和朋友', '看', '电影。'],
        focusChars: ['爱', '和', '电'],
      },
      {
        id: 'h12-write-2',
        promptVi: 'Ghép câu: "Ta biết nói tiếng Hán, cũng biết viết chữ Hán!"',
        targetHanzi: '我会说汉语，也会写汉字！',
        pinyin: 'Wǒ huì shuō Hànyǔ, yě huì xiě Hànzì!',
        tokens: ['我会说', '汉语，', '也会写', '汉字！'],
        focusChars: ['汉', '语', '写'],
      },
    ],
  },
};



