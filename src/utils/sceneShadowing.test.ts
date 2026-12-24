import test from 'node:test';
import assert from 'node:assert/strict';
import { isLearnerLine, recordingWindowMs, voiceForSpeaker } from './sceneShadowing';

test('characters keep a voice that fits them', () => {
  assert.equal(voiceForSpeaker('Lý Triêu Tu'), 'Puck');
  assert.equal(voiceForSpeaker('Bùi Chiêu Ly'), 'Kore');
  assert.equal(voiceForSpeaker('Lâm Tú Anh'), 'Zephyr');
  assert.equal(voiceForSpeaker('Trương Phương Hà'), 'Charon');
  assert.equal(voiceForSpeaker('Phó Sứ Ngoại Bang'), 'Charon');
});

test('the microphone stays open long enough but within the grading limit', () => {
  assert.equal(recordingWindowMs('好。', null), 3000);
  assert.equal(recordingWindowMs('好', 5000), 9500);
  assert.equal(recordingWindowMs('字'.repeat(80), null), 14000);
});

test('role play leaves only the chosen character to the learner', () => {
  assert.equal(isLearnerLine({ kind: 'repeat' }, 'A'), true);
  assert.equal(isLearnerLine({ kind: 'role', speaker: 'A' }, 'A'), true);
  assert.equal(isLearnerLine({ kind: 'role', speaker: 'A' }, 'B'), false);
});
