import Image from 'next/image';
import { cn } from '@/lib/cn';

/** Marafid conveyor-bar mark. */
export function EventMark({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <Image
      src={tone === 'dark' ? '/brand/logo-mark-light.svg' : '/brand/logo-mark.svg'}
      alt=""
      aria-hidden="true"
      width={176}
      height={118}
      className={cn('h-10 w-10 shrink-0 object-contain', className)}
    />
  );
}

export function Wordmark({
  nameAr,
  nameEn,
  className,
  tone = 'dark',
  compact = false,
}: {
  nameAr: string;
  nameEn: string;
  className?: string;
  tone?: 'dark' | 'light';
  compact?: boolean;
}) {
  const ink = tone === 'dark' ? 'text-white' : 'text-navy-900';
  const muted = tone === 'dark' ? 'text-navy-200' : 'text-muted';

  return (
    <span className={cn('flex items-center gap-3', className)}>
      <EventMark tone={tone} className={compact ? 'h-9 w-9' : 'h-11 w-11'} />
      <span className="flex min-w-0 flex-col leading-tight">
        {/*
          Wrapping rather than truncating: at phone widths the English line used
          to cut mid-word ("Supply Chain & Transport E"). Balance keeps it to
          two tidy lines instead of one broken one.
        */}
        <span
          className={cn(
            'text-balance font-display font-bold tracking-tight',
            compact ? 'text-body-md' : 'text-body-md sm:text-body-lg',
            ink,
          )}
        >
          {nameAr}
        </span>
        <span
          className={cn(
            'text-balance font-inter text-label-2xs font-semibold uppercase leading-snug tracking-[0.12em]',
            muted,
          )}
        >
          {nameEn}
        </span>
      </span>
    </span>
  );
}