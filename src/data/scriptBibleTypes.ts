export type ScriptHskLevel = 2 | 3 | 4 | 5 | 6;

export interface ScriptSceneBeat {
  sceneNumber: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  cast: string[];
  artDirection: string;
  beat: string;
  dialogue: {
    speaker: string;
    hanzi: string;
    pinyin: string;
    vi: string;
  };
}

export interface ScriptEpisodeBible {
  id: string;
  hskLevel: ScriptHskLevel;
  hoiNumber: number; // 1..12
  volume: 'upper' | 'lower'; // Quyển Thượng (1–6) | Quyển Hạ (7–12)
  title: string;
  chineseTitle: string;
  setting: string;
  artStatus: 'drawn_full' | 'drawn_partial' | 'script_ready';
  artStatusNote: string;
  grammarFocus: string;
  grammarFormula: string;
  keyVocab: string[];
  featuredCast: string[];
  synopsis: string;
  cliffhanger: string;
  scenes: [
    ScriptSceneBeat,
    ScriptSceneBeat,
    ScriptSceneBeat,
    ScriptSceneBeat,
    ScriptSceneBeat,
    ScriptSceneBeat,
  ];
}

export interface ScriptArcMeta {
  hskLevel: ScriptHskLevel;
  arcTitle: string;
  chineseArcTitle: string;
  protagonistRank: string;
  targetVocabCount: string;
  borderPalette: string;
  overview: string;
  mainAntagonists: string;
  keyRelicArc: string;
}

