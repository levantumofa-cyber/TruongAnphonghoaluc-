import type { HskLevelBundle } from './hskLevelBundles';
import { getHsk3ExtendedForEpisodeId, HSK3_EPISODES } from './hsk3EpisodesData';

const bundle: HskLevelBundle = {
  level: 3,
  episodes: HSK3_EPISODES,
  getExtended: getHsk3ExtendedForEpisodeId,
};

export default bundle;
