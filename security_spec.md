# Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Identity Isolation**: Every document in `/users/{userId}` and its subcollections (`progress`, `srsCards`, `mistakes`) strictly belongs to `userId == request.auth.uid` with `request.auth.token.email_verified == true`.
2. **Master Gate Continuity**: Subcollection documents under `/users/{userId}/...` cannot be created or updated unless the parent `/users/{userId}` profile exists.
3. **Immutable Ownership & Temporal Integrity**: `ownerId` and `createdAt` cannot be modified after creation. All `createdAt`/`updatedAt` timestamps must match `request.time`.
4. **Bounded Containers**: All episode completion arrays (`<= 12`), `masteredPhrases` (`<= 120`), `hints` (`<= 10`), and string fields have strict upper bounds to prevent resource exhaustion.
5. **No Blanket List / Cross-User Leaks**: Listing `/users` is completely denied; listing subcollections requires both `userId == request.auth.uid` and `resource.data.ownerId == request.auth.uid`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Create**: `{ ownerId: "u1", displayName: "An", ... }` without auth -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: Same UID with `email_verified: false` -> `PERMISSION_DENIED`.
3. **Cross-User Owner Spoofing**: Auth `uid = "u1"` writing `/users/u2/progress/main` with `ownerId: "u2"` -> `PERMISSION_DENIED`.
4. **Shadow Ghost Field**: Valid `UserProfile` + extra `{ isAdmin: true }` -> `PERMISSION_DENIED`.
5. **ID Path Poisoning**: Writing `/users/u1/srsCards/..%2Fbad$id` or 200-char ID -> `PERMISSION_DENIED`.
6. **Orphan Subcollection Write**: Creating `/users/u1/progress/main` before `/users/u1` exists -> `PERMISSION_DENIED`.
7. **Forged Client Timestamp**: `createdAt` or `updatedAt` != `request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Tampering**: Updating `progress/main` with changed `ownerId` or `createdAt` -> `PERMISSION_DENIED`.
9. **Array Bloat Exhaustion**: `completedEpisodeIds` with 13+ items or `masteredPhrases` with 121+ items -> `PERMISSION_DENIED`.
10. **Value Type Poisoning**: `reputation: "9999"` (string) or `activeArc: "hsk99"` (not in enum) -> `PERMISSION_DENIED`.
11. **Mistake Prompt Overflow**: `UserMistake` with 500-char `prompt` (> 320) -> `PERMISSION_DENIED`.
12. **Blanket Users List Scrape**: `list /users` even while signed in -> `PERMISSION_DENIED`.
