export type CanhPhase = 'dawn' | 'day' | 'dusk' | 'night';

export interface CanhInfo {
  hanzi: string;
  name: string;
  phase: CanhPhase;
}

/** The twelve two-hour watches (时辰), starting with 子时 at 23:00. */
const CANH = [
  { hanzi: '子时', name: 'Giờ Tý' },
  { hanzi: '丑时', name: 'Giờ Sửu' },
  { hanzi: '寅时', name: 'Giờ Dần' },
  { hanzi: '卯时', name: 'Giờ Mão' },
  { hanzi: '辰时', name: 'Giờ Thìn' },
  { hanzi: '巳时', name: 'Giờ Tỵ' },
  { hanzi: '午时', name: 'Giờ Ngọ' },
  { hanzi: '未时', name: 'Giờ Mùi' },
  { hanzi: '申时', name: 'Giờ Thân' },
  { hanzi: '酉时', name: 'Giờ Dậu' },
  { hanzi: '戌时', name: 'Giờ Tuất' },
  { hanzi: '亥时', name: 'Giờ Hợi' },
];

export function getCanh(date: Date = new Date()): CanhInfo {
  const h = date.getHours();
  const idx = Math.floor(((h + 1) % 24) / 2);
  const phase: CanhPhase = h >= 5 && h < 7 ? 'dawn' : h >= 7 && h < 17 ? 'day' : h >= 17 && h < 19 ? 'dusk' : 'night';
  return { ...CANH[idx], phase };
}
