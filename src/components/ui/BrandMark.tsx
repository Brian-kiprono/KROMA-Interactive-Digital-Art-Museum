interface BrandMarkProps {
  size?: number;
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ size = 28, variant = 'dark', className = '' }: BrandMarkProps) {
  const strokeMain = variant === 'dark' ? '#F4F1EA' : '#101218';
  const strokeAccent = variant === 'dark' ? '#6E92FF' : '#3252C8';
  const dotFill = variant === 'dark' ? '#A68BFF' : '#6A48D7';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <polygon
        points="32,8 52,19.5 52,44.5 32,56 12,44.5 12,19.5"
        stroke={strokeMain}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M23 21V43M23 32L39.5 19.5M28.5 27.5L41.5 43"
        stroke={strokeAccent}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="42.5" cy="20.5" r="2.5" fill={dotFill} />
    </svg>
  );
}
