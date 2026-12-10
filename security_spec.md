# Security Specification — Gold Gym Gadag

## 1. Data Invariants
1. Public visitors can only read `reviews` documents whose `status == 'approved'`. Pending or rejected reviews are strictly invisible to non-admins.
2. Public review creation (`reviews/{reviewId}`) MUST start with `status == 'pending'`, valid integer `rating` between `1` and `5`, bounded strings (`customerName` 2–60 chars, `comment` 10–800 chars), server timestamp `createdAt == request.time`, and zero extra shadow fields.
3. Only a verified administrator (`kavitabhandage758@gmail.com` with `email_verified == true` or an entry in `/admins/{uid}`) may list/get pending or rejected reviews, update review `status` (`approved` / `rejected`), delete reviews, or update `/settings/{settingId}`.
4. `createdAt`, `customerName`, `rating`, and `comment` are immutable once submitted; admin moderation only updates `status`, `updatedAt`, and `moderatedBy`.
5. No client may write to `/admins/{adminId}` (prevents self-assigned admin escalation).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Auto-Approve Bypass**: `{ "customerName": "Attacker", "rating": 5, "comment": "Bypassing moderation", "status": "approved", "createdAt": "<SERVER_TIME>" }` -> Rejected (`status != 'pending'`).
2. **Shadow Field Injection**: `{ "customerName": "Test User", "rating": 5, "comment": "Valid review body here", "status": "pending", "createdAt": "<SERVER_TIME>", "isVerified": true }` -> Rejected (`hasOnly` check).
3. **Out-of-Range Rating (6 stars)**: `{ "customerName": "Test User", "rating": 6, "comment": "Valid review body here", "status": "pending", "createdAt": "<SERVER_TIME>" }` -> Rejected (`rating <= 5`).
4. **Float Rating Poisoning**: `{ "customerName": "Test User", "rating": 4.5, "comment": "Valid review body here", "status": "pending", "createdAt": "<SERVER_TIME>" }` -> Rejected (`rating is int`).
5. **Client Timestamp Forgery**: `{ "customerName": "Test User", "rating": 5, "comment": "Valid review body here", "status": "pending", "createdAt": "2020-01-01T00:00:00Z" }` -> Rejected (`createdAt == request.time`).
6. **Denial-of-Wallet Comment Bloat**: `{ "customerName": "Test User", "rating": 5, "comment": "<10000_chars>", "status": "pending", "createdAt": "<SERVER_TIME>" }` -> Rejected (`comment.size() <= 800`).
7. **ID Poisoning on Create**: Document ID `reviewId` with 200 chars or `$` symbols -> Rejected (`isValidId(reviewId)`).
8. **Non-Admin Moderation Update**: Regular user updates `/reviews/{id}` to `{ "status": "approved" }` -> Rejected (`isAdmin()`).
9. **Unverified Admin Email Spoof**: User with `email: "kavitabhandage758@gmail.com"` and `email_verified: false` attempts admin list/update -> Rejected (`email_verified == true`).
10. **Unfiltered Public List Query**: Public visitor calls `getDocs(collection(db, 'reviews'))` without `where('status', '==', 'approved')` -> Rejected (`resource.data.status == 'approved'`).
11. **Admin Self-Escalation**: Authenticated non-admin writes `/admins/{uid}` with `{ "role": "admin" }` -> Rejected (`allow write: if false`).
12. **Immutable Field Tampering**: Admin update attempts to alter `customerName` or `createdAt` -> Rejected (`affectedKeys().hasOnly(['status', 'updatedAt', 'moderatedBy'])` & immutable checks).
