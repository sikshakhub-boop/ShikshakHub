# SikshakHub Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Private User Profiles (`/users/{userId}`)**:
   - Only the owning authenticated user (`request.auth.uid == userId`) can `get`, `create`, `update`, or `delete` their profile.
   - Collection-wide `list` on `/users` is strictly denied to prevent user/PII scraping.
   - `uid` and `createdAt` are immutable after creation; `updatedAt` must equal `request.time`.
   - `subjects` is bounded to at most 10 string items.
   - Only allowed schema keys may be stored (no shadow/admin/privilege fields).
2. **Mutual Transfer Requests (`/mutualTransferRequests/{requestId}`)**:
   - Only authenticated non-anonymous users (`request.auth != null && request.auth.token.firebase.sign_in_provider != 'anonymous'`) may read active requests or manage their own.
   - `get` and `list` enforce `resource.data.status == 'active' || resource.data.ownerId == request.auth.uid` on the server (no blanket reads).
   - `create` requires `incoming().ownerId == request.auth.uid`, valid `requestId`, exact key allowlist, bounded string lengths, valid enums (`level`, `rank`, `status`), valid province integers (`1..7`), and `createdAt == request.time && updatedAt == request.time`.
   - `update` is strictly owner-only, wrapped with `isValidMutualTransferRequest(incoming())`, split into action-based `affectedKeys().hasOnly(...)` branches (`toggleStatus` and `editDetails`), and keeps `ownerId`, `createdAt`, and `createdDate` immutable.
   - `delete` is strictly owner-only.
   - Note: `phone` inside `mutualTransferRequests` is an **optional** teacher-entered coordination contact explicitly labeled as visible to signed-in teachers; account PII (`users/{userId}`) remains strictly private.

## 2. The "Dirty Dozen" Attack Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated read of `/users/{uid}` or `/mutualTransferRequests`.
2. User A attempting to `get` or `update` `/users/{userB}`.
3. User A attempting to `list` `/users`.
4. User A injecting a shadow field (`"isAdmin": true`) on `/users/{userA}` create or update.
5. User A spoofing `"ownerId": "userB"` when creating a mutual transfer request.
6. User A setting `"currentProvinceNo": 99` (out-of-bounds integer) or `"level": "invalid"`.
7. User A submitting a 5000-character `notes` string or 1.5KB document ID (`id.size() > 128`).
8. User A forging `"createdAt": "2020-01-01T00:00:00Z"` instead of server `request.time`.
9. User A mutating `ownerId` or `createdAt` during an update of their own request.
10. User B attempting to `get`, `update`, or `delete` User A's `status: 'paused'` request.
11. User A attempting to `list` all `mutualTransferRequests` without filtering to `status == 'active'` or `ownerId == uid`.
12. User A passing a non-string or >10-item `subjects` array in `/users/{userA}`.
