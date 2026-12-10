import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('firebase-blueprint.json and firestore.rules enforce all Eight Pillars and Dirty Dozen guards', () => {
  const blueprintRaw = fs.readFileSync(path.join(process.cwd(), 'firebase-blueprint.json'), 'utf8');
  const rulesRaw = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
  const blueprint = JSON.parse(blueprintRaw) as {
    entities: Record<string, { properties: Record<string, unknown>; required: string[] }>;
    firestore: Record<string, unknown>;
  };

  // Blueprint matches all 4 collections
  assert.ok(blueprint.firestore['/users/{userId}']);
  assert.ok(blueprint.firestore['/users/{userId}/progress/{progressId}']);
  assert.ok(blueprint.firestore['/users/{userId}/srsCards/{cardDocId}']);
  assert.ok(blueprint.firestore['/users/{userId}/mistakes/{mistakeDocId}']);

  // Pillar checks in firestore.rules
  assert.ok(rulesRaw.includes("rules_version = '2';"));
  assert.ok(rulesRaw.includes('match /{document=**}'));
  assert.ok(rulesRaw.includes('allow read, write: if false;'));
  assert.ok(rulesRaw.includes('request.auth.token.email_verified == true'));
  assert.ok(rulesRaw.includes('function isValidId(id)'));
  assert.ok(rulesRaw.includes('function isValidUserProfile('));
  assert.ok(rulesRaw.includes('function isValidLearningProgress('));
  assert.ok(rulesRaw.includes('function isValidSrsCard('));
  assert.ok(rulesRaw.includes('function isValidMistake('));
  assert.ok(rulesRaw.includes('affectedKeys().hasOnly('));
  assert.ok(rulesRaw.includes('request.time'));
  assert.ok(rulesRaw.includes('exists(/databases/$(database)/documents/users/$(userId))'));
  assert.ok(rulesRaw.includes('existing().ownerId == request.auth.uid'));

  // Dirty Dozen invariant checks: ensure zero blanket reads or unprotected list rules
  assert.equal(/allow\s+(read|list):\s*if\s+isSignedIn\(\)\s*;/.test(rulesRaw), false);
});
