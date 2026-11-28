interface ArtistPortraitProps {
  name: string;
  seed: number;
  accentHex: string;
  className?: string;
}

export function ArtistPortrait({ name, seed, accentHex, className = '' }: ArtistPortraitProps) {
  const rotation = (seed * 37) % 180;
  const cx = 110 + ((seed * 17) % 36) - 18;
  const cy = 110 + ((seed * 23) % 36) - 18;

  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={`Abstract geometric portrait representing ${name}`}
      className={`w-full h-full bg-[#0C0E14] ${className}`}
    >
      <defs>
        <radialGradient id={`artist-grad-${seed}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.34" />
          <stop offset="65%" stopColor="#141824" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#07080B" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="240" height="240" fill={`url(#artist-grad-${seed})`} />
      <g transform={`rotate(${rotation} 120 120)`} stroke="#F4F1EA" strokeOpacity="0.22" fill="none">
        <circle cx={cx} cy={cy} r="72" strokeWidth="1.2" />
        <circle cx="120" cy="120" r="46" stroke={accentHex} strokeOpacity="0.7" strokeWidth="1.4" />
        <polygon points="120,34 194,162 46,162" strokeWidth="1" />
        <line x1="20" y1="120" x2="220" y2="120" strokeOpacity="0.14" />
        <line x1="120" y1="20" x2="120" y2="220" strokeOpacity="0.14" />
      </g>
      <circle cx={cx} cy={cy} r="5" fill={accentHex} />
    </svg>
  );
}
