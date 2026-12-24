# Migration notes — old site → new site

Source: `www.stjohnvianneygwalior.org` (audited 24 Dec 2026).

## URL map

| Old URL | New URL | Notes |
| --- | --- | --- |
| `/` | `/` | Rebuilt |
| `/about/about_the_school` | `/about` | 301 |
| `/about/about_the_school_history` | `/about/history` | 301 |
| `/about/about_our_vision`, `/about_objectives`, `/about_pledge` | `/about/vision-mission` | Merged into one page |
| `/about/about_special_features` | `/about/facilities` | 301 |
| `/about/about_norms_of_discipline`, `/about_parent_teacher_relationship` | `/about` | To be expanded as content is supplied |
| `/about/about_career` | `/contact` | 301 |
| `/principal/message` | `/principal-message` | 301 |
| `/announcements`, `/announcements/:id` | `/announcements`, `/announcements/:id` | Same shape, Firestore-backed |
| `/achievement` | `/achievements` | 301 |
| `/achievement/toppers?class=10\|12` | `/achievements/toppers` | Tabs replace the query string |
| `/achievement/full-attendance-holder`, `/scholar-badeg-holder` | `/achievements` | Fold in as achievement records if still published |
| `/gallery/photo-gallery/:id` | `/gallery` → album pages | Old numeric album ids mapped to slugs |
| `/gallery/video-gallery` | `/gallery` | Videos are counted per album |
| `/cbsemandatory/cbsempd.pdf` | `/mandatory-disclosure` | PDF should be uploaded to Storage and linked |
| `/contact` | `/contact` | Enquiry form now writes to Firestore |

All redirects live in `next.config.mjs` (`redirects()`), so old links shared with
parents keep working after the domain switch.

## Content inventory carried over

- 2 pinned notices + PTM notice + app-link notice → `announcements` (seeded with current wording)
- 4 leadership profiles (Manager, Principal, Vice Principal, Chairman) → `mentors`
- 8 Class X and 3 Class XII toppers (2024–25) → `toppers`
- 5 photo albums (Annual Day 2026, Rakhi, Maths Exhibition, Hindi Pakhwada, Guru Purnima) → `albums`
- 8 facility descriptions → `facilities`
- Motto, affiliation number, address, phone numbers, email, fee + TC links → `settings`
- CBSE mandatory disclosure rows → `disclosure` (values marked “—” need official figures)

## Still to collect from the school office

1. Photographs — hero campus shots, management portraits, one cover per album
   (the old site hotlinks images from `assets/uploads/media-uploader/`; re-upload them
   to Firebase Storage so they are not lost if the old server is retired).
2. Staff counts, student strength, SMC / PTA composition, three-year board results,
   fee structure PDF for the disclosure table.
3. The school app download link (currently `#` in the old markup).
4. Social media handles (Facebook / Instagram / YouTube).
5. Approval of the principal's message text and the “school history” timeline — the
   timeline dates in the seed data are indicative and marked as such.
