# Security Specification & Invariants — Gidy Store

## 1. Data Invariants
1. **Owner-Only PII**: A customer's `/users/{userId}` document (containing email, displayName, and points) can only be read or created by `request.auth.uid == userId`. Collection listing on `/users` is disabled (`allow list: if false`).
2. **Master Gate on Subcollections**: Orders (`/users/{userId}/orders/{orderId}`) and support tickets (`/users/{userId}/supportTickets/{ticketId}`) require an existing parent `/users/{userId}` document (`exists(...)`) on create and strictly enforce `userId == request.auth.uid`.
3. **Immutable Identifiers & Timestamps**: `uid`, `orderId`, `ticketId`, `userId`, and `createdAt` cannot be modified after creation; `createdAt` and `updatedAt` must equal `request.time`.
4. **Points Integrity**: Initial user profile points must be `0`; order `pointsEarned` cannot exceed `floor(totalSoles / 3)`; profile point increments require a proportional `totalSpentSoles` increase and `ordersCount + 1`.
5. **Terminal State Locks**: Delivered orders (`trackingStatus == 'entregado'`) and resolved support tickets (`status == 'resuelto'`) are locked against further client mutation.

## 2. Adversarial Payloads Blocked
1. Unauthenticated read/write to `/users/{uid}`.
2. Cross-user read of `/users/{otherUid}/orders`.
3. Listing all `/users` documents to scrape emails.
4. Creating a profile with pre-seeded `pointsBalance: 99999`.
5. Updating `pointsBalance` without incrementing `totalSpentSoles` or `ordersCount`.
6. Injecting shadow field `isAdmin: true` into profile or order creation.
7. Spoofing `userId` inside an order document to another user's UID.
8. Passing oversized 1MB strings in `customerAddress` or `message`.
9. Injecting invalid characters in `{orderId}` path parameter.
10. Skipping `createdAt == request.time` with a backdated client timestamp.
11. Mutating `trackingStatus` backward after `'entregado'`.
12. Creating an order with `itemLines: []` or non-string list entries.
