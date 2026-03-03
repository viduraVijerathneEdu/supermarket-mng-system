import * as admin from 'firebase-admin';
import { onCall, HttpsError, onRequest } from 'firebase-functions/v2/https';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';

admin.initializeApp();
const db = admin.firestore();

export const generateInvoiceNumber = onCall(async (request) => {
  const uid = request.auth?.uid;
  if (!uid) throw new HttpsError('unauthenticated', 'Authentication required');

  const { branchId } = request.data as { branchId?: string };
  if (!branchId) throw new HttpsError('invalid-argument', 'branchId is required');

  const user = (await db.collection('users').doc(uid).get()).data();
  if (!user) throw new HttpsError('permission-denied', 'No user profile');
  const allowed = user.role === 'OWNER' || user.assignedBranches?.includes(branchId);
  if (!allowed) throw new HttpsError('permission-denied', 'Branch not allowed');

  const ref = db.doc(`meta/invoiceCounters_${branchId}`);
  const invoiceNo = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const current = snap.exists ? (snap.data()?.value ?? 0) : 0;
    const next = current + 1;
    tx.set(ref, { value: next, updatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
    return `${branchId.toUpperCase()}-${String(next).padStart(6, '0')}`;
  });

  return { invoiceNo };
});

export const onInvoiceCreate = onDocumentCreated('sales/{branchId}/invoices/{invoiceId}', async (event) => {
  const data = event.data?.data();
  const branchId = event.params.branchId;
  if (!data) return;

  const createdAt = data.createdAt?.toDate ? data.createdAt.toDate() : new Date();
  const dayKey = createdAt.toISOString().slice(0, 10);
  const monthKey = dayKey.slice(0, 7);
  const amount = data.total ?? 0;

  await db.doc(`reports/${branchId}/daily_${dayKey}`).set(
    {
      sales: admin.firestore.FieldValue.increment(amount),
      invoices: admin.firestore.FieldValue.increment(1),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    },
    { merge: true }
  );

  await db.doc(`reports/${branchId}/monthly_${monthKey}`).set(
    {
      sales: admin.firestore.FieldValue.increment(amount),
      invoices: admin.firestore.FieldValue.increment(1),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    },
    { merge: true }
  );
});

export const writeAuditLog = onCall(async (request) => {
  const uid = request.auth?.uid;
  if (!uid) throw new HttpsError('unauthenticated', 'Authentication required');
  const { action, branchId, payload } = request.data as {
    action: string;
    branchId: string;
    payload: Record<string, unknown>;
  };

  await db.collection('auditLogs').add({
    action,
    branchId,
    payload,
    userId: uid,
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });

  return { ok: true };
});

export const profitCalculation = onRequest(async (req, res) => {
  const branchId = String(req.query.branchId ?? '');
  const from = String(req.query.from ?? '');
  const to = String(req.query.to ?? '');
  if (!branchId || !from || !to) {
    res.status(400).json({ error: 'branchId, from, to required' });
    return;
  }

  const [salesSnap, expenseSnap] = await Promise.all([
    db.collection(`sales/${branchId}/invoices`).where('dateKey', '>=', from).where('dateKey', '<=', to).get(),
    db.collection(`expenses/${branchId}/items`).where('dateKey', '>=', from).where('dateKey', '<=', to).get()
  ]);

  let revenue = 0;
  let cogs = 0;
  salesSnap.forEach((d) => {
    const x = d.data();
    revenue += x.total ?? 0;
    cogs += x.cogs ?? 0;
  });

  let expenses = 0;
  expenseSnap.forEach((d) => {
    expenses += d.data().amount ?? 0;
  });

  res.json({ revenue, cogs, expenses, profit: revenue - cogs - expenses });
});

export const lowStockAlert = onSchedule('every day 07:00', async () => {
  const snap = await db.collectionGroup('items').get();
  const low = snap.docs.filter((d) => {
    const x = d.data();
    return typeof x.qty === 'number' && typeof x.reorderLevel === 'number' && x.qty <= x.reorderLevel;
  });
  await Promise.all(
    low.map((d) =>
      db.collection('auditLogs').add({
        action: 'LOW_STOCK_ALERT',
        branchId: d.ref.parent.parent?.id ?? 'unknown',
        payload: d.data(),
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        userId: 'system'
      })
    )
  );
});

export const expiryAlert = onSchedule('every day 08:00', async () => {
  const now = new Date();
  const in7 = new Date(now.getTime() + 7 * 24 * 3600 * 1000).toISOString();
  const stockSnap = await db.collectionGroup('items').where('nextExpiryDate', '<=', in7).get();
  await Promise.all(
    stockSnap.docs.map((d) =>
      db.collection('auditLogs').add({
        action: 'EXPIRY_ALERT',
        branchId: d.ref.parent.parent?.id ?? 'unknown',
        payload: d.data(),
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        userId: 'system'
      })
    )
  );
});
