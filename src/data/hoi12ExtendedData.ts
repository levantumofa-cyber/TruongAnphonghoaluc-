import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 12 / 12 (ĐẠI KẾT CỤC QUYỂN HẠ HSK 1 — 6 CẢNH): ĐÊM GIAO THỪA THĂNG PHẨM, NGŨ MỸ NHÂN HỘI TỤ & MẬT CHIẾU HSK 2
 * Khép lại trọn vẹn lộ trình 12 Hồi × 6 Cảnh = 72 cảnh (150/150 từ vựng HSK 1 chuẩn):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1 chốt hạ: 电影/电视, 爱/和/太/好/不客气/呢, buổi trong ngày 上午/中午/下午 & tổng hợp 汉语 (听·说·读·写).
 * - Hội tụ trọn vẹn Ngũ Mỹ Nhân (Thẩm Thanh Loan, Bùi Chiêu Ly, Tô Minh Nguyệt, Mộ Dung Sương, Diệp Thanh Dao) + mở khóa Mật Chiếu HSK 2: Phủ Doãn Kỳ Án!
 */
export const HSK1_HOI12_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-12',
  number: 12,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 12: Đêm Giao Thừa Thăng Phẩm & Mật Chiếu HSK 2',
  theme: 'Quyển Hạ (Hồi 12/12 · Tổng Kết HSK 1) · 上午/中午/下午, 电影/电视, 太……了 & Mật Chiếu HSK 2',
  sceneTheme: 'scene-palace',
  sceneLabel: 'Đại Điện Trường An, Đình Hoa Mai & Cầu Đá Pháo Hoa · 6 Cảnh',
  setting: 'Đại điện phủ nha sáng tuyết Giao Thừa, Đình Hoa Mai hội tụ Ngũ Mỹ Nhân, sân ảnh kịch đèn kéo quân & cầu đá pháo hoa khải hoàn sang HSK 2',
  summary:
    'Sáng Giao Thừa tuyết rơi nhẹ (上午), Lý Triêu Tu cùng Trình Nhật Linh trình tấu hồ sơ phá án lên đại điện và được Ngụy Đồng Trọng đích thân trao đai ngọc thăng phẩm! Buổi trưa (中午), trọn vẹn Ngũ Mỹ Nhân cùng Trương Phương Hà mở yến tiệc dưới Đình Hoa Mai; buổi chiều (下午) cả nhóm thưởng thức ảnh kịch đèn kéo quân rực rỡ tựa 电影 và 电视. Khi chập tối, phong Mật Chiếu Hoàng Kim mở ra kỳ án mới — dưới bầu trời pháo hoa Giao Thừa, Lý Triêu Tu tốt nghiệp trọn vẹn 150 từ HSK 1 và sẵn sàng bước sang HSK 2: Phủ Doãn Kỳ Án!',
  npcs: ['Ngụy Đồng Trọng', 'Lâm Văn Tuân', 'Trình Nhật Linh', 'Bùi Chiêu Ly', 'Mộ Dung Sương', 'Tô Minh Nguyệt', 'Diệp Thanh Dao', 'Thẩm Thanh Loan'],

  vocab12: [
    { hanzi: '上午', pinyin: 'shàngwǔ', meaning: 'Buổi sáng', tip: '除夕上午去大殿升官 (Sáng Giao Thừa lên điện thăng quan).' },
    { hanzi: '中午', pinyin: 'zhōngwǔ', meaning: 'Buổi trưa', tip: '中午一起做饭吃饭 (Buổi trưa cùng nấu ăn dùng bữa).' },
    { hanzi: '下午', pinyin: 'xiàwǔ', meaning: 'Buổi chiều', tip: '下午看灯影戏和电影 (Buổi chiều xem ảnh kịch / phim).' },
    { hanzi: '电影', pinyin: 'diànyǐng', meaning: 'Phim ảnh, điện ảnh', tip: '看电影 (xem phim) — liên tưởng ảnh kịch đèn kéo quân.' },
    { hanzi: '电视', pinyin: 'diànshì', meaning: 'Tivi, truyền hình', tip: '看电视 (xem tivi) — màn lụa chiếu hình sống động.' },
    { hanzi: '爱', pinyin: 'ài', meaning: 'Yêu, yêu mến', tip: '我爱长安，也爱大家！(Ta yêu Trường An và yêu mọi người!).' },
    { hanzi: '和', pinyin: 'hé', meaning: 'Và, cùng với', tip: 'Nối 2 danh từ hoặc đi cụm 和……一起 (cùng với...).' },
    { hanzi: '太', pinyin: 'tài', meaning: 'Quá, vô cùng', tip: 'Thường đi cặp 太 + Tính từ + 了！: 太好了！' },
    { hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt đẹp, viên mãn', tip: '太好了！(Tuyệt vời quá!) / 准备好 (chuẩn bị sẵn sàng).' },
    { hanzi: '不客气', pinyin: 'bú kèqi', meaning: 'Đừng khách sáo', tip: 'Đáp lại lời cảm ơn 谢谢 một cách thân thiện, lịch sự.' },
    { hanzi: '呢', pinyin: 'ne', meaning: 'Còn... thì sao?', tip: 'Hỏi tỉnh lược tiếp nối ngữ cảnh: 我准备好了，你呢？' },
    { hanzi: '汉语', pinyin: 'Hànyǔ', meaning: 'Tiếng Hán', tip: '我会听、说、读、写汉语了！(Ta biết 4 kỹ năng tiếng Hán rồi!).' },
  ],

  masterWords: getHsk1WordsForHoi12(12),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[12],

  grammar: [
    {
      title: '1. Cảm thán 太 + Tính từ + 了！ & Câu hỏi tỉnh lược ……呢？',
      formula: '太 + 好 / 高兴 / 漂亮 + 了！  |  Danh từ / Đại từ + 呢？ (Còn... thì sao?)',
      note: 'VD: 今天的烟花太漂亮了！(Pháo hoa hôm nay đẹp quá đi!) — 我准备好去HSK二级了，你呢？(Ta sẵn sàng sang HSK 2 rồi, còn bạn thì sao?).',
    },
    {
      title: '2. Tổng kết Trục thời gian trong ngày (上午 / 中午 / 下午) & Liên từ 和',
      formula: 'Thời gian (上午 / 中午 / 下午) + Chủ ngữ + 和 + Ai đó + 一起 + Động từ',
      note: 'Chú ý: 和 chỉ dùng nối danh từ/đại từ (我和朋友们), tuyệt đối KHÔNG dùng nối hai câu hành động!',
    },
  ],

  grammarSamples: [
    { hanzi: '上午去大殿升官，中午和朋友们一起吃团圆饭！', vi: 'Buổi sáng lên điện thăng quan, buổi trưa cùng bạn bè ăn tiệc đoàn viên!' },
    { hanzi: '下午看灯影戏，就像看电影和电视一样热闹！', vi: 'Buổi chiều xem ảnh kịch đèn kéo quân, rộn ràng như xem phim và tivi vậy!' },
    { hanzi: '谢谢大家！不客气，今天真是太好了！', vi: 'Cảm ơn mọi người! Đừng khách sáo, hôm nay thật sự quá tuyệt vời!' },
    { hanzi: '我会听、说、读、写汉语了！下一站是HSK二级，我准备好了，你呢？', vi: 'Ta đã biết nghe, nói, đọc, viết tiếng Hán rồi! Chặng tới là HSK 2, ta sẵn sàng rồi, còn bạn thì sao?' },
  ],

  grammarScenePage: 4,
  challengeFormulaLabel: 'Thử Thách Đại Kết Cục Hồi 12 · Tổng Hợp 150 Từ HSK 1 & Mật Chiếu HSK 2',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi12-canh-1',
      title: 'Cảnh 1 · Sáng Giao Thừa Tuyết Nhẹ (上午) & Trình Tấu Công Trạng Đại Điện',
      image: '/assets/hoi12/canh-1.jpg',
      frameStyle: '3 khung đại điện sáng tuyết mới vẽ: Lý Triêu Tu & Trình Nhật Linh ôm hồ sơ bước lên bậc thềm tuyết, Lâm Văn Tuân & Ngụy Đồng Trọng đón tiếp ấm áp bên lò than, đại cảnh trình tấu công trạng giữa hàng quan lại Trường An',
      narration:
        'Sáng Giao Thừa (上午), tuyết đầu xuân bay lất phất trước mái ngói son đỏ rực. Lý Triêu Tu cùng đồng nghiệp Trình Nhật Linh ôm trọn bộ hồ sơ vụ án sen đỏ bước lên thềm đá vào đại điện. Trong hơi ấm của lò đồng và khói hương trầm, Ngụy Đồng Trọng cùng trưởng bối Lâm Văn Tuân mỉm cười đón nhận bản tấu đầy tự hào!',
      vocabFocus: ['上午', '天气', '冷', '热'],
      panels: [
        {
          panelId: '12-1-1',
          speaker: 'Trình Nhật Linh',
          pose: 'Bước nhanh bên Lý Triêu Tu trên bậc thềm tuyết · Hào hứng ôm chồng hồ sơ',
          hanzi: '除夕上午下小雪了，天气有点儿冷，快进大殿吧！',
          pinyin: "Chúxī shàngwǔ xià xiǎoxuě le, tiānqì yǒudiǎnr lěng, kuài jìn dàdiàn ba!",
          vi: 'Sáng Giao Thừa tuyết rơi nhẹ rồi, trời hơi lạnh, mau vào đại điện thôi!',
          bubbleAnchor: { left: 29, top: 6, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '12-1-2',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Đứng cạnh Lâm Văn Tuân bên lò lửa ấm · Nở nụ cười trìu mến chào đón',
          hanzi: '外面冷，大殿里很暖和！林老和我都等你们很久了！',
          pinyin: 'Wàimiàn lěng, dàdiàn lǐ hěn nuǎnhuo! Lín lǎo hé wǒ dōu děng nǐmen hěn jiǔ le!',
          vi: 'Bên ngoài lạnh lắm, trong điện rất ấm áp! Lâm lão và ta đều chờ các con lâu rồi!',
          bubbleAnchor: { left: 52, top: 7, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '12-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng thẳng trang nghiêm giữa đại điện hai tay dâng trọn bộ hồ sơ phá án',
          hanzi: '禀魏大人，太医院药材案的全部卷宗都整理好了！',
          pinyin: 'Bǐng Wèi dàrén, Tàiyīyuàn yàocái àn de quánbù juànzōng dōu zhěnglǐ hǎo le!',
          vi: 'Bẩm Ngụy đại nhân, toàn bộ hồ sơ vụ án dược liệu Thái Y Viện đều đã chỉnh lý xong xuôi!',
          bubbleAnchor: { left: 7, top: 56, maxWidth: 32, tail: 'right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi12-canh-2',
      title: 'Cảnh 2 · Lễ Thăng Phẩm Quan Phục Mới (太 / 好 / 高兴 / 不客气)',
      image: '/assets/hoi12/canh-2.jpg',
      frameStyle: '3 khung lễ thăng phẩm rực vàng mới vẽ: Ngụy Đồng Trọng đích thân khoác dải lụa thêu xanh ngọc lên vai Lý Triêu Tu, Bùi Chiêu Ly & Mộ Dung Sương vỗ tay rạng rỡ từ hành lang, Lý Triêu Tu nâng hốt ngọc bái tạ trước Lâm lão và bạn hữu',
      narration:
        'Giữa ánh nắng sớm rọi vào đại điện, Ngụy Đồng Trọng đích thân khoác dải lụa quan phục mới thêu mây vàng lên vai Lý Triêu Tu — chính thức thăng phẩm từ Cửu phẩm Lục sự lên chức vị mới! Từ hành lang gỗ, Bùi Chiêu Ly và Mộ Dung Sương vỗ tay reo mừng rạng rỡ; Lý Triêu Tu nâng hốt ngọc khiêm nhường cảm tạ tất cả bằng hữu!',
      vocabFocus: ['太', '好', '不客气'],
      panels: [
        {
          panelId: '12-2-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khoác dải lụa quan phục thêu mây vàng lên vai Lý Triêu Tu đầy trang trọng',
          hanzi: '从今天起，你正式升官了！好好为长安百姓做事！',
          pinyin: "Cóng jīntiān qǐ, nǐ zhèngshì shēngguān le! Hǎohao wèi Cháng'ān bǎixìng zuòshì!",
          vi: 'Từ hôm nay trở đi, ngươi chính thức thăng quan rồi! Hãy làm việc thật tốt vì bách tính Trường An!',
          bubbleAnchor: { left: 32, top: 7, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '12-2-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Vỗ tay mỉm cười tự hào đứng cạnh Mộ Dung Sương trên hành lang đèn lồng',
          hanzi: '太好了！恭喜李公子高升！',
          pinyin: 'Tài hǎo le! Gōngxǐ Lǐ gōngzǐ gāoshēng!',
          vi: 'Tuyệt vời quá! Chúc mừng Lý công tử thăng phẩm rạng rỡ!',
          bubbleAnchor: { left: 54, top: 7, maxWidth: 17, tail: 'right' },
        },
        {
          panelId: '12-2-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Mặc quan phục xanh ngọc mới nâng hốt ngọc mỉm cười khiêm tốn trước Lâm Văn Tuân',
          hanzi: '谢谢大家帮忙！不客气，这份功劳属于我们每一个人！',
          pinyin: 'Xièxie dàjiā bāngmáng! Bú kèqi, zhè fèn gōngláo shǔyú wǒmen měi yígè rén!',
          vi: 'Cảm ơn mọi người giúp sức! Đừng khách sáo, công lao này thuộc về mỗi một người chúng ta!',
          bubbleAnchor: { left: 9, top: 63, maxWidth: 28, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi12-canh-3',
      title: 'Cảnh 3 · Yến Tiệc Trưa Đình Hoa Mai & Ngũ Mỹ Nhân Hội Tụ (中午 / 和 / 爱)',
      image: '/assets/hoi12/canh-3.jpg',
      frameStyle: '3 khung yến tiệc xuân mới vẽ: Thẩm Thanh Loan & Diệp Thanh Dao bày sủi cảo nóng hổi, Tô Minh Nguyệt & Trương Phương Hà nâng chén trà chúc mừng, đại cảnh toàn bộ Ngũ Mỹ Nhân quây quần chúc mừng Lý Triêu Tu dưới tán hoa mai đỏ rực',
      narration:
        'Buổi trưa (中午), Đình Hoa Mai rực rỡ lụa đỏ và cánh mai nở sớm. Thẩm Thanh Loan cùng Diệp Thanh Dao trổ tài nấu tiệc sủi cảo nóng hổi (做饭), Tô Minh Nguyệt và Trương Phương Hà nâng chén trà cúc cạn ly vui vẻ. Khoảnh khắc ấm áp nhất: trọn vẹn Ngũ Mỹ Nhân Trường An cùng quây quần chúc mừng Lý Triêu Tu trong tiếng cười ngập tràn!',
      vocabFocus: ['中午', '和', '爱', '做'],
      panels: [
        {
          panelId: '12-3-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Bưng đĩa sủi cảo nóng hổi đặt lên bàn gỗ bên Diệp Thanh Dao dưới lụa đỏ',
          hanzi: '中午的饺子和热菜做好啦！大家快趁热吃！',
          pinyin: 'Zhōngwǔ de jiǎozi hé rè cài zuòhǎo la! Dàjiā kuài chènrè chī!',
          vi: 'Sủi cảo và món nóng buổi trưa nấu xong rồi! Mọi người mau ăn lúc còn nóng!',
          bubbleAnchor: { left: 34, top: 8, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '12-3-2',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Cụng chén trà thơm cùng Trương Phương Hà · Gương mặt tươi vui rạng rỡ',
          hanzi: '干杯！我爱这热热闹闹的长安除夕！',
          pinyin: "Gānbēi! Wǒ ài zhè rèrènàonào de Cháng'ān Chúxī!",
          vi: 'Cạn chén! Ta yêu đêm Giao Thừa Trường An rộn ràng ấm áp này!',
          bubbleAnchor: { left: 64, top: 5, maxWidth: 20, tail: 'bottom-left' },
        },
        {
          panelId: '12-3-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Cười rạng ngời giữa vòng tay chúc mừng của cả 5 vị Hồng Nhan dưới cành hoa mai đỏ',
          hanzi: '能和五位知己一起过除夕，我太幸福、太高兴了！',
          pinyin: 'Néng hé wǔ wèi zhījǐ yìqǐ guò Chúxī, wǒ tài xìngfú, tài gāoxìng le!',
          vi: 'Có thể cùng năm vị tri kỷ đón Giao Thừa thế này, ta thật quá hạnh phúc, quá vui mừng!',
          bubbleAnchor: { left: 6, top: 60, maxWidth: 31, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi12-canh-4',
      title: 'Cảnh 4 · Đèn Kéo Quân Ảnh Kịch (下午 / 电影 / 电视) & Thư Pháp Chữ Hán (汉语)',
      image: '/assets/hoi12/canh-4.jpg',
      frameStyle: '3 khung văn hóa Đại Đường mới vẽ: Lý Triêu Tu xoay đèn kéo quân kể về điện ảnh (电影) cho Lâm Tú Anh & Thanh Loan, Bùi Chiêu Ly & Tô Minh Nguyệt xem bóng kịch trên màn lụa tựa tivi (电视), Lý Triêu Tu múa bút thư pháp rực ánh vàng trước bàn sách',
      narration:
        'Buổi chiều ngả hoàng hôn (下午), Lý Triêu Tu xoay chiếc đèn kéo quân in bóng chim bồ câu và tuấn mã cho bé Lâm Tú Anh xem, cười bảo ở thế giới tương lai có hẳn “phim ảnh” (电影) và “truyền hình” (电视) chiếu hình sống động như màn ảnh kịch lụa kia! Đêm xuống, chàng vung bút viết liễn xuân bằng tiếng Hán (汉语) đầy khí khái trước ánh mắt thán phục của Lâm lão!',
      vocabFocus: ['下午', '电影', '电视', '汉语'],
      panels: [
        {
          panelId: '12-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Cầm đèn kéo quân vàng rực kể chuyện thú vị cho Lâm Tú Anh & Thẩm Thanh Loan',
          hanzi: '下午看走马灯，就像看一场会动的电影一样有趣！',
          pinyin: 'Xiàwǔ kàn zǒumǎdēng, jiù xiàng kàn yì chǎng huì dòng de diànyǐng yíyàng yǒuqù!',
          vi: 'Buổi chiều xem đèn kéo quân, thú vị y như xem một bộ phim sống động vậy!',
          bubbleAnchor: { left: 30, top: 6, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '12-4-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ngồi thưởng thức màn rối bóng chiếu trên lụa sáng cùng Tô Minh Nguyệt',
          hanzi: '皮影戏真精彩！这就是你说的“电视”吧？',
          pinyin: 'Píyǐngxì zhēn jīngcǎi! Zhè jiùshì nǐ shuō de "diànshì" ba?',
          vi: 'Múa rối bóng đặc sắc thật! Đây chính là "truyền hình" mà công tử kể đúng không?',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '12-4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Vung bút lông nét mực vàng rực viết câu đối xuân trước Lâm Văn Tuân và bạn hữu',
          hanzi: '现在我会听、说、读、写汉语了！祝长安年年平安！',
          pinyin: "Xiànzài wǒ huì tīng, shuō, dú, xiě Hànyǔ le! Zhù Cháng'ān niánnián píng'ān!",
          vi: 'Bây giờ ta đã biết nghe, nói, đọc, viết tiếng Hán rồi! Chúc Trường An năm năm bình an!',
          bubbleAnchor: { left: 6, top: 60, maxWidth: 30, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi12-canh-5',
      title: 'Cảnh 5 · Mở Hộp Mật Chiếu Hoàng Kim (开 / 呢) — Hé Lộ HSK 2: Phủ Doãn Kỳ Án!',
      image: '/assets/hoi12/canh-5.jpg',
      frameStyle: '3 khung mật chiếu kịch tính mới vẽ: Sứ giả hoàng cung quỳ dâng hộp sơn mài dấu rồng vàng, Lý Triêu Tu mở nắp hộp lộ bản đồ ngoại phủ & lệnh bài đồng, ba người Lý – Bùi – Mộ Dung chụm đầu xem bản đồ giữa tiếng pháo hoa đầu năm',
      narration:
        'Bỗng một sứ giả hoàng cung chạy ngựa tới quỳ dâng chiếc hộp sơn mài đóng dấu rồng vàng rực! Lý Triêu Tu khẽ mở nắp (开): bên trong là tấm bản đồ ngoại phủ Trường An cùng lệnh bài đồng “Phủ Doãn Kỳ Án” của HSK 2! Dưới ánh nến và những chùm pháo hoa đầu tiên ngoài khung cửa, Lý Triêu Tu, Bùi Chiêu Ly và Mộ Dung Sương lập tức nhận ra cuộc phiêu lưu lớn hơn đang vẫy gọi!',
      vocabFocus: ['开', '回', '呢'],
      panels: [
        {
          panelId: '12-5-1',
          speaker: 'Trình Nhật Linh',
          pose: 'Dẫn sứ giả hoàng cung quỳ dâng hộp sơn mài niêm phong rồng vàng trước thềm đèn',
          hanzi: '李大人！皇宫送来一份金色密诏，请您立刻打开！',
          pinyin: 'Lǐ dàrén! Huánggōng sònglái yí fèn jīnsè mìzhào, qǐng nín lìkè dǎkāi!',
          vi: 'Lý đại nhân! Hoàng cung gửi tới một phong Mật Chiếu hoàng kim, xin ngài lập tức mở ra!',
          bubbleAnchor: { left: 28, top: 7, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '12-5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Mở nắp hộp vàng nhìn chăm chú vào tấm bản đồ Trường An & lệnh bài đồng Phủ Doãn',
          hanzi: '里面是长安外府地图和铜牌……新的奇案开始了！',
          pinyin: "Lǐmiàn shì Cháng'ān wàifǔ dìtú hé tóngpái... xīn de qí'àn kāishǐ le!",
          vi: 'Bên trong là bản đồ ngoại phủ Trường An và lệnh bài đồng... kỳ án mới bắt đầu rồi!',
          bubbleAnchor: { left: 52, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '12-5-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cùng Mộ Dung Sương nghiêng người soi bản đồ dưới ánh nến & pháo hoa ngoài cửa sổ',
          hanzi: '第一卷HSK一级圆满结束了，下一章HSK二级呢？我们一起去查！',
          pinyin: 'Dì yī juàn HSK yījí yuánmǎn jiéshù le, xià yì zhāng HSK èrjí ne? Wǒmen yìqǐ qù chá!',
          vi: 'Quyển 1 HSK 1 đã khép lại viên mãn, còn chương tiếp HSK 2 thì sao? Chúng ta cùng đi phá án!',
          bubbleAnchor: { left: 13, top: 68, maxWidth: 29, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi12-canh-6',
      title: 'Cảnh 6 · Pháo Hoa Giao Thừa Đại Đường & Khải Hoàn Sang HSK 2 (太……了 / 爱)',
      image: '/assets/hoi12/canh-6.jpg',
      frameStyle: '3 khung đại kết cục pháo hoa mới vẽ kèm nền trời sao rộng: Thanh Loan – Thanh Dao – Minh Nguyệt chắp tay ngắm pháo hoa, Bùi Chiêu Ly & Mộ Dung Sương mỉm cười tự hào, toàn cảnh Lý Triêu Tu cùng Ngũ Mỹ Nhân đứng trên cầu đá dưới trăng tròn và pháo hoa vàng rực tiến sang HSK 2',
      narration:
        'Đúng khoảnh khắc giao thừa, hàng trăm chùm pháo hoa vàng rực bung nở trên bầu trời đêm kinh thành Trường An! Dưới vầng trăng tròn sáng vằng vặc, Lý Triêu Tu trong bộ quan phục xanh ngọc mới sánh vai cùng trọn vẹn Ngũ Mỹ Nhân đứng trên cầu đá lớn. Trọn vẹn 12 Hồi — 72 Cảnh — 150 từ vựng HSK 1 đã hoàn thành viên mãn, mở rộng cánh cửa vàng sang Thiên 2: HSK 2 Phủ Doãn Kỳ Án!',
      vocabFocus: ['太', '好', '爱', '汉语'],
      panels: [
        {
          panelId: '12-6-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Chắp tay ngưỡng vọng bầu trời pháo hoa rực rỡ bên Diệp Thanh Dao & Tô Minh Nguyệt',
          hanzi: '哇！长安的除夕烟花太漂亮了！新年快乐！',
          pinyin: "Wa! Cháng'ān de Chúxī yānhuā tài piàoliang le! Xīnnián kuàilè!",
          vi: 'Oa! Pháo hoa Giao Thừa Trường An đẹp quá đi mất! Chúc mừng năm mới!',
          bubbleAnchor: { left: 27, top: 10, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '12-6-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Đứng cạnh Bùi Chiêu Ly dưới mưa tia pháo hoa vàng · Cười hào sảng đầy khí phách',
          hanzi: '一百五十个HSK一级词全过关了！以后继续并肩同行！',
          pinyin: 'Yìbǎi wǔshí ge HSK yījí cí quán guòguān le! Yǐhòu jìxù bìngjiān tóngxíng!',
          vi: 'Toàn bộ 150 từ HSK 1 đều đã vượt ải! Sau này tiếp tục kề vai sát cánh!',
          bubbleAnchor: { left: 52, top: 12, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '12-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Khoác quan phục xanh ngọc đứng uy phong trên cầu đá lớn nhìn thẳng về tương lai',
          hanzi: '我爱长安，也爱和你们学汉语！HSK一级全十二回大圆满！',
          pinyin: "Wǒ ài Cháng'ān, yě ài hé nǐmen xué Hànyǔ! HSK yījí quán shí'èr huí dà yuánmǎn!",
          vi: 'Ta yêu Trường An, cũng yêu học tiếng Hán cùng các nàng! Trọn 12 Hồi HSK 1 đại viên mãn!',
          bubbleAnchor: { left: 4, top: 55, maxWidth: 24, tail: 'right' },
        },
        {
          panelId: '12-6-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Mỉm cười rạng rỡ bên cầu đá pháo hoa hướng về chặng đường Phủ Doãn Kỳ Án HSK 2',
          hanzi: '准备好了吗？让我们一起开启HSK二级《府尹奇案》吧！',
          pinyin: 'Zhǔnbèi hǎo le ma? Ràng wǒmen yìqǐ kāiqǐ HSK èrjí "Fǔyǐn Qí\'àn" ba!',
          vi: 'Sẵn sàng chưa nào? Hãy cùng mở ra HSK 2 "Phủ Doãn Kỳ Án" nhé!',
          bubbleAnchor: { left: 4, top: 76, maxWidth: 24, tail: 'right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Thử Thách Đại Kết Cục HSK 1 (Hồi 12/12): Chọn câu tổng hợp chuẩn cả THỜI GIAN TRONG NGÀY, LIÊN TỪ 和 lẫn CẢM THÁN 太……了!',
    options: [
      '中午我和朋友一起吃饭，下午看电影，今天真是太好了！',
      '我和中午朋友一起吃饭，看电影下午，今天真是太好！',
      '中午我吃和朋友饭，下午电影看，今天很好太了！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Thời gian (中午 / 下午) đặt đầu vế; liên từ 和 nối danh từ/đại từ (我和朋友一起).',
      'Gợi ý 2: Câu cảm thán chuẩn HSK 1 luôn đi đủ cặp 太 + Tính từ + 了 → 太好了！',
    ],
    successLine:
      'CHÚC MỪNG TỐT NGHIỆP TRỌN VẸN HSK 1 (12/12 Hồi · 72/72 Cảnh · 150/150 Từ)! Chính thức thăng phẩm và mở khóa Mật Chiếu HSK 2: Phủ Doãn Kỳ Án (+25 Danh vọng)!',
  },
};

export function getHoi12DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI12_EXTENDED.storyPages.flatMap((page) => page.panels);
}
