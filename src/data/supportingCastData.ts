// Fixed 12-Character Supporting Cast Roster for "Trường An Phong Hoa Lục" (HSK 1 – HSK 6)
// Organized into 4 distinct Tang Dynasty narrative lines with local custom watercolor portraits,
// HSK 1-2 vs HSK 3-6 progression roles, chapter highlights, and profession-linked Mandarin sample lines.

export type SupportingGroupId = 'youth' | 'elders' | 'social' | 'specialists';

export interface SupportingGroupMeta {
  id: SupportingGroupId;
  label: string;
  shortLabel: string;
  subtitle: string;
  hanziLabel: string;
}

export interface SupportingCharacter {
  id: string;
  name: string;
  hanzi: string;
  pinyin: string;
  gender: 'Nam' | 'Nữ';
  age: number;
  groupId: SupportingGroupId;
  title: string;
  summary: string;
  appearanceNote?: string;
  hsk12Role: string;
  hsk36Role: string;
  portraitUrl: string;
  featuredEpisodeIds: number[];
  chapterBadge: string;
  sampleLine: {
    hanzi: string;
    pinyin: string;
    vi: string;
  };
}

export const SUPPORTING_CAST_OVERVIEW = {
  title: 'Nhân Vật & Gia Phả Tuyến Phụ Trường An',
  subtitle: '12 gương mặt đồng hành xuyên suốt 6 Thiên từ HSK 1 nhập môn đến HSK 6 chuyên sâu',
  body: 'Giữa phồn hoa Trường An nơi chuông canh ba ngân vang qua phố chợ Tây Thị và án thư phủ nha, hành trình của Lý Triêu Tu không chỉ có Ngũ Mỹ Nhân mà còn có cả một bức tranh nhân sinh sống động: từ thư đồng hiếu kỳ và tì nữ lanh lợi nơi thư phòng, bậc lão quan trí sĩ cùng lão phu nhân am tường gia phong, đến quan thượng cấp uy nghiêm, chị đại chưởng quỹ phố thị và năm vai chuyên môn cốt cán (thủ thư giữ khóa kho lưu trữ, thư lại kho bạc Tào Mạnh Linh sắc sảo, tiểu nhị cao lớn vạm vỡ nơi trà quán, lang y giám định dược tính và nữ đối trọng thâm trầm). Ở HSK 1–2, họ dẫn dắt người học làm quen lễ nghi xưng hô, đồ vật, thời gian và giao tiếp đời thường; tiến lên HSK 3–6, chính những gương mặt này mở ra mạch công vụ triều đường, điển cố xưa, điều tra chứng từ và những màn đấu trí sắc bén.',
};

export const SUPPORTING_GROUPS: SupportingGroupMeta[] = [
  {
    id: 'youth',
    label: 'Thư Đồng & Tì Nữ',
    shortLabel: 'Thư Đồng & Tì Nữ',
    subtitle: 'Tuyến thiếu niên – nhi đồng linh hoạt nơi thư phòng & ngõ chợ',
    hanziLabel: '书童侍女',
  },
  {
    id: 'elders',
    label: 'Trưởng Bối & Lão Quan',
    shortLabel: 'Trưởng Bối',
    subtitle: 'Bậc tiền bối mực thước giữ điển cố triều Đường & nếp nhà cổ phong',
    hanziLabel: '长辈耆宿',
  },
  {
    id: 'social',
    label: 'Đồng Nghiệp & Phố Thị',
    shortLabel: 'Phủ Nha & Phố Thị',
    subtitle: 'Quan thượng cấp nơi công đường & chưởng quỹ nắm mạch tin Tây Thị',
    hanziLabel: '同僚坊市',
  },
  {
    id: 'specialists',
    label: 'Chuyên Môn & Đối Trọng',
    shortLabel: 'Chuyên Môn & Đối Trọng',
    subtitle: '5 vai nòng cốt xuyên suốt HSK 1–6: kho hồ sơ, thư lại ngân khố, trà lâu, y quán & đối đầu',
    hanziLabel: '专职对弈',
  },
];

