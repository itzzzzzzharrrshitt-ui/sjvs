# St. John Vianney School — website

A rebuild of [stjohnvianneygwalior.org](https://www.stjohnvianneygwalior.org) on a modern stack:
**Next.js 14 (App Router) → hosted on Vercel**, with **Firebase** (Firestore + Authentication + Storage)
as the content back end and a staff dashboard for publishing.

---

## Why this stack

| Concern | How it is handled |
| --- | --- |
| Speed & SEO | Server-rendered pages, ISR caching (60 s), per-page metadata, `sitemap.xml`, `robots.txt`, `School` JSON-LD |
| Editing content | `/admin` dashboard — announcements, gallery albums, achievements, toppers, enquiries, site settings |
| Hosting cost | Vercel Hobby/Pro + Firebase Spark/Blaze usage; static pages are cached at the edge |
| No server to maintain | Content reads use the Firestore REST API; writes use the Firebase JS SDK from the browser |
| Works before setup | **Preview mode** — with no Firebase keys the site renders from `content/site.json` and the admin is read-only |

## Quick start

```bash
npm install
cp .env.example .env.local     # leave blank to run in preview mode
npm run dev                    # http://localhost:3000
```

Open <http://localhost:3000/admin> — in preview mode you can browse the dashboard,
but saving requires Firebase (see [DEPLOYMENT.md](./DEPLOYMENT.md)).

## Project structure

```
content/site.json                 Seed content — also the fallback when Firebase is empty
src/app/(site)/                   Public website (header + footer layout)
  page.tsx                        Home — hero, notices, about, principal, mentors,
                                  facilities, achievements, toppers, gallery, birthdays, testimonials
  about/                          About, vision-mission, history, management, facilities
  principal-message/              Principal's message
  announcements/                  Notice list + notice detail ([id])
  achievements/                   Achievements + toppers
  gallery/                        Album grid + album detail with lightbox ([slug])
  admissions/                     Procedure, documents, FAQs, fee link
  contact/                        Contact details, map, enquiry form
  mandatory-disclosure/           CBSE disclosure table
  verify-tc/                      Transfer certificate verification
src/app/admin/                    Staff dashboard (own layout, no site chrome)
src/app/api/preview/              Read-only JSON feed used by the admin in preview mode
src/components/                   UI components (site + admin)
src/lib/data/firestore-rest.ts    Typed Firestore REST reader (server, cached)
src/lib/data/content.ts           Public read API used by pages, with JSON fallback
src/lib/data/admin.ts             Browser write API (Firestore + Storage)
src/lib/firebase/                 Firebase client init + auth hooks
firestore.rules                   Public read / staff write rules
storage.rules                     Image upload rules
firestore.indexes.json            Composite indexes
scripts/seed-firestore.mjs        Push content/site.json into Firestore
scripts/set-admin.mjs             Give a staff account the `admin` custom claim
```

## The content model

Each Firestore collection maps to one TypeScript interface in `src/lib/types.ts`.

| Collection | Doc id | Used by |
| --- | --- | --- |
| `settings` (doc: `site`) | `site` | Contact details, payment/TC links, admission banner, motto |
| `announcements` | slug-like id | Home ticker + notices, `/announcements`, detail pages |
| `albums` | slug-like id | `/gallery`, album detail, home gallery strip |
| `toppers` | any | `/achievements/toppers`, home toppers |
| `achievements` | any | `/achievements`, home achievements |
| `mentors` | any | Home leadership strip, `/about/management`, principal band |
| `facilities` | any | Home facilities, `/about/facilities` |
| `testimonials` | any | Home testimonials carousel |
| `birthdays` | any | Home "today's birthdays" strip (`MM-DD` match) |
| `pages` | page slug | About / vision-mission / history / principal-message text |
| `disclosure` | any | `/mandatory-disclosure` table |
| `enquiries` | auto | Contact form submissions → admin inbox |

Drafts: `announcements` and `albums` have a `published` flag. Rules only expose
`published == true` documents to the public; staff see everything.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development on port 3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run seed` | Seed Firestore from `content/site.json` (needs `serviceAccountKey.json`) |
| `node scripts/set-admin.mjs <email>` | Set the `admin` custom claim on a staff account |

## Caching

Public pages set `export const revalidate` values between 60 s and 600 s, so staff
edits appear within about a minute without redeploying. Firestore reads are also
cached per request with `next: { revalidate }`.

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings, `aria-*` on menus/dialogs.
- Keyboard support in the lightbox (`←`, `→`, `Esc`) and toggles.
- Monogram avatars are used wherever a photograph has not been uploaded yet, so no
  broken images and no invented portraits of real people.
- Images are plain `<img>` with `loading="lazy"` for gallery tiles; swap in
  `next/image` once real photographs live in Firebase Storage if you want automatic
  resizing (add the Storage hostname to `next.config.mjs` — it is already allow-listed).

## To do before launch

1. Add real photographs (hero, management, students) to Firebase Storage and set the
   `photo` / `cover` / `photos` fields — the layout expects portrait crops for people.
2. Replace the placeholder values in the Mandatory Disclosure table (staff counts,
   results, SMC/PTA documents) with the official figures.
3. Set the correct school app link and social profiles in **Admin → Site settings**.
4. Have the Principal read the seeded principal's message and approve the wording.
5. Update `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs and the
   sitemap are correct.
