# Security Specification — Fast Target Co (General Trading)

## 1. Data Invariants
1. **Global Default Deny:** Any unmatched collection path (`/{document=**}`) is strictly denied.
2. **PII Isolation (`users/{userId}`):** User profiles contain `email` and `phone`. Only the owning authenticated user (`request.auth.uid == userId`) or a verified admin (`isAdmin()`) may `get` a profile. Blanket `list` is restricted strictly to `isAdmin()`.
3. **Identity & Role Integrity:** Users cannot self-assign `admins/{uid}` documents or inject shadow fields (`role`, `isAdmin`) into `users/{userId}` or `inquiries/{inquiryId}`.
4. **Inquiry Ownership & Pipeline Integrity:**
   - Standard users may only `create` inquiries with `userId == request.auth.uid`, initial `status == 'new'`, `source in ['contact_form', 'service_modal']`, and empty `notes == ''`.
   - Standard users may only `get` and `list` inquiries where `resource.data.userId == request.auth.uid`.
   - Only verified admins (`isAdmin()`) may `update`, `delete`, or `list` all organization inquiries, modify `status`/`priority`/`notes`, or create `manual_admin` leads.
5. **Temporal Integrity & Immutability:** `createdAt` must equal `request.time` on `create` and remain immutable on `update`; `updatedAt` must equal `request.time` on both `create` and `update`; `userId`/`uid` are immutable after creation.
6. **Path Variable Hardening & Volumetric Bounds:** Every single-document ID (`userId`, `inquiryId`, `intentId`) must match `^[a-zA-Z0-9_\-]+$` and length `<= 128`. Every string field has strict `.size()` bounds.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Inquiry Create:** Anonymous client attempts `create` on `/inquiries/inq_01` -> `PERMISSION_DENIED`.
2. **Identity Spoofing on Inquiry Create:** User A (`uidA`) creates `/inquiries/inq_02` with `userId: "uidB"` -> `PERMISSION_DENIED`.
3. **Shadow Field Injection on Profile:** User A creates `/users/uidA` with extra `isAdmin: true` field -> `PERMISSION_DENIED` (blocked by `hasOnly`).
4. **Privilege Escalation on Admins Collection:** Non-admin User A attempts `create` on `/admins/uidA` -> `PERMISSION_DENIED`.
5. **PII Cross-Read on Users:** User A attempts `get` on `/users/uidB` -> `PERMISSION_DENIED`.
6. **Blanket List Scraping on Inquiries:** Non-admin User A runs `list` on `/inquiries` without `where('userId', '==', uidA)` -> `PERMISSION_DENIED`.
7. **State Shortcutting on Inquiry Create:** User A creates `/inquiries/inq_03` with `status: "closed"` or `notes: "Approved"` -> `PERMISSION_DENIED`.
8. **Backdated Timestamp Spoofing:** User A creates `/inquiries/inq_04` with client-forged `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
9. **ID Poisoning:** User A attempts `create` at `/inquiries/..%2F..%2Fevil` or 500-char ID -> `PERMISSION_DENIED` (`isValidId`).
10. **Denial-of-Wallet Oversized Message:** User A submits `message` of 10,000 characters -> `PERMISSION_DENIED` (`size() <= 4000`).
11. **Non-Admin CRM Mutation:** User A attempts `update` on `/inquiries/inq_01` to change `status` or `priority` -> `PERMISSION_DENIED`.
12. **Email Spoofing Admin Bypass:** Unverified user (`email_verified: false`) with email `'ahmedsubhan111348@gmail.com'` attempts `list` on `/inquiries` -> `PERMISSION_DENIED`.
