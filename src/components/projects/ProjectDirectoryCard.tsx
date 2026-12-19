import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { SchoolProject } from '../../types/project';
import { formatEstimatedBudget } from '../../utils/projectValidation';
import { buildProjectDetailPath } from '../../utils/routeHelpers';
import { ProjectVisual } from '../home/ProjectVisual';
import { Card, CardDescription, CardTitle } from '../ui';

interface ProjectDirectoryCardProps {
  project: SchoolProject;
}

export function ProjectDirectoryCard({ project }: ProjectDirectoryCardProps) {
  const primaryImage = project.imageReferences[0];

  return (
    <Card
      as="article"
      variant="interactive"
      padding="none"
      className="flex flex-col overflow-hidden"
    >
      <ProjectVisual
        visualKey={primaryImage?.visualKey}
        alt={primaryImage?.alt ?? project.title}
        title={project.title}
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium text-primary-700">
          <span>{project.subject}</span>
          <span className="mx-1.5 text-ink-subtle" aria-hidden="true">
            ·
          </span>
          <span>{project.projectType}</span>
          <span className="mx-1.5 text-ink-subtle" aria-hidden="true">
            ·
          </span>
          <span className="text-ink-subtle">{project.classLabel}</span>
        </p>

        <CardTitle as="h2" className="mt-2">
          {project.title}
        </CardTitle>

        <CardDescription className="flex-1">
          {project.shortDescription}
        </CardDescription>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-ink-muted">
          <span>
            <span className="font-medium text-ink-secondary">Difficulty:</span>{' '}
            {project.difficulty}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            <span>{project.estimatedCompletionTime}</span>
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="font-mono text-xs font-medium text-ink-secondary tabular-nums">
            Est. {formatEstimatedBudget(project.estimatedBudget)}
          </span>

          <Link
            to={buildProjectDetailPath(project.id)}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50 hover:text-primary-800"
          >
            <span>View Project</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
