import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { NoticeList } from '@/components/NoticeList';
import { getAnnouncements } from '@/lib/data/content';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Announcements & Circulars',
  description:
    'Official notices, circulars and announcements from the office of St. John Vianney School, Gwalior.',
};

export default async function AnnouncementsPage() {
  const notices = await getAnnouncements();

  return (
    <>
      <PageHero
        eyebrow="Notice board"
        title="Announcements & circulars"
        subtitle="Every notice published by the school office, newest first. Pinned notices stay at the top."
        breadcrumb={[{ label: 'Announcements' }]}
      />
      <div className="container-page py-12 lg:py-16">
        <NoticeList notices={notices} />
      </div>
    </>
  );
}
