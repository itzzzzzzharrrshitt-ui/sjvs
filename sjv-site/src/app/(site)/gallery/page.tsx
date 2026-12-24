import type { Metadata } from 'next';
import Link from 'next/link';
import { Camera, Film, Images } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { PhotoTile } from '@/components/ui';
import { getAlbums, getGalleryStats } from '@/lib/data/content';
import { formatDate } from '@/lib/format';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'Photo & Video Gallery',
  description:
    'Albums from annual days, competitions, exhibitions and celebrations at St. John Vianney School, Gwalior.',
};

export default async function GalleryPage() {
  const [albums, stats] = await Promise.all([getAlbums(), getGalleryStats()]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at St. John Vianney"
        subtitle={`${stats.albums} albums · ${stats.photos} photographs · ${stats.videos} videos`}
        breadcrumb={[{ label: 'Gallery' }]}
      />

      <div className="container-page py-12 lg:py-16">
        <div className="mb-8 grid grid-cols-3 gap-3 sm:max-w-md">
          {[
            { icon: Images, value: stats.albums, label: 'Albums' },
            { icon: Camera, value: stats.photos, label: 'Photos' },
            { icon: Film, value: stats.videos, label: 'Videos' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-2xl border border-maroon-900/10 bg-white px-3 py-4"
            >
              <item.icon className="h-4 w-4 text-maroon-500" />
              <p className="mt-1.5 font-display text-xl text-maroon-700">{item.value}</p>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink/45">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album, index) => (
            <Link key={album.id} href={`/gallery/${album.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-2xl border border-maroon-900/10">
                {album.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <PhotoTile index={index} className="h-60 w-full" rounded="rounded-2xl" />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/75 via-ink/30 to-transparent p-3 text-[11px] font-semibold text-cream">
                  <span>{album.photos.length} photos</span>
                  {Boolean(album.videoCount) && <span>{album.videoCount} video</span>}
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[16.5px] leading-snug text-maroon-800 group-hover:text-maroon-600">
                    {album.title}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-ink/45">
                    {album.category ? `${album.category} · ` : ''}
                    {formatDate(album.eventDate)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
