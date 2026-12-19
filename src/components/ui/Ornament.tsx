import { cn } from '@/lib/cn';

/** Marafid conveyor-bar motif. Export name kept for existing callers. */
export function StarMark({
  className,
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn('h-5 w-5', className)}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.2}
      strokeLinejoin="round"
    >
      <path d="M2 7h2.6v13H2zm4.1-1.4h2.4v13H6.1zm4-2.2h2.2v13h-2.2zm3.9 2.2H16v13h-2zm3.8 1.4h1.8v13h-1.8zm3.5 0h1.5v13h-1.5z" />
    </svg>
  );
}

/** A hairline with the brand motif at its centre. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/60 to-gold-500/80" />
      <StarMark className="h-3 w-3 text-gold-500" filled />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-500/60 to-gold-500/80" />
    </div>
  );
}

/** Large decorative chapter number. */
export function ChapterNumber({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'font-display text-[clamp(4rem,11vw,9rem)] leading-none text-gold-500/12',
        className,
      )}
    >
      {value}
    </span>
  );
}
