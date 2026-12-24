#!/usr/bin/env node
/**
 * Seeds Firestore (and the settings document) from content/site.json.
 *
 * One-time setup:
 *   1. Firebase Console → Project settings → Service accounts → Generate new private key
 *   2. Save it as serviceAccountKey.json in the project root (it is gitignored)
 *   3. npm run seed
 *
 * Safe to re-run: documents use stable ids, so it overwrites rather than duplicates.
 */
import { readFileSync } from 'node:fs';
import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS ?? 'serviceAccountKey.json';

let credential;
try {
  credential = cert(JSON.parse(readFileSync(keyPath, 'utf8')));
} catch {
  console.error(`\n✗ Could not read a service account key at "${keyPath}".`);
  console.error('  Download one from Firebase Console → Project settings → Service accounts.\n');
  process.exit(1);
}

const app = initializeApp({ credential });
const db = getFirestore(app);

const seed = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'));

/** Collections seeded as documents, with the field used as the document id. */
const collections = [
  { name: 'announcements', rows: seed.announcements, idField: 'id' },
  { name: 'mentors', rows: seed.mentors, idField: 'id' },
  { name: 'toppers', rows: seed.toppers, idField: 'id' },
  { name: 'achievements', rows: seed.achievements, idField: 'id' },
  { name: 'facilities', rows: seed.facilities, idField: 'id' },
  { name: 'albums', rows: seed.albums, idField: 'id' },
  { name: 'testimonials', rows: seed.testimonials, idField: 'id' },
  { name: 'birthdays', rows: seed.birthdays, idField: 'id' },
  { name: 'pages', rows: seed.pages, idField: 'id' },
  { name: 'disclosure', rows: seed.disclosure, idField: 'id' },
];

async function run() {
  console.log(`\nSeeding project "${app.options.projectId ?? 'unknown'}"…\n`);

  await db.collection('settings').doc('site').set({
    ...seed.settings,
    seededAt: new Date().toISOString(),
  }, { merge: true });
  console.log('  ✓ settings/site');

  for (const { name, rows, idField } of collections) {
    const batch = db.batch();
    for (const row of rows) {
      const { [idField]: id, ...data } = row;
      batch.set(db.collection(name).doc(String(id)), data, { merge: true });
    }
    await batch.commit();
    console.log(`  ✓ ${name} (${rows.length})`);
  }

  console.log('\nDone. Open the website — the content should now come from Firestore.\n');
  process.exit(0);
}

run().catch((error) => {
  console.error('\n✗ Seed failed:', error.message, '\n');
  process.exit(1);
});
