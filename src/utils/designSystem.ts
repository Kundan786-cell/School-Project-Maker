import { cn } from './cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeVariant = 'neutral' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md';

export type CardVariant = 'default' | 'muted' | 'interactive';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export type ContainerSize = 'narrow' | 'default' | 'wide';

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary-700 text-white hover:bg-primary-800 active:bg-primary-900',
  secondary: 'bg-secondary-700 text-white hover:bg-secondary-800',
  outline: 'border border-border-strong bg-surface text-ink-secondary hover:bg-surface-muted hover:text-ink',
  ghost: 'bg-transparent text-ink-muted hover:bg-surface-muted hover:text-ink',
  danger: 'bg-danger-700 text-white hover:bg-danger-600',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 py-1.5 text-xs',
  md: 'min-h-11 px-4 py-2 text-sm',
  lg: 'min-h-12 px-5 py-3 text-sm',
};

export function getButtonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className?: string,
): string {
  return cn(
    BUTTON_BASE,
    BUTTON_VARIANTS[variant],
    BUTTON_SIZES[size],
    fullWidth ? 'w-full' : undefined,
    className,
  );
}

const BADGE_BASE =
  'inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border font-medium';

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  neutral: 'border-border bg-surface-muted text-ink-secondary',
  primary: 'border-primary-200 bg-primary-50 text-primary-800',
  secondary: 'border-secondary-200 bg-secondary-50 text-secondary-800',
  success: 'border-success-200 bg-success-50 text-success-700',
  warning: 'border-warning-200 bg-warning-50 text-warning-700',
  danger: 'border-danger-200 bg-danger-50 text-danger-700',
};

const BADGE_SIZES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
};

export function getBadgeClasses(
  variant: BadgeVariant = 'neutral',
  size: BadgeSize = 'sm',
  className?: string,
): string {
  return cn(BADGE_BASE, BADGE_VARIANTS[variant], BADGE_SIZES[size], className);
}

const CARD_VARIANTS: Record<CardVariant, string> = {
  default: 'border border-border bg-surface shadow-xs',
  muted: 'border border-border bg-surface-muted',
  interactive:
    'border border-border bg-surface shadow-xs transition-colors duration-150 hover:border-border-strong',
};

const CARD_PADDINGS: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function getCardClasses(
  variant: CardVariant = 'default',
  padding: CardPadding = 'md',
  className?: string,
): string {
  return cn('rounded-xl', CARD_VARIANTS[variant], CARD_PADDINGS[padding], className);
}

const CONTAINER_SIZES: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function getContainerClasses(
  size: ContainerSize = 'default',
  className?: string,
): string {
  return cn('mx-auto w-full px-4 sm:px-6 lg:px-8', CONTAINER_SIZES[size], className);
}

export function buildAriaDescribedBy(
  ...ids: Array<string | false | null | undefined>
): string | undefined {
  const validIds = ids.filter((id): id is string => Boolean(id && id.trim()));
  return validIds.length > 0 ? validIds.join(' ') : undefined;
}
