import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  CLASS_LEVELS,
  PROJECT_SUBJECTS,
  PROJECT_TYPES,
  SAMPLE_HOMEPAGE_PROJECTS,
} from '../../data/sampleProjects';
import type {
  ClassLevel,
  ProjectFilterCriteria,
  ProjectSubject,
  ProjectType,
} from '../../types/project';
import {
  DEFAULT_PROJECT_FILTERS,
  filterSampleProjects,
  getPublishedProjects,
  hasActiveProjectFilters,
} from '../../utils/projectFilter';
import { formatEstimatedBudget } from '../../utils/projectValidation';
import { buildProjectDetailPath } from '../../utils/routeHelpers';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  EmptyState,
  PageContainer,
  SearchInput,
  SectionHeading,
  Select,
  type SelectOption,
} from '../ui';
import { ProjectVisual } from './ProjectVisual';

const CLASS_OPTIONS: readonly SelectOption[] = [
  { value: 'all', label: 'All Classes (6–12)' },
  ...CLASS_LEVELS.map((level) => ({
    value: String(level),
    label: `Class ${level}`,
  })),
];

export function ProjectExplorerSection() {
  const [filters, setFilters] = useState<ProjectFilterCriteria>(
    DEFAULT_PROJECT_FILTERS,
  );
  const searchInputRef = useRef<HTMLInputElement>(null);

  const publishedProjects = useMemo(
    () => getPublishedProjects(SAMPLE_HOMEPAGE_PROJECTS),
    [],
  );

  const filteredProjects = useMemo(
    () => filterSampleProjects(publishedProjects, filters),
    [publishedProjects, filters],
  );

  const isFiltered = hasActiveProjectFilters(filters);

  const handleClassChange = (value: string) => {
    const classLevel: ClassLevel | 'all' =
      value === 'all' ? 'all' : (Number(value) as ClassLevel);
    setFilters((prev) => ({ ...prev, classLevel }));
  };

  const handleSubjectSelect = (subject: ProjectSubject | 'all') => {
    setFilters((prev) => ({ ...prev, subject }));
  };

  const handleTypeSelect = (projectType: ProjectType | 'all') => {
    setFilters((prev) => ({ ...prev, projectType }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_PROJECT_FILTERS);
    searchInputRef.current?.focus();
  };

  return (
    <section id="sample-explorer" className="border-b border-border py-14 sm:py-20">
      <PageContainer>
        <SectionHeading
          as="h2"
          kicker="Sample Project Explorer"
          kickerMeta="Homepage Preview"
          title="Search and filter sample projects"
          description={`Try filtering by class level, subject, project format, or materials across ${publishedProjects.length} curated guides for Classes 6–12.`}
          actions={
            <Badge variant="primary" size="md">
              Sample Content Only
            </Badge>
          }
        />

        <Card variant="muted" padding="md" className="mt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <SearchInput
              ref={searchInputRef}
              label="Search sample projects"
              value={filters.query}
              onValueChange={(query) =>
                setFilters((prev) => ({ ...prev, query }))
              }
              placeholder="Search by title, subject, or material (e.g. charcoal, magnet, clay)..."
              containerClassName="md:col-span-8"
            />

            <Select
              label="Class level (6–12)"
              options={CLASS_OPTIONS}
              value={String(filters.classLevel)}
              onChange={(event) => handleClassChange(event.target.value)}
              containerClassName="md:col-span-4"
            />
          </div>

          <div className="mt-6 space-y-4 border-t border-border pt-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-ink-secondary">
                Subject Categories
              </p>
              <div
                role="group"
                aria-label="Filter by subject"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  aria-pressed={filters.subject === 'all'}
                  onClick={() => handleSubjectSelect('all')}
                  className={`min-h-11 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    filters.subject === 'all'
                      ? 'border-primary-700 bg-primary-700 text-white'
                      : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                  }`}
                >
                  All Subjects
                </button>
                {PROJECT_SUBJECTS.map((subject) => {
                  const selected = filters.subject === subject;
                  return (
                    <button
                      key={subject}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSubjectSelect(subject)}
                      className={`min-h-11 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                        selected
                          ? 'border-primary-700 bg-primary-700 text-white'
                          : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                      }`}
                    >
                      {subject}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-ink-secondary">
                Project Type
              </p>
              <div
                role="group"
                aria-label="Filter by project type"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  aria-pressed={filters.projectType === 'all'}
                  onClick={() => handleTypeSelect('all')}
                  className={`min-h-11 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                    filters.projectType === 'all'
                      ? 'border-secondary-700 bg-secondary-700 text-white'
                      : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                  }`}
                >
                  All Types
                </button>
                {PROJECT_TYPES.map((projectType) => {
                  const selected = filters.projectType === projectType;
                  return (
                    <button
                      key={projectType}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleTypeSelect(projectType)}
                      className={`min-h-11 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                        selected
                          ? 'border-secondary-700 bg-secondary-700 text-white'
                          : 'border-border-strong bg-surface text-ink-secondary hover:bg-surface-subtle hover:text-ink'
                      }`}
                    >
                      {projectType}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Card>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-muted tabular-nums" aria-live="polite">
            Showing <span className="font-semibold text-ink">{filteredProjects.length}</span> of{' '}
            <span className="font-semibold text-ink">{publishedProjects.length}</span> sample
            projects
          </p>

          {isFiltered ? (
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleResetFilters}
            >
              Reset filters
            </Button>
          ) : null}
        </div>

        {filteredProjects.length > 0 ? (
          <div
            data-testid="sample-projects-grid"
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => {
              const primaryImage = project.imageReferences[0];
              return (
                <Card
                  key={project.id}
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

                    <CardTitle as="h3" className="mt-2">
                      {project.title}
                    </CardTitle>

                    <CardDescription className="flex-1">
                      {project.shortDescription}
                    </CardDescription>

                    <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
                      <span className="font-medium text-ink-secondary">Materials:</span>{' '}
                      {project.materials
                        .slice(0, 3)
                        .map((item) => item.name)
                        .join(', ')}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <span className="font-mono text-xs font-medium text-ink-secondary tabular-nums">
                        Est. {formatEstimatedBudget(project.estimatedBudget)}
                      </span>

                      <Link
                        to={buildProjectDetailPath(project.id)}
                        className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50 hover:text-primary-800"
                      >
                        <span>View Blueprint</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <EmptyState
            className="mt-6"
            title="No sample projects match your filters"
            description={`Try clearing your search keyword or switching to All Classes, All Subjects, or All Types to view all ${publishedProjects.length} curated projects.`}
            action={
              <Button variant="outline" size="md" onClick={handleResetFilters}>
                Reset filters
              </Button>
            }
          />
        )}
      </PageContainer>
    </section>
  );
}
