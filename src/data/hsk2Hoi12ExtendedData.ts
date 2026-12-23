import { type Hoi1ExtendedData, type Hoi1StoryPanel } from './hoi1ExtendedData';
import {
  getHsk2WordsForHoi12,
  HSK2_12HOI_FOUR_SKILL_PACKS,
} from './hsk2Complete150Data';

/**
 * HSK 2 — HỒI 12/12 (ĐẠI KẾT CỤC QUYỂN HẠ — PHÁ ÁN PHỦ DOÃN & SẮC PHONG NGŨ PHẨM KHÂM SAI):
 * Giữa công đường Phủ nha Trường An, Lý Triêu Tu trình đủ tam đại vật tín khép kín đại án bạc giả,
 * minh oan khoan hồng cho Tào Mạnh Linh nhờ lập công báo tin, và nhận hoàng chiếu sắc phong
 * Ngũ phẩm Khâm sai cùng kim bài Mây Rồng! Sau tiệc mừng sinh nhật ấm áp trong vườn mai tuyết rơi
 * cùng Ngũ Mỹ Nhân, cả đoàn hùng dũng rời cổng Tây Trường An mở màn Thiên 3: Khâm Sai Tây Hành (HSK 3)!
 * Bao phủ trọn bộ 12 từ cuối HSK 2 (为什么, 一起, 一下, 也, 吧, 它, 男, 女, 日, 去年, 生日, 公司)
 * hoàn tất 150/150 từ HSK 2.
 */
