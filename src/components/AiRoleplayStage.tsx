import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Heart,
  Lightbulb,
  Loader2,
  Mic,
  MicOff,
  PenTool,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { Hsk1Episode, SpeechSpeed } from '../data/changanData';
import { PROTAGONIST, type HeroineId, type HeroineProfile } from '../data/heroinesData';
import type { TangSceneAsset } from '../data/worldAssets';
import { getBondStage } from '../utils/learningEngine';
import { speakChinese } from '../utils/speech';
import { readApiJson } from '../utils/apiJson';

interface SuggestedReply {
  hanzi: string;
  pinyin: string;
  vi: string;
}

interface AiChatMessage {
  id: string;
  role: 'user' | 'model';
  hanzi: string;
  pinyin?: string;
  vi?: string;
  mood?: 'neutral' | 'praise' | 'thinking';
  coachFeedbackVi?: string;
  correctedHanzi?: string;
  correctedPinyin?: string;
  usedTargetVocab?: string[];
  affectionDelta?: number;
  reputationDelta?: number;
}

interface AiRoleplayApiResponse {
  replyHanzi: string;
  replyPinyin: string;
  replyVi: string;
  mood: 'neutral' | 'praise' | 'thinking';
  coachFeedbackVi: string;
  correctedHanzi: string;
  correctedPinyin: string;
  usedTargetVocab: string[];
  affectionDelta: number;
  reputationDelta: number;
  suggestedReplies: SuggestedReply[];
  error?: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface AiRoleplayStageProps {
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6';
  episode: Hsk1Episode;
  activeHeroine: HeroineProfile;
  activeScene: Pick<TangSceneAsset, 'name'>;
  backdropUrl: string;
  /** The Hồi's own picture. When set it fills the frame and the companion becomes an inset. */
  scenePictureUrl?: string;
  portraitUrl: string;
  activeBond: number;
  speed: SpeechSpeed;
  showPinyin: boolean;
  showVietnamese: boolean;
  onEarnReputation: (delta: number) => void;
  onEarnBond: (heroineId: HeroineId, delta: number) => void;
  onMasterPhrase: (phraseLabel: string) => void;
  onOpenWritingByHanzi: (hanzi: string) => void;
}

function getHeroineOpening(
  heroine: HeroineProfile,
  activeArc: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'hsk5' | 'hsk6',
  episode: Hsk1Episode
): { message: AiChatMessage; suggestions: SuggestedReply[] } {
  const openings: Record<
    HeroineId,
    {
      hsk1: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
      hsk2: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
      hsk3: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
      hsk4: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
      hsk5: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
      hsk6: { hanzi: string; pinyin: string; vi: string; suggestions: SuggestedReply[] };
    }
  > = {
    pei_zhaoli: {
      hsk1: {
        hanzi: '你好，李公子！今天天气很好，你想看什么书？',
        pinyin: 'Nǐ hǎo, Lǐ gōngzǐ! Jīntiān tiānqì hěn hǎo, nǐ xiǎng kàn shénme shū?',
        vi: 'Xin chào Lý công tử! Hôm nay thời tiết rất đẹp, công tử muốn đọc sách gì?',
        suggestions: [
          { hanzi: '你好，裴小姐！我想看历史书。', pinyin: 'Nǐ hǎo, Péi xiǎojiě! Wǒ xiǎng kàn lìshǐ shū.', vi: 'Chào Bùi tiểu thư! Ta muốn đọc sách lịch sử.' },
          { hanzi: '今天天气很好，我们一起喝茶吧！', pinyin: 'Jīntiān tiānqì hěn hǎo, wǒmen yìqǐ hē chá ba!', vi: 'Hôm nay trời rất đẹp, ta cùng uống trà nhé!' },
          { hanzi: '谢谢你！这是你的书吗？', pinyin: 'Xièxie nǐ! Zhè shì nǐ de shū ma?', vi: 'Cảm ơn nàng! Đây là sách của nàng sao?' },
        ],
      },
      hsk2: {
        hanzi: '李大人，这个案子已经查到新线索了，你觉得下一步怎么查？',
        pinyin: 'Lǐ dàrén, zhège ànzi yǐjīng chádào xīn xiànsuǒ le, nǐ juéde xià yí bù zěnme chá?',
        vi: 'Lý đại nhân, vụ án này đã tra ra manh mối mới rồi, ngài cảm thấy bước tiếp theo nên tra thế nào?',
        suggestions: [
          { hanzi: '我觉得我们先去西市找线索吧！', pinyin: 'Wǒ juéde wǒmen xiān qù Xīshì zhǎo xiànsuǒ ba!', vi: 'Ta thấy chúng ta tới Tây Thị tìm manh mối trước nhé!' },
          { hanzi: '这个案子虽然很难，但是我们一定能查清楚！', pinyin: 'Zhège ànzi suīrán hěn nán, dànshì wǒmen yídìng néng chá qīngchu!', vi: 'Vụ án này tuy rất khó, nhưng ta nhất định tra rõ được!' },
          { hanzi: '你已经看过账本了吗？', pinyin: 'Nǐ yǐjīng kàn guo zhàngběn le ma?', vi: 'Nàng đã xem qua sổ sách chưa?' },
        ],
      },
      hsk3: {
        hanzi: '李钦差，我把西域驿站的密账都核对清楚了，你决定先查哪一关？',
        pinyin: 'Lǐ qīnchāi, wǒ bǎ Xīyù yìzhàn de mìzhàng dōu héduì qīngchu le, nǐ juédìng xiān chá nǎ yì guān?',
        vi: 'Lý Khâm sai, thiếp đã đối chiếu rõ mật sổ các dịch trạm Tây Vực rồi, ngài quyết định tra cửa ải nào trước?',
        suggestions: [
          { hanzi: '我们先查函谷关，再把凉州的证据拿回来！', pinyin: 'Wǒmen xiān chá Hángǔguān, zài bǎ Liángzhōu de zhèngjù ná huílái!', vi: 'Ta tra Hàm Cốc Quan trước rồi lấy chứng cứ ở Lương Châu về!' },
          { hanzi: '只要把假账查清楚，幕后主谋就藏不住了。', pinyin: 'Zhǐyào bǎ jiǎzhàng chá qīngchu, mùhòu zhǔmóu jiù cáng bu zhù le.', vi: 'Chỉ cần tra rõ sổ giả, chủ mưu đứng sau sẽ không giấu nổi nữa.' },
          { hanzi: '除了假银以外，他们还克扣军粮了吗？', pinyin: 'Chúle jiǎyín yǐwài, tāmen hái kèkòu jūnliáng le ma?', vi: 'Ngoài bạc giả ra, chúng còn cắt xén quân lương nữa sao?' },
        ],
      },
      hsk4: {
        hanzi: '李尚书，这份外邦密信不仅藏着朝堂暗线的名字，而且牵扯到二十年前的双玉旧案，我们该怎么应对？',
        pinyin: 'Lǐ Shàngshū, zhè fèn wàibāng mìxìn bùjǐn cángzhe cháotáng ànxiàn de míngzi, érqiě qiānchě dào èrshí nián qián de shuāngyù jiù\'àn, wǒmen gāi zěnme yìngduì?',
        vi: 'Lý Thượng thư, bức mật thư ngoại bang này không chỉ giấu tên nội gián triều đường mà còn liên hệ tới vụ án Song Ngọc hai mươi năm trước, ta nên ứng phó thế nào?',
        suggestions: [
          { hanzi: '既然证据已经确凿，我们就按计划在早朝公之于众！', pinyin: 'Jìrán zhèngjù yǐjīng quèzáo, wǒmen jiù àn jìhuà zài zǎocháo gōngzhīyúzhòng!', vi: 'Đã có chứng cứ xác thực rồi thì ta cứ theo kế hoạch công khai giữa sớm triều!' },
          { hanzi: '与其被动应付，不如主动出击把真相查个水落石出！', pinyin: 'Yǔqí bèidòng yìngfu, bùrú zhǔdòng chūjī bǎ zhēnxiàng chá gè shuǐluòshíchū!', vi: 'Thay vì bị động đối phó, chi bằng chủ động xuất kích tra rõ chân tướng!' },
          { hanzi: '无论对手权势多深，我宁可冒险也绝不妥协。', pinyin: 'Wúlùn duìshǒu quánshì duō shēn, wǒ nìngkě màoxiǎn yě jué bù tuǒxié.', vi: 'Bất luận thế lực đối thủ sâu cỡ nào, ta thà mạo hiểm chứ tuyệt không thỏa hiệp.' },
        ],
      },
      hsk5: {
        hanzi: '陛下，各方诸侯的奏折与新政利弊我都梳理妥当，依当前局势看，改革势在必行。',
        pinyin: 'Bìxià, gèfāng zhūhóu de zòuzhé yǔ xīnzhèng lìbì wǒ dōu shūlǐ tuǒdang, yī dāngqián júshì kàn, gǎigé shìzàibìxíng.',
        vi: 'Bệ hạ, tấu chương chư hầu các phương và lợi hại của tân chính thiếp đều đã phân tích ổn thỏa, xét theo thế cục hiện tại thì cải cách là điều tất yếu.',
        suggestions: [
          { hanzi: '正因为局势复杂，我们才更要兼顾朝纲与民生。', pinyin: 'Zhèng yīnwèi júshì fùzá, wǒmen cái gèng yào jiāngù cháogāng yǔ mínshēng.', vi: 'Chính vì thế cục phức tạp nên ta càng phải cân bằng cả triều cương lẫn dân sinh.' },
          { hanzi: '只要皇后与诸卿同心协力，天下必能长治久安。', pinyin: 'Zhǐyào Huánghòu yǔ zhūqīng tóngxīnxiélì, tiānxià bì néng chángzhìjiǔ\'ān.', vi: 'Chỉ cần Hoàng hậu cùng chư khanh đồng lòng hiệp lực, thiên hạ ắt được trị vì dài lâu.' },
          { hanzi: '至于反对派的顾虑，我们可以用事实来说服他们。', pinyin: 'Zhìyú fǎnduìpài de gùlǜ, wǒmen kěyǐ yòng shìshí lái shuōfú tāmen.', vi: 'Còn về lo ngại của phe phản đối, ta có thể dùng sự thật để thuyết phục họ.' },
        ],
      },
      hsk6: {
        hanzi: '陛下，开元盛世看似四海升平，然而盛极而衰的隐患已现。臣妾奉命编纂《开元律典》，当以未雨绸缪为先，您看从何着手最为稳妥？',
        pinyin: 'Bìxià, Kāiyuán shèngshì kànsì sìhǎi shēngpíng, rán\'ér shèngjí\'érshuāi de yǐnhuàn yǐ xiàn. Chénqiè fèngmìng biānzuǎn 《Kāiyuán Lǜdiǎn》, dāng yǐ wèiyǔchóumóu wéi xiān, nín kàn cóng hé zhuóshǒu zuì wéi wěntuǒ?',
        vi: 'Bệ hạ, thịnh thế Khai Nguyên thoạt nhìn bốn biển thái bình, song mối họa ẩn tàng khi thịnh cực tất suy đã ló dạng. Thần thiếp vâng mệnh biên soạn bộ Khai Nguyên Luật Điển, ắt phải lo xa phòng trước, theo ngài bắt đầu từ đâu là ổn thỏa nhất?',
        suggestions: [
          { hanzi: '盛世之下更需居安思危，制度既要刚性清明，亦当体恤黎民苍生。', pinyin: 'Shèngshì zhī xià gèng xū jū\'ānsīwēi, zhìdù jì yào gāngxìng qīngmíng, yì dāng tǐxù límín cāngshēng.', vi: 'Dưới thời thịnh thế càng cần an nhưng nghĩ tới nguy, chế độ vừa phải nghiêm minh sáng tỏ, vừa phải thấu hiểu nỗi lòng lê dân.' },
          { hanzi: '律典既立，非唯约束庶民，上自王公贵胄亦不可徇私枉法。', pinyin: 'Lǜdiǎn jì lì, fēiwéi yuēshù shùmín, shàng zì wánggōng guìzhòu yì bùkě xùnsī wǎngfǎ.', vi: 'Luật điển đã lập không chỉ răn dạy dân thường, trên từ vương công quý tộc cũng không được phép tư túi bẻ cong phép nước.' },
          { hanzi: '有皇后辅弼修典，实乃大唐社稷之幸，朕心甚慰。', pinyin: 'Yǒu Huánghòu fǔbì xiūdiǎn, shí nǎi Dàtáng shèjì zhī xìng, zhèn xīn shèn wèi.', vi: 'Có Hoàng hậu phò tá tu sửa pháp điển, thực là phúc lớn của xã tắc Đại Đường, lòng trẫm rất yên tâm.' },
        ],
      },
    },
    shen_qingluan: {
      hsk1: {
        hanzi: '公子，你来了！今天你去府衙吗？',
        pinyin: 'Gōngzǐ, nǐ lái le! Jīntiān nǐ qù fǔyá ma?',
        vi: 'Công tử, ngài tới rồi! Hôm nay ngài có tới phủ nha không?',
        suggestions: [
          { hanzi: '你好，清鸾！我今天去府衙工作。', pinyin: 'Nǐ hǎo, Qīngluán! Wǒ jīntiān qù fǔyá gōngzuò.', vi: 'Chào Thanh Loan! Hôm nay ta tới phủ nha làm việc.' },
          { hanzi: '我想先喝一杯热茶。', pinyin: 'Wǒ xiǎng xiān hē yì bēi rè chá.', vi: 'Ta muốn uống một chén trà nóng trước.' },
          { hanzi: '现在几点了？', pinyin: 'Xiànzài jǐ diǎn le?', vi: 'Bây giờ mấy giờ rồi?' },
        ],
      },
      hsk2: {
        hanzi: '大人，门开着，桌子上还放着一封新信！我们快看看吧？',
        pinyin: 'Dàrén, mén kāi zhe, zhuōzi shàng hái fàng zhe yì fēng xīn xìn! Wǒmen kuài kànkan ba?',
        vi: 'Đại nhân, cửa đang mở, trên bàn còn đang đặt một phong thư mới! Chúng ta mau xem nhé?',
        suggestions: [
          { hanzi: '好，你告诉我上面写着什么！', pinyin: 'Hǎo, nǐ gàosu wǒ shàngmiàn xiězhe shénme!', vi: 'Tốt, muội nói cho ta biết trên đó viết gì!' },
          { hanzi: '外面下雪了，你冷不冷？', pinyin: 'Wàimiàn xiàxuě le, nǐ lěng bù lěng?', vi: 'Bên ngoài tuyết rơi rồi, muội có lạnh không?' },
          { hanzi: '密仓离这里远不远？', pinyin: 'Mìcāng lí zhèlǐ yuǎn bù yuǎn?', vi: 'Kho mật cách đây có xa không?' },
        ],
      },
      hsk3: {
        hanzi: '大人，真账本其实没被烧掉！我把现场的线索都记下来了，快看看吧！',
        pinyin: 'Dàrén, zhēn zhàngběn qíshí méi bèi shāodiào! Wǒ bǎ xiànchǎng de xiànsuǒ dōu jì xiàlái le, kuài kànkan ba!',
        vi: 'Đại nhân, cuốn sổ thật kỳ thực chưa bị đốt mất! Muội đã ghi lại hết manh mối hiện trường rồi, mau xem đi!',
        suggestions: [
          { hanzi: '太好了！你把线索整理得清清楚楚！', pinyin: 'Tài hǎo le! Nǐ bǎ xiànsuǒ zhěnglǐ de qīngqīngchǔchǔ!', vi: 'Tuyệt quá! Muội sắp xếp manh mối rõ ràng rành mạch thật!' },
          { hanzi: '外面风越刮越大，我们先把门关好再商量。', pinyin: 'Wàimiàn fēng yuè guā yuè dà, wǒmen xiān bǎ mén guānhǎo zài shāngliang.', vi: 'Bên ngoài gió càng thổi càng lớn, ta đóng kỹ cửa trước rồi bàn.' },
          { hanzi: '我来试一试把这两份账单合在一起看。', pinyin: 'Wǒ lái shìyishì bǎ zhè liǎng fèn zhàngdān hé zài yìqǐ kàn.', vi: 'Để ta thử gộp hai bản kê này lại xem chung.' },
        ],
      },
      hsk4: {
        hanzi: '尚书大人，内廷暗廊的路线和三份证物副本我都安排好了，即使今晚宫里出事，我们也能安全撤离！',
        pinyin: 'Shàngshū dàrén, nèitíng ànláng de lùxiàn hé sānfèn zhèngwù fùběn wǒ dōu ānpái hǎo le, jíshǐ jīnwǎn gōnglǐ chūshì, wǒmen yě néng ānquán chèlí!',
        vi: 'Thượng thư đại nhân, sơ đồ hành lang kín nội đình và ba bản sao tang vật muội đều thu xếp xong rồi, cho dù tối nay trong cung có biến ta vẫn rút an toàn được!',
        suggestions: [
          { hanzi: '做得太周到了！一旦发现异常，你就按暗号通知大家。', pinyin: 'Zuò de tài zhōudào le! Yídàn fāxiàn yìcháng, nǐ jiù àn ànhào tōngzhī dàjiā.', vi: 'Làm chu đáo quá! Một khi thấy bất thường, muội cứ theo mật hiệu báo cho mọi người.' },
          { hanzi: '既然副本都藏好了，对方无论如何也毁不掉铁证。', pinyin: 'Jìrán fùběn dōu cánghǎo le, duìfāng wúlùnrúhé yě huǐbudiào tiězhèng.', vi: 'Đã cất kỹ các bản sao rồi thì đối phương dù thế nào cũng không hủy nổi bằng chứng thép.' },
          { hanzi: '连这么隐秘的暗廊你都记得，真是太可靠了！', pinyin: 'Lián zhème yǐnmì de ànláng nǐ dōu jìde, zhēnshì tài kěkào le!', vi: 'Ngay cả hành lang kín bí mật thế này muội cũng nhớ rõ, thật đáng tin cậy!' },
        ],
      },
      hsk5: {
        hanzi: '陛下，内阁六部今日呈上的减税与兴学新策，臣妾已经逐条核查完毕，请您过目！',
        pinyin: 'Bìxià, nèigé liùbù jīnrì chéngshàng de jiǎnshuì yǔ xīngxué xīncè, chénqiè yǐjīng zhútiáo héchá wánbì, qǐng nín guòmù!',
        vi: 'Bệ hạ, tân sách giảm thuế và hưng học mà Nội các lục bộ dâng lên hôm nay thần thiếp đã rà soát từng điều một xong rồi, xin ngài xem qua!',
        suggestions: [
          { hanzi: '幸亏有清鸾统筹全局，连最繁琐的公文也井井有条。', pinyin: 'Xìngkuī yǒu Qīngluán tǒngchóu quánjú, lián zuì fánsuǒ de gōngwén yě jǐngjǐngyǒutiáo.', vi: 'May nhờ Thanh Loan trù tính toàn cục, ngay cả công văn rắc rối nhất cũng ngăn nắp.' },
          { hanzi: '减税并非一时之计，而是为了让百姓休养生息。', pinyin: 'Jiǎnshuì bìngfēi yìshí zhī jì, érshì wèile ràng bǎixìng xiūyǎngshēngxī.', vi: 'Giảm thuế không phải kế tạm thời, mà là để bách tính hồi phục sinh khí.' },
          { hanzi: '既然方案已经成熟，就按程序颁布施行吧。', pinyin: 'Jìrán fāng\'àn yǐjīng chéngshú, jiù àn chéngxù bānbù shīxíng ba.', vi: 'Phương án đã chín muồi rồi thì cứ theo trình tự ban bố thi hành.' },
        ],
      },
      hsk6: {
        hanzi: '陛下，中书省新拟的科举遴选条例与各地学馆奏报我都一一甄别过了，尚有几处牵涉寒门名额，特请您裁断！',
        pinyin: 'Bìxià, Zhōngshūshěng xīnnǐ de kējǔ línxuǎn tiáolì yǔ gèdì xuéguǎn zòubào wǒ dōu yīyī zhēnbié guo le, shàng yǒu jǐ chù qiānshè hánmén míng\'é, tè qǐng nín cáiduàn!',
        vi: 'Bệ hạ, điều lệ tuyển chọn khoa cử mới do Trung thư tỉnh dự thảo và tấu báo các học quán khắp nơi thiếp đều đã sàng lọc kỹ từng mục, còn vài chỗ liên quan tới chỉ tiêu hàn môn, đặc biệt thỉnh ngài quyết đoán!',
        suggestions: [
          { hanzi: '选贤与能岂分门第，唯有不拘一格降人才，方能让盛世薪火相传。', pinyin: 'Xuǎnxián yǔ néng qǐ fēn méndì, wéiyǒu bùjūyìgé jiàng réncái, fāngnéng ràng shèngshì xīnhuǒxiāngchuán.', vi: 'Chọn người hiền tài há lại phân biệt xuất thân, chỉ có không câu nệ khuôn sáo đón nhân tài mới giúp thịnh thế nối tiếp lâu dài.' },
          { hanzi: '清鸾向来处事果断周详，既已核验妥帖，便依你拟定的章程推行。', pinyin: 'Qīngluán xiànglái chǔshì guǒduàn zhōuxiáng, jì yǐ héyàn tuǒtiē, biàn yī nǐ nǐdìng de zhāngchéng tuīxíng.', vi: 'Thanh Loan xưa nay xử sự quyết đoán chu toàn, đã kiểm định thỏa đáng thì cứ theo điều lệ nàng vạch ra mà thi hành.' },
          { hanzi: '地方官吏若有敷衍塞责者，御史台自当严加问责，绝不姑息。', pinyin: 'Dìfāng guānlì ruò yǒu fūyǎnsèzé zhě, Yùshǐtái zì dāng yánjiā wènzé, jué bù gūxī.', vi: 'Quan lại địa phương hễ có kẻ làm qua loa tắc trách, Ngự sử đài ắt nghiêm khắc truy cứu, tuyệt không dung túng.' },
        ],
      },
    },
    su_mingyue: {
      hsk1: {
        hanzi: '欢迎光临西市商会！公子今天想买茶还是丝绸？',
        pinyin: 'Huānyíng guānglín Xīshì shānghuì! Gōngzǐ jīntiān xiǎng mǎi chá háishi sīchóu?',
        vi: 'Hoan nghênh quang lâm thương hội Tây Thị! Hôm nay công tử muốn mua trà hay lụa là?',
        suggestions: [
          { hanzi: '请问，这个茶多少钱？', pinyin: 'Qǐng wèn, zhège chá duōshao qián?', vi: 'Xin hỏi, loại trà này bao nhiêu tiền?' },
          { hanzi: '我想买两杯好茶。', pinyin: 'Wǒ xiǎng mǎi liǎng bēi hǎo chá.', vi: 'Ta muốn mua hai chén trà ngon.' },
          { hanzi: '谢谢苏小姐，我来看看朋友。', pinyin: 'Xièxie Sū xiǎojiě, wǒ lái kànkan péngyou.', vi: 'Cảm ơn Tô tiểu thư, ta tới thăm bằng hữu.' },
        ],
      },
      hsk2: {
        hanzi: '李大人来得真早！我正在查银两账本呢，您今天怎么这么快就到了？',
        pinyin: 'Lǐ dàrén lái de zhēn zǎo! Wǒ zhèngzài chá yínliǎng zhàngběn ne, nín jīntiān zěnme zhème kuài jiù dào le?',
        vi: 'Lý đại nhân tới sớm quá! Thiếp đang kiểm sổ ngân lượng đây, hôm nay sao ngài tới nhanh thế?',
        suggestions: [
          { hanzi: '因为事情非常重要，所以我七点就出发了！', pinyin: 'Yīnwèi shìqing fēicháng zhòngyào, suǒyǐ wǒ qī diǎn jiù chūfā le!', vi: 'Vì sự việc vô cùng quan trọng nên 7 giờ ta đã xuất phát rồi!' },
          { hanzi: '这块银子比真银轻一点儿，你看看！', pinyin: 'Zhè kuài yínzi bǐ zhēnyín qīng yìdiǎnr, nǐ kànkan!', vi: 'Thỏi bạc này nhẹ hơn bạc thật một chút, nàng xem thử!' },
          { hanzi: '从西市到运河码头，坐船要多长时间？', pinyin: 'Cóng Xīshì dào yùnhé mǎtóu, zuòchuán yào duōcháng shíjiān?', vi: 'Từ Tây Thị đến bến kênh đào đi thuyền mất bao lâu?' },
        ],
      },
      hsk3: {
        hanzi: '李大人，凉州夜市又热闹又复杂，我们一边品茶一边盯着红骆驼商队吧！',
        pinyin: 'Lǐ dàrén, Liángzhōu yèshì yòu rènao yòu fùzá, wǒmen yìbiān pǐnchá yìbiān dīngzhe Hóngluòtuo shāngduì ba!',
        vi: 'Lý đại nhân, chợ đêm Lương Châu vừa náo nhiệt vừa phức tạp, ta vừa thưởng trà vừa dõi theo thương đoàn Lạc Đà Đỏ nhé!',
        suggestions: [
          { hanzi: '这些箱子又重又奇怪，里面不但有假银，而且有铁箭！', pinyin: 'Zhèxiē xiāngzi yòu zhòng yòu qíguài, lǐmiàn búdàn yǒu jiǎyín, érqiě yǒu tiějiàn!', vi: 'Mấy rương này vừa nặng vừa lạ, bên trong không những có bạc giả mà còn có tên sắt!' },
          { hanzi: '只有查清贪官，西域商路才能真正公平！', pinyin: 'Zhǐyǒu cháqīng tānguān, Xīyù shānglù cáinéng zhēnzhèng gōngpíng!', vi: 'Chỉ có tra rõ tham quan thì thương lộ Tây Vực mới thật sự công bằng!' },
          { hanzi: '谢谢苏小姐，没有你的支持，我绝对办不成！', pinyin: 'Xièxie Sū xiǎojiě, méiyǒu nǐ de zhīchí, wǒ juéduì bàn buchéng!', vi: 'Cảm ơn Tô tiểu thư, không có nàng ủng hộ ta tuyệt đối không làm nổi!' },
        ],
      },
      hsk4: {
        hanzi: '李尚书，由于有人在西市恶意散播谣言，因此丝绸价格暴涨三倍，我们要不要立刻开仓平抑物价？',
        pinyin: 'Lǐ Shàngshū, yóuyú yǒurén zài Xīshì èyì sànbō yáoyán, yīncǐ sīchóu jiàgé bàozhǎng sānbèi, wǒmen yàobuyào lìkè kāicāng píngyì wùjià?',
        vi: 'Lý Thượng thư, do có kẻ ác ý tung tin đồn ở Tây Thị nên giá tơ lụa tăng gấp ba lần, ta có nên lập tức mở kho bình ổn vật giá không?',
        suggestions: [
          { hanzi: '马上开仓！无论他们怎么炒作，市场供给一增加价格就会稳定。', pinyin: 'Mǎshàng kāicāng! Wúlùn tāmen zěnme chǎozuò, shìchǎng gōngjǐ yì zēngjiā jiàgé jiù huì wěndìng.', vi: 'Mở kho ngay! Bất luận chúng thổi giá thế nào, nguồn cung vừa tăng giá sẽ ổn định ngay.' },
          { hanzi: '这场商战不是偶然，而是幕后黑手故意制造的混乱。', pinyin: 'Zhè chǎng shāngzhàn búshì ǒurán, érshì mùhòu hēishǒu gùyì zhìzào de hùnluàn.', vi: 'Trận thương chiến này không phải ngẫu nhiên, mà là hỗn loạn do kẻ chủ mưu cố ý dựng nên.' },
          { hanzi: '只要百姓恢复信任，投机者反而会亏得血本无归！', pinyin: 'Zhǐyào bǎixìng huīfù xìnrèn, tóujīzhě fǎn\'ér huì kuī de xuèběnwúguī!', vi: 'Chỉ cần bách tính lấy lại niềm tin, đám đầu cơ trái lại sẽ lỗ trắng tay!' },
        ],
      },
      hsk5: {
        hanzi: '陛下，国库改革后的首批通商银票已经通行东西两市，丝路关税也比去年增长了三成！',
        pinyin: 'Bìxià, guókù gǎigé hòu de shǒupī tōngshāng yínpiào yǐjīng tōngxíng Dōngxī liǎngshì, sīlù guānshuì yě bǐ qùnián zēngzhǎng le sānchéng!',
        vi: 'Bệ hạ, đợt ngân phiếu thông thương đầu tiên sau cải cách quốc khố đã lưu hành khắp Đông Tây lưỡng thị, thuế quan Con đường Tơ lụa cũng tăng ba phần so với năm ngoái!',
        suggestions: [
          { hanzi: '这既稳定了物价，又促进了大唐与西域的贸易繁荣！', pinyin: 'Zhè jì wěndìng le wùjià, yòu cùjìn le Dàtáng yǔ Xīyù de màoyì fánróng!', vi: 'Việc này vừa ổn định vật giá, vừa thúc đẩy phồn vinh mậu dịch giữa Đại Đường và Tây Vực!' },
          { hanzi: '经济乃立国之本，必须始终保持公开透明的制度。', pinyin: 'Jīngjì nǎi lìguó zhī běn, bìxū shǐzhōng bǎochí gōngkāi tòumíng de zhìdù.', vi: 'Kinh tế là gốc lập quốc, phải luôn giữ vững thể chế công khai minh bạch.' },
          { hanzi: '明月以商道安邦，功不可没，理应受此重任。', pinyin: 'Míngyuè yǐ shāngdào ānbāng, gōngbùkěmò, lǐyīng shòu cǐ zhòngrèn.', vi: 'Minh Nguyệt dùng thương đạo an bang, công lao không nhỏ, đáng gánh trọng trách này.' },
        ],
      },
      hsk6: {
        hanzi: '陛下，海上丝路与陆上商道如今齐头并进，扬州与广州港口的番舶络绎不绝，然市舶税收如何兼顾宽松与规范，还望圣裁。',
        pinyin: 'Bìxià, hǎishàng sīlù yǔ lùshàng shāngdào rújīn qítóubìngjìn, Yángzhōu yǔ Guǎngzhōu gǎngkǒu de fānbó luòyìbùjué, rán shìbó shuìshōu rúhé jiāngù kuānsōng yǔ guīfàn, hái wàng shèngcái.',
        vi: 'Bệ hạ, Con đường Tơ lụa trên biển và trên bộ nay cùng tiến bước, thuyền buôn ngoại bang tại cảng Dương Châu và Quảng Châu tấp nập không ngớt, song thu thuế thị bạc làm sao dung hòa giữa thông thoáng và quy củ, kính mong thánh thượng định đoạt.',
        suggestions: [
          { hanzi: '对外开放贵在互惠共赢，既要简化繁文缛节，亦当严防走私牟利。', pinyin: 'Duìwài kāifàng guì zài hùhuì gòngyíng, jì yào jiǎnhuà fánwénrùjié, yì dāng yánfáng zǒusī móulì.', vi: 'Mở cửa đối ngoại quý ở đôi bên cùng có lợi, vừa phải tinh giản thủ tục rườm rà, vừa cần nghiêm phòng buôn lậu trục lợi.' },
          { hanzi: '明月深谙海内外商情，可令市舶司先在扬州试行新税则，以观成效。', pinyin: 'Míngyuè shēn\'ān hǎinèiwài shāngqíng, kě lìng Shìbósī xiān zài Yángzhōu shìxíng xīn shuìzé, yǐ guān chéngxiào.', vi: 'Minh Nguyệt tinh thông thương tình trong ngoài, có thể lệnh Ty Thị Bạc thí điểm biểu thuế mới tại Dương Châu trước để xem hiệu quả.' },
          { hanzi: '长安万国来朝之象，背后正是百业兴旺与财赋充盈的根基。', pinyin: 'Cháng\'ān wànguó láicháo zhī xiàng, bèihòu zhèngshì bǎiyè xīngwàng yǔ cáifù chōngyíng de gēnjī.', vi: 'Cảnh tượng vạn quốc triều bái Trường An, phía sau chính là nền tảng trăm nghề hưng thịnh và tài khố dồi dào.' },
        ],
      },
    },
    ye_qingyao: {
      hsk1: {
        hanzi: '公子，水亭风凉，你最近身体好吗？请喝一杯热茶。',
        pinyin: 'Gōngzǐ, shuǐtíng fēng liáng, nǐ zuìjìn shēntǐ hǎo ma? Qǐng hē yì bēi rè chá.',
        vi: 'Công tử, thủy tạ gió mát, gần đây sức khỏe ngài có tốt không? Mời dùng một chén trà nóng.',
        suggestions: [
          { hanzi: '谢谢叶姑娘！我身体很好。', pinyin: 'Xièxie Yè gūniang! Wǒ shēntǐ hěn hǎo.', vi: 'Cảm ơn Diệp cô nương! Sức khỏe ta rất tốt.' },
          { hanzi: '茶很热，很好喝！', pinyin: 'Chá hěn rè, hěn hǎohē!', vi: 'Trà rất nóng, uống rất ngon!' },
          { hanzi: '你今天忙不忙？', pinyin: 'Nǐ jīntiān máng bù máng?', vi: 'Hôm nay nàng có bận không?' },
        ],
      },
      hsk2: {
        hanzi: '李公子看起来有点儿累，最近按时吃药休息了吗？',
        pinyin: 'Lǐ gōngzǐ kàn qǐlái yǒudiǎnr lèi, zuìjìn ànshí chīyào xiūxi le ma?',
        vi: 'Lý công tử trông hơi mệt rồi, gần đây ngài có uống thuốc nghỉ ngơi đúng giờ không?',
        suggestions: [
          { hanzi: '我已经吃药了，现在身体比昨天好多了！', pinyin: 'Wǒ yǐjīng chīyào le, xiànzài shēntǐ bǐ zuótiān hǎo duō le!', vi: 'Ta đã uống thuốc rồi, giờ sức khỏe khá hơn hôm qua nhiều!' },
          { hanzi: '谢谢你的帮助，你查药查得很清楚！', pinyin: 'Xièxie nǐ de bāngzhù, nǐ chá yào chá de hěn qīngchu!', vi: 'Cảm ơn sự giúp đỡ của nàng, nàng kiểm dược rất rõ ràng!' },
          { hanzi: '我希望你也要多休息。', pinyin: 'Wǒ xīwàng nǐ yě yào duō xiūxi.', vi: 'Ta hy vọng nàng cũng nghỉ ngơi nhiều hơn.' },
        ],
      },
      hsk3: {
        hanzi: '李大人，我把解毒丸和清热茶包都分好了，越进沙漠越要保重身体！',
        pinyin: 'Lǐ dàrén, wǒ bǎ jiědúwán hé qīngrè chábāo dōu fēnhǎo le, yuè jìn shāmò yuè yào bǎozhòng shēntǐ!',
        vi: 'Lý đại nhân, thiếp đã chia sẵn hoàn giải độc và trà thanh nhiệt rồi, càng vào sâu sa mạc càng phải giữ sức khỏe!',
        suggestions: [
          { hanzi: '谢谢叶姑娘，我一定会按时喝药茶的！', pinyin: 'Xièxie Yè gūniang, wǒ yídìng huì ànshí hē yàochá de!', vi: 'Cảm ơn Diệp cô nương, ta nhất định sẽ uống trà thuốc đúng giờ!' },
          { hanzi: '我看清楚了，草料里是不是混着迷魂草？', pinyin: 'Wǒ kàn qīngchu le, cǎoliào lǐ shìbúshì hùn zhe míhúncǎo?', vi: 'Ta nhìn rõ rồi, trong cỏ khô có phải trộn cỏ mê hồn không?' },
          { hanzi: '大家再坚持一下，只要走出石谷就能到敦煌了。', pinyin: 'Dàjiā zài jiānchí yíxià, zhǐyào zǒuchū shígǔ jiù néng dào Dūnhuáng le.', vi: 'Mọi người cố thêm chút nữa, chỉ cần ra khỏi hẻm đá là tới Đôn Hoàng rồi.' },
        ],
      },
      hsk4: {
        hanzi: '殿下，尽管银针验不出这双生毒，可是我已经配好解药，国宴御酒也悄悄换成平安酒了！',
        pinyin: 'Diànxià, jǐnguǎn yínzhēn yànbuchū zhè shuāngshēngdú, kěshì wǒ yǐjīng pèihǎo jiěyào, guóyàn yùjiǔ yě qiāoqiāo huànchéng píng\'ānjiǔ le!',
        vi: 'Điện hạ, mặc dù ngân châm không thử ra Độc Song Sinh này, nhưng thiếp đã điều chế xong thuốc giải và lặng lẽ đổi ngự tửu Quốc yến thành rượu bình an rồi!',
        suggestions: [
          { hanzi: '多亏你即使再辛苦也不放弃，今晚国宴才能化险为夷！', pinyin: 'Duōkuī nǐ jíshǐ zài xīnkǔ yě bù fàngqì, jīnwǎn guóyàn cáinéng huàxiǎnwéiyí!', vi: 'Nhờ nàng cho dù vất vả tới đâu cũng không bỏ cuộc, Quốc yến tối nay mới hóa nguy thành an!' },
          { hanzi: '他们难道以为双生毒无色无味，就没人能发现真相吗？', pinyin: 'Tāmen nándào yǐwéi shuāngshēngdú wúsè wúwèi, jiù méirén néng fāxiàn zhēnxiàng ma?', vi: 'Chúng chẳng lẽ tưởng Độc Song Sinh không màu không mùi thì chẳng ai phát hiện ra chân tướng sao?' },
          { hanzi: '你忙了两夜一定累坏了，国宴结束后请务必好好休息。', pinyin: 'Nǐ máng le liǎng yè yídìng lèihuài le, guóyàn jiéshù hòu qǐng wùbì hǎohāo xiūxi.', vi: 'Nàng bận hai đêm chắc mệt lả rồi, xong Quốc yến xin nhất định nghỉ ngơi cho khỏe.' },
        ],
      },
      hsk5: {
        hanzi: '陛下，各地新建的官办医馆已全部投入使用，而且《大唐惠民药典》也正式刊印分发了！',
        pinyin: 'Bìxià, gèdì xīnjiàn de guānbàn yīguǎn yǐ quánbù tóurù shǐyòng, érqiě 《Dàtáng Huìmín Yàodiǎn》 yě zhèngshì kānyìn fēnfā le!',
        vi: 'Bệ hạ, các y quán công lập mới xây ở khắp nơi đều đã đưa vào hoạt động, hơn nữa bộ Đại Đường Huệ Dân Dược Điển cũng đã chính thức in ấn phát hành!',
        suggestions: [
          { hanzi: '治国如同医病，不仅要治标，更要固本培元。', pinyin: 'Zhìguó rútóng yībìng, bùjǐn yào zhìbiāo, gèng yào gùběnpéiyuán.', vi: 'Trị quốc cũng như chữa bệnh, không chỉ trị ngọn mà càng phải bồi bổ gốc rễ.' },
          { hanzi: '哪怕远在边疆的百姓，也能享受到安康与保障。', pinyin: 'Nǎpà yuǎnzài biānjiāng de bǎixìng, yě néng xiǎngshòu dào ānkāng yǔ bǎozhàng.', vi: 'Cho dù bách tính nơi biên cương xa xôi cũng được hưởng bình an và bảo hộ.' },
          { hanzi: '青瑶心怀苍生，正是太医院最可敬的砥柱。', pinyin: 'Qīngyáo xīnhuái cāngshēng, zhèngshì Tàiyīyuàn zuì kějìng de dǐzhù.', vi: 'Thanh Dao ôm hoài bão thương dân, chính là trụ cột đáng kính nhất của Thái y viện.' },
        ],
      },
      hsk6: {
        hanzi: '陛下，淮南灾区虽已退水，然余疫未绝，臣妾拟推行防疫十策并开放州府药库，惟恐力有未逮，请陛下准行。',
        pinyin: 'Bìxià, Huáinán zāiqū suī yǐ tuìshuǐ, rán yúyì wèi jué, chénqiè nǐ tuīxíng fángyì shícè bìng kāifàng zhōufǔ yàokù, wéikǒng lìyǒuwèidài, qǐng Bìxià zhǔnxíng.',
        vi: 'Bệ hạ, vùng lũ Hoài Nam nước tuy đã rút song dịch bệnh dư âm chưa dứt, thần thiếp định ban hành Mười kế phòng dịch và mở kho dược phẩm châu phủ, chỉ e sức mọn khó kham, kính xin Bệ hạ chuẩn y.',
        suggestions: [
          { hanzi: '救民如救火，药库与赈灾银粮随你调遣，万不可让瘟疫蔓延。', pinyin: 'Jiùmín rú jiùhuǒ, yàokù yǔ zhènzāi yínliáng suí nǐ diàoqiǎn, wàn bùkě ràng wēnyì mànyán.', vi: 'Cứu dân như cứu hỏa, kho thuốc và ngân lương cứu tế cứ tùy nàng điều động, tuyệt đối không để dịch bệnh lan rộng.' },
          { hanzi: '凡事预则立不预则废，各地州府均应设立常备疫防案卷以备不时之需。', pinyin: 'Fánshì yù zé lì bú yù zé fèi, gèdì zhōufǔ jūn yīng shèlì chángbèi yìfáng ànjuàn yǐ bèi bùshízhīxū.', vi: 'Mọi việc có dự phòng thì thành, không dự phòng thì bại; các châu phủ đều nên lập hồ sơ phòng dịch thường trực phòng khi hữu sự.' },
          { hanzi: '青瑶仁心仁术、亲赴疫区，朕遣禁军护送太医同往以助一臂之力。', pinyin: 'Qīngyáo rénxīn rénshù, qīnfù yìqū, zhèn qiǎn jìnjūn hùsòng tàiyī tóngwǎng yǐ zhù yíbìzhīlì.', vi: 'Thanh Dao nhân tâm nhân thuật, thân chinh vùng dịch, trẫm phái cấm quân hộ tống thái y đi cùng góp một tay.' },
        ],
      },
    },
    murong_shuang: {
      hsk1: {
        hanzi: '李公子！长安城晚上人不多，你要去哪儿？',
        pinyin: 'Lǐ gōngzǐ! Cháng\'ān chéng wǎnshang rén bù duō, nǐ yào qù nǎr?',
        vi: 'Lý công tử! Thành Trường An buổi tối ít người, công tử định đi đâu?',
        suggestions: [
          { hanzi: '慕容将军你好！我去西市找朋友。', pinyin: 'Mùróng jiāngjūn nǐ hǎo! Wǒ qù Xīshì zhǎo péngyou.', vi: 'Chào Mộ Dung tướng quân! Ta tới Tây Thị tìm bạn.' },
          { hanzi: '今天晚上很冷，谢谢你帮忙！', pinyin: 'Jīntiān wǎnshang hěn lěng, xièxie nǐ bāngmáng!', vi: 'Tối nay rất lạnh, cảm ơn tướng quân giúp đỡ!' },
          { hanzi: '我们一起去吧！', pinyin: 'Wǒmen yìqǐ qù ba!', vi: 'Chúng ta cùng đi nhé!' },
        ],
      },
      hsk2: {
        hanzi: '李大人，外面下雪了！那条黑船正往西边走，我们马上追吗？',
        pinyin: 'Lǐ dàrén, wàimiàn xiàxuě le! Nà tiáo hēichuán zhèng wǎng xībiān zǒu, wǒmen mǎshàng zhuī ma?',
        vi: 'Lý đại nhân, bên ngoài đổ tuyết rồi! Chiếc thuyền đen kia đang đi về phía Tây, ta đuổi ngay chứ?',
        suggestions: [
          { hanzi: '码头离这里很近，我们马上往西边走！', pinyin: 'Mǎtóu lí zhèlǐ hěn jìn, wǒmen mǎshàng wǎng xībiān zǒu!', vi: 'Bến thuyền cách đây rất gần, ta lập tức đi về phía Tây!' },
          { hanzi: '我可以上船检查船舱吗？', pinyin: 'Wǒ kěyǐ shàngchuán jiǎnchá chuáncāng ma?', vi: 'Ta có thể lên thuyền kiểm tra khoang thuyền không?' },
          { hanzi: '因为下雪路很滑，大家一定要小心！', pinyin: 'Yīnwèi xiàxuě lù hěn huá, dàjiā yídìng yào xiǎoxīn!', vi: 'Vì tuyết rơi đường rất trơn, mọi người nhất định phải cẩn thận!' },
        ],
      },
      hsk3: {
        hanzi: '李钦差！玉门关外风沙越来越大，我把骑兵都调过来了，随时可以行动！',
        pinyin: 'Lǐ qīnchāi! Yùménguān wài fēngshā yuèláiyuè dà, wǒ bǎ qíbīng dōu diào guòlái le, suíshí kěyǐ xíngdòng!',
        vi: 'Lý Khâm sai! Ngoài Ngọc Môn Quan bão cát càng lúc càng lớn, ta đã điều kỵ binh tới đủ rồi, lúc nào cũng hành động được!',
        suggestions: [
          { hanzi: '只要有慕容将军保护，刺客绝对过不来！', pinyin: 'Zhǐyào yǒu Mùróng jiāngjūn bǎohù, cìkè juéduì guòbulái!', vi: 'Chỉ cần có Mộ Dung tướng quân bảo vệ, thích khách tuyệt đối không qua nổi!' },
          { hanzi: '好险！刚才桥板被人锯断，马车差点儿翻了！', pinyin: 'Hǎoxiǎn! Gāngcái qiáobǎn bèi rén jùduàn, mǎchē chàdiǎnr fān le!', vi: 'Nguy quá! Vừa rồi ván cầu bị cưa đứt, xe ngựa suýt nữa lật rồi!' },
          { hanzi: '为了边关的公平，我们今天就把贪官彻底查清！', pinyin: 'Wèile biānguān de gōngpíng, wǒmen jīntiān jiù bǎ tānguān chèdǐ cháqīng!', vi: 'Vì sự công bằng của biên ải, hôm nay ta tra rõ tham quan triệt để!' },
        ],
      },
      hsk4: {
        hanzi: '殿下！大明宫四座宫门我已布防妥当，一旦宰相私兵敢有异动，禁卫军立刻合围！',
        pinyin: 'Diànxià! Dàmínggōng sì zuò gōngmén wǒ yǐ bùfáng tuǒdang, yídàn Zǎixiàng sībīng gǎn yǒu yìdòng, jìnwèijūn lìkè héwéi!',
        vi: 'Điện hạ! Bốn cửa Đại Minh Cung ta đều đã bố phòng ổn thỏa, một khi tư binh Tể tướng dám có dị động, Cấm vệ quân lập tức khép vòng vây!',
        suggestions: [
          { hanzi: '明日早朝不仅关系到真相，更关系到长安百姓的和平！', pinyin: 'Míngrì zǎocháo bùjǐn guānxi dào zhēnxiàng, gèng guānxi dào Cháng\'ān bǎixìng de hépíng!', vi: 'Buổi sớm triều ngày mai không chỉ liên quan tới chân tướng, mà còn liên quan tới hòa bình bách tính Trường An!' },
          { hanzi: '无论前方还有多少考验，只要我们同心协力就一定能赢！', pinyin: 'Wúlùn qiánfāng hái yǒu duōshao kǎoyàn, zhǐyào wǒmen tóngxīnxiélì jiù yídìng néng yíng!', vi: 'Bất luận phía trước còn bao nhiêu thử thách, chỉ cần đồng lòng hiệp lực nhất định sẽ thắng!' },
          { hanzi: '西苑那一战幸亏有你挡住暗卫，请一定要保重自己！', pinyin: 'Xīyuàn nà yí zhàn xìngkuī yǒu nǐ dǎngzhù ànwèi, qǐng yídìng yào bǎozhòng zìjǐ!', vi: 'Trận Tây Uyển may nhờ có nàng chặn ám vệ, xin nhất định giữ gìn bản thân!' },
        ],
      },
      hsk5: {
        hanzi: '陛下！北疆六镇边军全部完成休整换防，各族使节也已备好国书前来长安贺寿朝觐！',
        pinyin: 'Bìxià! Běijiāng liùzhèn biānjūn quánbù wánchéng xiūzhěng huànfáng, gèzú shǐjié yě yǐ bèihǎo guóshū qiánlái Cháng\'ān hèshòu cháojìn!',
        vi: 'Bệ hạ! Biên quân sáu trấn Bắc Cương đều đã chỉnh đốn đổi phòng xong xuôi, sứ tiết các tộc cũng đã chuẩn bị quốc thư tới Trường An triều kiến chúc mừng!',
        suggestions: [
          { hanzi: '止戈为武，唯有实力与仁德并重，方能迎得万邦来朝。', pinyin: 'Zhǐgēwéiwǔ, wéiyǒu shílì yǔ réndé bìngzhòng, fāngnéng yíngdé wànbāng láicháo.', vi: 'Dừng đao binh mới là võ đức, chỉ khi thực lực và nhân đức song hành mới đón được vạn bang triều bái.' },
          { hanzi: '边疆安宁，多亏慕容大将军多年以来的坚守与忠诚！', pinyin: 'Biānjiāng ānníng, duōkuī Mùróng Dàjiāngjūn duōnián yǐlái de jiānshǒu yǔ zhōngchéng!', vi: 'Biên cương an ninh phần lớn nhờ Mộ Dung Đại tướng quân bao năm qua kiên thủ và trung thành!' },
          { hanzi: '今日含元殿大庆，也是新盛世正式启程的开端！', pinyin: 'Jīnrì Hányuándiàn dàqìng, yě shì xīn shèngshì zhèngshì qǐchéng de kāiduān!', vi: 'Đại lễ Hàm Nguyên Điện hôm nay cũng là khởi đầu chính thức của một thịnh thế mới!' },
        ],
      },
      hsk6: {
        hanzi: '陛下！大唐万里海疆与西域安西都护府皆呈捷报，各国使节齐聚曲江观灯献瑞，然边军军纪不可有丝毫懈怠！',
        pinyin: 'Bìxià! Dàtáng wànlǐ hǎijiāng yǔ Xīyù Ānxī Dūhùfǔ jiē chéng jiébào, gèguó shǐjié qíjù Qǔjiāng guāndēng xiànruì, rán biānjūn jūnjì bùkě yǒu sīháo xièdài!',
        vi: 'Bệ hạ! Hải cương vạn dặm của Đại Đường cùng An Tây Đô hộ phủ nơi Tây Vực đều dâng tin thắng lợi, sứ tiết các nước tụ hội Khúc Giang ngắm đèn dâng điềm lành, song quân kỷ biên phòng tuyệt không thể buông lỏng mảy may!',
        suggestions: [
          { hanzi: '天下虽安，忘战必危；唯有赏罚分明、整肃军容，方得长治久安。', pinyin: 'Tiānxià suī ān, wàngzhàn bì wēi; wéiyǒu shǎngfá fēnmíng, zhěngsù jūnróng, fāng dé chángzhìjiǔ\'ān.', vi: 'Thiên hạ tuy yên bình, quên việc binh ắt gặp nguy; chỉ khi thưởng phạt phân minh, chỉnh đốn quân dung mới được trị vì dài lâu.' },
          { hanzi: '今日曲江盛会，大唐以礼乐文化感化四方，远胜于干戈相向。', pinyin: 'Jīnrì Qǔjiāng shènghuì, Dàtáng yǐ lǐyuè wénhuà gǎnhuà sìfāng, yuǎn shèng yú gāngē xiāngxiàng.', vi: 'Thịnh hội Khúc Giang hôm nay, Đại Đường lấy lễ nhạc văn hóa cảm hóa bốn phương, hơn hẳn cảnh đao binh tương tàn.' },
          { hanzi: '慕容大将军忠勇兼备，从今往后，这盛世山河便交由你我共同守护！', pinyin: 'Mùróng Dàjiāngjūn zhōngyǒng jiānbèi, cóngjīnwǎnghòu, zhè shèngshì shānhé biàn jiāoyóu nǐ wǒ gòngtóng shǒuhù!', vi: 'Mộ Dung Đại tướng quân trung dũng vẹn toàn, từ nay về sau, giang sơn thịnh thế này giao cho nàng và ta cùng nhau trấn giữ!' },
        ],
      },
    },
  };

  const chosen = openings[heroine.id][activeArc];

  return {
    message: {
      id: `opening-${heroine.id}-${activeArc}-${episode.id}`,
      role: 'model',
      hanzi: chosen.hanzi,
      pinyin: chosen.pinyin,
      vi: chosen.vi,
      mood: 'neutral',
    },
    suggestions: chosen.suggestions,
  };
}

export default function AiRoleplayStage({
  activeArc,
  episode,
  activeHeroine,
  activeScene,
  backdropUrl,
  scenePictureUrl,
  portraitUrl,
  activeBond,
  speed,
  showPinyin,
  showVietnamese,
  onEarnReputation,
  onEarnBond,
  onMasterPhrase,
  onOpenWritingByHanzi,
}: AiRoleplayStageProps) {
  const initialState = useMemo(
    () => getHeroineOpening(activeHeroine, activeArc, episode),
    [activeHeroine, activeArc, episode]
  );

  const [messages, setMessages] = useState<AiChatMessage[]>([initialState.message]);
  const [suggestions, setSuggestions] = useState<SuggestedReply[]>(initialState.suggestions);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedInput, setLastFailedInput] = useState<string | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [latestMood, setLatestMood] = useState<'neutral' | 'praise' | 'thinking'>('neutral');

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const speechRecognitionSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as Record<string, unknown>;
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const vocabTokens = useMemo(
    () =>
      episode.vocabFocus
        .split(/[,，、]+/)
        .map((v) => v.trim())
        .filter(Boolean)
        .slice(0, 12),
    [episode.vocabFocus]
  );

