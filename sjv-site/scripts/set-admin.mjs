#!/usr/bin/env node
/**
 * Grants content-manager access to a staff account by setting the `admin`
 * custom claim. Only needed if you tighten firestore.rules to check the claim.
 *
 *   node scripts/set-admin.mjs principal@stjohnvianneygwalior.org
 *
 * Requires serviceAccountKey.json in the project root.
 */
import { readFileSync } from 'node:fs';
import { cert, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const email = process.argv[2];
if (!email) {
  console.error('Usage: node scripts/set-admin.mjs <staff-email>');
  process.exit(1);
}

const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS ?? 'serviceAccountKey.json';
const app = initializeApp({ credential: cert(JSON.parse(readFileSync(keyPath, 'utf8'))) });

const user = await getAuth(app).getUserByEmail(email);
await getAuth(app).setCustomUserClaims(user.uid, { admin: true });
console.log(`✓ ${email} can now manage content (uid ${user.uid}).`);
process.exit(0);