export const HSK2_HOI12_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk2-hoi12',
  number: 12,
  hskLevel: 2,
  examRole: 'final',
  title: 'Hồi 12: Phá Án Phủ Doãn & Sắc Phong Ngũ Phẩm Khâm Sai',
  theme: 'Tổng ôn trọn bộ HSK 2 · Hỏi nguyên nhân 为什么, làm dịu động tác V + 一下 & rủ rê 一起…吧',
  sceneTheme: 'Công đường tuyên án · Kim bài Ngũ phẩm Khâm sai · Tiệc sinh nhật vườn mai & Xuất quân cổng Tây',
  sceneLabel: 'HSK 2 · Hồi 12 · 6 Cảnh · Đại Kết Cục Phủ Doãn Kỳ Án',
  setting:
    'Công đường Phủ nha Trường An rực nắng, sân vườn hoa mai phủ tuyết trắng, thương hành chuẩn bị hậu cần Tây Vực và cổng thành Tây Trường An rạng đông xuất hành.',
  summary:
    'Giữa công đường rực nắng, Lý Triêu Tu chỉ rõ khay bạc giả cùng ấn triện, truy vấn tường tận kẻ chủ mưu từ ngày 15 tháng 10 năm ngoái (去年十月十五日) và chứng minh công tội phân minh, giúp Tào Mạnh Linh được khoan hồng đi theo Tây hành chuộc lỗi. Ngay trên đại đường, Phủ Doãn Ngụy Đồng Trọng tuyên đọc hoàng chiếu sắc phong Lý Triêu Tu thăng Ngũ phẩm Khâm sai, ban kim bài Mây Rồng! Đúng dịp sinh nhật chàng, Diệp Thanh Dao, Bùi Chiêu Ly, Thẩm Thanh Loan, Tô Minh Nguyệt và Mộ Dung Sương tụ hội nâng chén trong vườn hoa mai tuyết rơi, rồi cùng chuẩn bị hậu cần, kỵ binh hộ tống hùng dũng tiến ra cổng Tây Trường An — khép lại trọn vẹn 12 Hồi HSK 2 và mở ra Thiên 3: Khâm Sai Tây Hành (HSK 3)!',
  npcs: [
    'Lý Triêu Tu (Ngũ phẩm Khâm sai)',
    'Ngụy Đồng Trọng (Phủ Doãn Trường An)',
    'Bùi Chiêu Ly (Tiểu thư thư hương)',
    'Thẩm Thanh Loan (Hồng nhan tri kỷ)',
    'Tô Minh Nguyệt (Chưởng quỹ Tây Thị)',
    'Diệp Thanh Dao (Y nữ Dược Phòng)',
    'Mộ Dung Sương (Nữ tướng Cấm vệ)',
    'Tào Thư Lại (Tào Mạnh Linh)',
  ],
  masterWords: getHsk2WordsForHoi12(12),
  fourSkillPack: HSK2_12HOI_FOUR_SKILL_PACKS[12],
  vocab12: [
    { hanzi: '为什么', pinyin: 'wèishénme', meaning: 'Tại sao, vì sao', tip: 'Hỏi nguyên nhân trước động từ, thường trả lời bằng 因为…' },
    { hanzi: '一起', pinyin: 'yìqǐ', meaning: 'Cùng nhau', tip: 'Đứng trước động từ: 我们一起出发吧！(Chúng ta cùng xuất phát nhé!).' },
    { hanzi: '一下', pinyin: 'yíxià', meaning: 'Một chút, một lát', tip: 'Đặt sau động từ để làm dịu ngữ khí: 解释一下 (giải thích một chút), 看一下.' },
    { hanzi: '也', pinyin: 'yě', meaning: 'Cũng', tip: 'Phó từ đứng ngay trước động từ/tính từ: 今天也是公子的生日！' },
    { hanzi: '吧', pinyin: 'ba', meaning: 'Nhé, nào, đi (trợ từ ngữ khí)', tip: 'Đặt cuối câu tạo lời rủ rê hoặc đề nghị thân mật: 干杯吧！/ 出发吧！' },
    { hanzi: '它', pinyin: 'tā', meaning: 'Nó (chỉ đồ vật, con vật)', tip: 'Đại từ ngôi 3 không dùng cho người: 为什么把官银换成它？' },
    { hanzi: '男', pinyin: 'nán', meaning: 'Nam, đàn ông', tip: '男女好友 (bạn bè nam nữ). Chú ý: 男朋友 là bạn trai, 男女朋友 là cặp đôi yêu nhau.' },
    { hanzi: '女', pinyin: 'nǚ', meaning: 'Nữ, phụ nữ', tip: '女将军 (nữ tướng quân Mộ Dung Sương).' },
    { hanzi: '日', pinyin: 'rì', meaning: 'Ngày (văn viết) / Mặt trời', tip: 'Văn bản công văn trang trọng dùng 日 thay 号: 十月十五日.' },
    { hanzi: '去年', pinyin: 'qùnián', meaning: 'Năm ngoái', tip: 'Mốc thời gian quá khứ: 从去年十月十五日开始.' },
    { hanzi: '生日', pinyin: 'shēngrì', meaning: 'Sinh nhật', tip: '祝公子生日快乐！(Chúc công tử sinh nhật vui vẻ!).' },
    { hanzi: '公司', pinyin: 'gōngsī', meaning: 'Công ty, thương hành', tip: 'Từ vựng giao thương hiện đại HSK 2, gắn với mạng lưới thương hiệu của Tô Minh Nguyệt.' },
  ],
  grammar: [
    {
      title: '1. Hỏi nguyên nhân 为什么 & làm dịu động tác với V + 一下',
      formula: 'Chủ ngữ + 为什么 + V + O？  |  请 + V + 一下 (+ Tân ngữ)',
      note: '为什么 (tại sao) đứng trước động từ để chất vấn hoặc hỏi lý do: 从去年十月十五日开始，为什么把官银换成它？ Khi gắn 一下 sau động từ (解释一下 / 看一下), câu cầu khiến trở nên tự nhiên, nhẹ nhàng nhưng vẫn dứt khoát.',
    },
    {
      title: '2. Phó từ 也, lời rủ rê 一起 + V + 吧！ & tổng ôn văn viết 日 / 它',
      formula: 'Chủ ngữ + 也 + V  |  我们 + 一起 + V + 吧！',
      note: '也 (cũng) luôn đứng TRƯỚC động từ hoặc 是: 今天也是公子的生日 / 我也一定尽心尽力. Cuối hành trình HSK 2, mẫu 一起 + V + 吧！ dùng rủ đồng đội đồng lòng tiến bước: 我们一起出发，开启第三篇《钦差西行》吧！',
    },
  ],
  grammarSamples: [
    { hanzi: '请你解释一下：从去年十月十五日开始，为什么把官银换成它？', vi: 'Hãy giải thích một chút: từ ngày 15 tháng 10 năm ngoái, tại sao lại đổi bạc công thành thỏi giả này?' },
    { hanzi: '今天也是公子的生日！祝公子生日快乐，一路平安！', vi: 'Hôm nay cũng là sinh nhật công tử! Chúc công tử sinh nhật vui vẻ, thượng lộ bình an!' },
    { hanzi: '谢谢大家！我们一起出发，开启第三篇《钦差西行》吧！', vi: 'Cảm ơn mọi người! Chúng ta cùng xuất phát, mở ra Thiên 3 "Khâm Sai Tây Hành" nhé!' },
  ],
  grammarScenePage: 1,
  challengeFormulaLabel: '为什么 + V | V + 一下 | 一起 + V + 吧！ | Tổng ôn 150 từ HSK 2',
  storyPages: [
    {
      page: 1,
      sceneKey: 'hsk2_h12_c1',
      title: 'Cảnh 1: Luận Tội Trước Công Đường & Đóng Án Ngân Khố',
      image: '/assets/aistudio/H_i_12_c_nh_1_d8efe707.webp',
      frameStyle: '4 khung công đường rực nắng · Khay bạc giả dấu ấn đỏ & Phủ Doãn gõ kinh đường mộc',
      narration:
        'Ánh nắng sớm rọi thẳng vào đại sảnh Phủ nha Trường An. Trên khay gấm đỏ bày đủ thỏi bạc pha chì (它), con dấu đồng và hộp ấn giả. Lý Triêu Tu nghiêm nghị chỉ thẳng kẻ phạm tội truy hỏi nguồn cơn từ ngày 15 tháng 10 năm ngoái (去年十月十五日); Phủ Doãn Ngụy Đồng Trọng mạnh tay gõ kinh đường mộc tuyên án nghiêm minh trước ánh mắt tự hào của Bùi Chiêu Ly!',
      vocabFocus: ['为什么', '一下', '去年', '日', '它'],
      panels: [
        {
          panelId: 'h2-h12-p1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái · Chỉ thẳng kẻ chủ mưu giữa công đường đòi giải trình vụ tráo bạc công',
          hanzi: '请你解释一下：从去年十月十五日开始，为什么把官银换成它？',
          pinyin: 'Qǐng nǐ jiěshì yíxià: cóng qùnián shíyuè shíwǔ rì kāishǐ, wèishénme bǎ guānyín huànchéng tā?',
          vi: 'Hãy giải thích một chút: từ ngày 15 tháng 10 năm ngoái, tại sao lại đổi bạc công thành thỏi giả này?',
          bubbleAnchor: { left: 25, top: 6, maxWidth: 39, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h12-p1-2',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung trên phải & khay tang vật · Gõ kinh đường mộc kết án trước thỏi bạc giả và ấn đồng',
          hanzi: '铁证如山！官银、假印都在托盘里，本官今日依法严判！',
          pinyin: 'Tiězhèng rúshān! Guānyín, jiǎyìn dōu zài tuōpán lǐ, běnguān jīnrì yīfǎ yánpàn!',
          vi: 'Chứng cứ sắt thép như núi! Bạc công, ấn giả đều nằm trên khay, bản quan hôm nay chiếu luật nghiêm trị!',
          bubbleAnchor: { left: 5, top: 59, maxWidth: 34, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h12-p1-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Ôm hồ sơ chứng kiến đại án ngân khố khép lại công minh',
          hanzi: '从去年查到今天，这件假银大案终于彻底查清了！',
          pinyin: 'Cóng qùnián chá dào jīntiān, zhè jiàn jiǎyín dà\'àn zhōngyú chèdǐ cháqīng le!',
          vi: 'Điều tra từ năm ngoái tới hôm nay, đại án bạc giả này cuối cùng đã sáng tỏ hoàn toàn!',
          bubbleAnchor: { left: 50, top: 81, maxWidth: 44, tail: 'top-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hsk2_h12_c2',
      title: 'Cảnh 2: Xử Lý Công Minh Cho Tào Mạnh Linh',
      image: '/assets/aistudio/H_i_12_c_nh_2_824aea92.webp',
      frameStyle: '4 khung ân uy công minh · Cuộn công văn khoan hồng & Lý Triêu Tu trao lại sổ sách',
      narration:
        'Công tội phân minh! Xét thấy Tào Mạnh Linh đã kịp thời gửi mật thư báo tin giúp phá kho mật, Phủ Doãn Ngụy Đồng Trọng tuyên miễn trọng tội và điều hắn làm thư lại tùy hành chuộc lỗi. Tào Mạnh Linh rơi nước mắt chắp tay tạ ơn, xúc động đón lấy cuốn sổ gốc từ tay Lý Triêu Tu và hứa hẹn sẽ cùng cả nhóm hết lòng Tây hành tra án.',
      vocabFocus: ['也', '一下', '一起'],
      panels: [
        {
          panelId: 'h2-h12-p2-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung trên trái · Ngồi công đường tuyên đọc lệnh giảm tội cho Tào Mạnh Linh',
          hanzi: '念你及时报信立功，免去重罪，随李大人西行核对账目！',
          pinyin: 'Niàn nǐ jíshí bàoxìn lìgōng, miǎnqù zhòngzuì, suí Lǐ dàrén xīxíng héduì zhàngmù!',
          vi: 'Xét ngươi kịp thời báo tin lập công, miễn cho trọng tội, theo Lý đại nhân Tây hành đối chiếu sổ sách!',
          bubbleAnchor: { left: 26, top: 5, maxWidth: 28, tail: 'left' },
        },
        {
          panelId: 'h2-h12-p2-2',
          speaker: 'Tào Thư Lại (Tào Mạnh Linh)',
          pose: 'Khung cuộn giấy trên phải · Quỳ chắp tay rơi lệ cảm kích trước sự khoan hồng',
          hanzi: '多谢大人宽恕！以后西行查账，我也一定尽心尽力！',
          pinyin: 'Duōxiè dàrén kuānshù! Yǐhòu xīxíng cházhàng, wǒ yě yídìng jìnxīn jìnlì!',
          vi: 'Đa tạ đại nhân khoan thứ! Sau này Tây hành tra sổ, ta cũng nhất định hết lòng tận sức!',
          bubbleAnchor: { left: 58, top: 43, maxWidth: 35, tail: 'top-left' },
        },
        {
          panelId: 'h2-h12-p2-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Khung tròn dưới trái & khung dưới phải · Mỉm cười trao lại sổ sách vỗ vai động viên Tào Mạnh Linh',
          hanzi: '你仔细看一下账本，以后跟着我们一起把假银查清楚！',
          pinyin: 'Nǐ zǐxì kàn yíxià zhàngběn, yǐhòu gēnzhe wǒmen yìqǐ bǎ jiǎyín chá qīngchu!',
          vi: 'Ngươi xem kỹ lại sổ sách một chút, sau này theo chúng ta cùng điều tra rõ tận gốc vụ bạc giả!',
          bubbleAnchor: { left: 46, top: 81, maxWidth: 47, tail: 'top-left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hsk2_h12_c3',
      title: 'Cảnh 3: Hoàng Chiếu Sắc Phong Ngũ Phẩm Khâm Sai',
      image: '/assets/aistudio/H_i_12_c_nh_3_0167f75a.webp',
      frameStyle: '4 khung hoàng chiếu rực vàng · Tiếp chỉ thăng Ngũ phẩm & Cận cảnh kim bài Mây Rồng',
      narration:
        'Giây phút vinh quang nhất của hành trình HSK 2! Phủ Doãn Ngụy Đồng Trọng trang trọng mở hoàng chiếu sắc phong Lý Triêu Tu thăng từ Thất phẩm Phán quan lên Ngũ phẩm Khâm sai, đặc ban hộp gấm đựng kim bài chạm Mây Rồng lấp lánh. Chàng quỳ hai tay tiếp chỉ nhận trọng trách tuần tra Tây Vực; Bùi Chiêu Ly rạng rỡ chắp tay chúc mừng đại án đã sáng tỏ!',
      vocabFocus: ['日', '也', '一起'],
      panels: [
        {
          panelId: 'h2-h12-p3-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Khung trên trái · Mở hoàng chiếu sắc vàng tuyên phong Lý Triêu Tu trước công đường',
          hanzi: '奉旨升李朝修为五品钦差，赐云龙金牌，即日西行巡查！',
          pinyin: 'Fèngzhǐ shēng Lǐ Zhāoxiū wéi wǔpǐn qīnchāi, cì yúnlóng jīnpái, jírì xīxíng xúnchá!',
          vi: 'Phụng chỉ thăng Lý Triêu Tu làm Ngũ phẩm Khâm sai, ban kim bài Mây Rồng, lập tức Tây hành tuần tra!',
          bubbleAnchor: { left: 25, top: 5, maxWidth: 29, tail: 'left' },
        },
        {
          panelId: 'h2-h12-p3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên phải · Quỳ trang nghiêm hai tay đón hoàng chiếu trong ánh nắng rạng rỡ',
          hanzi: '微臣领旨谢恩！一定不负圣托，把边关大案查清！',
          pinyin: 'Wēichén lǐngzhǐ xiè\'ēn! Yídìng búfù shèngtuō, bǎ biānguān dà\'àn cháqīng!',
          vi: 'Vi thần lĩnh chỉ tạ ơn! Nhất định không phụ thánh thác, tra rõ tận gốc đại án biên ải!',
          bubbleAnchor: { left: 58, top: 43, maxWidth: 35, tail: 'top-left' },
        },
        {
          panelId: 'h2-h12-p3-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung dưới phải · Rạng rỡ chúc mừng Lý Triêu Tu nâng chiếu chỉ và kim bài Mây Rồng',
          hanzi: '恭喜李大人升任五品钦差！这件大案终于水落石出了！',
          pinyin: 'Gōngxǐ Lǐ dàrén shēngrèn wǔpǐn qīnchāi! Zhè jiàn dà\'àn zhōngyú shuǐluòshíchū le!',
          vi: 'Chúc mừng Lý đại nhân thăng Ngũ phẩm Khâm sai! Đại án này cuối cùng đã sáng tỏ!',
          bubbleAnchor: { left: 46, top: 81, maxWidth: 47, tail: 'top-left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hsk2_h12_c4',
      title: 'Cảnh 4: Tiệc Mừng Sinh Nhật Giữa Vườn Mai Nở Rộ',
      image: '/assets/aistudio/H_i_12_c_nh_4_e51d5054.webp',
      frameStyle: '3 khung vườn mai đỏ tuyết rơi · Mì trường thọ & Ngũ Mỹ Nhân tề tựu nâng chén',
      narration:
        'Niềm vui nhân đôi! Ngày sắc phong Khâm sai trùng đúng sinh nhật (生日) Lý Triêu Tu. Giữa khu vườn hoa mai đỏ thắm phủ tuyết trắng, Diệp Thanh Dao bưng bát mì trường thọ nóng hổi cùng túi hương dược mới; Thẩm Thanh Loan, Tô Minh Nguyệt, Bùi Chiêu Ly và Mộ Dung Sương cùng nam nữ bằng hữu (男女好友) sum vầy nâng chén chúc chàng thượng lộ bình an!',
      vocabFocus: ['也', '生日', '男', '女', '一起', '吧'],
      panels: [
        {
          panelId: 'h2-h12-p4-1',
          speaker: 'Diệp Thanh Dao',
          pose: 'Khung trái · Nở nụ cười dịu dàng bưng khay mì trường thọ và túi thuốc trao Lý Triêu Tu dưới hoa mai',
          hanzi: '今天也是公子的生日！祝公子生日快乐，一路平安！',
          pinyin: 'Jīntiān yě shì gōngzǐ de shēngrì! Zhù gōngzǐ shēngrì kuàilè, yílù píng\'ān!',
          vi: 'Hôm nay cũng là sinh nhật công tử! Chúc công tử sinh nhật vui vẻ, thượng lộ bình an!',
          bubbleAnchor: { left: 6, top: 80, maxWidth: 37, tail: 'top-left' },
        },
        {
          panelId: 'h2-h12-p4-2',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên phải · Nâng chén cụng ly cùng Thẩm Thanh Loan bên tiếng vỗ tay của Bùi Chiêu Ly',
          hanzi: '长安的男女好友今天都来祝贺了，我们一起干杯吧！',
          pinyin: 'Cháng\'ān de nánnǚ hǎoyǒu jīntiān dōu lái zhùhè le, wǒmen yìqǐ gānbēi ba!',
          vi: 'Bạn bè nam nữ ở Trường An hôm nay đều tới chúc mừng cả rồi, chúng ta cùng cạn chén nào!',
          bubbleAnchor: { left: 53, top: 6, maxWidth: 36, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h12-p4-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Khung dưới phải · Cùng Ngũ Mỹ Nhân và Lý Triêu Tu nâng chén rộn ràng tiếng cười trong vườn tuyết',
          hanzi: '这碗长寿面热腾腾的，大家一起吃点儿再准备西行吧！',
          pinyin: 'Zhè wǎn chángshòumiàn rètēngtēng de, dàjiā yìqǐ chī diǎnr zài zhǔnbèi xīxíng ba!',
          vi: 'Bát mì trường thọ này nóng hổi thơm ngon, mọi người cùng ăn chút rồi hãy chuẩn bị Tây hành nhé!',
          bubbleAnchor: { left: 44, top: 82, maxWidth: 49, tail: 'top-left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hsk2_h12_c5',
      title: 'Cảnh 5: Thương Đội & Quân Hộ Tống Đồng Lòng Chuẩn Bị',
      image: '/assets/aistudio/H_i_12_c_nh_5_e0ecda6c.webp',
      frameStyle: '4 khung hậu cần & kỵ binh · Sổ sách thương hành, chằng buộc lương xe & duyệt chiến mã',
      narration:
        'Trước giờ xuất phát, không khí chuẩn bị vô cùng khẩn trương và quy củ! Tô Minh Nguyệt thu xếp xong toàn bộ mạng lưới thương hiệu hậu cần dọc Tây Vực ngăn nắp chẳng kém một đại công ty (公司) hiện đại; Mộ Dung Sương uy phong duyệt chiến mã cùng đội kỵ binh hộ giá; các phu xe buộc chặt hòm lương thảo sẵn sàng lên đường!',
      vocabFocus: ['公司', '女', '一起', '吧'],
      panels: [
        {
          panelId: 'h2-h12-p5-1',
          speaker: 'Tô Minh Nguyệt',
          pose: 'Khung trên trái · Ngồi bàn kiểm kê công văn thương hành và hành trang cùng chưởng quỹ phụ',
          hanzi: '西域各处商号我都打点好了，大家一起去西边吧！',
          pinyin: 'Xīyù gèchù shānghào wǒ dōu dǎdiǎn hǎo le, dàjiā yìqǐ qù xībiān ba!',
          vi: 'Các thương hiệu dọc Tây Vực thiếp đều thu xếp xong rồi, mọi người cùng đi về phía Tây nào!',
          bubbleAnchor: { left: 5, top: 37, maxWidth: 36, tail: 'top-left' },
        },
        {
          panelId: 'h2-h12-p5-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Khung trên phải & khung dưới · Vỗ chiến mã duyệt đội kỵ binh hộ tống dưới cờ hiệu Đại Đường',
          hanzi: '女将军带队护送！战马和粮车都备齐了，随时可以出发！',
          pinyin: 'Nǚ jiāngjūn dàiduì hùsòng! Zhànmǎ hé liángchē dōu bèiqí le, suíshí kěyǐ chūfā!',
          vi: 'Nữ tướng quân đích thân dẫn quân hộ tống! Chiến mã và xe lương đều đủ cả rồi, lúc nào cũng xuất phát được!',
          bubbleAnchor: { left: 44, top: 39, maxWidth: 32, tail: 'right' },
        },
        {
          panelId: 'h2-h12-p5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Khung dưới · Bước ra bãi xe ngựa tán thưởng sự chu toàn của Tô Minh Nguyệt và Mộ Dung Sương',
          hanzi: '商号后勤就像大公司一样有条理，这次西行一定顺顺利利！',
          pinyin: 'Shānghào hòuqín jiù xiàng dà gōngsī yíyàng yǒu tiáolǐ, zhè cì xīxíng yídìng shùnshùn-lìlì!',
          vi: 'Hậu cần thương hành ngăn nắp hệt như công ty lớn vậy, chuyến Tây hành này nhất định thuận buồm xuôi gió!',
          bubbleAnchor: { left: 45, top: 81, maxWidth: 48, tail: 'top-left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hsk2_h12_c6',
      title: 'Cảnh 6: Khải Hành Cổng Tây — Mở Lối Thiên 3: Khâm Sai Tây Hành',
      image: '/assets/aistudio/H_i_12_c_nh_6_9b73b35a.webp',
      frameStyle: '4 khung hào hùng bình minh Cổng Tây · Cờ Khâm sai tung bay & Hẹn ngày toàn thắng',
      narration:
        'Mặt trời rạng đông đỏ rực mọc sau dãy núi xa, cánh cổng thành Tây Trường An mở rộng giữa tiếng hò reo tiễn biệt của trăm họ! Lý Triêu Tu cưỡi tuấn mã vẫy chào Bùi Chiêu Ly và Thẩm Thanh Loan đứng trên tường thành vẫy khăn tiễn biệt; Mộ Dung Sương tung áo choàng đỏ giương kiếm dẫn đoàn kỵ binh Khâm sai tiến thẳng về Tây Vực — hoàn tất trọn vẹn 150 từ HSK 2 và mở ra Thiên 3: Khâm Sai Tây Hành (HSK 3)!',
      vocabFocus: ['一起', '吧', '也'],
      panels: [
        {
          panelId: 'h2-h12-p6-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Khung trên phải · Đứng trên tường thành cùng Thẩm Thanh Loan vẫy khăn lụa tiễn đoàn Khâm sai',
          hanzi: '一路保重！我们在长安等你们平安凯旋，也随时传递消息！',
          pinyin: 'Yílù bǎozhòng! Wǒmen zài Cháng\'ān děng nǐmen píng\'ān kǎixuán, yě suíshí chuándì xiāoxi!',
          vi: 'Thượng lộ bảo trọng! Chúng ta ở Trường An đợi mọi người bình an khải hoàn, cũng sẽ luôn truyền tin!',
          bubbleAnchor: { left: 53, top: 6, maxWidth: 37, tail: 'bottom-right' },
        },
        {
          panelId: 'h2-h12-p6-2',
          speaker: 'Mộ Dung Sương',
          pose: 'Khung tròn dưới trái · Cưỡi chiến mã giương trường kiếm dẫn đoàn kỵ binh tiến về Tây Vực',
          hanzi: '全军听令！护送李钦差出西门，浩浩荡荡向西域进发！',
          pinyin: 'Quánjūn tīnglìng! Hùsòng Lǐ qīnchāi chū xīmén, hàohào-dàngdàng xiàng Xīyù jìnfā!',
          vi: 'Toàn quân nghe lệnh! Hộ tống Lý Khâm sai ra cổng Tây, rầm rộ tiến thẳng về Tây Vực!',
          bubbleAnchor: { left: 36, top: 53, maxWidth: 37, tail: 'left' },
        },
        {
          panelId: 'h2-h12-p6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Khung trên trái & khung dưới phải · Cưỡi hắc mã vẫy chào bách tính Trường An dưới ánh rạng đông',
          hanzi: '谢谢大家！我们一起出发，开启第三篇《钦差西行》吧！',
          pinyin: 'Xièxie dàjiā! Wǒmen yìqǐ chūfā, kāiqǐ dì-sān piān "Qīnchāi Xīxíng" ba!',
          vi: 'Cảm ơn mọi người! Chúng ta cùng xuất phát, mở ra Thiên 3 "Khâm Sai Tây Hành" nhé!',
          bubbleAnchor: { left: 42, top: 81, maxWidth: 51, tail: 'top-left' },
        },
      ],
    },
  ],
  challenge: {
    prompt:
      'Thử thách Đại Kết Cục HSK 2 · Hồi 12: Chọn câu tiếng Trung dùng CHUẨN V + 一下, 为什么, 去年, 日 và 它 để hỏi "Hãy giải thích một chút: từ ngày 15 tháng 10 năm ngoái, tại sao lại đổi bạc công thành thỏi giả này?":',
    options: [
      '请你解释一下：从去年十月十五日开始，为什么把官银换成它？',
      '请你一下解释：从十月十五日去年开始，什么为把官银换成他？',
      '请你解释一下：从去年十月十五号开始，为什么换官银成它？',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: 一下 luôn đứng SAU động từ (解释一下), thứ tự thời gian tiếng Trung đi từ lớn đến nhỏ (去年十月十五日), và chỉ đồ vật dùng 它 (không dùng 他).',
      'Gợi ý 2: Câu chữ 把 đặt tân ngữ ở giữa: 为什么把官银换成它？ (Tại sao đem bạc công đổi thành nó?).',
    ],
    successLine:
      'Chúc mừng Ngũ phẩm Khâm sai! Bạn đã hoàn tất trọn vẹn 12 Hồi HSK 2 (150/150 từ vựng chuẩn) — sẵn sàng mở khóa Thiên 3: Khâm Sai Tây Hành (HSK 3) (+120 Danh vọng)!',
  },
};

export function getHsk2Hoi12DialogueList(): Hoi1StoryPanel[] {
  return HSK2_HOI12_EXTENDED.storyPages.flatMap((page) => page.panels);
}
