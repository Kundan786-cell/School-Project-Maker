import { ArrowRight } from 'lucide-react';
import { PlaceholderSection } from '../components/common/PlaceholderSection';
import { ButtonLink, Card, CardDescription, CardTitle } from '../components/ui';
import { ROUTES } from '../constants/routes';

export function ContactPage() {
  return (
    <PlaceholderSection
      kicker="Support & Guidance"
      kickerMeta="Classroom Use"
      title="Using Guides Safely in Classrooms"
      description="This curated catalogue runs without user accounts or online submission forms, so you can browse all 20 guides directly without signing in."
    >
      <Card variant="default" padding="lg">
        <CardTitle as="h2">Guidance for Students, Parents, and Teachers</CardTitle>
        <CardDescription className="mt-3">
          Before starting a model or experiment, review the listed safety
          instructions, material quantities, and local INR cost ranges with an
          adult or subject teacher. Where schools use regional syllabus terms or
          substitute craft supplies, teachers can adapt material alternatives
          while keeping electrical, cutting, and chemical precautions intact.
        </CardDescription>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          <ButtonLink
            to={ROUTES.PROJECTS}
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Browse Project Directory
          </ButtonLink>
          <ButtonLink to={ROUTES.ABOUT} variant="outline" size="md">
            About the Catalogue
          </ButtonLink>
        </div>
      </Card>
    </PlaceholderSection>
  );
}
