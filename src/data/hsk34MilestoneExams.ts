import type { QuizQuestion } from './changanData';

/**
 * Khảo Hạch Tổng Hợp HSK 3 — Thiên 3: Khâm Sai Tây Hành (Hồi 25–36 · 300 từ HSK 3)
 * 6 câu hỏi Socratic theo đúng cấu trúc ngữ pháp trọng tâm HSK 3 gắn liền cốt truyện Tây Hành.
 */
export const HSK3_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'hsk3-q1',
    prompt:
      'Tại dịch trạm Lũng Hữu, Lý Triêu Tu dặn Mộ Dung Sương "hãy cất kỹ phong mật hàm này". Câu chữ 把 nào đúng chuẩn ngữ pháp HSK 3?',
    options: [
      '请把这封密函收。',
      '请把这封密函收好。',
      '请收好把这封密函。',
    ],
    correctIndex: 1,
    hintStep1:
      'Trong câu chữ 把 (A + 把 + B + Động từ + thành phần khác), động từ KHÔNG được đứng trơ trọi một mình ở cuối câu.',
    hintStep2:
      'Đặt bổ ngữ kết quả 好 ngay sau động từ 收 để diễn tả hành động "cất cho thật kỹ": 把这封密函收好.',
    explanation:
      'Chuẩn xác! Câu chữ 把 bắt buộc có bổ ngữ/trợ từ đi kèm sau động từ: "把这封密函收好" (cất kỹ phong mật hàm này).',
  },
  {
    id: 'hsk3-q2',
    prompt:
      'Đoàn xe quân lương đi qua hẻm núi Tây Vực bị sơn tặc phục kích cướp mất sổ sách. Chọn câu bị động chữ 被 chuẩn HSK 3:',
    options: [
      '账本被山贼抢走了。',
      '账本抢走了被山贼。',
      '被山贼账本抢走了。',
    ],
    correctIndex: 0,
    hintStep1:
      'Công thức câu bị động chuẩn HSK 3: Đối tượng chịu tác động (Tân ngữ) + 被 + Chủ thể gây ra + Động từ + Bổ ngữ/了.',
    hintStep2:
      '"账本" (sổ sách) là đối tượng bị cướp nên đứng đầu câu, theo sau là "被山贼抢走了".',
    explanation:
      'Chính xác! "账本被山贼抢走了" thể hiện rõ đối tượng bị tác động và kết quả "抢走了" (bị cướp mất rồi).',
  },
  {
    id: 'hsk3-q3',
    prompt:
      'Trong màn sương dày ở dược cốc, Diệp Thanh Dao nói "sương quá dày nên tôi không thể nhìn rõ lá thuốc". Bổ ngữ khả năng nào đúng?',
    options: [
      '雾太大，我不看清楚药草。',
      '雾太大，我看不清楚药草。',
      '雾太大，我看清楚不药草。',
    ],
    correctIndex: 1,
    hintStep1:
      'Bổ ngữ khả năng dạng phủ định có công thức: Động từ + 不 + Bổ ngữ kết quả (chèn chữ 不 vào GIỮA động từ và kết quả).',
    hintStep2:
      'Tách "看清楚" (nhìn rõ) ra rồi chèn 不 vào giữa: "看不清楚" (không thể nhìn rõ).',
    explanation:
      'Xuất sắc! Bổ ngữ khả năng phủ định "V + 不 + C" giúp diễn đạt cực tự nhiên: "看不清楚" (nhìn không rõ).',
  },
  {
    id: 'hsk3-q4',
    prompt:
      'Khi càng đi sâu về biên ải Tây Vực, gió cát càng lớn và manh mối càng rõ ràng. Câu dùng 越……越…… nào chính xác?',
    options: [
      '我们越往西走，线索越清楚。',
      '我们往西走越，线索清楚越。',
      '越我们往西走，越线索清楚。',
    ],
    correctIndex: 0,
    hintStep1:
      'Chữ 越 là phó từ chỉ mức độ tăng tiến — nó luôn đứng TRƯỚC động từ hoặc tính từ, và đứng SAU chủ ngữ.',
    hintStep2:
      'Mẫu chuẩn HSK 3: Chủ ngữ + 越 + Động từ/Tính từ 1，Chủ ngữ 2 + 越 + Tính từ 2.',
    explanation:
      'Tuyệt vời! "越往西走，线索越清楚" (Càng đi về phía Tây, manh mối càng rõ ràng).',
  },
  {
    id: 'hsk3-q5',
    prompt:
      'Bùi Chiêu Ly kiểm tra hòm chứng cứ: "Ngoài sổ thuế ra, bên trong còn có một quả ấn đồng." Chọn câu 除了……以外 chuẩn HSK 3:',
    options: [
      '除了税册以外，里面没有一枚铜印。',
      '除了税册以外，里面还有一枚铜印。',
      '以外除了税册，里面还有一枚铜印。',
    ],
    correctIndex: 1,
    hintStep1:
      'Cấu trúc "Ngoài A ra, còn có B" (tính gộp thêm) dùng 除了 A 以外，还……',
    hintStep2:
      'Hãy kiểm tra đúng trật tự "除了……以外" ở vế đầu và phó từ "还" (còn) ở vế sau.',
    explanation:
      'Đúng tuyệt đối! "除了……以外，还……" bổ sung thêm đối tượng mới cùng loại — cực hay gặp trong đề thi HSK 3.',
  },
  {
    id: 'hsk3-q6',
    prompt:
      'Lý Triêu Tu khen Tô Minh Nguyệt: "Nàng không những hiểu thương lộ Tây Vực mà còn biết mật ngữ của thương đội." Chọn câu 不但……，而且…… chuẩn:',
    options: [
      '苏明月不但懂西域商路，而且会商队的暗语。',
      '不但苏明月懂西域商路，而且会商队的暗语。',
      '苏明月懂不但西域商路，而且会商队的暗语。',
    ],
    correctIndex: 0,
    hintStep1:
      'Khi hai vế có CÙNG một chủ ngữ (苏明月), liên từ 不但 phải đứng SAU chủ ngữ.',
    hintStep2:
      'Quy tắc vàng vị trí liên từ HSK 3: Cùng chủ ngữ → S + 不但……，而且…….',
    explanation:
      'Hoàn hảo! Bạn đã nắm vững toàn bộ ngữ pháp cốt lõi HSK 3 và xứng danh Tam phẩm Thượng thư tiến vào Triều Đường Phong Vân!',
  },
];

