import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, ROUTES } from '../../constants/routes';
import { isNavLinkActive } from '../../utils/routeHelpers';
import { ButtonLink, PageContainer } from '../ui';

export function Header() {
  const { pathname } = useLocation();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleToggleMenu = () => {
    setOpenMenuPath((prev) => (prev === pathname ? null : pathname));
  };

  const handleCloseMenu = () => {
    setOpenMenuPath(null);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <PageContainer>
        <div className="flex h-16 items-center justify-between gap-8">
          <Link
            to={ROUTES.HOME}
            onClick={handleCloseMenu}
            className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-display text-lg font-bold tracking-tight text-ink transition-colors hover:text-primary-700"
          >
            School Project Maker
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isNavLinkActive(pathname, item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? 'border-primary-700 text-ink'
                      : 'border-transparent text-ink-muted hover:border-border-strong hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center md:flex">
            <ButtonLink to={ROUTES.PROJECTS} variant="primary" size="md">
              Browse Projects
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary transition-colors duration-150 hover:bg-surface-muted hover:text-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </PageContainer>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isNavLinkActive(pathname, item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleCloseMenu}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-primary-50 text-primary-800'
                      : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink
              to={ROUTES.PROJECTS}
              onClick={handleCloseMenu}
              variant="primary"
              size="md"
              fullWidth
              className="mt-2"
            >
              Browse Projects
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
