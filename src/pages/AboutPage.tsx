import { ArrowRight } from 'lucide-react';
import { PlaceholderSection } from '../components/common/PlaceholderSection';
import { ButtonLink, Card, CardDescription, CardTitle } from '../components/ui';
import { ROUTES } from '../constants/routes';

export function AboutPage() {
  return (
    <PlaceholderSection
      kicker="About"
      kickerMeta="Mission & Scope"
      title="About School Project Maker"
      description="School Project Maker is designed for students in Classes 6–12, parents, and teachers who need reliable, classroom-aligned project guides without guesswork."
    >
      <Card variant="default" padding="lg">
        <CardTitle as="h2">Purpose & Educational Focus</CardTitle>
        <CardDescription className="mt-3">
          Many students struggle to translate textbook theory into hands-on models
          because online ideas omit exact material quantities, realistic budgets, or
          plain-language explanations. This platform standardizes every project around
          practical preparation and conceptual clarity.
        </CardDescription>

        <div className="mt-6 border-t border-border pt-6">
          <ButtonLink
            to={ROUTES.PROJECTS}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Browse All 20 Projects
          </ButtonLink>
        </div>
      </Card>
    </PlaceholderSection>
  );
}
