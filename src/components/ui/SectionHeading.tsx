import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface SectionHeadingProps {
  kicker?: string;
  kickerMeta?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  actions?: ReactNode;
  className?: string;
}

const HEADING_STYLES: Record<'h1' | 'h2' | 'h3', string> = {
  h1: 'text-3xl font-bold tracking-tight text-ink sm:text-4xl',
  h2: 'text-2xl font-semibold tracking-tight text-ink sm:text-3xl',
  h3: 'text-lg font-semibold tracking-tight text-ink sm:text-xl',
};

export function SectionHeading({
  kicker,
  kickerMeta,
  title,
  description,
  as: HeadingTag = 'h2',
  align = 'left',
  actions,
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        isCentered ? 'sm:flex-col sm:items-center text-center' : undefined,
        className,
      )}
    >
      <div className={cn('max-w-3xl', isCentered ? 'mx-auto' : undefined)}>
        {kicker ? (
          <p className="text-sm font-medium text-primary-700">
            <span>{kicker}</span>
            {kickerMeta ? (
              <>
                <span className="mx-2 text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs text-ink-subtle">{kickerMeta}</span>
              </>
            ) : null}
          </p>
        ) : null}

        <HeadingTag className={cn(kicker ? 'mt-3' : undefined, HEADING_STYLES[HeadingTag])}>
          {title}
        </HeadingTag>

        {description ? (
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}
