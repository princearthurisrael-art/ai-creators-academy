# Security Specification — AI Creator Academy

## 1. Data Invariants
1. **Default Deny**: All unmatched Firestore paths deny read and write by default.
2. **Verified Users**: All client writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Owner-Only PII Isolation**: `users/{userId}` and `paymentRequests/{userId}` contain email/name PII; `get` is restricted strictly to `isOwner(userId) || isAdmin()`.
4. **No Self-Grant Access**: Students creating `users/{userId}` must set `hasAccess: false` and cannot modify `hasAccess`, `uid`, `email`, or `createdAt` on update.
5. **Payment Request Integrity**: A student can only create `paymentRequests/{userId}` with `uid == request.auth.uid`, `amount == 2000`, `status == 'pending'`, `adminNote == ''`, `reviewedBy == ''`, no `reviewedAt`, and an existing parent `users/{userId}` profile.
6. **Terminal Approval Lock**: Once `paymentRequests/{userId}.status == 'approved'`, students cannot edit or delete it. Only `isAdmin()` can approve, reject, or revoke.
7. **Atomic Approval Sync**: When `isAdmin()` updates `paymentRequests/{userId}.status` to `'approved'`, `getAfter(/databases/$(database)/documents/users/$(userId)).data.hasAccess` must be `true`; when set to `'rejected'` or `'pending'`, it must be `false`.
8. **Bootstrapped Admin Spoof Guard**: `isBootstrappedAdmin()` checks both `request.auth.token.email_verified == true` and `request.auth.token.email == 'princearthurisrael@gmail.com'`.
9. **Path Variable & Payload Hardening**: Every document ID path variable validates `^[a-zA-Z0-9_\-]+$` and `size() <= 128`. Every string field enforces `.size()` bounds. `completedLessons` is bounded to `<= 200` items with first-element type validation.
10. **Strict Timestamps**: `createdAt` must equal `request.time` on create and remain immutable; `updatedAt` must equal `request.time` on create and update.
11. **Unranked Practice Mode**: `/abaLeaderboard/{userId}` denies all client reads and writes until a trusted backend can validate game results.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Access Grant on Create** (`users/u1`): `{ uid: "u1", hasAccess: true, ... }` -> DENIED.
2. **Self-Access Grant on Update** (`users/u1`): `{ hasAccess: true }` -> DENIED.
3. **Shadow Ghost Field on Create** (`users/u1`): `{ ..., isAdmin: true }` -> DENIED.
4. **Cross-User Profile Read** (`get users/otherUid` as `u1`) -> DENIED.
5. **Blanket Payment List Scraping** (`list paymentRequests` as non-admin `u1`) -> DENIED.
6. **Forged Admin Email (Unverified)** (`email: "princearthurisrael@gmail.com"`, `email_verified: false`) -> DENIED.
7. **Forged Payment Status on Create** (`paymentRequests/u1`): `{ ..., status: "approved" }` -> DENIED.
8. **Tampered Payment Amount** (`paymentRequests/u1`): `{ ..., amount: 0 }` -> DENIED.
9. **Student Modifying Approved Request** (`update paymentRequests/u1` when existing status is `'approved'`) -> DENIED.
10. **Oversized String / Resource Poisoning** (`senderReference`: 500 chars or `id`: 200 chars) -> DENIED.
11. **Client Timestamp Forgery** (`createdAt: 2020-01-01T00:00:00Z`) -> DENIED.
12. **Non-Admin Creating Admin Record** (`create admins/u1` as `u1`) -> DENIED.
13. **Client Reading Unverified Rankings** (`list /abaLeaderboard` as any user) -> DENIED.
14. **Client Forging a Competition Score** (`create /abaLeaderboard/u1` as `u1`) -> DENIED.
