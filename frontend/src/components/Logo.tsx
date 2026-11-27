export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#66754A" />
      <path d="M12 30h40c0 13-9 21-20 21S12 43 12 30z" fill="#FFF9F0" />
      <path d="M32 30c-1-9 3-15 11-17-1 8-5 14-11 17z" fill="#D9A441" />
      <path d="M30 30c0-7-4-11-10-12 0 7 4 11 10 12z" fill="#C96B45" />
    </svg>
  );
}
