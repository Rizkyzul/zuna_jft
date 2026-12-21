export function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="4" y="4" width="56" height="56" rx="16" fill="#0F6B5B" />
        <path
          d="M16 22 H48 M20 29 H44 M24 22 V46 M40 22 V46"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="46" cy="45" r="7" fill="#D3402A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.06rem] sm:text-lg font-extrabold tracking-tight text-sumi dark:text-slate-50">
          zuna <span className="text-pine-600 dark:text-pine-300">JFT</span>
        </span>
        {!compact && (
          <span className="text-[9.5px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 mt-0.5">
            A1 → A2 • 13 Pekan
          </span>
        )}
      </span>
    </span>
  );
}
