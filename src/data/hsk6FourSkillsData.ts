import type { Hsk1FourSkillPack } from './hsk1Complete150Data';
import { HSK6_12HOI_FOUR_SKILL_PACKS_PART1 } from './hsk6FourSkillsPart1';
import { HSK6_12HOI_FOUR_SKILL_PACKS_PART2 } from './hsk6FourSkillsPart2';

/**
 * 12 GÓI LUYỆN 4 KỸ NĂNG (NGHE – NÓI – ĐỌC – VIẾT) CHUẨN HSK 6 · THIÊN 6: THỊNH THẾ TRƯỜNG AN
 */
export const HSK6_12HOI_FOUR_SKILL_PACKS: Record<number, Hsk1FourSkillPack> = {
  ...HSK6_12HOI_FOUR_SKILL_PACKS_PART1,
  ...HSK6_12HOI_FOUR_SKILL_PACKS_PART2,
};

export { HSK6_12HOI_FOUR_SKILL_PACKS_PART1, HSK6_12HOI_FOUR_SKILL_PACKS_PART2 };
