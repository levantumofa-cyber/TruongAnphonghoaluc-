import type { HskLevelBundle } from './hskLevelBundles';
import { buildScriptBibleChallenge, registerEpisodeChallengeResolver } from './episodeChallenges';
import { getHsk5ExtendedForEpisodeId, getHsk5MetaForHoi, HSK5_EPISODES } from './hsk5EpisodesData';
import { HSK5_SCRIPT_BIBLE } from './hsk5ScriptBible';

const FIRST_ID = HSK5_EPISODES[0].id;

registerEpisodeChallengeResolver((episodeId) => {
  const hoi = episodeId - FIRST_ID + 1;
  if (hoi < 1 || hoi > 12) return null;
  const bible = HSK5_SCRIPT_BIBLE[hoi - 1];
  if (!bible) return null;
  return buildScriptBibleChallenge(episodeId, bible, getHsk5MetaForHoi(hoi).challenge, ['pei_zhaoli', 'shen_qingluan', 'murong_shuang']);
});

const bundle: HskLevelBundle = {
  level: 5,
  episodes: HSK5_EPISODES,
  getExtended: getHsk5ExtendedForEpisodeId,
};

export default bundle;
