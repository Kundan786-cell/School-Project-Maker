import { ArrowRight } from 'lucide-react';
import { PlaceholderSection } from '../components/common/PlaceholderSection';
import { ButtonLink, Card, CardDescription, CardTitle } from '../components/ui';
import { PROJECT_PILLARS, ROUTES } from '../constants/routes';

export function CreateProjectPage() {
  return (
    <PlaceholderSection
      kicker="Guide Standards"
      kickerMeta="Classes 6–12"
      title="How Every Project Guide Is Structured"
      description="Community project submission is not enabled in this curated edition. Every published guide in the directory follows this six-part classroom structure so students and teachers can inspect scope, cost, and safety upfront."
    >
      <Card variant="default" padding="lg">
        <CardTitle as="h2">Standardized Guide Sections</CardTitle>
        <CardDescription>
          Each of the 20 published guides in School Project Maker is organized
          into six consistent parts:
        </CardDescription>

        <ol className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-border pt-6 sm:grid-cols-2">
          {PROJECT_PILLARS.map((pillar) => (
            <li key={pillar.index}>
              <p className="font-mono text-xs font-medium text-primary-700 tabular-nums">
                {pillar.index}.
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {pillar.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                {pillar.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 border-t border-border pt-6">
          <ButtonLink
            to={ROUTES.PROJECTS}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Explore All 20 Projects
          </ButtonLink>
        </div>
      </Card>
    </PlaceholderSection>
  );
}
