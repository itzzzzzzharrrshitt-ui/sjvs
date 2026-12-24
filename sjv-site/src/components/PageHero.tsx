import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-maroon-900/10 paper">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden>
        <svg width="100%" height="100%" aria-hidden>
          <defs>
            <pattern id="pagehero-arches" width="90" height="90" patternUnits="userSpaceOnUse">
              <path d="M10 80V40a35 35 0 0 1 70 0v40" fill="none" stroke="#7C1622" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pagehero-arches)" />
        </svg>
      </div>
      <div className="container-page relative py-12 sm:py-16">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-[12px] text-ink/45">
            <Link href="/" className="hover:text-maroon-600">
              Home
            </Link>
            {breadcrumb.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 opacity-50" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-maroon-600">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-maroon-600">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-balance text-[30px] leading-[1.1] text-maroon-800 sm:text-[42px]">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/60">{subtitle}</p>}
        <div className="mt-6 h-px w-24 bg-gold-400" />
      </div>
    </section>
  );
}
