import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { GalleryGrid } from '@/components/GalleryGrid';
import { getAlbum, getAlbums, seedData } from '@/lib/data/content';
import { formatDate } from '@/lib/format';

export const revalidate = 60;

export function generateStaticParams() {
  return seedData.albums.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const album = await getAlbum(params.slug);
  return {
    title: album?.title ?? 'Album',
    description: album?.description,
  };
}

export default async function AlbumPage({ params }: { params: { slug: string } }) {
  const [album, albums] = await Promise.all([getAlbum(params.slug), getAlbums()]);
  if (!album) notFound();

  const others = albums.filter((item) => item.slug !== album.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={album.category ?? 'Gallery'}
        title={album.title}
        subtitle={`${formatDate(album.eventDate, 'long')} · ${album.photos.length} photographs${
          album.videoCount ? ` · ${album.videoCount} videos` : ''
        }`}
        breadcrumb={[{ label: 'Gallery', href: '/gallery' }, { label: album.title }]}
      />

      <div className="container-page py-12 lg:py-16">
        {album.description && (
          <p className="mb-7 max-w-3xl text-[15px] leading-relaxed text-ink/65">{album.description}</p>
        )}

        {album.photos.length ? (
          <GalleryGrid photos={album.photos} />
        ) : (
          <div className="card p-10 text-center">
            <p className="font-display text-lg text-maroon-800">Photographs for this album are being uploaded.</p>
            <p className="mt-1 text-sm text-ink/55">Please check back in a few days.</p>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-maroon-900/10 pt-6">
          <Link href="/gallery" className="link-arrow">
            <ArrowLeft className="h-4 w-4" /> All albums
          </Link>
          <div className="flex flex-wrap gap-2">
            {others.map((item) => (
              <Link
                key={item.id}
                href={`/gallery/${item.slug}`}
                className="rounded-full border border-maroon-900/15 px-3.5 py-1.5 text-[12.5px] text-ink/60 transition hover:bg-maroon-50 hover:text-maroon-700"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
