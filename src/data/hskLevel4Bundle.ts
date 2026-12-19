import type { HskLevelBundle } from './hskLevelBundles';
import { getHsk4ExtendedForEpisodeId, HSK4_EPISODES } from './hsk4EpisodesData';

const bundle: HskLevelBundle = {
  level: 4,
  episodes: HSK4_EPISODES,
  getExtended: getHsk4ExtendedForEpisodeId,
};

export default bundle;
