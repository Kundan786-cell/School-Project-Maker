import { Link } from 'react-router-dom';
import { FOOTER_LINKS, ROUTES } from '../../constants/routes';
import { PageContainer } from '../ui';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-10">
      <PageContainer>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to={ROUTES.HOME}
              className="inline-flex min-h-11 items-center font-display text-base font-bold tracking-tight text-ink transition-colors hover:text-primary-700"
            >
              School Project Maker
            </Link>
            <p className="text-sm text-ink-muted">
              Practical project guides for students in Classes 6–12
              <span className="mx-2 text-ink-subtle" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">© {currentYear}</span>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="inline-flex min-h-11 items-center whitespace-nowrap px-1 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </PageContainer>
    </footer>
  );
}
