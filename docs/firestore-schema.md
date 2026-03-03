# Firestore Schema Notes

## Root Collections
- `organizations/{orgId}`: org profile, tax config, invoice settings.
- `branches/{branchId}`: branch metadata.
- `users/{userId}`: role + `assignedBranches[]` + org linkage.
- `products/{productId}`: product master.
- `suppliers/{supplierId}`: supplier profile and balances.
- `auditLogs/{logId}`: immutable security and financial event logs.

## Branch-scoped Collections
- `branchStocks/{branchId}/items/{productId}`: quantity, batches, expiry.
- `sales/{branchId}/invoices/{invoiceId}`: invoice header with line items.
- `expenses/{branchId}/items/{expenseId}`: expenses with attachment URLs.
- `purchases/{branchId}/grns/{grnId}`: goods receipt notes.
- `reports/{branchId}/{periodDoc}`: materialized daily/monthly summaries.

## Indexing Notes
- High-frequency POS query paths are indexed by `createdAt` and `cashierId`.
- Expense and GRN analytics rely on compound indexes for branch + date filters.
- Keep line-item heavy arrays denormalized per invoice to avoid join-like fan-out.
