import { useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ProjectDirectoryCard } from '../components/projects/ProjectDirectoryCard';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageContainer,
  SearchInput,
  SectionHeading,
  Select,
  type SelectOption,
} from '../components/ui';
import {
  CLASS_LEVELS,
  PROJECT_DIFFICULTIES,
  PROJECT_SUBJECTS,
  PROJECT_TYPES,
  SAMPLE_HOMEPAGE_PROJECTS,
} from '../data/sampleProjects';
import type {
  ClassLevel,
  DirectoryFilterCriteria,
  ProjectBudgetRange,
  ProjectDifficulty,
  ProjectSortOption,
  ProjectSubject,
  ProjectType,
} from '../types/project';
import {
  BUDGET_RANGE_OPTIONS,
  DEFAULT_DIRECTORY_FILTERS,
  PROJECT_SORT_OPTIONS,
  filterSampleProjects,
  getPublishedProjects,
  hasActiveProjectFilters,
  sortProjects,
} from '../utils/projectFilter';

const CLASS_OPTIONS: readonly SelectOption[] = [
  { value: 'all', label: 'All Classes (6–12)' },
  ...CLASS_LEVELS.map((level) => ({
    value: String(level),
    label: `Class ${level}`,
  })),
];

const DIFFICULTY_OPTIONS: readonly SelectOption[] = [
  { value: 'all', label: 'All Difficulties' },
  ...PROJECT_DIFFICULTIES.map((difficulty) => ({
    value: difficulty,
    label: difficulty,
  })),
];

export function ProjectsPage() {
  const [filters, setFilters] = useState<DirectoryFilterCriteria>(
    DEFAULT_DIRECTORY_FILTERS,
  );
  const [sortBy, setSortBy] = useState<ProjectSortOption>('recommended');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const publishedProjects = useMemo(
    () => getPublishedProjects(SAMPLE_HOMEPAGE_PROJECTS),
    [],
  );

  const filteredProjects = useMemo(
    () => filterSampleProjects(publishedProjects, filters),
    [publishedProjects, filters],
  );

  const visibleProjects = useMemo(
    () => sortProjects(filteredProjects, sortBy),
    [filteredProjects, sortBy],
  );

  const isFiltered = hasActiveProjectFilters(filters);
  const canReset = isFiltered || sortBy !== 'recommended';

  const handleClassChange = (value: string) => {
    const classLevel: ClassLevel | 'all' =
      value === 'all' ? 'all' : (Number(value) as ClassLevel);
    setFilters((prev) => ({ ...prev, classLevel }));
  };

  const handleDifficultyChange = (value: string) => {
    const difficulty: ProjectDifficulty | 'all' =
      value === 'all' ? 'all' : (value as ProjectDifficulty);
    setFilters((prev) => ({ ...prev, difficulty }));
  };

  const handleBudgetRangeChange = (value: string) => {
    const budgetRange = value as ProjectBudgetRange;
    setFilters((prev) => ({ ...prev, budgetRange }));
  };

  const handleSubjectSelect = (subject: ProjectSubject | 'all') => {
    setFilters((prev) => ({ ...prev, subject }));
  };

  const handleTypeSelect = (projectType: ProjectType | 'all') => {
    setFilters((prev) => ({ ...prev, projectType }));
  };

  const handleSortChange = (value: string) => {
    setSortBy(value as ProjectSortOption);
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_DIRECTORY_FILTERS);
    setSortBy('recommended');
    searchInputRef.current?.focus();
  };

  return (
    <section className="py-10 sm:py-14">
      <PageContainer>
        <SectionHeading
          as="h1"
          kicker="Project Directory"
          kickerMeta="Classes 6–12"
          title="Explore School Projects"
          description={`Browse buildable science, mathematics, and social science guides with transparent material lists, completion times, and estimated INR budgets across ${publishedProjects.length} curated published projects.`}
          actions={
            <Badge variant="primary" size="md">
              <span className="tabular-nums">
                {publishedProjects.length} Sample Projects Available
              </span>
            </Badge>
          }
        />

        <Card variant="muted" padding="md" className="mt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <SearchInput
              ref={searchInputRef}
              label="Search projects"
              value={filters.query}
              onValueChange={(query) =>
                setFilters((prev) => ({ ...prev, query }))
              }
              placeholder="Search by title, description, subject, type, or materials (e.g. PET bottles, charcoal)..."
              containerClassName="md:col-span-8"
            />

            <Select
              label="Sort projects"
              options={PROJECT_SORT_OPTIONS}
              value={sortBy}
              onChange={(event) => handleSortChange(event.target.value)}
              containerClassName="md:col-span-4"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Select
              label="Class level (6–12)"
              options={CLASS_OPTIONS}
              value={String(filters.classLevel)}
              onChange={(event) => handleClassChange(event.target.value)}
            />

            <Select
              label="Difficulty"
              options={DIFFICULTY_OPTIONS}
              value={filters.difficulty}
              onChange={(event) => handleDifficultyChange(event.target.value)}
            />

            <Select
              label="Estimated budget (INR)"
              options={BUDGET_RANGE_OPTIONS}
              value={filters.budgetRange}
              onChange={(event) => handleBudgetRangeChange(event.target.value)}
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
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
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
                      className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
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
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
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
                      className={`min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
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
            Showing <span className="font-semibold text-ink">{visibleProjects.length}</span> of{' '}
            <span className="font-semibold text-ink">{publishedProjects.length}</span>{' '}
            published sample projects
          </p>

          {canReset ? (
            <Button
              variant="ghost"
              size="sm"
              className="min-h-11"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleResetFilters}
            >
              Reset Filters
            </Button>
          ) : null}
        </div>

        {visibleProjects.length > 0 ? (
          <div
            data-testid="directory-projects-grid"
            className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project) => (
              <ProjectDirectoryCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            className="mt-6"
            title="No projects match your current filters"
            description={`Try clearing your search keywords or resetting the class, subject, project type, difficulty, or budget filters to view all ${publishedProjects.length} published projects.`}
            action={
              <Button variant="outline" size="md" onClick={handleResetFilters}>
                Reset Filters
              </Button>
            }
          />
        )}
      </PageContainer>
    </section>
  );
}
