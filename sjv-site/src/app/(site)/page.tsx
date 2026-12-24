import type { Metadata } from 'next';
import { Ticker } from '@/components/Ticker';
import {
  AboutTeaser,
  AchievementsStrip,
  AlbumStrip,
  BirthdayStrip,
  CtaBand,
  FacilityGrid,
  Hero,
  ManagementStrip,
  NoticeBoard,
  PrincipalBand,
  QuickLinks,
  TestimonialBand,
  ToppersStrip,
} from '@/components/home-sections';
import {
  getAchievements,
  getAlbums,
  getAnnouncements,
  getBirthdays,
  getFacilities,
  getGalleryStats,
  getMentors,
  getSettings,
  getTestimonials,
  getToppers,
} from '@/lib/data/content';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'St. John Vianney School, Gwalior — CBSE Affiliated (1030452)',
  description:
    'St. John Vianney School, Purani Chawani, Gwalior. An unaided Christian minority institution affiliated to CBSE. Nursery to Class XII. Learn to Love & Serve.',
};

export default async function HomePage() {
  const [settings, notices, mentors, facilities, achievements, toppers, albums, stats, testimonials, birthdays] =
    await Promise.all([
      getSettings(),
      getAnnouncements(),
      getMentors(),
      getFacilities(),
      getAchievements(),
      getToppers(),
      getAlbums(),
      getGalleryStats(),
      getTestimonials(),
      getBirthdays(),
    ]);

  return (
    <>
      <Hero settings={settings} notices={notices} />
      <Ticker items={notices.slice(0, 6)} />
      <QuickLinks />
      <NoticeBoard notices={notices} />
      <AboutTeaser settings={settings} />
      <PrincipalBand mentors={mentors} />
      <ManagementStrip mentors={mentors} />
      <FacilityGrid facilities={facilities} />
      <AchievementsStrip achievements={achievements} />
      <ToppersStrip toppers={toppers} year="2024–25" />
      <AlbumStrip albums={albums} stats={stats} />
      <BirthdayStrip birthdays={birthdays} />
      <TestimonialBand testimonials={testimonials} />
      <CtaBand settings={settings} />
    </>
  );
}
