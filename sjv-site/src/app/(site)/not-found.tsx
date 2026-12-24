import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Crest } from '@/components/Crest';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Crest className="h-16 w-16 opacity-80" />
      <p className="mt-6 font-display text-[64px] leading-none text-maroon-700">404</p>
      <h1 className="mt-2 text-[26px] text-maroon-800">We could not find that page</h1>
      <p className="mt-2 max-w-md text-[14.5px] text-ink/60">
        The page may have been moved. Try the notice board, the gallery or the home page.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2.5">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="h-4 w-4" /> Home
        </Link>
        <Link href="/announcements" className="btn-outline">
          Notices
        </Link>
        <Link href="/contact" className="btn-ghost">
          Contact
        </Link>
      </div>
    </div>
  );
}
