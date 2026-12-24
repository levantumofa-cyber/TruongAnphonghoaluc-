// Models often misread the cast's names (朝 as cháo) and slip in traditional characters,
// so both are put right after the answer comes back.

/** Canonical spelling of the cast. */
export const STORY_CAST = [
  { hanzi: '李朝修', pinyin: 'Lǐ Zhāoxiū', vi: 'Lý Triêu Tu', pinyinRe: /\bli ?(?:zh|ch)ao ?xiu\b/g, viRe: /\bly (?:trieu|chieu) tu\b/g },
  { hanzi: '裴昭璃', pinyin: 'Péi Zhāolí', vi: 'Bùi Chiêu Ly', pinyinRe: /\bpei ?zhao ?li\b/g, viRe: /\bbui chieu l[iy]\b/g },
  { hanzi: '沈清鸾', pinyin: 'Shěn Qīngluán', vi: 'Thẩm Thanh Loan', pinyinRe: /\bshen ?qing ?luan\b/g, viRe: /\btham thanh loan\b/g },
  { hanzi: '苏明月', pinyin: 'Sū Míngyuè', vi: 'Tô Minh Nguyệt', pinyinRe: /\bsu ?ming ?yue\b/g, viRe: /\bto minh nguyet\b/g },
  { hanzi: '叶青瑶', pinyin: 'Yè Qīngyáo', vi: 'Diệp Thanh Dao', pinyinRe: /\bye ?qing ?yao\b/g, viRe: /\bdiep thanh dao\b/g },
  { hanzi: '慕容霜', pinyin: 'Mùróng Shuāng', vi: 'Mộ Dung Sương', pinyinRe: /\bmu ?rong ?shuang\b/g, viRe: /\bmo dung suong\b/g },
];

/** Lower case without marks, one output character per input character, so positions match. */
function fold(text: string): string {
  return [...text]
    .map((ch) => {
      const base = ch.normalize('NFD')[0].toLowerCase();
      return base === 'đ' ? 'd' : base.length === ch.length ? base : ch;
    })
    .join('');
}

function replaceFolded(text: string, pattern: RegExp, replacement: string): string {
  let out = '';
  let end = 0;
  for (const match of fold(text).matchAll(pattern)) {
    out += text.slice(end, match.index) + replacement;
    end = match.index + match[0].length;
  }
  return out + text.slice(end);
}

export function fixNamesInPinyin(text: string): string {
  return STORY_CAST.reduce((t, c) => replaceFolded(t, c.pinyinRe, c.pinyin), text.normalize('NFC'));
}

export function fixNamesInVietnamese(text: string): string {
  return STORY_CAST.reduce((t, c) => replaceFolded(t, c.viRe, c.vi), text.normalize('NFC'));
}

// Common characters whose simplified form is unambiguous.
const TRADITIONAL = '裡裏這們個來說話學書買賣錢東車門問間時會對開關見長馬鳥魚飯館點還沒過進遠邊從後聽讀寫認識請謝誰愛歡樂覺現電視機風飛氣熱雲無樹葉紅綠藍黃頭髮臉腳醫藥傷麼嗎園國圖場報紙號樓燈舊離難雙雖讓給經結線緊總練習養親兒媽爺聲幾歲師帶當實寶條極業爾傳備價優兩區陽隊隨顏題願類驚靜龍';
const SIMPLIFIED = '里里这们个来说话学书买卖钱东车门问间时会对开关见长马鸟鱼饭馆点还没过进远边从后听读写认识请谢谁爱欢乐觉现电视机风飞气热云无树叶红绿蓝黄头发脸脚医药伤么吗园国图场报纸号楼灯旧离难双虽让给经结线紧总练习养亲儿妈爷声几岁师带当实宝条极业尔传备价优两区阳队随颜题愿类惊静龙';
const TO_SIMPLIFIED = new Map([...TRADITIONAL].map((ch, i) => [ch, [...SIMPLIFIED][i]]));

export function toSimplified(text: string): string {
  return [...text].map((ch) => TO_SIMPLIFIED.get(ch) ?? ch).join('');
}
