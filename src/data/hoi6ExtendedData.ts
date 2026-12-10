import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 6 / 12 (KHÉP QUYỂN THƯỢNG HSK 1 — 6 CẢNH): KHO CÔNG VĂN PHỦ NHA, THỦ THƯ TRÌNH NHẬT LINH & TỔNG DUYỆT GIỮA KỲ
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 5: "下午两点，我们一起去长安府档案库吧！"
 * - 3 trang truyện cổ phong mới vẽ 4:3 (Cảnh 1, 3, 5) + 3 trang ghép khung giấy cổ (Cảnh 2, 4, 6)
 * - Trọng tâm HSK 1: 在 + Địa điểm + Động từ, 去/来 + Địa điểm + Động từ, 先……再……, phương vị 前面/后面/里, 都, 工作/学习/读/开.
 * - Hoàn tất đủ 78/150 từ Quyển Thượng → sẵn sàng bước vào Kỳ Thi Giữa Kỳ HSK 1!
 */
export const HSK1_HOI6_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-6',
  number: 6,
  hskLevel: 1,
  examRole: 'midterm',
  title: 'Hồi 6: Kho Công Văn Phủ Nha, Trình Nhật Linh & Tổng Duyệt Giữa Kỳ',
  theme: 'Quyển Thượng (Hồi 6/12 · Chốt Giữa kỳ) · 在 + Địa điểm + Động từ, 先……再…… & Phương vị',
  sceneTheme: 'scene-office',
  sceneLabel: 'Cổng Phủ Nha Trường An & Kho Lưu Trữ Công Văn · 6 Cảnh',
  setting: 'Sân trước Phủ Nha, dãy hành lang trúc, Kho Lưu Trữ của thủ thư Trình Nhật Linh & hiên trà hoàng hôn',
  summary:
    '2 giờ chiều, Lý Triêu Tu cùng Thẩm Thanh Loan và Bùi Chiêu Ly tới Phủ Nha Trường An, định vị thư phòng phía trước (前面) và kho lưu trữ phía sau (后面). Thủ thư Trình Nhật Linh (không đeo kính) hướng dẫn quy trình tra cứu chuẩn mực 先看目录，再打开木箱, giúp cả nhóm tìm ra cuộn mật văn có dấu triện đỏ trước sự chứng kiến khen ngợi của thượng cấp Ngụy Đồng Trọng — khép trọn Quyển Thượng Hồi 1–6!',
  npcs: ['Thẩm Thanh Loan', 'Bùi Chiêu Ly', 'Trình Nhật Linh', 'Ngụy Đồng Trọng'],

  vocab12: [
    { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'Làm việc, công việc', tip: '我在档案库工作 (Ta làm việc ở kho lưu trữ).' },
    { hanzi: '学习', pinyin: 'xuéxí', meaning: 'Học tập', tip: '我每天学习汉语 (Mỗi ngày ta đều học tiếng Hán).' },
    { hanzi: '读', pinyin: 'dú', meaning: 'Đọc thành tiếng', tip: '请读这一页记录！(Mời đọc trang ghi chép này!).' },
    { hanzi: '前面', pinyin: 'qiánmiàn', meaning: 'Phía trước', tip: '书房在前面 (Thư phòng ở phía trước).' },
    { hanzi: '后面', pinyin: 'hòumiàn', meaning: 'Phía sau', tip: '档案库在后面 (Kho lưu trữ ở phía sau).' },
    { hanzi: '里', pinyin: 'lǐ', meaning: 'Bên trong', tip: '木箱里有一卷密卷 (Trong hòm gỗ có một cuộn mật văn).' },
    { hanzi: '开', pinyin: 'kāi', meaning: 'Mở', tip: '开门 (mở cửa), 打开木箱 (mở hòm gỗ).' },
    { hanzi: '做', pinyin: 'zuò', meaning: 'Làm', tip: '你们做得太好了！(Các vị làm tốt quá rồi!).' },
    { hanzi: '来', pinyin: 'lái', meaning: 'Đến, tới', tip: '你们从西市来吗？(Các vị từ Tây Thị tới sao?).' },
    { hanzi: '去', pinyin: 'qù', meaning: 'Đi (tới nơi khác)', tip: '先喝茶，再去档案库工作 (Uống trà trước, rồi đi kho lưu trữ làm việc).' },
    { hanzi: '都', pinyin: 'dōu', meaning: 'Đều', tip: 'Đặt trước động từ: 我们都是好朋友 (Chúng ta đều là bạn tốt).' },
    { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'Thầy giáo, tiền bối', tip: '程先生像我的老师一样 (Trình tiên sinh như vị thầy của ta vậy).' },
  ],

  masterWords: getHsk1WordsForHoi12(6),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[6],

  grammar: [
    {
      title: '1. Làm gì ở đâu & Đi đâu làm gì (Trật tự Địa điểm → Hành động)',
      formula: 'Chủ ngữ + 在 + Địa điểm + Động từ  |  Chủ ngữ + 去 + Địa điểm + Động từ',
      note: 'Trong tiếng Trung, địa điểm luôn đứng TRƯỚC hành động: 我在书房看书 (không nói 我看书在书房!).',
    },
    {
      title: '2. Trình tự hai hành động 先……再…… & phó từ bao quát 都',
      formula: '先 + Hành động 1，再 + Hành động 2  |  Chủ ngữ số nhiều + 都 + Động từ',
      note: '先看目录，再打开木箱 (Xem mục lục trước rồi hãy mở hòm gỗ). Phó từ 都 luôn đặt trước động từ (我们都是朋友).',
    },
  ],

  grammarSamples: [
    { hanzi: '书房在前面，档案库在后面。', vi: 'Thư phòng ở phía trước, kho lưu trữ ở phía sau.' },
    { hanzi: '我们先看目录，再打开木箱找记录。', vi: 'Chúng ta xem mục lục trước, rồi hãy mở hòm gỗ tìm ghi chép.' },
    { hanzi: '我每天学习汉语，先在书房看书，再去档案库工作。', vi: 'Mỗi ngày ta học tiếng Hán, đọc sách ở thư phòng trước rồi sang kho lưu trữ làm việc.' },
    { hanzi: '你们都在这里工作，做得太好了！', vi: 'Các vị đều đang làm việc ở đây, làm tốt quá rồi!' },
  ],

  grammarScenePage: 3,
  challengeFormulaLabel: 'Thử Thách Chốt Quyển Thượng Hồi 6 · 在 + Địa điểm + Động từ | 先……再……',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi6-canh-1',
      title: 'Cảnh 1 · Cổng Phủ Nha Trường An & Định Vị Phương Vị (前面 / 后面)',
      image: '/assets/hoi6/canh-1.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: Lý Triêu Tu trước cổng Phủ Nha, Thanh Loan chỉ hướng thư phòng & kho lưu trữ, cả ba tiến vào sân trúc',
      narration:
        'Đúng 2 giờ chiều, Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly đặt chân tới cổng Phủ Nha Trường An uy nghiêm. Nhìn hai dãy điện gỗ nối tiếp trong sân nắng, Lý Triêu Tu hỏi vị trí kho hồ sơ; Thẩm Thanh Loan chỉ rành rọt thư phòng phía trước (前面), kho lưu trữ phía sau (后面).',
      vocabFocus: ['前面', '后面', '去'],
      panels: [
        {
          panelId: '6-1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng trước cổng gỗ Phủ Nha · Ngước nhìn hai dãy điện trong sân',
          hanzi: '请问，档案库在前面还是在后面？',
          pinyin: "Qǐngwèn, dàng'ànkù zài qiánmiàn háishi zài hòumiàn?",
          vi: 'Xin hỏi kho lưu trữ ở phía trước hay ở phía sau?',
          bubbleAnchor: { left: 22, top: 32, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '6-1-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Giơ tay chỉ dãy lầu yên tĩnh phía sau sân trúc',
          hanzi: '书房在前面，档案库在后面！',
          pinyin: "Shūfáng zài qiánmiàn, dàng'ànkù zài hòumiàn!",
          vi: 'Thư phòng ở phía trước, kho lưu trữ ở phía sau!',
          bubbleAnchor: { left: 66, top: 9, maxWidth: 23, tail: 'left' },
        },
        {
          panelId: '6-1-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Sánh bước dọc lối đá hàng trúc hướng về cửa kho hồ sơ',
          hanzi: '走吧，我们现在去后面找程日灵先生！',
          pinyin: 'Zǒu ba, wǒmen xiànzài qù hòumiàn zhǎo Chéng Rìlíng xiānsheng!',
          vi: 'Đi thôi, bây giờ chúng ta ra phía sau tìm Trình Nhật Linh tiên sinh!',
          bubbleAnchor: { left: 46, top: 53, maxWidth: 22, tail: 'bottom-right' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi6-canh-2',
      title: 'Cảnh 2 · Mở Cửa Kho Hồ Sơ & Gặp Thủ Thư Trình Nhật Linh',
      image: '/assets/hoi6/canh-2.jpg',
      frameStyle: '4 khung kiến trúc bậc thang: cánh cửa gỗ trầm mở toang đón nắng cùng Trình Nhật Linh, Lý Triêu Tu chắp tay hành lễ, đại cảnh kho thư tịch hai tầng, Thanh Loan trầm trồ',
      narration:
        'Hai cánh cửa gỗ chạm khắc đồ sộ của kho lưu trữ mở toang đón tia nắng chiều. Thủ thư Trình Nhật Linh (41 tuổi, điềm tĩnh, không đeo kính) đưa tay đón khách. Lý Triêu Tu chắp tay hành lễ chuẩn mực, còn Thẩm Thanh Loan mở to mắt trầm trồ trước hai tầng kệ chứa hàng ngàn cuộn thư tịch cổ!',
      vocabFocus: ['开', '来', '工作', '里'],
      panels: [
        {
          panelId: '6-2-1',
          speaker: 'Trình Nhật Linh',
          pose: 'Mở rộng cánh cửa gỗ chạm trổ · Đưa tay mời khách vào kho lưu trữ',
          hanzi: '请进！你们从西市来吗？我在档案库工作。',
          pinyin: "Qǐng jìn! Nǐmen cóng Xīshì lái ma? Wǒ zài dàng'ànkù gōngzuò.",
          vi: 'Mời vào! Các vị từ Tây Thị tới sao? Ta làm việc tại kho lưu trữ.',
          bubbleAnchor: { left: 24, top: 12, maxWidth: 20, tail: 'bottom-left' },
        },
        {
          panelId: '6-2-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chắp tay thi lễ cung kính trước Trình Nhật Linh',
          hanzi: '程先生好！我们想在这里查一份旧记录。',
          pinyin: 'Chéng xiānsheng hǎo! Wǒmen xiǎng zài zhèlǐ chá yí fèn jiù jìlù.',
          vi: 'Chào Trình tiên sinh! Chúng ta muốn tra một bản ghi chép cũ ở đây.',
          bubbleAnchor: { left: 68, top: 6, maxWidth: 15, tail: 'left' },
        },
        {
          panelId: '6-2-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Cầm tờ manh mối ngước nhìn hàng ngàn cuộn thư tịch đầy thích thú',
          hanzi: '档案库里的书和卷宗真多啊！',
          pinyin: "Dàng'ànkù lǐ de shū hé juànzōng zhēn duō a!",
          vi: 'Sách và hồ sơ bên trong kho lưu trữ thật nhiều quá!',
          bubbleAnchor: { left: 50, top: 72, maxWidth: 22, tail: 'right' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi6-canh-3',
      title: 'Cảnh 3 · Quy Tắc Kho Lưu Trữ (先……再……) & Cuộn Mật Văn Triện Đỏ',
      image: '/assets/hoi6/canh-3.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: Trình Nhật Linh đặt sổ mục lục & hòm gỗ, Lý Triêu Tu đọc to ghi chép, Thanh Loan mở hòm thấy cuộn mật văn triện đỏ',
      narration:
        'Trình Nhật Linh đặt quyển mục lục dày cùng chiếc hòm gỗ khóa đồng lên bàn dài, dặn quy trình chặt chẽ: xem mục lục trước rồi hãy mở hòm (先看目录，再打开木箱). Lý Triêu Tu đọc từng dòng chữ Hán chuẩn xác, và khi Thẩm Thanh Loan mở nắp hòm, cuộn mật văn có dấu triện chu sa liền lộ diện!',
      vocabFocus: ['开', '读', '里', '做'],
      panels: [
        {
          panelId: '6-3-1',
          speaker: 'Trình Nhật Linh',
          pose: 'Đặt sổ mục lục & hòm gỗ lên bàn · Dặn trình tự 先……再……',
          hanzi: '我们先看目录，再打开木箱找记录！',
          pinyin: 'Wǒmen xiān kàn mùlù, zài dǎkāi mùxiāng zhǎo jìlù!',
          vi: 'Chúng ta xem mục lục trước, rồi hãy mở hòm gỗ tìm ghi chép!',
          bubbleAnchor: { left: 43, top: 9, maxWidth: 20, tail: 'left' },
        },
        {
          panelId: '6-3-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Chăm chú mở sổ mục lục · Đọc to từng dòng ghi chép',
          hanzi: '我来读这一页！记录写着在三号木箱里！',
          pinyin: 'Wǒ lái dú zhè yí yè! Jìlù xiězhe zài sān hào mùxiāng lǐ!',
          vi: 'Để ta đọc trang này! Ghi chép viết nằm trong hòm gỗ số ba!',
          bubbleAnchor: { left: 29, top: 56, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '6-3-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Nhẹ nhàng mở nắp hòm gỗ · Ánh sáng chiếu lên cuộn mật văn triện đỏ',
          hanzi: '找到了！木箱里真的有红印章密卷！',
          pinyin: 'Zhǎodào le! Mùxiāng lǐ zhēnde yǒu hóng yìnzhāng mìjuàn!',
          vi: 'Tìm thấy rồi! Trong hòm gỗ quả thật có cuộn mật văn dấu triện đỏ!',
          bubbleAnchor: { left: 67, top: 56, maxWidth: 18, tail: 'left' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi6-canh-4',
      title: 'Cảnh 4 · Thượng Cấp Ngụy Đồng Trọng Kiểm Tra & Trao Mật Chiếu',
      image: '/assets/hoi6/canh-4.jpg',
      frameStyle: '4 khung chéo kịch tính kèm huy chương triện chu sa: Ngụy Đồng Trọng tuần tra, Lý Triêu Tu đối chiếu đồng bài & dấu triện đỏ, Bùi Chiêu Ly hai tay tiếp nhận Mật Chiếu',
      narration:
        'Giữa ánh đèn lồng ấm áp, quan thượng cấp Ngụy Đồng Trọng (46 tuổi, uy nghiêm mà công minh) chắp tay sau lưng bước vào tuần tra kho hồ sơ. Lý Triêu Tu lập tức đặt Đồng Bài Tây Thị cạnh dấu triện chu sa đỏ thắm trên mật văn để đối chiếu, và Bùi Chiêu Ly cung kính hai tay tiếp nhận Mật Chiếu Quyển Thượng!',
      vocabFocus: ['都', '工作', '做', '里'],
      panels: [
        {
          panelId: '6-4-1',
          speaker: 'Ngụy Đồng Trọng',
          pose: 'Chắp tay sau lưng sải bước uy nghiêm · Gật đầu tán thưởng cả nhóm',
          hanzi: '你们都在档案库认真工作吗？做得太好了！',
          pinyin: "Nǐmen dōu zài dàng'ànkù rènzhēn gōngzuò ma? Zuò de tài hǎo le!",
          vi: 'Các vị đều đang chăm chỉ làm việc trong kho lưu trữ sao? Làm tốt lắm!',
          bubbleAnchor: { left: 23, top: 8, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '6-4-2',
          speaker: 'Lý Triêu Tu',
          pose: 'Nâng tấm Đồng Bài Tây Thị đặt sát dấu triện chu sa đỏ trên cuộn mật văn',
          hanzi: '魏大人，西市铜牌和这份密卷的印章一样！',
          pinyin: 'Wèi dàrén, Xīshì tóngpái hé zhè fèn mìjuàn de yìnzhāng yíyàng!',
          vi: 'Ngụy đại nhân, Đồng Bài Tây Thị và cuộn mật văn này có dấu triện giống hệt nhau!',
          bubbleAnchor: { left: 46, top: 7, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '6-4-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Cúi đầu cung kính hai tay đón nhận cuộn Mật Chiếu tua vàng từ Ngụy đại nhân',
          hanzi: '谢谢魏大人！我们一定好好学习，认真工作！',
          pinyin: 'Xièxie Wèi dàrén! Wǒmen yídìng hǎohǎo xuéxí, rènzhēn gōngzuò!',
          vi: 'Đa tạ Ngụy đại nhân! Chúng ta nhất định chăm chỉ học tập, nghiêm túc làm việc!',
          bubbleAnchor: { left: 37, top: 58, maxWidth: 21, tail: 'right' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi6-canh-5',
      title: 'Cảnh 5 · Khảo Hạch Giữa Kỳ Dưới Hiên Phủ Nha & Cuộn Chứng Nhận',
      image: '/assets/hoi6/canh-5.jpg',
      frameStyle: '3 khung cổ phong mới vẽ: Lý Triêu Tu đối đáp trôi chảy trước Trình Nhật Linh, Bùi Chiêu Ly mỉm cười tán thưởng, trao cuộn sắc phong giữa lá thu',
      narration:
        'Dưới hiên trà chiều nhuộm nắng vàng, thủ thư Trình Nhật Linh mở một buổi khảo hạch nhỏ kiểm tra vốn Hán ngữ HSK 1 của Lý Triêu Tu. Chàng dùng câu ghép chuẩn trật tự thời gian – địa điểm – hành động đối đáp lưu loát, nhận được cuộn chứng nhận hoàn tất Quyển Thượng giữa tiếng vỗ tay rạng rỡ của hai cô nương!',
      vocabFocus: ['学习', '工作', '去', '老师'],
      panels: [
        {
          panelId: '6-5-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng ngay ngắn cầm cuộn sổ · Báo cáo mạch lạc bằng tiếng Hán',
          hanzi: '我每天学习汉语，先在书房看书，再去档案库工作！',
          pinyin: "Wǒ měitiān xuéxí Hànyǔ, xiān zài shūfáng kànshū, zài qù dàng'ànkù gōngzuò!",
          vi: 'Mỗi ngày ta học tiếng Hán, đọc sách ở thư phòng trước, rồi sang kho lưu trữ làm việc!',
          bubbleAnchor: { left: 30, top: 9, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '6-5-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Lắng nghe chăm chú · Mỉm cười tán thưởng sự tiến bộ vượt bậc',
          hanzi: '李公子的汉语说得越来越好了！',
          pinyin: 'Lǐ gōngzǐ de Hànyǔ shuō de yuèláiyuè hǎo le!',
          vi: 'Tiếng Hán của Lý công tử nói ngày càng lưu loát rồi!',
          bubbleAnchor: { left: 74, top: 38, maxWidth: 20, tail: 'top-left' },
        },
        {
          panelId: '6-5-3',
          speaker: 'Trình Nhật Linh',
          pose: 'Mỉm cười trao cuộn chứng nhận thăng phẩm giữa sân lá thu',
          hanzi: '恭喜李公子！上卷六回全部通过！',
          pinyin: 'Gōngxǐ Lǐ gōngzǐ! Shàngjuàn liù huí quánbù tōngguò!',
          vi: 'Chúc mừng Lý công tử! Toàn bộ 6 hồi Quyển Thượng đều đã thông qua!',
          bubbleAnchor: { left: 40, top: 57, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '6-5-4',
          speaker: 'Lý Triêu Tu',
          pose: 'Đón nhận cuộn chứng nhận · Tri ân các thầy và bằng hữu',
          hanzi: '谢谢程老师和各位朋友！',
          pinyin: 'Xièxie Chéng lǎoshī hé gèwèi péngyou!',
          vi: 'Đa tạ Trình lão sư và các vị bằng hữu!',
          bubbleAnchor: { left: 69, top: 53, maxWidth: 20, tail: 'left' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi6-canh-6',
      title: 'Cảnh 6 · Khép Trọn Quyển Thượng (Hồi 1–6) & Mở Cổng Thi Giữa Kỳ HSK 1',
      image: '/assets/hoi6/canh-6.jpg',
      frameStyle: '4 khung khép quyển trữ tình: toàn cảnh đình thu hoàng hôn lá phong bay, khung vòm Thanh Loan nâng trà, Chiêu Ly trải bản đồ lụa Quyển Hạ, cả ba cụng chén dưới đèn lồng Trường An',
      narration:
        'Hoàng hôn nhuộm vàng đình thu Trường An giữa mưa lá phong đỏ. Lý Triêu Tu hào sảng nâng chén trà mừng hoàn tất 36 cảnh & 78/150 từ HSK 1 của Quyển Thượng, Thẩm Thanh Loan mỉm cười cổ vũ, còn Bùi Chiêu Ly khẽ lần theo bản đồ lụa mở ra bí mật Quyển Hạ (Hồi 7–12) trước khi cả ba cụng chén dưới ánh đèn lồng lung linh!',
      vocabFocus: ['都', '学习', '工作', '去'],
      panels: [
        {
          panelId: '6-6-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Đứng hiên ngang nâng chén trà dưới hoàng hôn lá phong bay rực rỡ',
          hanzi: '我们完成了上卷六回，准备参加期中考试吧！',
          pinyin: 'Wǒmen wánchéng le shàngjuàn liù huí, zhǔnbèi cānjiā qīzhōng kǎoshì ba!',
          vi: 'Chúng ta đã hoàn thành 6 hồi Quyển Thượng, chuẩn bị tham dự Kỳ Thi Giữa Kỳ thôi!',
          bubbleAnchor: { left: 33, top: 7, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '6-6-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Mỉm cười rạng rỡ nâng chén trà ấm bên bình hoa cúc thu',
          hanzi: '大家都很努力，一定没问题！',
          pinyin: 'Dàjiā dōu hěn nǔlì, yídìng méi wèntí!',
          vi: 'Mọi người đều rất nỗ lực, nhất định không có vấn đề gì!',
          bubbleAnchor: { left: 7, top: 82, maxWidth: 23, tail: 'top-left' },
        },
        {
          panelId: '6-6-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ánh mắt sắc sảo lần theo tấm bản đồ lụa hé mở manh mối Quyển Hạ',
          hanzi: '考完期中，我们去下卷查新线索！',
          pinyin: 'Kǎowán qīzhōng, wǒmen qù xiàjuàn chá xīn xiànsuǒ!',
          vi: 'Thi xong giữa kỳ, chúng ta sang Quyển Hạ điều tra manh mối mới!',
          bubbleAnchor: { left: 50, top: 52, maxWidth: 14, tail: 'left' },
        },
        {
          panelId: '6-6-4',
          speaker: 'Lý Triêu Tu',
          pose: 'Cả ba đồng đội cụng chén trà mừng khép Quyển Thượng dưới phố đèn lồng',
          hanzi: '干杯！下卷见！',
          pinyin: 'Gānbēi! Xiàjuàn jiàn!',
          vi: 'Cạn chén! Hẹn gặp ở Quyển Hạ!',
          bubbleAnchor: { left: 70, top: 53, maxWidth: 19, tail: 'bottom' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Trong buổi khảo hạch chốt Quyển Thượng (Cảnh 5), Trình Nhật Linh hỏi lịch trình công vụ của Lý Triêu Tu. Chọn câu đúng chuẩn trật tự địa điểm & trình tự HSK 1:',
    options: [
      '我先在书房看书，再去档案库工作。',
      '我先看书在书房，再工作去档案库。',
      '我在书房先看书，去档案库我再工作。',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: Trong tiếng Trung, địa điểm (在书房) luôn đặt TRƯỚC hành động (看书), và điểm đến (去档案库) đặt TRƯỚC mục đích (工作).',
      'Gợi ý 2: Cặp trình tự liên tiếp đặt ngay trước hai vế hành động: 先……，再…….',
    ],
    successLine:
      'Chúc mừng hoàn tất trọn vẹn Quyển Thượng (Hồi 1–6 · 36 cảnh · 78/150 từ HSK 1)! Bạn đã sẵn sàng chinh phục Kỳ Thi Giữa Kỳ HSK 1 (+15 Danh vọng).',
  },
};

export function getHoi6DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI6_EXTENDED.storyPages.flatMap((page) => page.panels);
}
