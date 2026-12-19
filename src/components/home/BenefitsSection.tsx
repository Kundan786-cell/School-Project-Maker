import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import { PLATFORM_BENEFITS } from '../../data/sampleProjects';
import {
  ButtonLink,
  Card,
  CardDescription,
  CardTitle,
  PageContainer,
  SectionHeading,
} from '../ui';

export function BenefitsSection() {
  return (
    <section className="py-14 sm:py-20">
      <PageContainer>
        <SectionHeading
          as="h2"
          kicker="Built for Classes 6–12"
          title="Why students and parents rely on structured guides"
          description="Moving beyond scattered photos and incomplete videos, School Project Maker standardizes every build around clarity, budget, and learning outcomes."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PLATFORM_BENEFITS.map((benefit) => (
            <Card key={benefit.title} as="article" variant="default" padding="lg">
              <p className="text-xs font-medium text-secondary-700">
                {benefit.audience}
              </p>
              <CardTitle as="h3" className="mt-2">
                {benefit.title}
              </CardTitle>
              <CardDescription>{benefit.description}</CardDescription>
            </Card>
          ))}
        </div>

        <Card variant="muted" padding="lg" className="mt-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-semibold text-ink">
                Ready to browse all 20 school project guides?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Explore the complete Classes 6–12 directory with transparent INR
                material budgets, step-by-step instructions, diagrams, and safety
                notes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ButtonLink
                to={ROUTES.PROJECTS}
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Browse All 20 Projects
              </ButtonLink>
              <ButtonLink to={ROUTES.ABOUT} variant="outline" size="md">
                About the Guides
              </ButtonLink>
            </div>
          </div>
        </Card>
      </PageContainer>
    </section>
  );
}