export const SUPPORTING_CHARACTERS: SupportingCharacter[] = [
  // 1. Nhóm Thư Đồng & Tì Nữ
  {
    id: 'lam_an_nhuoc',
    name: 'Lâm An Nhược',
    hanzi: '林安若',
    pinyin: 'Lín Ānruò',
    gender: 'Nữ',
    age: 15,
    groupId: 'youth',
    title: 'Thư lại tập sự / Tì nữ thân cận',
    summary:
      'Chững chạc, tinh mắt đối chiếu sổ mục, chứng từ, pha trà hầu bút và cẩn trọng ghi chép từng manh mối nhỏ.',
    hsk12Role:
      'Luyện mẫu câu chỉ vật, sở hữu (的), ngày tháng, sổ sách và trình tự công việc hằng ngày (先…再…).',
    hsk36Role:
      'Hỗ trợ kiểm tra sai lệch chứng từ công văn, đối chiếu sổ thuế – hồ sơ lưu trữ và tổng hợp báo cáo.',
    portraitUrl: '/assets/aistudio/L_m_An_Nh__c_12c667ab.webp',
    featuredEpisodeIds: [2, 4, 5, 6],
    chapterBadge: 'Hồi 2, 4, 5, 6 · Thư phòng & Sổ mục',
    sampleLine: {
      hanzi: '公子，今天的公文和茶我都准备好了。',
      pinyin: 'Gōngzǐ, jīntiān de gōngwén hé chá wǒ dōu zhǔnbèi hǎo le.',
      vi: 'Công tử, công văn hôm nay và trà ta đều đã chuẩn bị xong cả rồi.',
    },
  },
  {
    id: 'lam_tu_anh',
    name: 'Lâm Tú Anh',
    hanzi: '林秀英',
    pinyin: 'Lín Xiùyīng',
    gender: 'Nữ',
    age: 9,
    groupId: 'youth',
    title: 'Tì nữ lanh lợi / Người đưa tin',
    summary:
      'Nhanh nhẹn, hoạt bát, thoăn thoắt chạy tin giữa các dãy phòng, quán xá, ngõ chợ và nắm bắt tin tức vặt khắp Trường An.',
    hsk12Role:
      'Gắn với phương hướng, di chuyển (去 / 来 / 在), báo tin ngắn gọn và hội thoại mở đầu sinh động ở Hồi 7 (HSK 2).',
    hsk36Role:
      'Đầu mối truyền mật tín tốc hành giữa phủ nha và Tây Thị, kể lại lời đồn phố phường theo trình tự thời gian.',
    portraitUrl: '/assets/aistudio/L_m_T__Anh_6afce00b.webp',
    featuredEpisodeIds: [5, 7, 11, 13],
    chapterBadge: 'Hồi 7 (Mở đầu HSK 2) · Hồi 5, 11',
    sampleLine: {
      hanzi: '我刚从西市回来，听说茶馆里有新消息！',
      pinyin: 'Wǒ gāng cóng Xīshì huílái, tīngshuō cháguǎn lǐ yǒu xīn xiāoxi!',
      vi: 'Muội vừa từ Tây Thị về, nghe nói trong trà quán có tin mới đấy!',
    },
  },
  {
    id: 'lam_tuan_minh',
    name: 'Lâm Tuấn Minh',
    hanzi: '林俊明',
    pinyin: 'Lín Jùnmíng',
    gender: 'Nam',
    age: 7,
    groupId: 'youth',
    title: 'Thư đồng hiếu kỳ',
    summary:
      'Hay tò mò đồ vật, số lượng, trò đố chữ; thường đặt những câu hỏi ngắn gọn ngây thơ nhưng vô tình chạm đúng điểm mấu chốt.',
    hsk12Role:
      'Luyện câu hỏi nghi vấn (什么 / 几 / 多少 / 谁的), đếm số lượng vật phẩm và gọi tên đồ dùng thư phòng.',
    hsk36Role:
      'Gợi ra các câu đố chiết tự, chi tiết bị người lớn bỏ qua giúp Lý Triêu Tu nhận ra lỗ hổng trong vụ án.',
    portraitUrl: '/assets/aistudio/L_m_Tu_n_Minh_e90d72b3.webp',
    featuredEpisodeIds: [1, 3, 4],
    chapterBadge: 'Hồi 1, 3, 4 · Câu đố & Số lượng',
    sampleLine: {
      hanzi: '哥哥，桌子上有几块玉佩？这是谁的？',
      pinyin: 'Gēge, zhuōzi shàng yǒu jǐ kuài yùpèi? Zhè shì shéi de?',
      vi: 'Ca ca, trên bàn có mấy miếng ngọc bội thế? Cái này là của ai vậy?',
    },
  },

  // 2. Nhóm Trưởng Bối & Lão Quan
  {
    id: 'lam_van_tuan',
    name: 'Lâm Văn Tuân',
    hanzi: '林文遵',
    pinyin: 'Lín Wénzūn',
    gender: 'Nam',
    age: 70,
    groupId: 'elders',
    title: 'Lão quan trí sĩ / Lão tiền bối am hiểu điển cố',
    summary:
      'Điềm đạm, mực thước, am tường quy chế triều Đường, niên lịch, phẩm trật, luật lệ và các điển tích cổ xưa.',
    hsk12Role:
      'Giới thiệu kính ngữ cơ bản, mốc năm – tháng – ngày (年月日), phẩm trật quan trường và lễ nghi chào hỏi bậc tiền bối.',
    hsk36Role:
      'Giải mã thành ngữ, điển cố lịch sử, quy chế phẩm cấp Đại Đường và đưa ra cố vấn chiến lược trước các kỳ án.',
    portraitUrl: '/assets/aistudio/L_m_V_n_Tu_n_eb50b214.webp',
    featuredEpisodeIds: [4, 8, 12, 16, 18],
    chapterBadge: 'Hồi 4, 8, 12 & HSK 3–6 · Điển cố',
    sampleLine: {
      hanzi: '凡事讲规矩，先查旧历，再论是非。',
      pinyin: 'Fánshì jiǎng guīju, xiān chá jiùlì, zài lùn shìfēi.',
      vi: 'Mọi việc đều phải giữ quy củ: tra kỹ niên lịch cũ trước rồi mới luận đúng sai.',
    },
  },
  {
    id: 'trinh_minh_ha',
    name: 'Trình Minh Hà',
    hanzi: '程明霞',
    pinyin: 'Chéng Míngxiá',
    gender: 'Nữ',
    age: 66,
    groupId: 'elders',
    title: 'Lão phu nhân / Trưởng bối am tường nếp nhà',
    summary:
      'Hiền hậu, tinh tế, gắn liền với nếp sinh hoạt gia đình, y phục, ẩm thực, lễ nghi tiếp khách và những lời khuyên điềm tĩnh.',
    hsk12Role:
      'Luyện từ vựng người thân gia đình, mời trà – dùng bữa, thời tiết – y phục và phép ứng xử ấm áp chốn nội đình.',
    hsk36Role:
      'Nhận diện dấu tích gia tộc qua hoa văn lụa, lễ tiết thế gia và hóa giải xung đột gia đình bằng lời khuyên thấu tình.',
    portraitUrl: '/assets/aistudio/Tr_nh_Minh_H__eba29b54.webp',
    featuredEpisodeIds: [3, 8, 10, 15],
    chapterBadge: 'Hồi 3, 8, 10 · Gia phong & Lễ nghi',
    sampleLine: {
      hanzi: '天气冷了，先喝一杯热茶，慢慢说吧。',
      pinyin: 'Tiānqì lěng le, xiān hē yī bēi rè chá, mànmàn shuō ba.',
      vi: 'Trời trở lạnh rồi, uống trước một chén trà nóng rồi thong thả kể nhé.',
    },
  },

  // 3. Nhóm Đồng Nghiệp / Xã Hội
  {
    id: 'nguy_dong_trong',
    name: 'Ngụy Đồng Trọng',
    hanzi: '魏同仲',
    pinyin: 'Wèi Tóngzhòng',
    gender: 'Nam',
    age: 46,
    groupId: 'social',
    title: 'Quan thượng cấp / Tán sự',
    summary:
      'Uy nghiêm, quyết đoán, trực tiếp giao công vụ, kiểm tra tiến độ hồ sơ và đặt ra các thử thách thăng phẩm tại phủ nha.',
    hsk12Role:
      'Giao nhiệm vụ rõ ràng (什么时候 / 去哪儿 / 做什么), kiểm tra câu khẳng định – phủ định trong các bài khảo hạch.',
    hsk36Role:
      'Chủ trì phiên nghị sự công đường, yêu cầu lập luận chặt chẽ (因为…所以…, 不仅…而且…) và quyết định thăng trật.',
    portraitUrl: '/assets/aistudio/Ng_y___ng_Tr_ng_2944d913.webp',
    featuredEpisodeIds: [2, 6, 12, 14, 18],
    chapterBadge: 'Hồi 2, 6, 12 & Công đường HSK 2',
    sampleLine: {
      hanzi: '这份卷宗明天上午必须查清楚，能办到吗？',
      pinyin: 'Zhè fèn juànzōng míngtiān shàngwǔ bìxū chá qīngchu, néng bàndào ma?',
      vi: 'Tập hồ sơ này sáng mai nhất định phải tra rõ, ngươi làm được không?',
    },
  },
  {
    id: 'trinh_van_lang',
    name: 'Trình Vân Lăng',
    hanzi: '程云凌',
    pinyin: 'Chéng Yúnlíng',
    gender: 'Nữ',
    age: 46,
    groupId: 'social',
    title: 'Chị đại phố thị / Chưởng quỹ',
    summary:
      'Bản lĩnh, sắc sảo, trọng nghĩa khí; nắm tin tức ngầm và mạng lưới quan hệ rộng khắp nơi tửu điếm, quán trọ và phố chợ Trường An.',
    hsk12Role:
      'Luyện giao tiếp mua bán, hỏi giá cả (多少钱), hỏi đường phố chợ Tây Thị và cách nói thẳng thắn, tự nhiên.',
    hsk36Role:
      'Thương lượng điều kiện trao đổi tin tình báo, đọc vị thương khách Tây Vực và hỗ trợ gỡ nút thắt ngoài chốn quan trường.',
    portraitUrl: '/assets/aistudio/Tr_nh_V_n_L_ng_65ae3888.webp',
    featuredEpisodeIds: [5, 11, 14, 17],
    chapterBadge: 'Hồi 5, 11 & Phố chợ Tây Thị',
    sampleLine: {
      hanzi: '在西市做买卖，消息比银子更值钱。',
      pinyin: 'Zài Xīshì zuò mǎimai, xiāoxi bǐ yínzi gèng zhíqián.',
      vi: 'Làm ăn ở Tây Thị, tin tức còn đáng giá hơn cả bạc trắng đấy.',
    },
  },

  // 4. Nhóm Nhân Vật Phụ Chuyên Môn (HSK 1 – HSK 6)
  {
    id: 'trinh_nhat_linh',
    name: 'Trình Nhật Linh',
    hanzi: '程日灵',
    pinyin: 'Chéng Rìlíng',
    gender: 'Nam',
    age: 41,
    groupId: 'specialists',
    title: 'Thủ thư / Quản khố',
    summary:
      'Mẫn cán, điềm tĩnh, giữ sổ mục và chìa khóa kho lưu trữ hồ sơ phủ nha (tạo hình cổ trang thuần Đường, không đeo kính).',
    appearanceNote: 'Tạo hình cổ trang thuần Đường, áo xanh thư lại, không đeo kính.',
    hsk12Role:
      'Xuất hiện nổi bật ở Hồi 6: hướng dẫn vị trí kệ sách, lối rẽ kho lưu trữ (左 / 右 / 里面) và bàn giao sổ mục – chìa khóa.',
    hsk36Role:
      'Phát hiện hồ sơ bị đánh tráo, đối chiếu dấu triện chu sa và bảo vệ chứng cứ gốc trong các vụ án ngân khố.',
    portraitUrl: '/assets/aistudio/Tr_nh_Nh_t_Linh_624d7650.webp',
    featuredEpisodeIds: [5, 6, 14],
    chapterBadge: '★ Nổi bật Hồi 6 · Kho lưu trữ',
    sampleLine: {
      hanzi: '档案库的钥匙在我这里，请先登记再进去。',
      pinyin: "Dàng'ànkù de yàoshi zài wǒ zhèlǐ, qǐng xiān dēngjì zài jìnqù.",
      vi: 'Chìa khóa kho lưu trữ ở chỗ ta, xin hãy ghi sổ trước rồi mới vào.',
    },
  },
  {
    id: 'truong_phuong_ha',
    name: 'Trương Phương Hà',
    hanzi: '张芳河',
    pinyin: 'Zhāng Fānghé',
    gender: 'Nam',
    age: 38,
    groupId: 'specialists',
    title: 'Tiểu nhị / Người chạy bàn',
    summary:
      'Vóc dáng cao lớn, to béo, vạm vỡ; lanh lợi, tháo vát, luôn tươi cười thân thiện đón khách, bưng trà và nắm rõ chuyện phố phường.',
    appearanceNote: 'Vóc dáng cao lớn, to béo, vạm vỡ, nụ cười hào sảng nơi trà quán.',
    hsk12Role:
      'Xuất hiện nổi bật ở Hồi 7 (mở đầu HSK 2): gọi trà – gọi món, hỏi chỗ ngồi, trò chuyện nhịp sống hằng ngày nơi trà lâu.',
    hsk36Role:
      'Nhân chứng quan trọng nhớ mặt khách lạ ra vào trà lâu lúc canh khuya, cung cấp manh mối đời sống chân thực.',
    portraitUrl: '/assets/aistudio/Tr__ng_Ph__ng_H__b3598923.webp',
    featuredEpisodeIds: [7, 8, 13],
    chapterBadge: '★ Nổi bật Hồi 7 (Mở đầu HSK 2)',
    sampleLine: {
      hanzi: '客官里面请！刚沏好的热茶马上就来！',
      pinyin: 'Kèguān lǐmiàn qǐng! Gāng qī hǎo de rè chá mǎshàng jiù lái!',
      vi: 'Mời khách quan vào trong! Trà nóng mới pha sẽ bưng lên ngay đây!',
    },
  },
  {
    id: 'nguy_hong_linh',
    name: 'Ngụy Hồng Linh',
    hanzi: '魏红灵',
    pinyin: 'Wèi Hónglíng',
    gender: 'Nam',
    age: 40,
    groupId: 'specialists',
    title: 'Lang y / Thầy thuốc',
    summary:
      'Từ tâm, điềm tĩnh, am hiểu dược thảo, bắt mạch, thăm hỏi sức khỏe và giám định dược tính hay vết mực lạ (tạo hình cổ trang thuần Đường, không đeo kính).',
    appearanceNote: 'Tạo hình cổ trang thuần Đường, y bào trắng viền lam, không đeo kính.',
    hsk12Role:
      'Luyện mẫu câu hỏi thăm sức khỏe (身体怎么样 / 不舒服), uống thuốc – nghỉ ngơi và chăm sóc khi trở gió.',
    hsk36Role:
      'Giám định thành phần hương liệu, dược tính còn sót trên trâm ngọc hoặc vết mực giả trên mật chiếu ở các hồi chuyên sâu.',
    portraitUrl: '/assets/aistudio/Ng_y_H_ng_Linh_fcdb0da1.webp',
    featuredEpisodeIds: [9, 10, 15, 17],
    chapterBadge: 'Hồi 9, 10 & Y quán HSK 2–6',
    sampleLine: {
      hanzi: '别担心，这味草药很温和，按时休息就会好。',
      pinyin: 'Bié dānxīn, zhè wèi cǎoyào hěn wēnhé, ànshí xiūxi jiù huì hǎo.',
      vi: 'Đừng lo, vị thảo dược này rất ôn hòa, nghỉ ngơi đúng giờ sẽ khỏe lại thôi.',
    },
  },
  {
    id: 'ho_hong_nhung',
    name: 'Hồ Hồng Nhung',
    hanzi: '胡红绒',
    pinyin: 'Hú Hóngróng',
    gender: 'Nữ',
    age: 38,
    groupId: 'specialists',
    title: 'Nhân vật đối trọng',
    summary:
      'Sắc sảo, quyến rũ, thâm trầm và nhiều mưu kế; khơi mào sự đối đầu, gieo nghi vấn và tạo nên các màn đấu trí căng thẳng ở các hồi sau.',
    hsk12Role:
      'Xuất hiện ẩn hiện từ cuối HSK 1 (Hồi 11–12), đặt câu hỏi phản vấn lịch thiệp mà sắc bén để kiểm tra bản lĩnh.',
    hsk36Role:
      'Đối thủ đấu trí chính ở mạch HSK 2–6: cài bẫy ngôn từ, phản biện sắc sảo, buộc Lý Triêu Tu dùng lập luận cao cấp để phá giải.',
    portraitUrl: '/assets/aistudio/H__H_ng_Nhung_67622562.webp',
    featuredEpisodeIds: [11, 12, 16, 17, 18],
    chapterBadge: 'Hồi 11, 12 & Đấu trí HSK 2–6',
    sampleLine: {
      hanzi: '李录事，你看到的线索，未必就是真相。',
      pinyin: 'Lǐ lùshì, nǐ kàndào de xiànsuǒ, wèibì jiùshì zhēnxiàng.',
      vi: 'Lý Lục sự à, manh mối ngươi nhìn thấy chưa chắc đã là chân tướng đâu.',
    },
  },
  {
    id: 'tao_manh_linh',
    name: 'Tào Mạnh Linh',
    hanzi: '曹孟灵',
    pinyin: 'Cáo Mènglíng',
    gender: 'Nam',
    age: 32,
    groupId: 'specialists',
    title: 'Tào Thư Lại / Thư lại kho bạc & thẻ tre',
    summary:
      'Sắc sảo, lanh lợi, giỏi tính toán thẻ tre và sổ mục ngân khố nhưng đôi phần giảo hoạt, hay giấu bài (biến tên từ tên gốc Kiều Mạnh Linh sang họ Tào).',
    appearanceNote:
      'Áo xanh lam đậm cổ chéo viền hoa văn hồi văn Đường, búi tóc cao cài trâm gỗ ngang với hai lọn tóc mai thanh tú, tay cầm bút lông và thẻ tre đứng trước giá công văn bên khung cửa rèm trúc.',
    hsk12Role:
      'Xuất hiện nổi bật ở HSK 2 Hồi 2 (Thương Hội Tây Thị): đối chất giờ xuất bạc khả nghi (就 ↔ 才), trình thẻ tre kho bạc và để lộ lệnh bài Bình Chuẩn Thự.',
    hsk36Role:
      'Đầu mối sổ sách ngầm giữa kho bạc phủ nha và các thương hội Tây Thị; vừa là nhân chứng nắm nhiều bí mật sổ giả vừa là phép thử bản lĩnh thẩm vấn của Lý Triêu Tu.',
    portraitUrl: '/assets/aistudio/b74914fa-176c-4aea-9d6d-d8b7b84853b2_85331e15.webp',
    featuredEpisodeIds: [14, 15, 16],
    chapterBadge: '★ Nổi bật HSK 2 Hồi 2 · Tào Thư Lại',
    sampleLine: {
      hanzi: '回大人，银车早上七点就出发了，这竹简账目我都记着呢！',
      pinyin: 'Huí dàrén, yínchē zǎoshang qī diǎn jiù chūfā le, zhè zhújiǎn zhàngmù wǒ dōu jì zhe ne!',
      vi: 'Bẩm đại nhân, xe bạc sáng sớm 7 giờ đã xuất phát rồi, sổ thẻ tre này ta đều ghi rõ cả đấy!',
    },
  },
];

export function getSupportingGroupById(groupId: SupportingGroupId): SupportingGroupMeta {
  return SUPPORTING_GROUPS.find((g) => g.id === groupId) ?? SUPPORTING_GROUPS[0];
}

export function isCharacterFeaturedInEpisode(
  character: SupportingCharacter,
  episodeId: number
): boolean {
  return character.featuredEpisodeIds.includes(episodeId);
}

export function getCharactersForEpisode(episodeId: number): SupportingCharacter[] {
  return SUPPORTING_CHARACTERS.filter((ch) => ch.featuredEpisodeIds.includes(episodeId));
}

export function filterSupportingCharacters(options: {
  groupId: SupportingGroupId | 'all';
  onlyCurrentEpisode: boolean;
  activeEpisodeId: number;
}): SupportingCharacter[] {
  return SUPPORTING_CHARACTERS.filter((ch) => {
    if (options.groupId !== 'all' && ch.groupId !== options.groupId) return false;
    if (options.onlyCurrentEpisode && !ch.featuredEpisodeIds.includes(options.activeEpisodeId)) {
      return false;
    }
    return true;
  });
}
