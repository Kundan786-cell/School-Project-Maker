import type { ReactNode } from 'react';
import {
  getContainerClasses,
  type ContainerSize,
} from '../../utils/designSystem';

export interface PageContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

export function PageContainer({
  children,
  size = 'default',
  className,
}: PageContainerProps) {
  return <div className={getContainerClasses(size, className)}>{children}</div>;
}
