import Link from 'next/link';
import { ArrowRight, ImageIcon } from 'lucide-react';
import { initials } from '@/lib/format';

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  tone = 'dark',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}) {
  return (
    <div
      className={`flex flex-col gap-4 sm:flex-row sm:items-end ${
        align === 'center' ? 'sm:flex-col sm:items-center text-center' : 'sm:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`eyebrow ${tone === 'light' ? 'text-gold-300' : ''}`}>
            <span className={`h-px w-6 ${tone === 'light' ? 'bg-gold-400' : 'bg-maroon-400'}`} />
            {eyebrow}
          </p>
        )}
        <h2
          className={`mt-2 text-balance text-[26px] leading-[1.15] sm:text-[34px] ${
            tone === 'light' ? 'text-cream' : 'text-maroon-800'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p className={`mt-3 text-[14.5px] leading-relaxed ${tone === 'light' ? 'text-cream/65' : 'text-ink/60'}`}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={`link-arrow shrink-0 ${tone === 'light' ? 'text-gold-300 hover:text-gold-200' : ''}`}
        >
          {action.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

/** Monogram avatar used wherever a photo has not been uploaded yet. */
export function Avatar({
  name,
  src,
  size = 'md',
  tone = 'maroon',
}: {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'maroon' | 'gold';
}) {
  const sizes = {
    sm: 'h-10 w-10 text-[13px]',
    md: 'h-16 w-16 text-lg',
    lg: 'h-24 w-24 text-2xl',
  }[size];

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className={`${sizes} shrink-0 rounded-full object-cover ring-1 ring-maroon-900/10`} />;
  }

  return (
    <span
      aria-hidden
      className={`${sizes} flex shrink-0 items-center justify-center rounded-full font-display font-semibold ${
        tone === 'maroon'
          ? 'bg-maroon-600/10 text-maroon-700 ring-1 ring-maroon-600/20'
          : 'bg-gold-400/20 text-gold-700 ring-1 ring-gold-500/30'
      }`}
    >
      {initials(name)}
    </span>
  );
}

/** Deterministic gradient tile shown until a real photograph is uploaded. */
export function PhotoTile({
  caption,
  index = 0,
  className = '',
  rounded = 'rounded-xl',
}: {
  caption?: string;
  index?: number;
  className?: string;
  rounded?: string;
}) {
  const palettes = [
    'from-maroon-600 via-maroon-700 to-maroon-900',
    'from-gold-300 via-gold-500 to-maroon-700',
    'from-maroon-500 via-maroon-700 to-ink',
    'from-sand via-gold-200 to-gold-500',
    'from-maroon-700 via-maroon-800 to-gold-700',
    'from-gold-200 via-sand to-maroon-300',
  ];
  const palette = palettes[index % palettes.length];

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${palette}`}>
        <svg className="h-full w-full opacity-[0.16]" aria-hidden>
          <defs>
            <pattern id={`tile-${index}`} width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M8 64V34a28 28 0 0 1 56 0v30" fill="none" stroke="#FBF8F2" strokeWidth="1.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#tile-${index})`} />
        </svg>
      </div>
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
        <ImageIcon className="h-4 w-4 text-cream/50" strokeWidth={1.5} />
        {caption && (
          <span className="max-w-[85%] rounded-full bg-ink/25 px-2.5 py-1 text-[10.5px] font-medium leading-snug text-cream/90 backdrop-blur-sm">
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}

/** Renders the paragraph array of a content page, turning "- " lines into bullets. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  const blocks: { type: 'p' | 'ul'; lines: string[] }[] = [];
  for (const line of paragraphs) {
    if (line.startsWith('- ')) {
      const last = blocks[blocks.length - 1];
      if (last && last.type === 'ul') last.lines.push(line.slice(2));
      else blocks.push({ type: 'ul', lines: [line.slice(2)] });
    } else {
      blocks.push({ type: 'p', lines: [line] });
    }
  }

  return (
    <div className="prose-school max-w-3xl">
      {blocks.map((block, index) =>
        block.type === 'ul' ? (
          <ul key={index} className="mt-4 space-y-2.5">
            {block.lines.map((line) => (
              <li key={line} className="flex gap-3 text-[15.5px] leading-[1.8] text-ink/75">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={index}>{block.lines[0]}</p>
        ),
      )}
    </div>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-maroon-900/10 bg-white/70 px-4 py-4 text-center backdrop-blur">
      <p className="whitespace-nowrap font-display text-[19px] leading-tight text-maroon-700 sm:text-2xl">{value}</p>
      <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink/45">{label}</p>
    </div>
  );
}