/**
 * Đại Khảo Tổng Hợp HSK 4 — Thiên 4: Triều Đường Phong Vân (Hồi 37–48 · 600 từ mới · 1.200 từ tích lũy)
 * 6 câu hỏi Socratic theo chuẩn ngữ pháp liên kết câu phức HSK 4 gắn với cao trào Quốc yến & Luận tội trước ngai vàng.
 */
export const HSK4_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'hsk4-q1',
    prompt:
      'Trước giờ vào Đại Minh Cung, Thẩm Thanh Loan khẳng định: "Đã nắm chắc chứng cứ trong tay rồi, chúng ta hãy lập tức tâu trình bệ hạ." Chọn câu 既然……，就…… chuẩn HSK 4:',
    options: [
      '既然证据已经确凿，我们就立刻禀报陛下吧。',
      '虽然证据已经确凿，我们就立刻禀报陛下吧。',
      '既然证据已经确凿，但是我们立刻禀报陛下。',
    ],
    correctIndex: 0,
    hintStep1:
      'Cặp liên từ suy luận từ tiền đề đã rõ ("Đã... thì...") trong HSK 4 là 既然……，就…….',
    hintStep2:
      'Không ghép 既然 với 但是 (ngược nghĩa), cũng không ghép 虽然 với 就 — hãy chọn đúng cặp 既然……，就…….',
    explanation:
      'Chính xác! "既然……，就……" nêu tiền đề đã xác thực ở vế 1 để rút ra quyết định dứt khoát ở vế 2.',
  },
  {
    id: 'hsk4-q2',
    prompt:
      'Khi đối chất Hồ Hồng Nhung tại Quốc yến, Lý Triêu Tu chỉ ra: "Ngân phiếu này không chỉ liên quan đến Tây Thị, mà còn dẫn thẳng tới phủ quyền thần." Chọn câu 不仅……，而且…… đúng:',
    options: [
      '这张银票不仅涉及西市，甚至连权臣府邸也牵扯其中。',
      '这张银票不仅涉及西市，而且直接通向权臣府邸。',
      '不仅这张银票涉及西市，而且直接通向权臣府邸。',
    ],
    correctIndex: 1,
    hintStep1:
      'Giống 不但……而且……, cặp trang trọng 不仅……，而且…… khi chung chủ ngữ (这张银票) sẽ đặt 不仅 ngay SAU chủ ngữ.',
    hintStep2:
      'Đối chiếu kỹ nghĩa tiếng Việt: "không chỉ liên quan đến Tây Thị, mà còn dẫn thẳng tới phủ quyền thần" → dùng cặp chuẩn 不仅……，而且…….',
    explanation:
      'Chuẩn HSK 4! "不仅……，而且……" mang sắc thái văn viết/triều chính trang trọng, diễn đạt ý tăng tiến mạch lạc.',
  },
  {
    id: 'hsk4-q3',
    prompt:
      'Tào Mạnh Linh đe dọa giữa triều, nhưng Lý Triêu Tu đáp: "Cho dù áp lực lớn đến đâu, thần cũng tuyệt đối không lùi bước." Chọn cấu trúc giả thiết nhượng bộ 即使……，也……:',
    options: [
      '即使压力再大，臣也绝不退缩。',
      '即使压力再大，臣就绝不退缩。',
      '因为压力再大，臣也绝不退缩。',
    ],
    correctIndex: 0,
    hintStep1:
      'Cấu trúc giả thiết nhượng bộ ("Cho dù... cũng...") trong HSK 4 luôn đi thành cặp cố định: 即使……，也…….',
    hintStep2:
      'Kiểm tra vế sau: 即使 đi với phó từ 也 (cũng), KHÔNG đi với 就.',
    explanation:
      'Xuất sắc! "即使压力再大，臣也绝不退缩" — khí phách trung thần và chuẩn mực ngữ pháp HSK 4!',
  },
  {
    id: 'hsk4-q4',
    prompt:
      'Trong Đêm Tập Kết Toàn Thành (Hồi 10 HSK 4), Ngũ Mỹ Nhân thề ước: "Bất kể đêm nay xảy ra biến cố gì, chúng ta đều kề vai chiến đấu." Chọn câu 无论……，都…… chuẩn:',
    options: [
      '无论今晚发生什么变故，我们都并肩作战。',
      '无论今晚发生什么变故，我们就并肩作战。',
      '不管今晚发生变故，我们都并肩作战。',
    ],
    correctIndex: 0,
    hintStep1:
      'Sau 无论 / 不管 bắt buộc phải có từ nghi vấn (什么 / 怎么 / 谁) hoặc lựa chọn (还是), và vế sau đi với 都 / 也.',
    hintStep2:
      'Phương án có đủ "无论 + 什么变故" ở vế đầu và "都" ở vế sau là phương án chính xác nhất.',
    explanation:
      'Chính xác! "无论……（什么），都……" biểu thị kết quả bất biến trong mọi tình huống — điểm nhấn quan trọng của HSK 4.',
  },
  {
    id: 'hsk4-q5',
    prompt:
      'Trước khi trời sáng, Mộ Dung Sương đề xuất chiến lược: "Thà chủ động ra tay trước, còn hơn ngồi chờ địch bao vây." Chọn cấu trúc lựa chọn 与其……，不如……:',
    options: [
      '与其坐等敌人包围，不如主动出击。',
      '不如坐等敌人包围，与其主动出击。',
      '与其主动出击，不如坐等敌人包围。',
    ],
    correctIndex: 0,
    hintStep1:
      'Trong "与其 A，不如 B" (Thà B còn hơn A / Thay vì A, chi bằng B), phương án BỊ BỎ đặt sau 与其, phương án ĐƯỢC CHỌN đặt sau 不如.',
    hintStep2:
      'Bỏ việc "ngồi chờ bị bao vây" (坐等敌人包围) → đặt sau 与其; chọn việc "chủ động xuất kích" (主动出击) → đặt sau 不如.',
    explanation:
      'Quá chuẩn! "与其 A，不如 B" là một trong những cấu trúc hay gây bẫy đảo vế nhất trong đề thi HSK 4 — bạn đã vượt qua xuất sắc!',
  },
  {
    id: 'hsk4-q6',
    prompt:
      'Giây phút luận tội trước ngai vàng (Hồi 11–12 HSK 4): "Mặc dù thế lực gian thần rất mạnh, nhưng chứng cứ xác thực cuối cùng đã giúp công lý chiến thắng." Chọn câu 尽管……，但是……:',
    options: [
      '尽管奸臣势力庞大，但是确凿的证据最终让正义获胜。',
      '尽管奸臣势力庞大，所以确凿的证据最终让正义获胜。',
      '因为奸臣势力庞大，但是确凿的证据最终让正义获胜。',
    ],
    correctIndex: 0,
    hintStep1:
      'Cặp chuyển ngoặt trang trọng HSK 4 ("Mặc dù... nhưng...") là 尽管……，但是/可是…….',
    hintStep2:
      'Loại các cặp ghép sai logic (尽管+所以, 因为+但是) để chọn đúng 尽管……，但是…….',
    explanation:
      'Chúc mừng Nhất phẩm Nhiếp chính! Bạn đã thông quan toàn diện Đại Khảo HSK 4 (1.200 từ vựng & cấu trúc câu phức Triều Đường Phong Vân)!',
  },
];

