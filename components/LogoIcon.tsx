export default function LogoIcon({
  className = 'w-6 h-6',
  color = 'var(--accent)',
  size,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="6" y="10" width="11" height="44" rx="4" fill={color} />
      <rect x="27" y="10" width="11" height="44" rx="4" fill={color} />
      <rect x="6" y="27" width="32" height="10" rx="4" fill={color} />
      <path
        d="M38 10h10c7.2 0 12 4.8 12 11.8S55.2 33.6 48 33.6H38V10Z"
        fill={color}
      />
      <circle cx="51.5" cy="48.5" r="5.5" fill={color} />
    </svg>
  );
}
