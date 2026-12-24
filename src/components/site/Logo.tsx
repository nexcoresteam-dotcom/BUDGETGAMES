export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="bg-gradient-brand grid size-8 shrink-0 place-items-center rounded-lg">
        <svg viewBox="0 0 24 24" className="size-5 fill-primary-foreground" aria-hidden="true">
          <rect x="4" y="4" width="3" height="16" rx="1.5" />
          <path d="M10 5.2v13.6a1 1 0 0 0 1.55.83l10-6.8a1 1 0 0 0 0-1.66l-10-6.8A1 1 0 0 0 10 5.2z" />
        </svg>
      </span>
      <span className="font-display text-2xl leading-none font-extrabold tracking-wide whitespace-nowrap">
        BUDGET <span className="text-gradient-brand">PLAY</span>
      </span>
    </span>
  );
}