/**
 * Đại Khảo Chí Tôn HSK 5 — Thiên 5: Cửu Ngũ Chí Tôn (Hồi 49–60 · 600 từ mới · 1.800 từ tích lũy)
 * 6 câu hỏi Socratic kiểm tra thành ngữ 4 chữ, cấu trúc hùng biện & liên từ cao cấp HSK 5.
 */
export const HSK5_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'hsk5-q1',
    prompt:
      'Đêm trước đại lễ tại Điện Hàm Nguyên, Lý Triêu Tu giải thích nguyên nhân thức trắng tuần tra: "Sở dĩ chúng ta tuần tra suốt đêm là vì tình thế ngoài điện ẩn chứa họa ngầm." Chọn câu chuẩn HSK 5:',
    options: [
      '我们之所以连夜巡查，是因为殿外局势暗藏隐患。',
      '我们之所以连夜巡查，所以殿外局势暗藏隐患。',
      '虽然我们连夜巡查，是因为殿外局势暗藏隐患。',
    ],
    correctIndex: 0,
    hintStep1:
      'Cấu trúc truy nguyên nhân quả trang trọng nhấn mạnh kết quả trước, nguyên nhân sau là 之所以……，是因为…….',
    hintStep2:
      'Không ghép 之所以 với 所以, cũng không mở đầu bằng 虽然.',
    explanation:
      'Chính xác! "之所以……，是因为……" giúp diễn đạt nguyên nhân – kết quả sắc nét và chuẩn văn phong chính luận HSK 5.',
  },
  {
    id: 'hsk5-q2',
    prompt:
      'Trên thềm rồng Điện Hàm Nguyên, Bùi Chiêu Ly vạch trần giả chiếu: "Đạo chiếu thư này hoàn toàn không phải bút tích thánh thượng, mà là đồ giả trăm lỗ hổng!" Chọn câu bác bỏ chuẩn 并非……，而是……:',
    options: [
      '这道诏书并非圣上亲笔，而是漏洞百出的伪作！',
      '这道诏书不是圣上亲笔，并非漏洞百出的伪作！',
      '并非这道诏书圣上亲笔，但是漏洞百出的伪作！',
    ],
    correctIndex: 0,
    hintStep1:
      'Với cùng chủ ngữ (这道诏书), đặt 并非 sau chủ ngữ để phủ định hoàn toàn, rồi nối bằng 而是 để khẳng định sự thật.',
    hintStep2:
      'Cặp bác bỏ định nghĩa luôn là 并非……，而是…… (không dùng 但是).',
    explanation:
      'Xuất sắc! "并非……，而是……" kết hợp thành ngữ "漏洞百出" (trăm chỗ sơ hở) cực kỳ sắc bén trong tranh biện HSK 5.',
  },
  {
    id: 'hsk5-q3',
    prompt:
      'Giữa vòng vây Huyền Vũ Môn, Lý Triêu Tu chốt điều kiện sinh tử duy nhất: "Trừ phi trong nửa canh giờ mở được cổng thành, nếu không viện quân chẳng kịp tiến cung." Chọn câu 除非……，否则…… đúng:',
    options: [
      '除非半个时辰内打开城门，否则援军无法及时进宫。',
      '除非半个时辰内打开城门，因此援军无法及时进宫。',
      '即使半个时辰内打开城门，否则援军无法及时进宫。',
    ],
    correctIndex: 0,
    hintStep1:
      'Điều kiện duy nhất mang tính sống còn trong HSK 5 luôn đi theo cặp cố định 除非……，否则…….',
    hintStep2:
      'Vế sau 否则 nêu hậu quả tất yếu nếu không thỏa mãn điều kiện sau 除非.',
    explanation:
      'Tuyệt vời! "除非……，否则……" là mẫu câu điều kiện tối hậu trọng tâm trong kỳ thi đọc hiểu và viết HSK 5.',
  },
  {
    id: 'hsk5-q4',
    prompt:
      'Tại Điện Lân Đức, Hoàng hậu Bùi Chiêu Ly khiêm tốn đáp từ: "Thay vì nói đây là vinh quang tột bậc, chi bằng nói đó là trọng trách kề vai trị quốc." Chọn cấu trúc 与其说……，不如说…… chuẩn:',
    options: [
      '与其说这是无上荣耀，不如说是一份并肩治国的重任。',
      '不如说这是无上荣耀，与其说是一份并肩治国的重任。',
      '固然说这是无上荣耀，不如说是一份治国重任。',
    ],
    correctIndex: 0,
    hintStep1:
      'Cấu trúc cân đo hai góc nhìn ý nghĩa đặt cách nói bề mặt sau 与其说, và đặt bản chất sâu sắc hơn sau 不如说.',
    hintStep2:
      'Đảo đúng trật tự: 与其说 [荣耀]，不如说 [重任].',
    explanation:
      'Rất tinh tế! Bạn đã nắm vững sắc thái khác biệt giữa 与其说…不如说… (so sánh cách diễn đạt) và 与其…倒不如… (chọn hành động).',
  },
  {
    id: 'hsk5-q5',
    prompt:
      'Sau khi lập hội đồng giám sát đê Vị Thủy, câu nào dùng đúng cấu trúc 一旦……，就…… cùng thành ngữ 防微杜渐 để nêu kỷ cương pháp trị?',
    options: [
      '制度一旦健全，就能防微杜渐，杜绝偷工减料！',
      '制度一旦健全，但是防微杜渐，杜绝偷工减料！',
      '制度虽然健全，一旦防微杜渐，就能杜绝偷工减料！',
    ],
    correctIndex: 0,
    hintStep1:
      'Phó từ giả thiết ngưỡng 一旦 ("một khi...") luôn bắt cặp với 就 ("thì liền...") ở vế sau.',
    hintStep2:
      '防微杜渐 mang nghĩa phòng ngừa sai sót từ lúc mới manh nha — hợp lý sau 就能.',
    explanation:
      'Chính xác! "一旦……，就……" + thành ngữ "防微杜渐" tạo câu lập luận chuẩn mực quản trị HSK 5.',
  },
  {
    id: 'hsk5-q6',
    prompt:
      'Tổng kết năm đầu Khai Nguyên rực rỡ: "Nói tóm lại, chính sự thông suốt lòng người hòa thuận, khắp nơi hiện rõ cảnh phồn vinh hưng thịnh." Chọn câu dùng trọn thành ngữ & liên từ HSK 5 chuẩn nhất:',
    options: [
      '总而言之，政通人和，处处呈现欣欣向荣之象！',
      '从而而言，颠倒黑白，处处呈现欣欣向荣之象！',
      '总而言之，偷工减料，处处呈现漏洞百出之象！',
    ],
    correctIndex: 0,
    hintStep1:
      'Cụm mở đầu câu kết luận chuẩn HSK 5 là 总而言之 ("nói tóm lại").',
    hintStep2:
      'Ghép đúng bộ thành ngữ tích cực miêu tả thịnh thế: 政通人和 (chính thông nhân hòa) & 欣欣向荣 (phồn vinh hưng thịnh).',
    explanation:
      'Chúc mừng Cửu Ngũ Chí Tôn! Bạn đã thông quan toàn diện Đại Khảo HSK 5 (1.800 từ vựng tích lũy & bộ thành ngữ – hùng biện Thịnh Đường)!',
  },
];

