import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Cake, CalendarDays, Quote, Sparkles, Users } from 'lucide-react';
import { Avatar, PhotoTile, SectionHeading, Stat } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { TopperTabs } from '@/components/TopperTabs';
import { dateParts, excerpt, formatDate, initials } from '@/lib/format';
import { quickLinks, type SiteSettingsLike } from '@/lib/home-config';
import type {
  Achievement,
  Album,
  Announcement,
  Birthday,
  Facility,
  Mentor,
  Testimonial,
  Topper,
} from '@/lib/types';

export function Hero({ settings, notices }: { settings: SiteSettingsLike; notices: Announcement[] }) {
  return (
    <section className="relative overflow-hidden paper">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="hero-arches" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M10 110V52a50 50 0 0 1 100 0v58" fill="none" stroke="#7C1622" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-arches)" />
        </svg>
      </div>

      <div className="container-page relative grid gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-maroon-600/20 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon-700">
              <Sparkles className="h-3 w-3" /> Est. {settings.established}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-maroon-600/20 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon-700">
              CBSE Affiliation {settings.affiliationNo}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-maroon-600/20 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-maroon-700">
              Nursery – Class XII
            </span>
          </div>

          <h1 className="mt-5 text-balance text-[36px] leading-[1.05] text-maroon-800 sm:text-[54px] lg:text-[60px]">
            {settings.schoolName}
            <span className="mt-3 block font-display text-[22px] font-normal italic leading-snug text-gold-600 sm:text-[27px]">
              {settings.motto} — {settings.tagline}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-ink/65">
            An unaided Christian minority institution in Purani Chawani, Gwalior, forming young people of conscience
            and competence since {settings.established}. Nursery to Class XII, affiliated to the Central Board of
            Secondary Education.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/admissions" className="btn-primary w-full sm:w-auto">
              Admissions {settings.admissionsOpen ? 'open' : 'enquiry'} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about" className="btn-outline w-full sm:w-auto">
              Explore the school
            </Link>
            <a
              href={settings.youtubeProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost w-full sm:w-auto"
            >
              Watch profile film
            </a>
          </div>

          <dl className="mt-9 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat value={settings.established} label="Established" />
            <Stat value="NUR–XII" label="Classes" />
            <Stat value={settings.affiliationNo} label="CBSE No." />
            <Stat value="English" label="Medium" />
          </dl>
        </div>

        <div className="relative">
          <div className="arch-top relative overflow-hidden border-[6px] border-white/80 shadow-lift">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-campus.jpg"
              alt="St. John Vianney School campus at golden hour"
              className="h-[380px] w-full object-cover sm:h-[470px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/45 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream/95 p-4 backdrop-blur">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-maroon-600">Today at school</p>
              <p className="mt-1 line-clamp-2 font-display text-[15px] leading-snug text-maroon-800">
                {notices[0]?.title ?? 'Welcome to St. John Vianney School'}
              </p>
              <Link
                href={notices[0] ? `/announcements/${notices[0].id}` : '/announcements'}
                className="link-arrow mt-1.5 text-[12.5px]"
              >
                Read notice <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="absolute -left-3 -top-3 hidden h-16 w-16 rounded-full border border-gold-500/40 sm:block" />
        </div>
      </div>
    </section>
  );
}

export function QuickLinks() {
  return (
    <section className="border-y border-maroon-900/10 bg-white">
      <div className="container-page grid grid-cols-2 divide-maroon-900/10 py-2 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
        {quickLinks.map((link) => {
          const content = (
            <>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon-50 text-maroon-600 transition group-hover:bg-maroon-600 group-hover:text-cream">
                <Icon name={link.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="text-[12.5px] font-semibold leading-tight text-ink/70 group-hover:text-maroon-700">
                {link.label}
              </span>
            </>
          );
          const className =
            'group flex flex-col items-center gap-2.5 px-3 py-5 text-center transition hover:bg-maroon-50/40';
          return link.external ? (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={className}>
              {content}
            </a>
          ) : (
            <Link key={link.label} href={link.href} className={className}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function NoticeBoard({ notices }: { notices: Announcement[] }) {
  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        eyebrow="Notice board"
        title="Announcements & circulars"
        description="Everything the school office has published, newest first."
        action={{ label: 'View all notices', href: '/announcements' }}
      />
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {notices.slice(0, 3).map((notice) => {
          const parts = dateParts(notice.date);
          return (
            <Link
              key={notice.id}
              href={`/announcements/${notice.id}`}
              className="card group flex flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-maroon-600 text-cream">
                  <span className="font-display text-lg leading-none">{parts.day}</span>
                  <span className="mt-0.5 text-[9.5px] font-bold tracking-[0.12em]">{parts.month}</span>
                </div>
                <div>
                  {notice.pinned && (
                    <span className="mb-1 inline-block rounded-full bg-gold-400/20 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-gold-700">
                      Pinned
                    </span>
                  )}
                  <h3 className="font-display text-[16.5px] leading-snug text-maroon-800 group-hover:text-maroon-600">
                    {notice.title}
                  </h3>
                </div>
              </div>
              <p className="text-[13.5px] leading-relaxed text-ink/60">{excerpt(notice.body, 130)}</p>
              <div className="mt-auto flex items-center justify-between border-t border-maroon-900/8 pt-3 text-[11.5px] text-ink/45">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> {notice.author ?? 'School office'}
                </span>
                <span className="link-arrow text-[12px]">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function AboutTeaser({ settings }: { settings: SiteSettingsLike }) {
  return (
    <section className="border-y border-maroon-900/10 bg-white py-16 lg:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <div className="overflow-hidden rounded-[26px] border-4 border-cream shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-campus.jpg"
              alt="Classrooms and corridors at St. John Vianney School"
              className="h-[300px] w-full object-cover sm:h-[400px]"
            />
          </div>
          <div className="absolute -bottom-6 right-4 max-w-[220px] rounded-2xl bg-maroon-700 p-4 text-cream shadow-lift">
            <Quote className="h-5 w-5 text-gold-300" />
            <p className="mt-1.5 font-display text-[15px] leading-snug">
              Learn to Love &amp; Serve — the root and foundation of life.
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="About us"
            title="A neighbourhood school with a mission behind it"
            description={`${settings.schoolName} is an unaided Christian minority institution, founded in ${settings.established} and affiliated to CBSE (No. ${settings.affiliationNo}).`}
          />
          <ul className="mt-6 space-y-3.5">
            {[
              'Nursery to Class XII, English medium, with Science, Commerce and Humanities streams at the senior level.',
              'Small, personal classes where the class teacher knows every child by name.',
              'Laboratory, library, music and sports facilities available to every student, not only to seniors.',
              'Parents kept informed through the school app, circulars and regular Parent-Teacher Meetings.',
            ].map((point) => (
              <li key={point} className="flex gap-3 text-[14.5px] leading-relaxed text-ink/70">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/25 text-[10px] font-bold text-gold-700">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/about" className="btn-primary">
              About the school
            </Link>
            <Link href="/about/management" className="btn-outline">
              Our management
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrincipalBand({ mentors }: { mentors: Mentor[] }) {
  const principal = mentors.find((m) => /principal/i.test(m.role) && !/vice/i.test(m.role)) ?? mentors[0];
  return (
    <section className="relative overflow-hidden bg-maroon-800 py-16 text-cream lg:py-20">
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-page relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="flex items-center gap-5">
          <div className="arch-top overflow-hidden border-4 border-gold-400/40 bg-maroon-700 p-1">
            <div className="arch-top relative flex h-44 w-36 flex-col items-center justify-center gap-1 bg-gradient-to-b from-maroon-600 to-maroon-900 sm:h-56 sm:w-44">
              <span className="font-display text-4xl text-gold-200">
                {principal ? initials(principal.name) : 'SJV'}
              </span>
              <span className="text-[9px] uppercase tracking-[0.18em] text-cream/35">Photo to be added</span>
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-200/80">From the desk of</p>
            <p className="mt-1 font-display text-xl text-cream">{principal?.name}</p>
            <p className="text-[13px] text-cream/55">{principal?.role}</p>
          </div>
        </div>
        <div>
          <Quote className="h-7 w-7 text-gold-400/60" />
          <blockquote className="mt-3 font-display text-[20px] leading-[1.5] text-cream sm:text-[26px]">
            Our school is more than a place of learning; it is a space where curiosity is nurtured, talents are
            discovered and lifelong friendships are formed.
          </blockquote>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-cream/60">
            Together we will continue to foster a culture of respect, resilience and excellence — with students, staff
            and parents pulling in the same direction.
          </p>
          <Link href="/principal-message" className="link-arrow mt-6 text-gold-300 hover:text-gold-200">
            Read the full message <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ManagementStrip({ mentors }: { mentors: Mentor[] }) {
  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        eyebrow="Leadership"
        title="Meet our mentors"
        description="The manager, principal, vice principal and chairman who guide the school."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mentors.map((mentor) => (
          <article key={mentor.id} className="card group overflow-hidden text-center transition hover:-translate-y-0.5 hover:shadow-lift">
            <div className="bg-gradient-to-b from-maroon-50 to-white px-4 pt-7">
              <div className="mx-auto flex justify-center">
                <Avatar name={mentor.name} src={mentor.photo} size="lg" />
              </div>
            </div>
            <div className="px-4 pb-5 pt-3">
              <h3 className="font-display text-[16px] text-maroon-800">{mentor.name}</h3>
              <p className="mt-0.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold-600">
                {mentor.role}
              </p>
              {mentor.message && (
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ink/55">{excerpt(mentor.message, 96)}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FacilityGrid({ facilities }: { facilities: Facility[] }) {
  return (
    <section className="border-y border-maroon-900/10 bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Campus & facilities"
          title="Rooms built for doing, not only listening"
          description="Laboratories, library, music room and grounds that are timetabled into the week — not reserved for special occasions."
          action={{ label: 'See all facilities', href: '/about/facilities' }}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((facility) => (
            <article key={facility.id} className="group rounded-2xl border border-maroon-900/10 bg-cream/60 p-5 transition hover:border-maroon-600/25 hover:bg-white hover:shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon-600/10 text-maroon-600 transition group-hover:bg-maroon-600 group-hover:text-cream">
                <Icon name={facility.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-3.5 font-display text-[16px] text-maroon-800">{facility.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/55">{facility.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AchievementsStrip({ achievements }: { achievements: Achievement[] }) {
  return (
    <section className="container-page py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Achievements"
            title="What our students keep proving"
            description="Board results, olympiads, sport and culture — recorded as they happen."
            action={{ label: 'All achievements', href: '/achievements' }}
          />
          <div className="mt-6 rounded-2xl border border-maroon-900/10 bg-gradient-to-br from-maroon-700 to-maroon-900 p-6 text-cream">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-200/80">Board results</p>
            <p className="mt-2 font-display text-[34px] leading-none">100%</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-cream/70">
              of our Class X and XII candidates passed the CBSE board examinations in 2024–25, with 41 students
              scoring above 80%.
            </p>
            <Link href="/achievements/toppers" className="link-arrow mt-4 text-gold-300 hover:text-gold-200">
              See the toppers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="space-y-3">
          {achievements.slice(0, 4).map((achievement) => (
            <article key={achievement.id} className="group flex gap-4 rounded-2xl border border-maroon-900/10 bg-white p-5 transition hover:shadow-card">
              <div className="hidden w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-cream sm:flex">
                <CalendarDays className="h-4 w-4 text-maroon-500" />
                <span className="mt-1 text-[10.5px] font-semibold uppercase tracking-wide text-ink/45">
                  {formatDate(achievement.date)}
                </span>
              </div>
              <div>
                {achievement.category && (
                  <span className="inline-block rounded-full bg-maroon-50 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-maroon-600">
                    {achievement.category}
                  </span>
                )}
                <h3 className="mt-1.5 font-display text-[16px] leading-snug text-maroon-800">{achievement.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink/55">{excerpt(achievement.description, 120)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ToppersStrip({ toppers, year }: { toppers: Topper[]; year: string }) {
  const years = Array.from(new Set(toppers.map((t) => t.year))).sort().reverse();
  return (
    <section className="border-y border-maroon-900/10 bg-sand/50 py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow={`Toppers · ${years[0] ?? year}`}
          title="Our board examination toppers"
          description="Class X and Class XII results, published as declared by CBSE."
          action={{ label: 'All toppers', href: '/achievements/toppers' }}
        />
        <div className="mt-8">
          <TopperTabs toppers={toppers} />
        </div>
      </div>
    </section>
  );
}

export function AlbumStrip({ albums, stats }: { albums: Album[]; stats: { albums: number; photos: number; videos: number } }) {
  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        eyebrow="Gallery"
        title="Life at St. John Vianney"
        description={`${stats.albums} albums · ${stats.photos} photographs · ${stats.videos} videos`}
        action={{ label: 'Open the gallery', href: '/gallery' }}
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {albums.slice(0, 4).map((album, index) => (
          <Link key={album.id} href={`/gallery/${album.slug}`} className="group block">
            <div className="relative overflow-hidden rounded-2xl border border-maroon-900/10">
              {album.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={album.cover} alt={album.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <PhotoTile index={index} className="h-56 w-full" rounded="rounded-2xl" />
              )}
              <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-maroon-700">
                {album.category ?? 'Album'}
              </span>
              <span className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink/60 to-transparent" />
              <span className="absolute bottom-3 right-3 rounded-full bg-ink/60 px-2.5 py-1 text-[10.5px] font-semibold text-cream backdrop-blur">
                {album.photos.length} photos
              </span>
            </div>
            <h3 className="mt-3 font-display text-[15.5px] leading-snug text-maroon-800 group-hover:text-maroon-600">
              {album.title}
            </h3>
            <p className="mt-0.5 text-[12px] text-ink/45">{formatDate(album.eventDate)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function BirthdayStrip({ birthdays }: { birthdays: Birthday[] }) {
  if (!birthdays.length) return null;
  return (
    <section className="border-y border-maroon-900/10 bg-gradient-to-r from-gold-50 via-cream to-gold-50 py-12">
      <div className="container-page flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="text-center lg:text-left">
          <p className="eyebrow justify-center lg:justify-start">
            <Cake className="h-3.5 w-3.5" /> Today&apos;s birthdays
          </p>
          <h2 className="mt-1.5 text-[24px] text-maroon-800 sm:text-[30px]">Happy birthday from all of us 🎂</h2>
          <p className="mt-1 text-[13.5px] text-ink/55">Wishing our students a wonderful year ahead.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {birthdays.map((student) => (
            <div key={student.id} className="flex w-36 flex-col items-center rounded-2xl border border-gold-500/25 bg-white/80 px-3 py-4 text-center shadow-sm">
              <Avatar name={student.name} src={student.photo} size="md" tone="gold" />
              <p className="mt-2 text-[12.5px] font-semibold uppercase tracking-wide text-ink/75">{student.name}</p>
              <p className="text-[11px] text-ink/45">Class {student.className}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialBand({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="relative overflow-hidden bg-maroon-900 py-16 lg:py-20">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-maroon-600/40 blur-3xl" />
      <div className="container-page relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="Testimonials"
          tone="light"
          title="What parents are saying about us"
          description="A school is judged by the families who stay with it year after year."
        />
        <TestimonialCarousel items={testimonials} />
      </div>
    </section>
  );
}

export function CtaBand({ settings }: { settings: SiteSettingsLike }) {
  return (
    <section className="container-page py-16 lg:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-maroon-900/10 bg-gradient-to-br from-cream via-white to-gold-50 p-8 shadow-card sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-gold-500/30" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="eyebrow">Admissions 2027–28</p>
            <h2 className="mt-2 text-balance text-[26px] leading-tight text-maroon-800 sm:text-[34px]">
              {settings.admissionNote}
            </h2>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-ink/60">
              Visit the school office on any working day between 9:00 am and 1:00 pm, or send us an enquiry and we will
              call you back.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link href="/admissions" className="btn-primary w-full">
              Admission details <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline w-full">
              Contact the office
            </Link>
            <a href={settings.mapLink} target="_blank" rel="noreferrer" className="btn-ghost w-full">
              Get directions <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