export const SCRIPT_ARC_META: Record<ScriptHskLevel, ScriptArcMeta> = {
  2: {
    hskLevel: 2,
    arcTitle: 'Thiên 2: Phủ Doãn Kỳ Án',
    chineseArcTitle: '第二篇 · 府尹奇案',
    protagonistRank: 'Thất phẩm Phán quan → Ngũ phẩm Khâm sai',
    targetVocabCount: '150 từ HSK 2 mới · 12 Hồi × 6 Cảnh (72 cảnh)',
    borderPalette: 'Viền ngọc lục bảo & hoàng kim',
    overview:
      'Vừa thăng Thất phẩm Phán quan, Lý Triêu Tu nhận Mật Chiếu điều tra vụ rút ruột ngân khố Trường An. Từ dấu ấn chu sa hoa sen, lỗ hổng 3 tiếng đồng hồ của Tào Thư Lại (Tào Mạnh Linh) tại Tây Thị, bàn cân bạc pha chì ở Bình Chuẩn Thự đến kỳ độc cung đình tại Y quán Thủy Tạ và đêm tuyết phục kích — mọi manh mối quy về đường dây tuồn bạc ra biên ải phía Tây.',
    mainAntagonists: 'Hồ Hồng Nhung (nhân vật đối trọng giật dây) · Mắt xích nội gián Tào Mạnh Linh & thương nhân giả mạo Bình Chuẩn Thự',
    keyRelicArc: 'Ấn Triện Chu Sa Hoa Sen + Lệnh Bài Bát Giác Bình Chuẩn Thự + Bột Kỳ Độc khớp vết ố trên nửa mảnh Ngọc Bội Mây Rồng',
  },
  3: {
    hskLevel: 3,
    arcTitle: 'Thiên 3: Khâm Sai Tây Hành',
    chineseArcTitle: '第三篇 · 钦差西行',
    protagonistRank: 'Ngũ phẩm Khâm sai → Tam phẩm Thượng thư',
    targetVocabCount: '300 từ HSK 3 mới · 12 Hồi × 6 Cảnh (72 cảnh)',
    borderPalette: 'Viền lưu ly thanh lam & kim sa Tây Vực',
    overview:
      'Mang kim bài Ngũ phẩm Khâm sai, Lý Triêu Tu dẫn đoàn điều tra rời cổng Tây Trường An tiến dọc tuyến thương lộ Hàm Cốc Quan — Lũng Hữu — Lương Châu — Đôn Hoàng Ngọc Môn Quan. Giữa bão cát, trạm dịch bị đốt sổ, đội lạc đà chở bạc giả và vòng vây phục kích biên ải, nữ tướng Mộ Dung Sương kề vai sát cánh cùng Bùi Chiêu Ly, Tô Minh Nguyệt, Diệp Thanh Dao và Thẩm Thanh Loan bóc trần mạng lưới binh lương lậu thông thương ngoại bang.',
    mainAntagonists: 'Hồ Hồng Nhung (ẩn thân chủ thương đoàn Tây Vực) · Tiết độ phó sứ tham ô biên ải & gián điệp sa mạc',
    keyRelicArc: 'Hổ Phù Biên Phòng Mộ Dung Gia + Bản Đồ Đường Hầm Sa Mạc + Mật Khế Thương Lộ có đóng ấn Hoàng thất',
  },
  4: {
    hskLevel: 4,
    arcTitle: 'Thiên 4: Triều Đường Phong Vân',
    chineseArcTitle: '第四篇 · 朝堂风云',
    protagonistRank: 'Tam phẩm Thượng thư → Nhất phẩm Nhiếp chính',
    targetVocabCount: '600 từ HSK 4 mới · 12 Hồi × 6 Cảnh (72 cảnh)',
    borderPalette: 'Viền chu sa hoàng cung & mặc ngọc Đại Minh Cung',
    overview:
      'Khải hoàn về Đại Minh Cung với phẩm hàm Tam phẩm Thượng thư, Lý Triêu Tu bước vào tâm bão triều chính và ngoại giao khi sứ bộ ngoại bang tiến kinh dự Quốc yến. Bùi Chiêu Ly giải mã mật thư ngoại giao, Diệp Thanh Dao và lang y Ngụy Hồng Linh phá kỳ độc trong ngự tửu, Tô Minh Nguyệt cùng Trình Vân Lăng chặn đòn thao túng tiền tệ Hộ Bộ, còn lão quan Lâm Văn Tuân trao lại nửa mảnh Ngọc Bội Mây Rồng thứ hai — chính thức vén màn huyết thống Tứ Hoàng tử trước đêm binh biến Điện Hàm Nguyên.',
    mainAntagonists: 'Quyền thần Tể tướng phe cánh ngầm · Phó sứ ngoại bang mượn quốc yến gây biến · Hồ Hồng Nhung tung đòn tất sát cuối',
    keyRelicArc: 'Ghép trọn HAI NỬA NGỌC BỘI MÂY RỒNG + Di Chiếu Cố Hoàng Hậu + Mật Thư Sứ Bộ Ngoại Bang',
  },
  5: {
    hskLevel: 5,
    arcTitle: 'Thiên 5: Cửu Ngũ Chí Tôn',
    chineseArcTitle: '第五篇 · 九五至尊',
    protagonistRank: 'Nhất phẩm Nhiếp chính → Hoàng đế Đại Đường',
    targetVocabCount: '1.300 từ HSK 5 · Thành ngữ 4 chữ · 12 Hồi × 6 Cảnh (72 cảnh)',
    borderPalette: 'Viền hoàng kim long vân & son thắm Điện Hàm Nguyên',
    overview:
      'Đêm trước đại lễ thừa kế, dư đảng quyền thần bất ngờ phát động binh biến tại Điện Hàm Nguyên, phong tỏa các cổng Hoàng thành và tung giả chiếu chia rẽ triều thần. Giữa thế ngàn cân treo sợi tóc, Lý Triêu Tu công khai trọn vẹn huyết thống Tứ Hoàng tử cùng song ngọc hợp bích. Mộ Dung Sương dẫn kỵ binh hộ giá phá vòng vây, Bùi Chiêu Ly luận chiến áp đảo triều đường bằng điển cố và thành ngữ sắc bén, Tô Minh Nguyệt ổn định lương thảo — ngân khố, Diệp Thanh Dao cứu chữa Thái thượng hoàng và binh sĩ, Thẩm Thanh Loan giữ trọn ấn tín — đưa Lý Triêu Tu đăng cơ Cửu Ngũ Chí Tôn và sắc phong Hoàng hậu Bùi Chiêu Ly.',
    mainAntagonists: 'Dư đảng quyền thần tạo phản (Võ tướng phản đồ & phe Tông thất bảo thủ) · Gián điệp tung tin giả gây loạn kinh thành',
    keyRelicArc: 'Ngọc Bội Mây Rồng Hợp Bích + Truyền Quốc Ngọc Tỷ + Kim Sách Sắc Phong Hoàng Hậu & Công Thần',
  },
  6: {
    hskLevel: 6,
    arcTitle: 'Thiên 6: Thịnh Thế Trường An',
    chineseArcTitle: '第六篇 · 盛世长安',
    protagonistRank: 'Thiên tử Đại Đường (Khai Nguyên Thịnh Thế)',
    targetVocabCount: '2.500+ từ HSK 6 · Văn ngôn – Hiện đại & Quốc sự · 12 Hồi × 6 Cảnh (72 cảnh)',
    borderPalette: 'Viền bạch ngọc – lưu ly – vàng ròng Vạn Quốc Lai Triều',
    overview:
      'Kỷ nguyên Thịnh Thế Trường An rực rỡ mở ra trên Con đường Tơ lụa. Hoàng đế Lý Triêu Tu cùng Hoàng hậu Bùi Chiêu Ly, Quốc sư thương lộ Tô Minh Nguyệt, Đại tướng biên phòng Mộ Dung Sương, Ngự y viện trưởng Diệp Thanh Dao, Nội các chưởng ấn Thẩm Thanh Loan và toàn bộ dàn hiền thần (Ngụy Đồng Trọng, Trình Vân Lăng, Tào Mạnh Linh, Lâm Văn Tuân...) thực thi cải cách giáo dục — thủy lợi — y tế — thương mại, hóa giải khủng hoảng biên giới và thiên tai, tiếp đón vạn quốc sứ thần dự Đại hội Con đường Tơ lụa, khép lại bản trường ca Trường An Phong Hoa Lục rạng rỡ thiên cổ.',
    mainAntagonists: 'Thử thách trị quốc thời bình: Thiên tai hạn hán vùng Quan Trung · Tranh chấp thuế quan đa quốc gia · Bảo thủ triều chính cản trở cải cách',
    keyRelicArc: 'Hiệp Ước Hòa Bình Vạn Quốc Con Đường Tơ Lụa + Bộ Đại Đường Khai Nguyên Điển + Tượng Đài Hữu Nghị Trường An',
  },
};

