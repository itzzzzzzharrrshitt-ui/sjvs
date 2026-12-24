# Deployment guide — Firebase + Vercel

Follow this in order. Steps 1–3 take about 30 minutes and do not require any coding.

---

## 0. Push the code to GitHub

```bash
cd sjv-site
git init
git add .
git commit -m "St. John Vianney School website"
git branch -M main
git remote add origin https://github.com/<your-account>/sjv-school-website.git
git push -u origin main
```

> `serviceAccountKey.json` and `.env.local` are gitignored. Never commit them.

---

## 1. Create the Firebase project

1. Go to <https://console.firebase.google.com> → **Add project** → name it `sjv-gwalior`
   (Google Analytics is optional and not required).
2. In the project, open **Build → Firestore Database → Create database**
   - Location: **asia-south1 (Mumbai)** — closest to Gwalior, lowest latency for India.
   - Start in **production mode** (rules from this repo replace the defaults).
3. **Build → Storage → Get started** → same location, production mode.
4. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.**
5. **Authentication → Users → Add user** — create the staff accounts, for example
   `principal@stjohnvianneygwalior.org`. Set a strong password and share it with the
   office. Every account you add can manage content — add only staff who need it.
6. **Project settings (gear) → Your apps → Web (`</>`)** → register the app
   (nickname: *school website*). Copy the `firebaseConfig` values into `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=sjv-gwalior.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=sjv-gwalior
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=sjv-gwalior.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=1:...
NEXT_PUBLIC_SITE_URL=https://www.stjohnvianneygwalior.org
```

These values are public by design — security comes from `firestore.rules`, not from
hiding the config.

---

## 2. Deploy the security rules and indexes

Option A — Firebase CLI (recommended):

```bash
npm i -g firebase-tools
firebase login
firebase use --add            # choose your project, alias it "default"
firebase deploy --only firestore:rules,firestore:indexes,storage
```

Option B — console: paste `firestore.rules` into **Firestore → Rules → Publish**, paste
`storage.rules` into **Storage → Rules → Publish**, and create the composite indexes
listed in `firestore.indexes.json` by hand.

---

## 3. Load the starting content

```bash
# Firebase Console → Project settings → Service accounts → Generate new private key
# save the file as serviceAccountKey.json in the project root
npm run seed
```

This writes every document from `content/site.json` into Firestore: settings, notices,
albums, toppers, achievements, mentors, facilities, testimonials, pages, disclosure.
Re-running is safe — it overwrites with the same ids.

Optional, if you later tighten the rules to require a custom claim:

```bash
node scripts/set-admin.mjs principal@stjohnvianneygwalior.org
```

---

## 4. Verify locally against real Firebase

```bash
npm run dev
```

- The yellow "Preview mode" banner in `/admin` should be gone.
- Sign in at <http://localhost:3000/admin> with the staff account.
- Create a test announcement, publish it, and confirm it appears on `/announcements`
  within ~60 seconds (ISR). Then delete it.

---

## 5. Deploy to Vercel

1. <https://vercel.com/new> → **Import Git Repository** → pick the repo.
2. Framework preset: **Next.js** (auto-detected). Build command `next build`, output
   `.next` — leave the defaults.
3. **Environment Variables** → add all `NEXT_PUBLIC_*` values from `.env.local`
   (Production, Preview and Development). Do not add `serviceAccountKey.json`.
4. **Deploy**. First build takes ~1–2 minutes.
5. Open the `*.vercel.app` URL and click through every page. Then:

```bash
# redeploy automatically on every push to main — that is the default
```

---

## 6. Connect the domain

1. Vercel → Project → **Settings → Domains → Add** → `www.stjohnvianneygwalior.org`
   and `stjohnvianneygwalior.org` (Vercel will redirect the apex to `www`).
2. At your domain registrar (or whoever manages the current DNS), replace the current
   records with the ones Vercel shows:
   - `www` → `CNAME → cname.vercel-dns.com`
   - apex `@` → `A → 76.76.21.21` (Vercel shows the exact value)
3. Wait for propagation (minutes to a few hours). Vercel issues the SSL certificate
   automatically.
4. In Firebase Console → **Authentication → Settings → Authorized domains**, add the
   production domain so staff sign-in works there.
5. Keep the old site reachable until the DNS switch is verified, then decommission it.

---

## 7. Post-launch checklist

- [ ] DNS resolves to Vercel; HTTPS padlock present; `http` redirects to `https`
- [ ] `https://www.stjohnvianneygwalior.org/sitemap.xml` lists all pages
- [ ] Google Search Console → add the domain property → submit the sitemap
- [ ] Test the contact form and confirm the message reaches **Admin → Enquiries**
- [ ] Staff sign-in works on the production domain (Authorized domains)
- [ ] Upload one real photo album end-to-end (Storage write permission)
- [ ] Fee payment and TC verification links open the right portals
- [ ] Mandatory disclosure table filled with official figures, PDF linked
- [ ] Old site kept as a redirect map if any URLs were shared with parents

---

## Cost expectations

| Service | Free tier | Typical school usage |
| --- | --- | --- |
| Vercel | Hobby is free (non-commercial only) → **Pro recommended for a school** | ~$20/month |
| Firestore | 50k reads / 20k writes / 1 GiB storage per day | A few thousand reads/day — well inside the free tier |
| Storage | 5 GB + 1 GB/day download | Gallery photos ~200 KB each; 5 GB is thousands of images |
| Authentication | Free (email/password) | Free |

If traffic grows, raise the ISR `revalidate` values (currently 60 s on notices) to cut
reads further.

---

## Troubleshooting

**“Missing or insufficient permissions” when saving**
Rules were not deployed, or the user is signed out. Run
`firebase deploy --only firestore:rules` and sign in again.

**Queries fail with “The query requires an index”**
Deploy `firestore.indexes.json` (Step 2) or click the link in the browser console error
to create the index automatically, then wait a minute.

**Admin shows the yellow preview banner in production**
One of the `NEXT_PUBLIC_FIREBASE_*` variables is missing — `isFirebaseConfigured()`
requires API key, project id **and** app id. Fix the env var and redeploy (env changes
only apply to new deployments).

**Content does not refresh after editing**
Pages cache for 60–600 seconds. Wait a minute, or trigger a redeploy. To make a page
always fresh, set `export const revalidate = 0` in that route.

**Images upload but do not display**
Storage rules must allow read; check that the download URL host
(`firebasestorage.googleapis.com`) is allow-listed in `next.config.mjs`.
