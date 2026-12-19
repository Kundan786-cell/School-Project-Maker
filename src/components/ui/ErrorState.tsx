import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../../utils/cn';

export interface ErrorStateProps {
  title?: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  action?: ReactNode;
  className?: string;
}

export function ErrorState({
  title = 'Unable to load content',
  description,
  onRetry,
  retryLabel = 'Try again',
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-danger-200 bg-danger-50 px-6 py-10 text-center',
        className,
      )}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-danger-200 bg-surface text-danger-700"
        aria-hidden="true"
      >
        <AlertCircle className="h-5 w-5" />
      </div>

      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-danger-700">
        Error
      </p>
      <h3 className="mt-1 font-display text-base font-semibold text-ink">
        {title}
      </h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-secondary">
        {description}
      </p>

      {onRetry || action ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onRetry ? (
            <Button variant="outline" size="md" onClick={onRetry}>
              {retryLabel}
            </Button>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
