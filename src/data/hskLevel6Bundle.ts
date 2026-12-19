import type { HskLevelBundle } from './hskLevelBundles';
import { buildScriptBibleChallenge, registerEpisodeChallengeResolver } from './episodeChallenges';
import { getHsk6ExtendedForEpisodeId, getHsk6MetaForHoi, HSK6_EPISODES } from './hsk6EpisodesData';
import { HSK6_SCRIPT_BIBLE } from './hsk6ScriptBible';

const FIRST_ID = HSK6_EPISODES[0].id;

registerEpisodeChallengeResolver((episodeId) => {
  const hoi = episodeId - FIRST_ID + 1;
  if (hoi < 1 || hoi > 12) return null;
  const bible = HSK6_SCRIPT_BIBLE[hoi - 1];
  if (!bible) return null;
  return buildScriptBibleChallenge(episodeId, bible, getHsk6MetaForHoi(hoi).challenge, ['pei_zhaoli', 'su_mingyue', 'ye_qingyao']);
});

const bundle: HskLevelBundle = {
  level: 6,
  episodes: HSK6_EPISODES,
  getExtended: getHsk6ExtendedForEpisodeId,
};

export default bundle;
