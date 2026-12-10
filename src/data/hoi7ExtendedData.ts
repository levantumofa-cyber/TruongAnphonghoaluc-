import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 7 / 12 (MỞ QUYỂN HẠ HSK 1 — 6 CẢNH): TRÀ LÂU TRƯƠNG PHƯƠNG HÀ, LÂM TÚ ANH & MẬT HƯƠNG ĐÊM TRƯỜNG AN
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 6 ("考完期中，我们去下卷查新线索！"):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1: 回/住/坐, ẩm thực 饭店/米饭/菜/吃, thời điểm ……的时候/什么时候/分钟/睡觉, thú cưng 猫/狗.
 * - Mở đầu Quyển Hạ (Hồi 7–12) chạm mốc 90/150 từ HSK 1, dẫn manh mối Túi Hương & Thiếp Mời Vườn Trà sang Hồi 8!
 */
export const HSK1_HOI7_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-7',
  number: 7,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 7: Trà Lâu Trương Phương Hà, Lâm Tú Anh & Mật Hương',
  theme: 'Quyển Hạ (Hồi 7/12 · Mở màn) · ……的时候, Câu liên động 回/去/坐 & Đời sống Ẩm thực',
  sceneTheme: 'scene-teahouse',
  sceneLabel: 'Trà Lâu & Tửu Điếm Cửa Tây · Đêm Trường An · 6 Cảnh',
  setting: 'Trà lâu Cửa Tây, bàn tiệc đèn lồng tửu điếm, hiên ngắm trăng bên đồng hồ đồng & phố đêm Trường An',
  summary:
    'Bước sang Quyển Hạ theo bản đồ lụa của Bùi Chiêu Ly, cả nhóm quay lại Trà Lâu Cửa Tây. Bé Lâm Tú Anh (9 tuổi) hớt hải chạy vào báo tin mới, còn tiểu nhị vạm vỡ Trương Phương Hà niềm nở mời ngồi dùng cơm nóng (米饭) và các món Trung Hoa (菜). Giữa tiếng cười bên chú mèo con (猫) trên ghế và cún con (狗) dưới bàn, Trương đại ca bất ngờ trao một túi thơm thảo dược lạ cùng tấm thiếp mời yến tiệc vườn trà Lâm gia sáng mai!',
  npcs: ['Lâm Tú Anh', 'Trương Phương Hà', 'Thẩm Thanh Loan', 'Bùi Chiêu Ly'],

  vocab12: [
    { hanzi: '回', pinyin: 'huí', meaning: 'Quay về, trở lại', tip: '回家 (về nhà), 回茶馆 (quay lại quán trà).' },
    { hanzi: '住', pinyin: 'zhù', meaning: 'Sống, ở (tại đâu)', tip: '我住在长安西门 (Ta sống ở gần cửa Tây Trường An).' },
    { hanzi: '坐', pinyin: 'zuò', meaning: 'Ngồi; đi (phương tiện)', tip: '请坐！(Mời ngồi!) · 坐椅子 (ngồi ghế).' },
    { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'Quán ăn, tửu điếm', tip: '今晚我们在饭店吃晚饭 (Tối nay ta ăn tối ở quán ăn).' },
    { hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'Cơm trắng', tip: '来两碗热米饭 (Cho hai bát cơm trắng nóng).' },
    { hanzi: '菜', pinyin: 'cài', meaning: 'Món ăn, rau củ', tip: '中国菜很好吃 (Món ăn Trung Hoa rất ngon).' },
    { hanzi: '睡觉', pinyin: 'shuìjiào', meaning: 'Đi ngủ', tip: '时间不早了，早点回家睡觉 (Muộn rồi, về nhà ngủ sớm).' },
    { hanzi: '时候', pinyin: 'shíhou', meaning: 'Lúc, khi', tip: '什么时候？(Khi nào?) · 吃饭的时候 (lúc ăn cơm).' },
    { hanzi: '分钟', pinyin: 'fēnzhōng', meaning: 'Phút', tip: '等十分钟，热菜马上来 (Chờ 10 phút, món nóng ra ngay).' },
    { hanzi: '猫', pinyin: 'māo', meaning: 'Con mèo', tip: '椅子上有一只小猫 (Trên ghế có một chú mèo nhỏ).' },
    { hanzi: '狗', pinyin: 'gǒu', meaning: 'Con chó', tip: '桌子下面有一只小狗 (Dưới bàn có một chú cún con).' },
    { hanzi: '吃', pinyin: 'chī', meaning: 'Ăn', tip: '吃米饭 (ăn cơm), 吃菜 (ăn thức ăn).' },
  ],

  masterWords: getHsk1WordsForHoi12(7),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[7],

  grammar: [
    {
      title: '1. Hỏi & nói về thời điểm với 什么时候 / ……的时候',
      formula: 'Chủ ngữ + 什么时候 + Động từ？  |  [Hành động / Danh từ] + 的时候，……',
      note: '什么时候 đặt ngay vị trí thời gian (你什么时候回家？). Cụm ……的时候 luôn đứng TRƯỚC mệnh đề chính: 吃饭的时候，小猫在椅子上。',
    },
    {
      title: '2. Câu liên động với 回 / 去 / 坐 (Di chuyển / Tư thế → Mục đích)',
      formula: 'Chủ ngữ + 回/去 + Địa điểm + Động từ  |  Chủ ngữ + 坐 + Chỗ ngồi + Động từ',
      note: 'Diễn tả hai hành động nối tiếp theo trình tự tự nhiên: 回茶馆喝茶 (về quán trà uống trà), 回家睡觉 (về nhà đi ngủ).',
    },
  ],

  grammarSamples: [
    { hanzi: '请问，那个客人什么时候来过饭店？', vi: 'Xin hỏi, vị khách kia đã tới tửu điếm vào lúc nào?' },
    { hanzi: '吃饭的时候，小猫坐在椅子上，小狗在桌子下面！', vi: 'Lúc ăn cơm, mèo con ngồi trên ghế, chó con ở dưới gầm bàn!' },
    { hanzi: '十分钟后热米饭和菜就来了，大家请坐！', vi: 'Mười phút nữa cơm nóng và thức ăn sẽ lên, mời mọi người ngồi!' },
    { hanzi: '时间不早了，我们回家睡觉吧！', vi: 'Không còn sớm nữa, chúng ta về nhà đi ngủ thôi!' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Mở Quyển Hạ Hồi 7 · ……的时候 | 回/坐 + Động từ',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi7-canh-1',
      title: 'Cảnh 1 · Quay Lại Trà Lâu Cửa Tây & Tin Nóng Từ Lâm Tú Anh',
      image: '/assets/hoi7/canh-1.jpg',
      frameStyle: '3 khung cổ phong mới vẽ kèm huy chương ấm đồng rót trà: Lâm Tú Anh hớt hải chạy qua cửa gỗ, Trương Phương Hà vạm vỡ cười vang đón khách, bàn trà thì thầm báo tin mới',
      narration:
        'Vừa bước sang Quyển Hạ, bản đồ lụa của Bùi Chiêu Ly đưa cả nhóm quay lại Trà Lâu Cửa Tây. Bé Lâm Tú Anh (9 tuổi) vừa thấy Lý Triêu Tu liền chạy ùa qua khung cửa gỗ vẫy tay rối rít; tiểu nhị cao lớn vạm vỡ Trương Phương Hà cười ha hả bưng ấm đồng rót trà mời ngồi và hé lộ có vị khách lạ vừa để lại manh mối!',
      vocabFocus: ['回', '坐', '时候'],
      panels: [
        {
          panelId: '7-1-1',
          speaker: 'Lâm Tú Anh',
          pose: 'Chạy ùa qua khung cửa gỗ quán trà · Vẫy tay hào hứng báo tin',
          hanzi: '李公子！我刚回茶馆，这里有新消息！',
          pinyin: 'Lǐ gōngzǐ! Wǒ gāng huí cháguǎn, zhèlǐ yǒu xīn xiāoxi!',
          vi: 'Lý công tử! Muội vừa quay về quán trà, ở đây có tin mới!',
          bubbleAnchor: { left: 5, top: 6, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '7-1-2',
          speaker: 'Trương Phương Hà',
          pose: 'Vóc dáng cao lớn vạm vỡ, đội mũ vải xám & tạp dề nâu · Cười sảng khoái mời ngồi',
          hanzi: '哈哈，各位回来了！快请坐，请喝热茶！',
          pinyin: 'Hāhā, gèwèi huílái le! Kuài qǐng zuò, qǐng hē rè chá!',
          vi: 'Haha, các vị quay lại rồi! Mau mời ngồi, mời dùng trà nóng!',
          bubbleAnchor: { left: 75, top: 6, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '7-1-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Nghiêng người qua bàn trà hỏi dồn đầy tò mò',
          hanzi: '秀英，张大哥，什么时候来的新消息？',
          pinyin: 'Xiùyīng, Zhāng dàgē, shénme shíhou lái de xīn xiāoxi?',
          vi: 'Tú Anh, Trương đại ca, tin mới tới vào lúc nào vậy?',
          bubbleAnchor: { left: 5, top: 64, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '7-1-4',
          speaker: 'Lâm Tú Anh',
          pose: 'Ghế sát bàn trà hạ giọng thì thầm bên Trương Phương Hà',
          hanzi: '刚才有青衣客人来过，留下一件东西！',
          pinyin: 'Gāngcái yǒu qīngyī kèrén láiguo, liúxià yí jiàn dōngxi!',
          vi: 'Vừa nãy có vị khách áo xanh tới đây, để lại một món đồ!',
          bubbleAnchor: { left: 56, top: 50, maxWidth: 18, tail: 'bottom-left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi7-canh-2',
      title: 'Cảnh 2 · Hỏi Thăm Chỗ Ở (住) & Hẹn 10 Phút Dọn Cơm Tối',
      image: '/assets/hoi7/canh-2.jpg',
      frameStyle: '4 khung cổ phong mới vẽ: Trương Phương Hà lau bàn hỏi chỗ trọ, Lý Triêu Tu chỉ ra cửa sổ hoàng hôn Cửa Tây, Thanh Loan xoa tay đói bụng, Chiêu Ly trầm tư nhìn bếp đèn lồng',
      narration:
        'Hoàng hôn buông xuống mái ngói trà lâu. Trương Phương Hà vừa lau bàn vừa hỏi thăm Lý Triêu Tu hiện đang trú ngụ (住) ở phường nào tại Trường An để tiện nhắn tin, đồng thời hẹn mọi người ngồi nghỉ mười phút (十分钟) chờ bếp dưới dọn cơm nóng và món ngon đãi khách!',
      vocabFocus: ['住', '分钟', '饭店', '坐'],
      panels: [
        {
          panelId: '7-2-1',
          speaker: 'Trương Phương Hà',
          pose: 'Lau bàn gỗ cười ấm áp hỏi thăm chỗ ở của Lý công tử',
          hanzi: '李公子现在住在哪里？等十分钟，热菜马上就好！',
          pinyin: 'Lǐ gōngzǐ xiànzài zhù zài nǎlǐ? Děng shí fēnzhōng, rè cài mǎshàng jiù hǎo!',
          vi: 'Lý công tử hiện đang ở đâu vậy? Chờ mười phút nhé, món nóng sắp xong ngay!',
          bubbleAnchor: { left: 32, top: 7, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '7-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng cạnh cửa sổ hoàng hôn Cửa Tây đáp lễ điềm đạm',
          hanzi: '我住在西门附近，回茶馆只要十分钟！',
          pinyin: 'Wǒ zhù zài Xīmén fùjìn, huí cháguǎn zhǐyào shí fēnzhōng!',
          vi: 'Ta ở gần Cửa Tây, quay về quán trà chỉ mất mười phút thôi!',
          bubbleAnchor: { left: 56, top: 7, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '7-2-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cười tươi xoa tay háo hức chờ bữa tối bên chén trà ấm',
          hanzi: '太好了！我们坐在这里吃晚饭吧！',
          pinyin: 'Tài hǎo le! Wǒmen zuò zài zhèlǐ chī wǎnfàn ba!',
          vi: 'Tuyệt quá! Chúng ta ngồi ngay tại đây dùng bữa tối đi!',
          bubbleAnchor: { left: 6, top: 59, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '7-2-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Nâng quạt lụa trầm tư hướng mắt về phía bếp đèn lồng',
          hanzi: '张大哥，边吃边说说那位客人的事吧。',
          pinyin: 'Zhāng dàgē, biān chī biān shuōshuo nà wèi kèrén de shì ba.',
          vi: 'Trương đại ca, vừa ăn vừa kể chuyện vị khách kia nhé.',
          bubbleAnchor: { left: 74, top: 56, maxWidth: 21, tail: 'left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi7-canh-3',
      title: 'Cảnh 3 · Bữa Tối Tửu Điếm (米饭 / 菜), Mèo Con – Cún Con & Túi Mật Hương',
      image: '/assets/hoi7/canh-3.jpg',
      frameStyle: '4 khung bậc thang cổ phong mới vẽ: Trương Phương Hà bưng cơm trắng & vịt quay nóng hổi, Lý Triêu Tu mắt sáng nâng đũa, Thanh Loan thích thú bên mèo con (小猫) & cún con (小狗), Trương đại ca nghiêm sắc mặt giơ túi hương thảo dược',
      narration:
        'Đúng mười phút sau, Trương Phương Hà bưng lên mâm cơm trắng (米饭) nghi ngút khói, vịt quay và các món ăn Trường An (菜) thơm lừng. Trong lúc dùng bữa (吃饭的时候), một chú mèo tam thể nhỏ (小猫) nhảy tót lên ghế đẩu, còn chú cún đốm (小狗) nép dưới gầm bàn khiến Thẩm Thanh Loan cười tít mắt. Bỗng Trương đại ca hạ giọng, giơ cao chiếc túi gấm thêu đựng thảo dược mà vị khách lạ đánh rơi!',
      vocabFocus: ['米饭', '菜', '吃', '猫', '狗', '时候'],
      panels: [
        {
          panelId: '7-3-1',
          speaker: 'Trương Phương Hà',
          pose: 'Vạm vỡ bưng mâm cơm trắng & vịt quay nóng hổi đặt lên bàn đèn lồng',
          hanzi: '热米饭和长安菜来啦！大家快吃吧！',
          pinyin: "Rè mǐfàn hé Cháng'ān cài lái la! Dàjiā kuài chī ba!",
          vi: 'Cơm trắng nóng và món ngon Trường An tới rồi! Mọi người mau ăn đi!',
          bubbleAnchor: { left: 31, top: 7, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '7-3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Mắt sáng lấp lánh nâng đũa gắp món ăn thơm phức',
          hanzi: '这里的米饭和菜真好吃！谢谢张大哥！',
          pinyin: 'Zhèlǐ de mǐfàn hé cài zhēn hǎochī! Xièxie Zhāng dàgē!',
          vi: 'Cơm trắng và thức ăn ở đây ngon thật đấy! Đa tạ Trương đại ca!',
          bubbleAnchor: { left: 5, top: 47, maxWidth: 25, tail: 'bottom' },
        },
        {
          panelId: '7-3-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cười khúc khích nhìn chú mèo con trên ghế và chú chó nhỏ dưới bàn',
          hanzi: '吃饭的时候，椅子上有小猫，桌子下有小狗！',
          pinyin: 'Chīfàn de shíhou, yǐzi shàng yǒu xiǎomāo, zhuōzi xià yǒu xiǎogǒu!',
          vi: 'Lúc ăn cơm, trên ghế có mèo con, dưới bàn có chó con kìa!',
          bubbleAnchor: { left: 34, top: 52, maxWidth: 16, tail: 'right' },
        },
        {
          panelId: '7-3-4',
          speaker: 'Trương Phương Hà',
          pose: 'Đổi sắc mặt nghiêm nghị · Giơ cao chiếc túi gấm thêu hương thảo dược',
          hanzi: '那位客人走的时候，留下了这只药香袋！',
          pinyin: 'Nà wèi kèrén zǒu de shíhou, liúxià le zhè zhī yàoxiāngdài!',
          vi: 'Lúc vị khách kia rời đi, đã để lại chiếc túi hương thảo dược này!',
          bubbleAnchor: { left: 77, top: 65, maxWidth: 19, tail: 'top-left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi7-canh-4',
      title: 'Cảnh 4 · Mở Túi Hương Thảo Dược & Tấm Thiếp Vàng Mời Dự Yến Vườn Trà',
      image: '/assets/hoi7/canh-4.jpg',
      frameStyle: '3 khung cổ phong mới vẽ kèm vòng tròn cận cảnh túi hương & thiếp vàng hoa quế: Lý Triêu Tu ngửi túi thảo dược, Lâm Tú Anh reo nhận ra dấu hoa quế, Bùi Chiêu Ly bàn kế hoạch sáng mai',
      narration:
        'Bên cạnh túi thảo dược tỏa mùi thanh mát kỳ lạ còn kẹp một tấm thiếp vàng đề hoa quế: mời khách quý sáng mai dự Yến Tiệc Vườn Trà Lâm Gia! Bé Lâm Tú Anh tròn mắt reo lên nhận ra dấu hoa quế của ông nội Lâm Văn Tuân, còn Bùi Chiêu Ly nhận ra mùi dược thảo này rất cần một vị thần y giám định.',
      vocabFocus: ['时候', '回', '坐'],
      panels: [
        {
          panelId: '7-4-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đưa túi hương lên gần khẽ ngửi mùi thảo dược thanh mát',
          hanzi: '这只香袋味道很特别，还有一张请帖！',
          pinyin: 'Zhè zhī xiāngdài wèidào hěn tèbié, hái yǒu yì zhāng qǐngtiě!',
          vi: 'Mùi của túi thơm này thật đặc biệt, còn có một tấm thiếp mời!',
          bubbleAnchor: { left: 34, top: 7, maxWidth: 15, tail: 'left' },
        },
        {
          panelId: '7-4-2',
          speaker: 'Lâm Tú Anh',
          pose: 'Chỉ vào hình hoa quế trên thiếp mời · Mắt sáng rực hào hứng',
          hanzi: '这是我爷爷林文遵茶园的请帖！明天上午请大家喝茶！',
          pinyin: 'Zhè shì wǒ yéye Lín Wénzūn cháyuán de qǐngtiě! Míngtiān shàngwǔ qǐng dàjiā hē chá!',
          vi: 'Đây là thiếp mời vườn trà của ông nội Lâm Văn Tuân! Sáng mai mời mọi người uống trà!',
          bubbleAnchor: { left: 51, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '7-4-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Gõ nhẹ quạt lụa trên bàn gỗ · Ánh mắt sắc sảo kết nối manh mối',
          hanzi: '明天去茶园的时候，一定能查清香袋的秘密！',
          pinyin: 'Míngtiān qù cháyuán de shíhou, yídìng néng cháqīng xiāngdài de mìmì!',
          vi: 'Ngày mai lúc tới vườn trà, nhất định có thể tra rõ bí mật của túi thơm!',
          bubbleAnchor: { left: 74, top: 55, maxWidth: 20, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi7-canh-5',
      title: 'Cảnh 5 · Đêm Trăng Khuya, Đồng Hồ Đồng & Dạo Phố Về Nhà Nghỉ Ngơi (睡觉)',
      image: '/assets/hoi7/canh-5.jpg',
      frameStyle: '3 khung đêm trăng mới vẽ với vòm nguyệt khung trên trái: Bùi Chiêu Ly soi túi hương bên thiếp vàng, Lý Triêu Tu nhìn đồng hồ đồng & trăng lưỡi liềm, đại cảnh cả nhóm dạo phố đèn lồng vẫy chào về nhà ngủ',
      narration:
        'Trăng lưỡi liềm đã lên cao ngoài khung cửa gỗ. Bùi Chiêu Ly cẩn thận cất túi thơm cùng tấm thiếp vàng vào tay áo; Lý Triêu Tu liếc nhìn đồng hồ đồng thấy đã muộn liền giục mọi người về nhà đi ngủ (回家睡觉) giữ sức. Dưới ánh đèn lồng lung linh của phố đêm Trường An, cả nhóm sánh bước vẫy chào hẹn sáng mai gặp nhau tại Vườn Trà!',
      vocabFocus: ['睡觉', '回', '分钟', '时候'],
      panels: [
        {
          panelId: '7-5-1',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cẩn thận kiểm tra túi thảo dược cạnh tấm thiếp vàng dưới ánh đèn',
          hanzi: '我先收好请帖和香袋，明天带去林家茶园。',
          pinyin: 'Wǒ xiān shōuhǎo qǐngtiě hé xiāngdài, míngtiān dài qù Línjiā cháyuán.',
          vi: 'Ta cất kỹ thiếp mời và túi thơm trước, ngày mai mang tới vườn trà Lâm gia.',
          bubbleAnchor: { left: 4, top: 12, maxWidth: 18, tail: 'right' },
        },
        {
          panelId: '7-5-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nhìn chiếc đồng hồ đồng cổ & vầng trăng lưỡi liềm ngoài song cửa',
          hanzi: '九点三十分了！我们早点回家睡觉吧！',
          pinyin: 'Jiǔ diǎn sānshí fēn le! Wǒmen zǎodiǎn huíjiā shuìjiào ba!',
          vi: 'Chín giờ ba mươi phút rồi! Chúng ta về nhà đi ngủ sớm thôi!',
          bubbleAnchor: { left: 51, top: 34, maxWidth: 21, tail: 'right' },
        },
        {
          panelId: '7-5-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Vẫy tay chúc ngủ ngon dưới ánh đèn lồng phố đêm Trường An',
          hanzi: '晚安！明天上午见，别迟到哦！',
          pinyin: "Wǎn'ān! Míngtiān shàngwǔ jiàn, bié chídào o!",
          vi: 'Ngủ ngon nhé! Sáng mai gặp, đừng đến muộn đấy!',
          bubbleAnchor: { left: 73, top: 54, maxWidth: 21, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi7-canh-6',
      title: 'Cảnh 6 · Phố Đêm Yên Bình & Mở Lối Sang Yến Tiệc Vườn Trà Hồi 8',
      image: '/assets/hoi7/canh-6.jpg',
      frameStyle: '3 khung đêm trường mới vẽ: Trương Phương Hà vẫy chào cạnh mèo nhỏ ngủ bên thềm, Lý Triêu Tu ghi sổ dưới ánh nến, đại cảnh đêm Trường An Bùi Chiêu Ly ngắm trăng khuyết mở sang Hồi 8',
      narration:
        'Trương Phương Hà đứng trước hiên trà lâu vẫy chào cùng chú mèo nhỏ cuộn tròn ngủ bên bậc cửa. Về đến phòng trọ gần Cửa Tây, Lý Triêu Tu ghi lại đủ 12 từ đời sống Hồi 7 vào sổ nhỏ dưới ánh nến ấm, trong khi Bùi Chiêu Ly đứng trên lầu gỗ ngắm trăng khuyết chờ đón buổi Yến Tiệc Vườn Trà trọng đại ở Hồi 8!',
      vocabFocus: ['回', '住', '睡觉', '猫'],
      panels: [
        {
          panelId: '7-6-1',
          speaker: 'Trương Phương Hà',
          pose: 'Đứng trước hiên trà lâu đèn lồng cạnh chú mèo cam ngủ say · Vẫy chào sảng khoái',
          hanzi: '慢走！有空常回茶馆吃饭喝茶！',
          pinyin: 'Màn zǒu! Yǒukòng cháng huí cháguǎn chīfàn hē chá!',
          vi: 'Đi cẩn thận nhé! Rảnh rỗi nhớ thường xuyên quay lại quán trà ăn cơm uống trà!',
          bubbleAnchor: { left: 31, top: 9, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '7-6-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Ghi chép cuốn sổ tay chữ Hán bên ngọn nến ấm trước khi đi ngủ',
          hanzi: '今天的饭店米饭真香！现在睡觉，明天去茶园！',
          pinyin: 'Jīntiān de fàndiàn mǐfàn zhēn xiāng! Xiànzài shuìjiào, míngtiān qù cháyuán!',
          vi: 'Cơm quán ăn hôm nay thơm thật! Giờ đi ngủ thôi, ngày mai tới vườn trà!',
          bubbleAnchor: { left: 53, top: 8, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '7-6-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đứng trên lầu gỗ ngắm vầng trăng khuyết & phố đêm Trường An mở sang Hồi 8',
          hanzi: '下卷第七回圆满完成，明天林家茶园见！',
          pinyin: 'Xiàjuàn dì qī huí yuánmǎn wánchéng, míngtiān Línjiā cháyuán jiàn!',
          vi: 'Hồi 7 Quyển Hạ đã hoàn thành trọn vẹn, hẹn gặp sáng mai tại Vườn Trà Lâm Gia!',
          bubbleAnchor: { left: 35, top: 57, maxWidth: 32, tail: 'right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 3 ở tửu điếm, Thẩm Thanh Loan muốn nói: “Lúc ăn cơm, trên ghế có mèo con, dưới bàn có chó con!” — chọn câu chuẩn cấu trúc ……的时候 của HSK 1:',
    options: [
      '吃饭的时候，椅子上有小猫，桌子下有小狗！',
      '的时候吃饭，上有椅子小猫，下有桌子小狗！',
      '吃饭时候的，小猫在有椅子，小狗在有桌子！',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Cụm chỉ thời điểm luôn có dạng “[Hành động] + 的时候” đặt ở đầu vế câu: 吃饭的时候 (lúc ăn cơm).',
      'Gợi ý 2: Vị trí luôn theo trật tự “Vật + Phương vị từ + 有 + Đối tượng”: 椅子上有小猫 (trên ghế có mèo con).',
    ],
    successLine:
      'Xuất sắc mở màn Quyển Hạ (Hồi 7/12 · 90/150 từ HSK 1)! Cầm tấm thiếp vàng và túi thảo dược tiến thẳng tới Yến Tiệc Vườn Trà Hồi 8 (+15 Danh vọng).',
  },
};

export function getHoi7DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI7_EXTENDED.storyPages.flatMap((page) => page.panels);
}
