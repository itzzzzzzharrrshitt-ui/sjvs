export function Crest({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 76" className={className} role="img" aria-label="St. John Vianney School crest">
      <defs>
        <linearGradient id="crestMaroon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E1B28" />
          <stop offset="100%" stopColor="#450A13" />
        </linearGradient>
      </defs>
      <path
        d="M32 1.5 60.5 11v27.5c0 17-11.8 30.4-28.5 36.5C15.3 68.9 3.5 55.5 3.5 38.5V11L32 1.5Z"
        fill="url(#crestMaroon)"
        stroke="#BE8F2B"
        strokeWidth="2"
      />
      <path d="M32 9.5 54.5 17v21.5c0 13.6-9.3 24.4-22.5 29.4C18.8 62.9 9.5 52.1 9.5 38.5V17L32 9.5Z" fill="none" stroke="#E2C471" strokeWidth="0.9" opacity="0.7" />
      <path d="M29.5 20h5v9h8v5h-8v18h-5V34h-8v-5h8v-9Z" fill="#E2C471" />
      <text
        x="32"
        y="63"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="7.5"
        letterSpacing="1.4"
        fill="#F8EDD0"
      >
        2003
      </text>
    </svg>
  );
}
