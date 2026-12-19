import type { HTMLAttributes, ReactNode } from 'react';
import {
  getBadgeClasses,
  type BadgeSize,
  type BadgeVariant,
} from '../../utils/designSystem';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  children: ReactNode;
}

export function Badge({
  variant = 'neutral',
  size = 'sm',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={getBadgeClasses(variant, size, className)} {...props}>
      {icon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
