interface LuminaLogoProps {
  variant?: 'light' | 'dark';
}

export default function LuminaLogo({ variant = 'light' }: LuminaLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="26" cy="13" r="6.5" fill="#FFC43D" />
        <path
          d="M26 3V5.5M26 20.5V23M36 13H33.5M18.5 13H16M33.07 5.93L31.3 7.7M20.7 18.3L18.93 20.07M33.07 20.07L31.3 18.3M20.7 7.7L18.93 5.93"
          stroke="#FFC43D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M4 22L22 17L30 33L10 36L4 22Z"
          fill="#087F5B"
          stroke={isDark ? '#FFFFFF' : '#12372A'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M13 19.5L19.5 34.5M7 28.5L26 25"
          stroke="#FFFFFF"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[20px] font-bold tracking-tight whitespace-nowrap leading-none ${
          isDark ? 'text-on-tertiary' : 'text-on-surface'
        }`}
      >
        Lumina Solar
      </span>
    </span>
  );
}
