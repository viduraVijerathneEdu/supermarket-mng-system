import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')
  })
});

const db = getFirestore();

async function run() {
  await db.collection('branches').doc('branch-a').set({ name: 'Branch A', code: 'A' });
  await db.collection('branches').doc('branch-b').set({ name: 'Branch B', code: 'B' });
  await db.collection('branches').doc('branch-c').set({ name: 'Branch C', code: 'C' });

  await db.collection('users').doc('owner-demo').set({
    uid: 'owner-demo',
    email: 'owner@demo.com',
    role: 'OWNER',
    assignedBranches: ['branch-a', 'branch-b', 'branch-c'],
    orgId: 'org-main'
  });

  await db.collection('users').doc('manager-a').set({
    uid: 'manager-a',
    email: 'manager-a@demo.com',
    role: 'MANAGER',
    assignedBranches: ['branch-a'],
    orgId: 'org-main'
  });

  await db.collection('users').doc('cashier-a').set({
    uid: 'cashier-a',
    email: 'cashier@demo.com',
    role: 'CASHIER',
    assignedBranches: ['branch-a'],
    orgId: 'org-main'
  });

  console.log('Seed complete');
}

void run();
