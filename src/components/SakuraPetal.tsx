export function SakuraPetal({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={`opacity-5 ${className}`}
      fill="currentColor"
    >
      <path d="M30 5 C35 15, 50 20, 55 30 C50 40, 35 45, 30 55 C25 45, 10 40, 5 30 C10 20, 25 15, 30 5Z" />
    </svg>
  );
}
