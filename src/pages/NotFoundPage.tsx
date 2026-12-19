import { ButtonLink, PageContainer } from '../components/ui';
import { ROUTES } from '../constants/routes';

export function NotFoundPage() {
  return (
    <PageContainer className="py-16 sm:py-24">
      <div className="max-w-xl">
        <p className="font-mono text-sm font-medium text-primary-700">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          Page not found
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          The page you requested does not exist in this application shell.
        </p>
        <div className="mt-6">
          <ButtonLink to={ROUTES.HOME} variant="primary" size="md">
            Return to Home
          </ButtonLink>
        </div>
      </div>
    </PageContainer>
  );
}
