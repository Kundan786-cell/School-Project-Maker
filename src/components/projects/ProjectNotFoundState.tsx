import { ArrowLeft, Compass } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { ButtonLink, PageContainer } from '../ui';

export interface ProjectNotFoundStateProps {
  requestedSlug?: string;
}

export function ProjectNotFoundState({
  requestedSlug,
}: ProjectNotFoundStateProps) {
  return (
    <section className="py-14 sm:py-20">
      <PageContainer>
        <div className="mx-auto max-w-xl rounded-xl border border-border bg-surface p-8 text-center">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-surface-muted text-primary-700"
            aria-hidden="true"
          >
            <Compass className="h-6 w-6" />
          </div>

          <p className="mt-5 font-mono text-xs font-medium text-primary-700">
            Project Not Available
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Project guide not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            We could not find a published project guide matching{' '}
            {requestedSlug ? (
              <span className="break-all font-mono text-ink">
                “{requestedSlug}”
              </span>
            ) : (
              'this address'
            )}
            . Only published projects are publicly available in the directory.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink
              to={ROUTES.PROJECTS}
              variant="primary"
              size="md"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Project Directory
            </ButtonLink>
            <ButtonLink to={ROUTES.HOME} variant="outline" size="md">
              Return Home
            </ButtonLink>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
