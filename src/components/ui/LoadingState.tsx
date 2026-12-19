import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface LoadingStateProps {
  title?: string;
  description?: string;
  compact?: boolean;
  className?: string;
}

export function LoadingState({
  title = 'Loading content',
  description,
  compact = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-border bg-surface text-center',
        compact ? 'px-4 py-6' : 'px-6 py-12',
        className,
      )}
    >
      <Loader2
        className="h-6 w-6 text-primary-700 motion-safe:animate-spin"
        aria-hidden="true"
      />
      <p className="mt-3 text-sm font-semibold text-ink">{title}</p>
      {description ? (
        <p className="mt-1 max-w-md text-sm text-ink-muted">{description}</p>
      ) : null}
    </div>
  );
}
