export function BrandLogo({
  size = 36,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="cm-logo-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34c7b5" />
          <stop offset="0.55" stopColor="#2eb8a8" />
          <stop offset="1" stopColor="#f2a93c" />
        </linearGradient>
        <linearGradient id="cm-logo-shine" x1="8" y1="6" x2="28" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.45" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#cm-logo-grad)" />
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#cm-logo-shine)" />
      {/* Lightbulb / creative spark */}
      <path
        d="M20 10c-3.2 0-5.8 2.4-5.8 5.4 0 2.1 1.2 3.9 3 4.8V22h5.6v-1.8c1.8-.9 3-2.7 3-4.8 0-3-2.6-5.4-5.8-5.4Z"
        fill="#0b1524"
        fillOpacity="0.92"
      />
      <path d="M16.5 24h7v2.2a1.8 1.8 0 0 1-1.8 1.8h-3.4A1.8 1.8 0 0 1 16.5 26.2V24Z" fill="#0b1524" fillOpacity="0.85" />
      <path
        d="M20 7v1.2M14.2 9.2l.8 1M25.8 9.2l-.8 1M12.5 14.5h1.2M26.3 14.5h-1.2"
        stroke="#0b1524"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
    </svg>
  );
}
