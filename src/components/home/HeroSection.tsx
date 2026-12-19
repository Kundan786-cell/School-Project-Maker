import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import heroWorkbenchImg from '../../assets/images/hero_project_workbench_1794714153522.jpg';
import { ROUTES } from '../../constants/routes';
import { getButtonClasses } from '../../utils/designSystem';
import { ButtonLink, PageContainer } from '../ui';

export function HeroSection() {
  const [heroImageError, setHeroImageError] = useState(false);

  return (
    <section className="border-b border-border bg-surface py-12 sm:py-16 lg:py-20">
      <PageContainer>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-primary-700">
              Classes 6–12
              <span className="mx-2 text-ink-subtle" aria-hidden="true">
                ·
              </span>
              School Project Guide
            </p>

            <h1 className="mt-4 text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.12] font-bold tracking-tight text-ink">
              Turn school project ideas into complete, buildable guides.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              School Project Maker helps students in Classes 6–12 find practical
              academic builds with exact required materials, step-by-step
              instructions, estimated budgets, visual references, and classroom
              explanations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink
                to={ROUTES.PROJECTS}
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Project Directory
              </ButtonLink>

              <a
                href="#sample-explorer"
                className={getButtonClasses('outline', 'lg')}
              >
                Preview Guides Below
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-muted">
              {heroImageError ? (
                <div className="flex aspect-[16/10] w-full flex-1 flex-col items-center justify-center px-6 text-center lg:aspect-auto">
                  <Compass className="h-8 w-8 text-primary-700" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-ink-secondary">
                    Hands-on school maker workbench for Classes 6–12
                  </p>
                </div>
              ) : (
                <img
                  src={heroWorkbenchImg}
                  alt="School maker workbench with a miniature solar water pump model, wooden truss bridge, multimeter, and blueprint notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageError(true)}
                  className="aspect-[16/10] w-full flex-1 object-cover lg:aspect-auto lg:h-full"
                />
              )}
              <figcaption className="border-t border-border bg-surface px-4 py-2.5 text-xs text-ink-subtle">
                Visual reference
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                Student-built solar pump & truss bridge prototypes
              </figcaption>
            </figure>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