  const bondStage = getBondStage(activeBond);

  // Reset conversation cleanly when changing heroine, arc, or episode
  useEffect(() => {
    setMessages([initialState.message]);
    setSuggestions(initialState.suggestions);
    setInputText('');
    setErrorMsg(null);
    setLastFailedInput(null);
    setLatestMood('neutral');
  }, [initialState]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isLoading]);

  const handleSpeak = (text: string, id: string) => {
    setSpeakingId(id);
    speakChinese(text, speed, () => setSpeakingId(null));
    window.setTimeout(() => {
      setSpeakingId((prev) => (prev === id ? null : prev));
    }, 2400);
  };

  const handleToggleMic = () => {
    if (!speechRecognitionSupported) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const w = window as unknown as Record<string, new () => BrowserSpeechRecognition>;
    const SpeechRecCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRecCtor) return;

    const rec = new SpeechRecCtor();
    rec.lang = 'zh-CN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  const handleReset = () => {
    setMessages([initialState.message]);
    setSuggestions(initialState.suggestions);
    setInputText('');
    setErrorMsg(null);
    setLastFailedInput(null);
    setLatestMood('neutral');
  };

  const handleSend = async (overrideText?: string) => {
    const trimmed = (overrideText ?? inputText).trim();
    if (!trimmed || isLoading) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      hanzi: trimmed,
    };

    const historyForApi = messages.slice(-10).map((m) => ({
      role: m.role,
      text: m.hanzi,
    }));

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) {
      setInputText('');
    }
    setErrorMsg(null);
    setLastFailedInput(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/roleplay/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          heroineId: activeHeroine.id,
          hskLevel:
            activeArc === 'hsk6'
              ? 6
              : activeArc === 'hsk5'
                ? 5
                : activeArc === 'hsk4'
                  ? 4
                  : activeArc === 'hsk3'
                    ? 3
                    : activeArc === 'hsk2'
                      ? 2
                      : 1,
          episodeTitle: episode.title,
          episodeVocab: episode.vocabFocus,
          episodeGrammar: episode.grammarFocus,
          sceneName: activeScene.name,
          userMessage: trimmed,
          history: historyForApi,
        }),
      });

      const data = (await readApiJson(res)) as AiRoleplayApiResponse;
      if (!res.ok) {
        throw new Error(data.error || 'Không thể kết nối máy chủ AI. Vui lòng thử lại.');
      }

      const aiMsgId = `ai-${Date.now()}`;
      const aiMsg: AiChatMessage = {
        id: aiMsgId,
        role: 'model',
        hanzi: data.replyHanzi,
        pinyin: data.replyPinyin,
        vi: data.replyVi,
        mood: data.mood,
        coachFeedbackVi: data.coachFeedbackVi,
        correctedHanzi: data.correctedHanzi,
        correctedPinyin: data.correctedPinyin,
        usedTargetVocab: data.usedTargetVocab,
        affectionDelta: data.affectionDelta,
        reputationDelta: data.reputationDelta,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setLatestMood(data.mood);
      if (data.suggestedReplies && data.suggestedReplies.length > 0) {
        setSuggestions(data.suggestedReplies);
      }

      if (data.reputationDelta > 0) {
        onEarnReputation(data.reputationDelta);
      }
      if (data.affectionDelta > 0) {
        onEarnBond(activeHeroine.id, data.affectionDelta);
      }
      if (data.usedTargetVocab && data.usedTargetVocab.length > 0) {
        onMasterPhrase(`${data.replyHanzi} (${data.replyPinyin}) — ${data.replyVi}`);
      }

      handleSpeak(data.replyHanzi, aiMsgId);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Không thể kết nối gia sư AI lúc này. Vui lòng thử lại.';
      setErrorMsg(msg);
      setLastFailedInput(trimmed);
      // Roll back optimistic user bubble if request failed so retry does not duplicate
      setMessages((prev) => prev.filter((m) => m.id !== userMsg.id));
    } finally {
      setIsLoading(false);
    }
  };

  const handleInsertVocab = (word: string) => {
    handleSpeak(word, `vocab-${word}`);
    setInputText((prev) => (prev ? `${prev}${word}` : word));
  };

  const moodLabel =
    latestMood === 'praise'
      ? 'Tán thưởng · Rất tự nhiên'
      : latestMood === 'thinking'
        ? 'Gợi ý chỉnh câu'
        : `Đang đối thoại · ${activeScene.name}`;

  const moodChipClass =
    latestMood === 'praise'
      ? 'bg-[#28664B] text-[#FFFDF8] border-[#95D5B2]/60'
      : latestMood === 'thinking'
        ? 'bg-[#A46716] text-[#FFFDF8] border-[#FFD166]/60'
        : 'bg-[#1D120D]/85 text-[#FFE8B3] border-[#C88A2E]/60';

  const latestModelMessage = [...messages].reverse().find((m) => m.role === 'model');

  return (
    <div
      data-testid="ai-roleplay-stage"
      className="grid grid-cols-1 lg:grid-cols-12 bg-[#FAF3E3]"
    >
      {/* LEFT: Atmospheric Tang Character Theater & Active Episode Vocab Helper */}
      <div className="lg:col-span-5 relative flex flex-col justify-between bg-[#21140D] text-[#FFF6E5] border-b lg:border-b-0 lg:border-r border-[#C88A2E]/40 overflow-hidden">
        {/* Scene Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${backdropUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#170E09]/70 via-[#170E09]/55 to-[#1A100A]/95" />

        <div className="relative z-10 p-4 sm:p-5 flex flex-col h-full gap-4">
          {/* Status + Mood strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${moodChipClass}`}
            >
              {latestMood === 'praise' ? (
                <Sparkles className="w-3.5 h-3.5" />
              ) : latestMood === 'thinking' ? (
                <Lightbulb className="w-3.5 h-3.5" />
              ) : (
                <Heart className="w-3.5 h-3.5 text-[#FF758F] fill-[#FF758F]" />
              )}
              <span>{moodLabel}</span>
            </span>

            <span className="text-xs font-semibold text-[#F5CF76] font-mono-tabular">
              Tâm Ý {activeBond}/100 · {bondStage.label}
            </span>
          </div>

          {/* Framed Heroine Portrait */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#C88A2E]/75 bg-[#150C07] shadow-[0_14px_34px_rgba(0,0,0,0.5)] aspect-[16/10]">
            {scenePictureUrl && (
              <img
                data-testid="ai-roleplay-scene-picture"
                src={scenePictureUrl}
                alt={`Bối cảnh: ${activeScene.name}`}
                className="absolute inset-0 w-full h-full object-cover select-none"
              />
            )}
            <img
              src={portraitUrl}
              alt={`${activeHeroine.name} (${activeHeroine.hanzi})`}
              referrerPolicy="no-referrer"
              className={
                scenePictureUrl
                  ? 'absolute bottom-3 left-3 z-10 w-[34%] aspect-[4/5] rounded-xl object-cover object-top border-2 border-[#F5CF76] shadow-[0_8px_20px_rgba(0,0,0,0.55)] select-none'
                  : 'w-full h-full object-cover object-top select-none'
              }
            />
            <div
              className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120B07]/95 via-[#120B07]/60 to-transparent pr-4 pt-8 pb-3 flex items-end justify-between gap-2 ${
                scenePictureUrl ? 'pl-[calc(34%+1.5rem)]' : 'pl-4'
              }`}
            >
              <div className="min-w-0">
                <p className={`font-display font-bold text-[#FFF8EB] ${scenePictureUrl ? 'text-base leading-snug sm:text-lg' : 'text-lg truncate'}`}>
                  {activeHeroine.name} · {activeHeroine.hanzi}
                </p>
                <p className="text-xs text-[#EED9B3] truncate">{activeHeroine.role}</p>
              </div>
              {latestModelMessage && (
                <button
                  type="button"
                  onClick={() => handleSpeak(latestModelMessage.hanzi, latestModelMessage.id)}
                  aria-label="Nghe lại câu mới nhất của nhân vật"
                  className="shrink-0 w-9 h-9 rounded-full bg-[#B84233] hover:bg-[#963124] text-[#FFFDF8] border border-[#FFD166]/60 flex items-center justify-center shadow-md cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Current Episode Curriculum Context + Click-to-Insert Vocab */}
          <div className="rounded-xl bg-[#2A1910]/90 border border-[#C88A2E]/45 p-3.5 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFD166]">
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Bối cảnh{' '}
                  {activeArc === 'hsk6'
                    ? 'HSK 6'
                    : activeArc === 'hsk5'
                      ? 'HSK 5'
                      : activeArc === 'hsk4'
                        ? 'HSK 4'
                        : activeArc === 'hsk3'
                          ? 'HSK 3'
                          : activeArc === 'hsk2'
                            ? 'HSK 2'
                            : 'HSK 1'}{' '}
                  · {episode.title}
                </span>
              </div>
            </div>
            <p className="text-xs text-[#E8D5B5] leading-relaxed">
              <strong className="text-[#FFF6E5]">Ngữ pháp mục tiêu:</strong> {episode.grammarFocus}
            </p>
            <div>
              <p className="text-[11px] font-semibold text-[#D6BA8E] mb-1.5">
                Bấm từ vựng để nghe & chèn nhanh vào câu trả lời:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {vocabTokens.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => handleInsertVocab(word)}
                    className="px-2.5 py-1 rounded-lg bg-[#3C2518] hover:bg-[#523322] border border-[#C88A2E]/45 text-xs font-hanzi font-semibold text-[#FFF4DC] transition-colors cursor-pointer"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Interactive Bilingual AI Roleplay Stream + Coach + Composer */}
      <div className="lg:col-span-7 flex flex-col h-[540px] lg:h-[580px] bg-[#FDF9F0]">
        {/* Sub-header */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#F3E5CA]/80 border-b border-[#C88A2E]/40">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#3B2416]">
              Đối Thoại Nhập Vai AI cùng {activeHeroine.name}
            </h3>
            <p className="text-xs text-[#6B4C35]">
              Bạn đóng vai <strong>{PROTAGONIST.name}</strong> · Gõ tiếng Trung, Pinyin hoặc tiếng Việt đều được sửa lỗi chi tiết
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EAD7B4] text-[#3B2416] border border-[#C88A2E]/50 text-xs font-semibold cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#B84233]" />
            <span>Làm mới</span>
          </button>
        </div>

        {/* Message List */}
        <div
          data-testid="ai-roleplay-messages"
          className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4"
        >
          {messages.map((msg) =>
            msg.role === 'user' ? (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#3B2416] text-[#FAF3E3] px-4 py-2.5 shadow-sm">
                  <p className="text-[11px] font-semibold text-[#F5CF76] mb-0.5">
                    {PROTAGONIST.name} (Bạn)
                  </p>
                  <p className="font-hanzi text-base leading-relaxed">{msg.hanzi}</p>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="space-y-2">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#FFFDF8] border border-[#C88A2E]/55 px-4 py-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#B84233] mb-1">
                        {activeHeroine.name} ({activeHeroine.hanzi})
                      </p>
                      <p className="font-hanzi text-lg font-bold text-[#1F120A] leading-snug">
                        {msg.hanzi}
                      </p>
                      {showPinyin && msg.pinyin && (
                        <p className="text-xs sm:text-sm font-medium text-[#7A5124] mt-1">
                          {msg.pinyin}
                        </p>
                      )}
                      {showVietnamese && msg.vi && (
                        <p className="text-xs sm:text-sm text-[#4A301F] mt-1 leading-relaxed">
                          {msg.vi}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSpeak(msg.hanzi, msg.id)}
                      aria-label={`Nghe ${msg.hanzi}`}
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                        speakingId === msg.id
                          ? 'bg-[#B84233] text-[#FFFDF8] border-[#B84233]'
                          : 'bg-[#F3E5CA] text-[#8A5A20] border-[#C88A2E]/50 hover:bg-[#E7D0A4]'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* AI Coach Feedback Card */}
                {msg.coachFeedbackVi && (
                  <div
                    data-testid="ai-coach-card"
                    className="max-w-[92%] ml-2 rounded-xl bg-[#F5ECD9] border border-[#C88A2E]/45 px-3.5 py-2.5 text-xs text-[#3B2416] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-bold text-[#28664B]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Góc Gia Sư Trường An</span>
                      </span>
                      <div className="flex items-center gap-2 font-mono-tabular font-bold">
                        {typeof msg.reputationDelta === 'number' && msg.reputationDelta > 0 && (
                          <span className="text-[#B84233]">+{msg.reputationDelta} Danh vọng</span>
                        )}
                        {typeof msg.affectionDelta === 'number' && msg.affectionDelta > 0 && (
                          <span className="text-[#28664B]">+{msg.affectionDelta} Tâm Ý</span>
                        )}
                      </div>
                    </div>

                    <p className="leading-relaxed text-[#3B2416]">{msg.coachFeedbackVi}</p>

                    {msg.correctedHanzi && (
                      <div className="rounded-lg bg-[#FFFDF8] border border-[#C88A2E]/45 px-3 py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#8A5A20]">
                            Cách nói tự nhiên hơn:
                          </p>
                          <p className="font-hanzi text-sm font-bold text-[#1F120A]">
                            {msg.correctedHanzi}
                          </p>
                          {msg.correctedPinyin && (
                            <p className="text-[11px] text-[#6B4C35]">{msg.correctedPinyin}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSpeak(msg.correctedHanzi!, `${msg.id}-fix`)}
                            aria-label="Nghe câu chuẩn"
                            className="w-8 h-8 rounded-lg bg-[#F3E5CA] hover:bg-[#E7D0A4] text-[#8A5A20] flex items-center justify-center cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenWritingByHanzi(msg.correctedHanzi!)}
                            aria-label="Tập viết chữ Hán câu này"
                            className="w-8 h-8 rounded-lg bg-[#B84233]/12 hover:bg-[#B84233]/20 text-[#B84233] flex items-center justify-center cursor-pointer"
                          >
                            <PenTool className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {msg.usedTargetVocab && msg.usedTargetVocab.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] font-semibold text-[#5F7A61]">
                          Từ mục tiêu đã dùng:
                        </span>
                        {msg.usedTargetVocab.map((v) => (
                          <span
                            key={v}
                            className="px-2 py-0.5 rounded bg-[#28664B]/12 text-[#28664B] font-hanzi font-bold text-[11px]"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#7A5124] px-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#B84233]" />
              <span>{activeHeroine.name} đang suy nghĩ lời hồi đáp...</span>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              data-testid="ai-roleplay-error"
              className="rounded-xl bg-[#FFF2F0] border border-[#B84233]/45 px-3.5 py-2.5 text-xs text-[#8E2F23] flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
              {lastFailedInput && (
                <button
                  type="button"
                  onClick={() => void handleSend(lastFailedInput)}
                  className="shrink-0 px-2.5 py-1 rounded-md bg-[#B84233] text-[#FFFDF8] font-semibold cursor-pointer"
                >
                  Thử lại
                </button>
              )}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* AI Suggested Quick Replies */}
        {suggestions.length > 0 && (
          <div className="px-4 sm:px-5 pt-2.5 pb-2 bg-[#FAF3E3] border-t border-[#C88A2E]/30">
            <p className="text-[11px] font-bold text-[#7A5124] mb-1.5">
              Gợi ý trả lời nhanh (bấm để gửi ngay):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((item, idx) => (
                <button
                  key={`${item.hanzi}-${idx}`}
                  type="button"
                  disabled={isLoading}
                  data-testid={`ai-suggestion-${idx}`}
                  onClick={() => void handleSend(item.hanzi)}
                  className="text-left px-3 py-1.5 rounded-lg bg-[#FFFDF8] hover:bg-[#F3E5CA] disabled:opacity-50 border border-[#C88A2E]/55 text-xs transition-colors cursor-pointer"
                >
                  <span className="font-hanzi font-bold text-[#B84233] mr-1.5">{item.hanzi}</span>
                  {showVietnamese && <span className="text-[#4A301F]">{item.vi}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend();
          }}
          className="px-4 sm:px-5 py-3 bg-[#F3E5CA]/90 border-t border-[#C88A2E]/45 flex items-center gap-2"
        >
          {speechRecognitionSupported && (
            <button
              type="button"
              onClick={handleToggleMic}
              disabled={isLoading}
              aria-label={isListening ? 'Dừng ghi âm giọng nói' : 'Nói tiếng Trung bằng micro'}
              className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border transition-colors cursor-pointer ${
                isListening
                  ? 'bg-[#B84233] text-[#FFFDF8] border-[#B84233] animate-pulse'
                  : 'bg-[#FFFDF8] hover:bg-[#EAD7B4] text-[#3B2416] border-[#C88A2E]/55'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}

          <input
            type="text"
            data-testid="ai-roleplay-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            maxLength={360}
            placeholder="Nhập tiếng Trung (VD: 你好，今天忙吗？) hoặc Pinyin..."
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#C88A2E]/60 text-sm text-[#1F120A] placeholder:text-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B84233]/40"
          />

          <button
            type="submit"
            data-testid="ai-roleplay-send"
            disabled={isLoading || !inputText.trim()}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B84233] hover:bg-[#963124] disabled:opacity-45 text-[#FFFDF8] text-sm font-bold shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
}
