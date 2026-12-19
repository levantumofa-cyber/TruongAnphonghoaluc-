import type { HskLevelBundle } from './hskLevelBundles';
import { registerEpisodeChallengeResolver } from './episodeChallenges';
import { HSK2_CHALLENGES, HSK2_EPISODES } from './hsk2Data';
import { HSK2_HOI1_EXTENDED } from './hsk2Hoi1ExtendedData';
import { HSK2_HOI2_EXTENDED } from './hsk2Hoi2ExtendedData';
import { HSK2_HOI3_EXTENDED } from './hsk2Hoi3ExtendedData';
import { HSK2_HOI4_EXTENDED } from './hsk2Hoi4ExtendedData';
import { HSK2_HOI5_EXTENDED } from './hsk2Hoi5ExtendedData';
import { HSK2_HOI6_EXTENDED } from './hsk2Hoi6ExtendedData';
import { HSK2_HOI7_EXTENDED } from './hsk2Hoi7ExtendedData';
import { HSK2_HOI8_EXTENDED } from './hsk2Hoi8ExtendedData';
import { HSK2_HOI9_EXTENDED } from './hsk2Hoi9ExtendedData';
import { HSK2_HOI10_EXTENDED } from './hsk2Hoi10ExtendedData';
import { HSK2_HOI11_EXTENDED } from './hsk2Hoi11ExtendedData';
import { HSK2_HOI12_EXTENDED } from './hsk2Hoi12ExtendedData';

const HSK2_EXTENDED_BY_EPISODE_ID = {
  13: HSK2_HOI1_EXTENDED,
  14: HSK2_HOI2_EXTENDED,
  15: HSK2_HOI3_EXTENDED,
  16: HSK2_HOI4_EXTENDED,
  17: HSK2_HOI5_EXTENDED,
  18: HSK2_HOI6_EXTENDED,
  19: HSK2_HOI7_EXTENDED,
  20: HSK2_HOI8_EXTENDED,
  21: HSK2_HOI9_EXTENDED,
  22: HSK2_HOI10_EXTENDED,
  23: HSK2_HOI11_EXTENDED,
  24: HSK2_HOI12_EXTENDED,
} as const;

registerEpisodeChallengeResolver((episodeId) => HSK2_CHALLENGES[episodeId]);

const bundle: HskLevelBundle = {
  level: 2,
  episodes: HSK2_EPISODES,
  getExtended: (episodeId) =>
    HSK2_EXTENDED_BY_EPISODE_ID[episodeId as keyof typeof HSK2_EXTENDED_BY_EPISODE_ID] ?? null,
};

export default bundle;
