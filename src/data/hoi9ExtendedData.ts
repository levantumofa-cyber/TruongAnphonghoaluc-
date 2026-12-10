import type { Hoi1ExtendedData, Hoi1StoryPanel } from './hoi1ExtendedData';
import { getHsk1WordsForHoi12, HSK1_12HOI_FOUR_SKILL_PACKS } from './hsk1Complete150Data';

/**
 * HỒI 9 / 12 (QUYỂN HẠ HSK 1 — 6 CẢNH): DƯỢC PHÒNG THÁI Y, THỜI TIẾT ĐỔ MƯA & LANG Y NGỤY HỒNG LINH
 * Nối tiếp trực tiếp sau Cảnh 6 Hồi 8 ("明天上午九点，我在药房等各位，不见不散！"):
 * - 6/6 trang truyện cổ phong mới vẽ 4:3 riêng biệt (Cảnh 1–6) — tuyệt đối không lặp chân dung!
 * - Trọng tâm HSK 1: Thời tiết 天气/下雨/冷/热, Y quán 医生/医院, Bổ ngữ kết quả 看见/没有看见 & 一点儿.
 * - Giới thiệu lang y Ngụy Hồng Linh (40t, không đeo kính) cùng thần y Diệp Thanh Dao, chạm mốc 114/150 từ HSK 1!
 */
