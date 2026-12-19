import { HOW_IT_WORKS_STEPS } from '../../data/sampleProjects';
import {
  Card,
  CardDescription,
  CardTitle,
  PageContainer,
  SectionHeading,
} from '../ui';

export function HowItWorksSection() {
  return (
    <section className="border-b border-border bg-surface py-14 sm:py-20">
      <PageContainer>
        <SectionHeading
          as="h2"
          kicker="How It Works"
          title="Four structured steps from idea to submission"
          description="Every guide follows a clear classroom workflow so students know what to buy, how to assemble it, and how to explain the concept."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <Card key={item.step} as="article" variant="default" padding="md">
              <p className="font-mono text-xs font-medium text-primary-700 tabular-nums">
                {item.step}.
              </p>
              <CardTitle as="h3" className="mt-2">
                {item.title}
              </CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
