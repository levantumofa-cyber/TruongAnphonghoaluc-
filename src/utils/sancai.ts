/** 唐三彩 "tam thái" glaze accents, one per HSK level (lục, hổ phách, ngà, lam, tử, chu). */
export interface SancaiGlaze {
  name: string;
  base: string;
  light: string;
  ink: string;
}

export const SANCAI: Record<number, SancaiGlaze> = {
  1: { name: 'Lục', base: '#3F7A4A', light: '#DCEBD6', ink: '#1F4A2A' },
  2: { name: 'Hổ phách', base: '#B8772A', light: '#F6E2C2', ink: '#6A3F0E' },
  3: { name: 'Ngà', base: '#BFA978', light: '#F7F0DC', ink: '#5C4A22' },
  4: { name: 'Lam', base: '#2F5D8A', light: '#DCE7F2', ink: '#173550' },
  5: { name: 'Tử', base: '#6B3A5E', light: '#EEDDE8', ink: '#40203A' },
  6: { name: 'Chu', base: '#9B2C1B', light: '#F5DCD5', ink: '#5E180D' },
};

export function glazeFor(level: number): SancaiGlaze {
  return SANCAI[level] ?? SANCAI[1];
}