export const HSK1_HOI9_EXTENDED: Hoi1ExtendedData = {
  id: 'hsk1-hoi-9',
  number: 9,
  hskLevel: 1,
  examRole: 'final',
  title: 'Hồi 9: Dược Phòng Thái Y, Mưa Thu & Lang Y Ngụy Hồng Linh',
  theme: 'Quyển Hạ (Hồi 9/12) · Thời tiết 天气/下雨/冷/热, Bổ ngữ kết quả 看见 & 一点儿',
  sceneTheme: 'scene-clinic',
  sceneLabel: 'Phố Mưa Thu & Dược Phòng Thái Y Viện · 6 Cảnh',
  setting: 'Phố mưa thu Trường An, Dược Phòng Thái Y Viện của lang y Ngụy Hồng Linh & thần y Diệp Thanh Dao, sân phơi thảo dược sau mưa',
  summary:
    'Sáng hôm sau trời Trường An bất ngờ đổ mưa thu (下雨了) trở lạnh (冷). Lý Triêu Tu, Thẩm Thanh Loan và Bùi Chiêu Ly che ô tới Dược Phòng Thái Y Viện, được lang y Ngụy Hồng Linh (40 tuổi, điềm tĩnh, không đeo kính) và Diệp Thanh Dao mời uống trà gừng nóng (一点儿热茶). Khi giám định túi hương phát hiện cánh hồng hoa cung đình, Thẩm Thanh Loan chợt kêu lên từng nhìn thấy (看见) bóng áo đen ngoài cổng, mở ra tờ ghi chép xuất dược dẫn thẳng sang Hồi 10!',
  npcs: ['Diệp Thanh Dao', 'Ngụy Hồng Linh', 'Thẩm Thanh Loan', 'Bùi Chiêu Ly'],

  vocab12: [
    { hanzi: '天气', pinyin: 'tiānqì', meaning: 'Thời tiết', tip: '今天天气怎么样？(Thời tiết hôm nay thế nào?).' },
    { hanzi: '下雨', pinyin: 'xiàyǔ', meaning: 'Trời mưa', tip: '今天下雨了！(Hôm nay trời mưa rồi!).' },
    { hanzi: '冷', pinyin: 'lěng', meaning: 'Lạnh', tip: '天气太冷了！(Thời tiết lạnh quá rồi!).' },
    { hanzi: '热', pinyin: 'rè', meaning: 'Nóng', tip: '请喝一点儿热茶 (Mời uống một chút trà nóng).' },
    { hanzi: '医生', pinyin: 'yīshēng', meaning: 'Bác sĩ, lang y', tip: '魏医生在药房工作 (Lang y Ngụy làm việc ở dược phòng).' },
    { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'Bệnh viện, y quán', tip: '太医院 (Thái Y Viện — y quán triều đình).' },
    { hanzi: '看', pinyin: 'kàn', meaning: 'Xem, nhìn, khám', tip: '仔细看草药 (Xem kỹ thảo dược).' },
    { hanzi: '看见', pinyin: 'kànjiàn', meaning: 'Nhìn thấy (kết quả)', tip: 'Phủ định: 我没有看见 (Ta không nhìn thấy).' },
    { hanzi: '一点儿', pinyin: 'yìdiǎnr', meaning: 'Một chút, một ít', tip: '喝一点儿热姜茶 (Uống một chút trà gừng nóng).' },
    { hanzi: '喝', pinyin: 'hē', meaning: 'Uống', tip: '喝热茶 (uống trà nóng), 喝水 (uống nước).' },
    { hanzi: '现在', pinyin: 'xiànzài', meaning: 'Bây giờ', tip: '现在雨停了！(Bây giờ mưa tạnh rồi!).' },
    { hanzi: '太……了', pinyin: 'tài...le', meaning: 'Quá ... rồi', tip: '太冷了！(Lạnh quá!) · 太好了！(Tuyệt quá!).' },
  ],

  masterWords: getHsk1WordsForHoi12(9),
  fourSkillPack: HSK1_12HOI_FOUR_SKILL_PACKS[9],

  grammar: [
    {
      title: '1. Hỏi & miêu tả thời tiết + trạng thái mới xuất hiện với 了',
      formula: '今天天气怎么样？  |  下雨了 / 天气太冷了！ / 现在雨停了！',
      note: 'Trợ từ 了 đặt cuối câu diễn tả sự thay đổi trạng thái (trời bắt đầu mưa: 下雨了; trời tạnh rồi: 雨停了; quá lạnh rồi: 太冷了).',
    },
    {
      title: '2. Phân biệt 看 (nhìn — hành động) vs 看见 (nhìn thấy — kết quả) & phủ định 没有看见',
      formula: 'Khẳng định: 我看见了……  |  Phủ định: 我没有看见……  |  Động từ + 一点儿 + Danh từ',
      note: 'Phủ định của 看见 bắt buộc dùng 没有看见 (tuyệt đối không nói 不看见!). Cụm 一点儿 đặt sau động từ giúp lời mời mềm mại: 喝一点儿热茶.',
    },
  ],

  grammarSamples: [
    { hanzi: '今天天气怎么样？下雨了，天气太冷了！', vi: 'Thời tiết hôm nay thế nào? Trời mưa rồi, lạnh quá!' },
    { hanzi: '外面很冷，请大家先喝一点儿热姜茶！', vi: 'Bên ngoài rất lạnh, mời mọi người uống trước chút trà gừng nóng!' },
    { hanzi: '我刚才看见一个黑衣人在门口！', vi: 'Vừa nãy muội nhìn thấy một người áo đen ở ngoài cổng!' },
    { hanzi: '我往外看了，但是没有看见他！', vi: 'Ta đã nhìn ra ngoài rồi, nhưng không nhìn thấy hắn!' },
  ],

  grammarScenePage: 4,
  challengeFormulaLabel: 'Thử Thách Hồi 9 · Thời tiết 下雨了 & Phủ định 没有看见',

  storyPages: [
    {
      page: 1,
      sceneKey: 'hoi9-canh-1',
      title: 'Cảnh 1 · Mưa Thu Đột Ngột (下雨了 / 冷) & Đường Tới Dược Phòng Thái Y',
      image: '/assets/hoi9/canh-1.jpg',
      frameStyle: '3 khung phố mưa cổ phong mới vẽ: Lý Triêu Tu che ô giấy dầu ngắm mưa thu, Thanh Loan rùng mình dưới ô đỏ, Bùi Chiêu Ly dẫn lối vào cổng gỗ Dược Phòng bên hàng liễu rủ',
      narration:
        'Sáng hôm sau trời Trường An bất ngờ đổ cơn mưa thu rả rích (下雨了), gió lạnh thổi qua từng mái ngói cong. Lý Triêu Tu bung ô giấy dầu hỏi thăm thời tiết, Thẩm Thanh Loan khẽ rùng mình kêu lạnh quá (太冷了), còn Bùi Chiêu Ly nhanh nhẹn dẫn cả hai bước tới cánh cổng gỗ sáng đèn của Dược Phòng Thái Y Viện.',
      vocabFocus: ['天气', '下雨', '冷', '太……了'],
      panels: [
        {
          panelId: '9-1-1',
          speaker: 'Lý Triêu Tu',
          pose: 'Che ô giấy dầu ngước nhìn làn mưa thu giăng trên mái ngói Trường An',
          hanzi: '今天天气怎么样？早上突然下雨了！',
          pinyin: 'Jīntiān tiānqì zěnmeyàng? Zǎoshang tūrán xiàyǔ le!',
          vi: 'Thời tiết hôm nay thế nào đây? Sáng sớm đột nhiên đổ mưa rồi!',
          bubbleAnchor: { left: 29, top: 8, maxWidth: 25, tail: 'left' },
        },
        {
          panelId: '9-1-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Ôm tay áo khẽ run dưới chiếc ô giấy đỏ · Má ửng hồng tinh nghịch',
          hanzi: '刮风又下雨，天气太冷了！',
          pinyin: 'Guāfēng yòu xiàyǔ, tiānqì tài lěng le!',
          vi: 'Vừa gió vừa mưa, thời tiết lạnh quá đi mất!',
          bubbleAnchor: { left: 59, top: 10, maxWidth: 20, tail: 'right' },
        },
        {
          panelId: '9-1-3',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đứng trước cổng gỗ sáng đèn lồng của Dược Phòng ra hiệu mời vào',
          hanzi: '太医院药房就在前面，我们快进去避雨吧！',
          pinyin: 'Tàiyīyuàn yàofáng jiù zài qiánmiàn, wǒmen kuài jìnqù bìyǔ ba!',
          vi: 'Dược Phòng Thái Y Viện ngay phía trước rồi, chúng ta mau vào tránh mưa thôi!',
          bubbleAnchor: { left: 59, top: 62, maxWidth: 32, tail: 'left' },
        },
      ],
    },
    {
      page: 2,
      sceneKey: 'hoi9-canh-2',
      title: 'Cảnh 2 · Lang Y Ngụy Hồng Linh & Bát Trà Gừng Nóng (热 / 一点儿)',
      image: '/assets/hoi9/canh-2.jpg',
      frameStyle: '3 khung nội thất y quán ấm áp mới vẽ: lang y Ngụy Hồng Linh (không đeo kính) đón khách cạnh tủ thuốc trăm ngăn, Diệp Thanh Dao rót trà gừng bốc khói, Lý Triêu Tu & Thanh Loan nâng bát trà ấm',
      narration:
        'Bước vào Dược Phòng thoang thoảng hương thảo mộc, lang y Ngụy Hồng Linh (40 tuổi, áo trắng viền lam cổ trang, điềm tĩnh, không đeo kính) niềm nở đón khách. Diệp Thanh Dao lập tức rót trà gừng nóng hổi mời mọi người uống một chút (喝一点儿热茶) cho xua tan giá lạnh!',
      vocabFocus: ['医生', '医院', '热', '一点儿', '喝'],
      panels: [
        {
          panelId: '9-2-1',
          speaker: 'Ngụy Hồng Linh',
          pose: 'Đứng sau quầy gỗ trăm ngăn thuốc · Đưa tay đón khách ôn hòa',
          hanzi: '欢迎来太医院药房！我是魏医生，请坐！',
          pinyin: 'Huānyíng lái Tàiyīyuàn yàofáng! Wǒ shì Wèi yīshēng, qǐng zuò!',
          vi: 'Hoan nghênh tới Dược Phòng Thái Y Viện! Ta là Ngụy lang y, mời ngồi!',
          bubbleAnchor: { left: 31, top: 11, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '9-2-2',
          speaker: 'Diệp Thanh Dao',
          pose: 'Cầm ấm đất rót trà gừng nóng nghi ngút khói vào chén sứ',
          hanzi: '外面下雨很冷，快喝一点儿热姜茶吧！',
          pinyin: 'Wàimiàn xiàyǔ hěn lěng, kuài hē yìdiǎnr rè jiāngchá ba!',
          vi: 'Ngoài trời mưa rất lạnh, mau uống một chút trà gừng nóng đi!',
          bubbleAnchor: { left: 52, top: 10, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '9-2-3',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Hai tay nâng bát trà nóng thở phào khoan khoái',
          hanzi: '哇，这杯热茶真香，喝完一点儿也不冷了！',
          pinyin: 'Wa, zhè bēi rè chá zhēn xiāng, hēwán yìdiǎnr yě bù lěng le!',
          vi: 'Oa, chén trà nóng này thơm quá, uống xong chẳng lạnh chút nào nữa!',
          bubbleAnchor: { left: 61, top: 57, maxWidth: 29, tail: 'left' },
        },
        {
          panelId: '9-2-4',
          speaker: 'Lý Triêu Tu',
          pose: 'Nâng chén trà gật đầu cảm tạ hai vị lương y',
          hanzi: '谢谢魏医生和叶姑娘！请帮我们看看那只香袋！',
          pinyin: 'Xièxie Wèi yīshēng hé Yè gūniang! Qǐng bāng wǒmen kànkan nà zhī xiāngdài!',
          vi: 'Đa tạ Ngụy lang y và Diệp cô nương! Xin giúp chúng ta xem chiếc túi thơm kia!',
          bubbleAnchor: { left: 63, top: 75, maxWidth: 27, tail: 'left' },
        },
      ],
    },
    {
      page: 3,
      sceneKey: 'hoi9-canh-3',
      title: 'Cảnh 3 · Giám Định Dược Liệu (看) & Cánh Hồng Hoa Cung Đình',
      image: '/assets/hoi9/canh-3.jpg',
      frameStyle: '3 khung giám định kèm ô thoi cận cảnh cối thuốc & túi thơm: Ngụy Hồng Linh gắp thảo dược bằng kẹp tre, Diệp Thanh Dao tra dược điển cổ, Lý Triêu Tu & Bùi Chiêu Ly phát hiện cánh hoa đỏ quý hiếm',
      narration:
        'Trên bàn gỗ trầm, lang y Ngụy Hồng Linh dùng kẹp tre cẩn thận tách từng vị thuốc trong túi hương, còn Diệp Thanh Dao lật giở cuốn Dược Điển có vẽ hình thảo mộc. Giữa lớp lá khô bình thường, một cánh hồng hoa cung đình sắc đỏ rực lập tức hiện ra khiến Lý Triêu Tu và Bùi Chiêu Ly sững sờ!',
      vocabFocus: ['看', '医生', '医院'],
      panels: [
        {
          panelId: '9-3-1',
          speaker: 'Ngụy Hồng Linh',
          pose: 'Dùng kẹp tre tách từng phiến lá thảo dược trên đĩa sứ trắng',
          hanzi: '我仔细看看这包草药……里面混着一味稀有药材！',
          pinyin: 'Wǒ zǐxì kànkan zhè bāo cǎoyào... lǐmiàn hùnzhe yí wèi xīyǒu yàocái!',
          vi: 'Để ta xem kỹ gói thảo dược này... bên trong trộn lẫn một vị thuốc quý hiếm!',
          bubbleAnchor: { left: 6, top: 9, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '9-3-2',
          speaker: 'Diệp Thanh Dao',
          pose: 'Tra cứu cẩn thận từng trang dược điển cổ vẽ thảo mộc',
          hanzi: '这是太医院专用的安神红花，平时很少外流！',
          pinyin: 'Zhè shì Tàiyīyuàn zhuānyòng de ānshén hónghuā, píngshí hěn shǎo wàiliú!',
          vi: 'Đây là hồng hoa an thần chuyên dùng của Thái Y Viện, ngày thường rất hiếm lọt ra ngoài!',
          bubbleAnchor: { left: 77, top: 9, maxWidth: 18, tail: 'left' },
        },
        {
          panelId: '9-3-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Chỉ đũa tre vào cánh hồng hoa đỏ rực giữa bàn thuốc',
          hanzi: '大家快看！这片红花和普通草药完全不一样！',
          pinyin: 'Dàjiā kuài kàn! Zhè piàn hónghuā hé pǔtōng cǎoyào wánquán bù yíyàng!',
          vi: 'Mọi người mau xem! Cánh hồng hoa này hoàn toàn khác với thảo dược thường!',
          bubbleAnchor: { left: 7, top: 55, maxWidth: 31, tail: 'right' },
        },
        {
          panelId: '9-3-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Đăm chiêu nhìn cánh hoa đỏ bên cạnh Lý Triêu Tu',
          hanzi: '如果来自太医院，查药房的出药记录就能找到人！',
          pinyin: 'Rúguǒ láizì Tàiyīyuàn, chá yàofáng de chūyào jìlù jiù néng zhǎodào rén!',
          vi: 'Nếu xuất từ Thái Y Viện, tra sổ xuất dược của dược phòng nhất định sẽ tìm ra người!',
          bubbleAnchor: { left: 8, top: 74, maxWidth: 31, tail: 'right' },
        },
      ],
    },
    {
      page: 4,
      sceneKey: 'hoi9-canh-4',
      title: 'Cảnh 4 · Bóng Đen Ngoài Song Mưa (看见 vs 没有看见)',
      image: '/assets/hoi9/canh-4.jpg',
      frameStyle: '4 khung kịch tính tương phản sáng tối: Thanh Loan giật mình chỉ ra cửa sổ mưa, hồi tưởng bóng áo đen cầm ô đen ngoài cổng, Lý Triêu Tu mở cửa không nhìn thấy ai, Bùi Chiêu Ly khép quạt cảnh giác',
      narration:
        'Bỗng nhiên Thẩm Thanh Loan há hốc miệng chỉ ra khung cửa sổ lấm tấm mưa: vừa nãy nàng rõ ràng đã nhìn thấy (看见) một bóng người áo đen che ô sẫm đứng rình ngoài cổng Dược Phòng! Lý Triêu Tu lập tức đẩy song cửa nhìn ra con hẻm mưa nhưng hoàn toàn không nhìn thấy (没有看见) bóng dáng nào nữa.',
      vocabFocus: ['看见', '看', '下雨'],
      panels: [
        {
          panelId: '9-4-1',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Giật mình chỉ vội ra khung cửa sổ gỗ lấm tấm mưa rơi',
          hanzi: '呀！我刚才看见一个人在门口偷看！',
          pinyin: 'Ya! Wǒ gāngcái kànjiàn yí ge rén zài ménkǒu tōukàn!',
          vi: 'Á! Vừa nãy muội nhìn thấy có một người đứng rình ở ngoài cổng!',
          bubbleAnchor: { left: 6, top: 9, maxWidth: 19, tail: 'right' },
        },
        {
          panelId: '9-4-2',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Hồi tưởng bóng dáng áo đen cầm ô sẫm thoáng qua màn mưa mù',
          hanzi: '他穿着黑衣服，打着黑伞，一转眼就不见了！',
          pinyin: 'Tā chuānzhe hēi yīfu, dǎzhe hēi sǎn, yì zhuǎnyǎn jiù bújiàn le!',
          vi: 'Hắn mặc áo đen, che ô đen, chớp mắt một cái đã biến mất!',
          bubbleAnchor: { left: 52, top: 10, maxWidth: 23, tail: 'right' },
        },
        {
          panelId: '9-4-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Đẩy mở cửa sổ nhìn dọc con hẻm mưa vắng tanh · Cau mày suy tư',
          hanzi: '我往外面看了，但是我没有看见那个人！',
          pinyin: 'Wǒ wǎng wàimiàn kàn le, dànshì wǒ méiyǒu kànjiàn nàge rén!',
          vi: 'Ta đã nhìn ra ngoài rồi, nhưng ta không nhìn thấy người kia!',
          bubbleAnchor: { left: 6, top: 54, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '9-4-4',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Ánh mắt sắc lạnh khép quạt bên ngọn đèn y quán',
          hanzi: '说明有人在暗中盯着我们，查记录必须抓紧时间！',
          pinyin: 'Shuōmíng yǒurén zài ànzhōng dīngzhe wǒmen, chá jìlù bìxū zhuājǐn shíjiān!',
          vi: 'Chứng tỏ có kẻ đang ngầm theo dõi chúng ta, tra sổ sách phải tranh thủ thời gian!',
          bubbleAnchor: { left: 74, top: 53, maxWidth: 20, tail: 'left' },
        },
      ],
    },
    {
      page: 5,
      sceneKey: 'hoi9-canh-5',
      title: 'Cảnh 5 · Mưa Tạnh Cầu Vồng (现在) & Trao Tờ Nhật Ký Xuất Dược',
      image: '/assets/hoi9/canh-5.jpg',
      frameStyle: '3 khung nắng sau mưa mới vẽ: Diệp Thanh Dao trao bình thuốc giải & tờ ghi chép xuất dược dưới hiên giọt mưa, Ngụy Hồng Linh chỉ rõ dòng ngày tháng, Lý Triêu Tu & Thanh Loan phấn khởi dưới cầu vồng',
      narration:
        'May thay, cơn mưa thu nhanh chóng tạnh hẳn, cầu vồng bảy sắc hiện lên trên nền trời xanh trong. Diệp Thanh Dao trao cho Lý Triêu Tu một lọ thuốc giải bằng sứ thanh từ kèm tờ ghi chép xuất dược, còn Ngụy Hồng Linh dặn dò hãy nhờ Lâm lão tiên sinh đối chiếu kỹ ngày tháng trên tờ giấy!',
      vocabFocus: ['现在', '天气', '太……了'],
      panels: [
        {
          panelId: '9-5-1',
          speaker: 'Diệp Thanh Dao',
          pose: 'Dưới mái hiên lấp lánh giọt mưa · Hai tay trao lọ sứ thuốc giải & tờ nhật ký',
          hanzi: '这瓶解药和出药记录请收好，对你们很有用！',
          pinyin: 'Zhè píng jiěyào hé chūyào jìlù qǐng shōuhǎo, duì nǐmen hěn yǒuyòng!',
          vi: 'Lọ thuốc giải và tờ ghi chép xuất dược này xin giữ kỹ, rất hữu ích cho các vị!',
          bubbleAnchor: { left: 30, top: 9, maxWidth: 19, tail: 'left' },
        },
        {
          panelId: '9-5-2',
          speaker: 'Ngụy Hồng Linh',
          pose: 'Chỉ tay lên dòng ngày tháng trên tờ ghi chép bên cửa sổ hửng nắng',
          hanzi: '记录上写着具体日期，去找林老先生核对一下吧！',
          pinyin: 'Jìlù shàng xiězhe jùtǐ rìqī, qù zhǎo Lín lǎoxiānsheng héduì yíxià ba!',
          vi: 'Trên ghi chép có ghi rõ ngày tháng cụ thể, hãy tới nhờ Lâm lão tiên sinh đối chiếu xem!',
          bubbleAnchor: { left: 52, top: 9, maxWidth: 22, tail: 'right' },
        },
        {
          panelId: '9-5-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Giơ cao tờ ghi chép xuất dược dưới mái hiên hướng về cầu vồng',
          hanzi: '现在雨停了，天气变暖和了！我们马上去找林老！',
          pinyin: 'Xiànzài yǔ tíng le, tiānqì biàn nuǎnhuo le! Wǒmen mǎshàng qù zhǎo Lín lǎo!',
          vi: 'Bây giờ mưa tạnh rồi, thời tiết ấm lên rồi! Chúng ta đi tìm Lâm lão ngay!',
          bubbleAnchor: { left: 7, top: 54, maxWidth: 28, tail: 'right' },
        },
        {
          panelId: '9-5-4',
          speaker: 'Thẩm Thanh Loan',
          pose: 'Ngước nhìn cầu vồng rực rỡ cười rạng ngời',
          hanzi: '雨后的彩虹太漂亮了！',
          pinyin: 'Yǔhòu de cǎihóng tài piàoliang le!',
          vi: 'Cầu vồng sau cơn mưa đẹp quá đi mất!',
          bubbleAnchor: { left: 28, top: 69, maxWidth: 24, tail: 'right' },
        },
      ],
    },
    {
      page: 6,
      sceneKey: 'hoi9-canh-6',
      title: 'Cảnh 6 · Từ Biệt Dược Phòng & Sải Bước Trên Phố Nắng Sang Hồi 10',
      image: '/assets/hoi9/canh-6.jpg',
      frameStyle: '3 khung sau mưa trong trẻo mới vẽ: Diệp Thanh Dao & Ngụy Hồng Linh vẫy tiễn dưới cổng Dược Phòng, Bùi Chiêu Ly chăm chú đọc tờ ghi chép, cả ba sải bước trên phiến đá loang nắng mở sang Hồi 10',
      narration:
        'Nắng thu trải vàng khắp con phố phiến đá ướt mưa. Diệp Thanh Dao và Ngụy Hồng Linh đứng dưới cổng gỗ hàng liễu vẫy tiễn, Bùi Chiêu Ly vừa đi vừa đọc kỹ từng con số ngày tháng trên tờ xuất dược — mở ra cuộc truy vết theo niên lịch và Dịch Trạm Trường An đầy gay cấn ở Hồi 10!',
      vocabFocus: ['医生', '医院', '现在', '天气'],
      panels: [
        {
          panelId: '9-6-1',
          speaker: 'Diệp Thanh Dao',
          pose: 'Đứng cạnh Ngụy lang y dưới cổng gỗ hàng liễu vẫy tiễn ân cần',
          hanzi: '路上小心！有新消息记得回药房告诉我们！',
          pinyin: 'Lùshang xiǎoxīn! Yǒu xīn xiāoxi jìde huí yàofáng gàosu wǒmen!',
          vi: 'Trên đường cẩn thận nhé! Có tin mới nhớ quay về dược phòng báo cho chúng ta!',
          bubbleAnchor: { left: 35, top: 9, maxWidth: 21, tail: 'left' },
        },
        {
          panelId: '9-6-2',
          speaker: 'Bùi Chiêu Ly',
          pose: 'Mở tờ giấy ghi chép đọc chăm chú dọc bức tường đá sau mưa',
          hanzi: '这张出药记录上的年月日期，藏着关键线索！',
          pinyin: 'Zhè zhāng chūyào jìlù shàng de niányuè rìqī, cángzhe guānjiàn xiànsuǒ!',
          vi: 'Ngày tháng năm trên tờ ghi chép xuất dược này ẩn giấu manh mối then chốt!',
          bubbleAnchor: { left: 59, top: 9, maxWidth: 18, tail: 'right' },
        },
        {
          panelId: '9-6-3',
          speaker: 'Lý Triêu Tu',
          pose: 'Sải bước hiên ngang cùng hai hồng nhan trên đại lộ Trường An nắng sáng',
          hanzi: '现在天气真好！走吧，去第十回核对日期！',
          pinyin: 'Xiànzài tiānqì zhēn hǎo! Zǒu ba, qù dì shí huí héduì rìqī!',
          vi: 'Bây giờ thời tiết đẹp thật! Đi thôi, sang Hồi 10 đối chiếu ngày tháng!',
          bubbleAnchor: { left: 23, top: 54, maxWidth: 32, tail: 'right' },
        },
      ],
    },
  ],

  challenge: {
    prompt:
      'Tại Cảnh 4 trong Dược Phòng, Thẩm Thanh Loan nói đã nhìn thấy người áo đen, còn Lý Triêu Tu muốn đáp “Ta không nhìn thấy người kia”. Chọn câu phủ định chuẩn HSK 1:',
    options: [
      '我没有看见那个人。',
      '我不看见那个人。',
      '我不是看见那个人。',
    ],
    correctIndex: 0,
    hints: [
      'Gợi ý 1: 看见 là động từ kèm bổ ngữ kết quả (nhìn thấy sự việc đã xảy ra), nên khi phủ định luôn dùng 没有.',
      'Gợi ý 2: Tuyệt đối tránh ghép 不看见 hay 不是看见 trong khẩu ngữ HSK 1.',
    ],
    successLine:
      'Xuất sắc hoàn thành Hồi 9/12 (114/150 từ HSK 1)! Cầm tờ ghi chép xuất dược tiến thẳng sang Hồi 10 tra niên lịch & Dịch Trạm Trường An (+15 Danh vọng).',
  },
};

export function getHoi9DialogueList(): Hoi1StoryPanel[] {
  return HSK1_HOI9_EXTENDED.storyPages.flatMap((page) => page.panels);
}
