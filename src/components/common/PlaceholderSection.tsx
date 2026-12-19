import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageContainer, SectionHeading } from '../ui';
import { ROUTES } from '../../constants/routes';

interface PlaceholderSectionProps {
  kicker: string;
  kickerMeta?: string;
  title: string;
  description: string;
  routePath?: string;
  children?: ReactNode;
}

export function PlaceholderSection({
  kicker,
  kickerMeta,
  title,
  description,
  routePath,
  children,
}: PlaceholderSectionProps) {
  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="mb-8">
        <Link
          to={ROUTES.HOME}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-ink-muted transition-colors duration-150 hover:bg-surface-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>

      <SectionHeading
        as="h1"
        kicker={kicker}
        kickerMeta={kickerMeta ?? routePath}
        title={title}
        description={description}
      />

      {children ? <div className="mt-10">{children}</div> : null}
    </PageContainer>
  );
}
