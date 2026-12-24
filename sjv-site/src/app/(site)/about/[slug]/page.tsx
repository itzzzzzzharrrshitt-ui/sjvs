import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProsePage } from '@/components/ProsePage';
import { getPage, getSettings, seedData } from '@/lib/data/content';

export const revalidate = 120;

const supported = ['vision-mission', 'history'];

export function generateStaticParams() {
  return seedData.pages
    .filter((page) => supported.includes(page.slug))
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = await getPage(params.slug);
  return {
    title: page?.title ?? 'About',
    description: page?.subtitle,
  };
}

export default async function AboutSubPage({ params }: { params: { slug: string } }) {
  if (!supported.includes(params.slug)) notFound();
  const [page, settings] = await Promise.all([getPage(params.slug), getSettings()]);
  if (!page) notFound();

  return (
    <ProsePage
      page={page}
      settings={settings}
      eyebrow="About us"
      currentHref={`/about/${params.slug}`}
    />
  );
}