/**
 * Đại Khảo Thiên Tử HSK 6 — Thiên 6: Thịnh Thế Trường An (Hồi 61–72 · 600 từ mới · 2.400 từ tích lũy)
 * 6 câu hỏi Socratic kiểm tra sắc thái văn ngôn — hiện đại, phân biệt cận nghĩa & thành ngữ bang giao đỉnh cao HSK 6.
 */
export const HSK6_EXAM_QUIZ: QuizQuestion[] = [
  {
    id: 'hsk6-q1',
    prompt:
      'Trên Đại lộ Chu Tước đón 36 sứ đoàn, Hoàng đế Lý Triêu Tu muốn khen "Cảnh tượng lay động lòng người nhất không gì sánh bằng muôn nước cùng dự thịnh hội". Chọn câu chuẩn 莫过于…… của HSK 6:',
    options: [
      '长安最动人之景，莫过于万国使节共赴盛会！',
      '莫过于长安最动人之景，从而万国使节共赴盛会！',
      '虽然万国使节共赴盛会，莫过于长安不动人！',
    ],
    correctIndex: 0,
    hintStep1:
      'Cấu trúc 莫过于 luôn đặt chủ thể so sánh (长安最动人之景) ở vế đầu, rồi nối trực tiếp 莫过于 + ví dụ xuất sắc nhất.',
    hintStep2:
      'Không đưa 莫过于 lên trước chủ thể chính, cũng không ghép với 虽然.',
    explanation:
      'Chính xác! "……，莫过于……" là cấu trúc trang trọng bậc nhất HSK 6 để tôn vinh điều tiêu biểu nhất.',
  },
  {
    id: 'hsk6-q2',
    prompt:
      'Trong hội nghị Thương viện Tây Thị, Tào Mạnh Linh phân tích hệ quả nếu các cửa ải thu thuế chồng chéo: "Nếu các cửa ải thu thuế lặp lại, chi phí thương lộ sẽ tăng gấp đôi." Chọn câu 倘若……，便…… chuẩn:',
    options: [
      '倘若各关口重复征税，商路成本便会翻倍！',
      '尽管各关口重复征税，商路成本便会翻倍！',
      '商路成本各关口重复征税，倘若便会翻倍！',
    ],
    correctIndex: 0,
    hintStep1:
      'Cặp điều kiện giả thiết văn ngôn trang trọng HSK 6 là 倘若……，便…….',
    hintStep2:
      'Đặt mệnh đề nguyên nhân giả định sau 倘若 và kết quả tất yếu sau 便会.',
    explanation:
      'Xuất sắc! "倘若……，便会……" kết hợp sắc bén với tư duy 权衡利弊 (cân nhắc thiệt hơn) trong văn nghị luận HSK 6.',
  },
  {
    id: 'hsk6-q3',
    prompt:
      'Tại trạm y tế Quan Trung, Diệp Thanh Dao phân biệt giữa giải cứu trước mắt và trị gốc lâu dài, đồng thời chỉ ra dẫn nước và phòng dịch hỗ trợ lẫn nhau. Chọn câu dùng đúng cặp cận nghĩa & thành ngữ HSK 6:',
    options: [
      '引水抗旱与洁水防疫相辅相成，既能缓解旱情，又能长远根治水患！',
      '引水抗旱与洁水防疫殊途同归，所以纵容旱情不再缓解！',
      '虽然相辅相成，但是引水抗旱与洁水防疫互相排斥！',
    ],
    correctIndex: 0,
    hintStep1:
      'Phân biệt đúng: 缓解 (làm dịu tình thế trước mắt) đi cùng 根治 (trị tận gốc lâu dài), còn hai việc hỗ trợ nhau là 相辅相成.',
    hintStep2:
      'Loại ngay câu có 纵容 (dung túng sai trái) hoặc 互相排斥 (bài trừ lẫn nhau).',
    explanation:
      'Chuẩn HSK 6! Nắm chắc sắc thái cận nghĩa 缓解 vs 根治 và thành ngữ 相辅相成 là chìa khóa đạt điểm tối đa phần Đọc hiểu.',
  },
  {
    id: 'hsk6-q4',
    prompt:
      'Trong phiên đại triều Đại Minh Cung, Bùi Chiêu Ly phân biệt "học hỏi tinh hoa nước bạn" với "bắt chước mù quáng", còn Lý Triêu Tu dùng câu phản vấn 岂非……. Chọn câu đúng nhất:',
    options: [
      '汲取精华绝非盲从；倘若闭门自守，岂非自断生机？',
      '盲从精华绝非汲取；倘若海纳百川，岂非自断生机？',
      '纵然汲取他国精华，但是我们固步自封岂非大度？',
    ],
    correctIndex: 0,
    hintStep1:
      '汲取 mang nghĩa chắt lọc tinh hoa có chủ kiến; 盲从 là hùa theo mù quáng; 岂非 ("há chẳng phải... ư") dùng để bác bỏ lối 闭门自守 (đóng cửa giữ mình).',
    hintStep2:
      'Kiểm tra xem câu có bảo vệ tinh thần 海纳百川 thay vì nhầm sang phản đối mở cửa.',
    explanation:
      'Tuyệt vời! Bạn đã phân biệt rạch ròi 汲取 vs 盲从 và sử dụng thành thạo câu phản vấn hùng biện 岂非……!',
  },
  {
    id: 'hsk6-q5',
    prompt:
      'Trên hải trình Nam Hải và ốc đảo Tây Vực, câu nào dùng đúng cấu trúc bóc tách bản chất 表面上看……，实质上是…… và tinh thần hóa giải 冰释前嫌?',
    options: [
      '表面上是争端重重，实质上是误解未消；唯有宽容对话，方能冰释前嫌！',
      '实质上是争端重重，表面上是误解未消；唯有纵容恶行，方能固步自封！',
      '表面上看宽容大度，从而实质上终究不计前嫌！',
    ],
    correctIndex: 0,
    hintStep1:
      'Hiện tượng bên ngoài đặt sau 表面上是, căn nguyên bên trong đặt sau 实质上是; còn khoan dung có nguyên tắc là 宽容 (không phải 纵容).',
    hintStep2:
      'Chốt câu bằng 方能冰释前嫌 (mới có thể hóa giải hiềm khích xưa).',
    explanation:
      'Chính xác! Cặp 表面上是…实质上是… + 宽容 + 冰释前嫌 thể hiện trọn vẹn chiều sâu nhân văn của Quyển Hạ HSK 6.',
  },
  {
    id: 'hsk6-q6',
    prompt:
      'Tổng kết Đại Kết Cục 6 Thiên HSK 1–6 (72 Hồi · 2.400 từ): Chọn câu văn chuẩn mực nhất với cặp từ 秉承……、致力于……, 继往开来 và 源远流长 / 熠熠生辉:',
    options: [
      '秉承初心、继往开来，致力于让汉语之美在心中源远流长、熠熠生辉！',
      '盲从初心、固步自封，致力于让汉语之美早已遗忘不再传承！',
      '虽然秉承初心，但是继往开来却让文脉从此中断！',
    ],
    correctIndex: 0,
    hintStep1:
      'Cụm văn kiện chuẩn mực là 秉承 [tôn chỉ/sơ tâm]，致力于 [mục tiêu lâu dài].',
    hintStep2:
      'Ghép đúng hai thành ngữ rạng ngời kết hành trình: 源远流长 (nguồn sâu chảy dài) & 熠熠生辉 (tỏa sáng rực rỡ).',
    explanation:
      'Chúc mừng Thiên tử Đại Đường! Bạn đã thông quan toàn diện 6 Thiên HSK 1–6 (2.400 từ vựng · 72 Hồi · 432 Cảnh tương tác)!',
  },
];