export function formatScriptLevelToMarkdown(
  level: ScriptHskLevel,
  episodes: ScriptEpisodeBible[]
): string {
  const meta = SCRIPT_ARC_META[level];
  const lines: string[] = [
    `# TRƯỜNG AN PHONG HOA LỤC — KỊCH BẢN ${meta.arcTitle.toUpperCase()} (HSK ${level})`,
    '',
    `- **Tên chữ Hán:** ${meta.chineseArcTitle}`,
    `- **Phẩm hàm Lý Triêu Tu:** ${meta.protagonistRank}`,
    `- **Quy mô chuẩn:** ${meta.targetVocabCount}`,
    `- **Phong cách khung tranh:** ${meta.borderPalette}`,
    `- **Đối trọng chính:** ${meta.mainAntagonists}`,
    `- **Mạch vật tín:** ${meta.keyRelicArc}`,
    '',
    `> ${meta.overview}`,
    '',
    '---',
    '',
  ];

  for (const ep of episodes) {
    const volLabel = ep.volume === 'upper' ? 'Quyển Thượng' : 'Quyển Hạ';
    lines.push(`## Hồi ${ep.hoiNumber}/12 (${volLabel}): ${ep.title} (${ep.chineseTitle})`);
    lines.push(`- **Bối cảnh:** ${ep.setting}`);
    lines.push(`- **Ngữ pháp trọng tâm:** ${ep.grammarFocus} — \`${ep.grammarFormula}\``);
    lines.push(`- **Từ vựng trọng tâm:** ${ep.keyVocab.join(' · ')}`);
    lines.push(`- **Nhân vật góp mặt:** ${ep.featuredCast.join(', ')}`);
    lines.push(`- **Tóm tắt hồi:** ${ep.synopsis}`);
    lines.push('');

    for (const sc of ep.scenes) {
      lines.push(`### Cảnh ${sc.sceneNumber}/6: ${sc.title}`);
      lines.push(`- **Nhân vật trong khung:** ${sc.cast.join(', ')}`);
      lines.push(`- **Đạo diễn hình ảnh & bố cục:** ${sc.artDirection}`);
      lines.push(`- **Diễn biến:** ${sc.beat}`);
      lines.push(
        `- **Thoại đinh (${sc.dialogue.speaker}):** ${sc.dialogue.hanzi} *(${sc.dialogue.pinyin})* — "${sc.dialogue.vi}"`
      );
      lines.push('');
    }

    lines.push(`> **Móc nối sang hồi sau:** ${ep.cliffhanger}`);
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  return lines.join('\n');
}
