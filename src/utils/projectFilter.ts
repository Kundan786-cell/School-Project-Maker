import { PROJECT_SEARCH_KEYWORDS } from '../data/projectSearchKeywords';
import type {
  DirectoryFilterCriteria,
  ProjectBudgetRange,
  ProjectFilterCriteria,
  ProjectSortOption,
  SchoolProject,
} from '../types/project';

export const DEFAULT_PROJECT_FILTERS: ProjectFilterCriteria = {
  query: '',
  classLevel: 'all',
  subject: 'all',
  projectType: 'all',
};

export const DEFAULT_DIRECTORY_FILTERS: DirectoryFilterCriteria = {
  ...DEFAULT_PROJECT_FILTERS,
  difficulty: 'all',
  budgetRange: 'all',
};

export interface BudgetRangeOption {
  value: ProjectBudgetRange;
  label: string;
}

export const BUDGET_RANGE_OPTIONS: readonly BudgetRangeOption[] = [
  { value: 'all', label: 'All Budgets' },
  { value: 'under-150', label: 'Starting at or below ₹150' },
  { value: '151-250', label: 'Starting ₹151–₹250' },
  { value: 'above-250', label: 'Starting above ₹250' },
];

export interface ProjectSortChoice {
  value: ProjectSortOption;
  label: string;
}

export const PROJECT_SORT_OPTIONS: readonly ProjectSortChoice[] = [
  { value: 'recommended', label: 'Recommended / Featured' },
  { value: 'budget-asc', label: 'Budget: Low to High' },
  { value: 'budget-desc', label: 'Budget: High to Low' },
  { value: 'time-asc', label: 'Completion time: Shortest First' },
];

export function normalizeSearchText(value: string): string {
  return value
    .replace(/[\u2010\u2011]/g, '-')
    .replace(/[\uFF01-\uFF5E]/g, (char) =>
      String.fromCharCode(char.charCodeAt(0) - 0xfee0),
    )
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

const PRIVATE_USE_PATTERN = /[\uE000-\uF8FF]/;
const AA_BATTERY_CELL_TOKEN = '\uE001';
const ALKALINE_BATTERY_CELL_TOKEN = '\uE002';

function normalizeBatteryCellCorpus(value: string): string {
  return value
    .replace(
      /\b(?:(?:two|2|one)[\s-]+)?(?:ordinary[\s-]+)?(?:non[\s-]+rechargeable[\s-]+)?(?:1\.5\s*v[\s-]+)?aa[\s-]+alkaline[\s-]+cells?\b/gi,
      `aa alkaline aa battery alkaline battery ${AA_BATTERY_CELL_TOKEN} ${ALKALINE_BATTERY_CELL_TOKEN}`,
    )
    .replace(
      /\b(?:(?:two|2|one)[\s-]+)?(?:ordinary[\s-]+)?(?:non[\s-]+rechargeable[\s-]+)?(?:1\.5\s*v[\s-]+)?alkaline[\s-]+cells?\b/gi,
      `alkaline battery ${ALKALINE_BATTERY_CELL_TOKEN}`,
    )
    .replace(
      /\b(?:(?:two|2|one)[\s-]+)?(?:1\.5\s*v[\s-]+)?aa[\s-]+cells?\b/gi,
      `aa battery ${AA_BATTERY_CELL_TOKEN}`,
    );
}

function normalizeSearchCorpusText(value: string): string {
  return normalizeBatteryCellCorpus(value)
    .replace(
      /\b2\s*[×x]\s*aa\s*(?:\(\s*3\s*v\s*\)\s*)?battery\b|\b3\s*v[\s-]+aa[\s-]+battery\b/gi,
      'aa battery 3v',
    )
    .replace(/\bexternal\s+environments\b/gi, 'external solutions');
}

function normalizeSearchQueryText(value: string): string {
  const normalized = normalizeSearchText(value);
  return normalizeSearchText(
    normalized
      .replace(
        /\b(?:(?:two|2|one)[\s-]+)?(?:ordinary[\s-]+)?(?:non[\s-]+rechargeable[\s-]+)?(?:1\.5\s*v[\s-]+)?aa[\s-]+alkaline[\s-]+cells?\b[.,!?;:]*/gi,
        ALKALINE_BATTERY_CELL_TOKEN,
      )
      .replace(
        /\b(?:(?:two|2|one)[\s-]+)?(?:ordinary[\s-]+)?(?:non[\s-]+rechargeable[\s-]+)?(?:1\.5\s*v[\s-]+)?alkaline[\s-]+cells?\b[.,!?;:]*/gi,
        ALKALINE_BATTERY_CELL_TOKEN,
      )
      .replace(
        /\b(?:(?:two|2|one)[\s-]+)?(?:1\.5\s*v[\s-]+)?aa[\s-]+cells?\b[.,!?;:]*/gi,
        AA_BATTERY_CELL_TOKEN,
      )
      .replace(
        /(?:\b2\s*[×x]\s*aa\s*(?:\(\s*3\s*v\s*\)\s*)?battery\b|\b3\s*v[\s-]+aa[\s-]+battery\b)[.,!?;:]*/gi,
        'aa battery 3v',
      )
      .replace(/\baa[\s-]+battery\b[.,!?;:]*/gi, 'aa battery')
      .replace(/\baa[\s-]+alkaline\b[.,!?;:]*/gi, 'aa alkaline'),
  );
}

function matchesBudgetRange(
  project: SchoolProject,
  budgetRange: ProjectBudgetRange,
): boolean {
  const { minInr } = project.estimatedBudget;
  switch (budgetRange) {
    case 'under-150':
      return minInr <= 150;
    case '151-250':
      return minInr > 150 && minInr <= 250;
    case 'above-250':
      return minInr > 250;
    case 'all':
    default:
      return true;
  }
}

export function getPublishedProjects(
  projects: readonly SchoolProject[],
): SchoolProject[] {
  return projects.filter((project) => project.publicationStatus === 'published');
}

export function filterSampleProjects(
  projects: readonly SchoolProject[],
  filters: ProjectFilterCriteria,
): SchoolProject[] {
  if (PRIVATE_USE_PATTERN.test(filters.query)) {
    return [];
  }

  const normalizedQuery = normalizeSearchQueryText(filters.query);
  const difficulty = filters.difficulty ?? 'all';
  const budgetRange = filters.budgetRange ?? 'all';

  return projects.filter((project) => {
    if (project.publicationStatus !== 'published') {
      return false;
    }

    if (
      filters.classLevel !== 'all' &&
      !project.classes.includes(filters.classLevel)
    ) {
      return false;
    }

    if (filters.subject !== 'all' && project.subject !== filters.subject) {
      return false;
    }

    if (
      filters.projectType !== 'all' &&
      project.projectType !== filters.projectType
    ) {
      return false;
    }

    if (difficulty !== 'all' && project.difficulty !== difficulty) {
      return false;
    }

    if (budgetRange !== 'all' && !matchesBudgetRange(project, budgetRange)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const materialTerms = project.materials.flatMap((material) =>
      material.alternativeMaterial
        ? [material.name, material.alternativeMaterial]
        : [material.name],
    );
    const topicKeywords = PROJECT_SEARCH_KEYWORDS[project.id] ?? [];

    const searchableText = normalizeSearchText(
      normalizeSearchCorpusText(
        [
          project.title,
          project.shortDescription,
          project.detailedDescription,
          project.subject,
          project.projectType,
          project.classLabel,
          ...materialTerms,
          project.educationalExplanation,
          ...project.learningObjectives,
          ...topicKeywords,
        ].join(' '),
      ),
    );

    return searchableText.includes(normalizedQuery);
  });
}

export function parseCompletionMinutes(timeLabel: string): number {
  const matches = timeLabel.match(/\d+(?:\.\d+)?/g);
  if (!matches || matches.length === 0) {
    return Number.POSITIVE_INFINITY;
  }

  const baseValue = Number(matches[0]);
  if (!Number.isFinite(baseValue)) {
    return Number.POSITIVE_INFINITY;
  }

  const normalized = timeLabel.toLowerCase();
  const isMinutes = normalized.includes('min') && !normalized.includes('hour');
  return isMinutes ? baseValue : baseValue * 60;
}

export function sortProjects(
  projects: readonly SchoolProject[],
  sortBy: ProjectSortOption,
): SchoolProject[] {
  const items = [...projects];

  switch (sortBy) {
    case 'budget-asc':
      return items.sort(
        (a, b) =>
          a.estimatedBudget.minInr - b.estimatedBudget.minInr ||
          a.estimatedBudget.maxInr - b.estimatedBudget.maxInr,
      );
    case 'budget-desc':
      return items.sort(
        (a, b) =>
          b.estimatedBudget.maxInr - a.estimatedBudget.maxInr ||
          b.estimatedBudget.minInr - a.estimatedBudget.minInr,
      );
    case 'time-asc':
      return items.sort(
        (a, b) =>
          parseCompletionMinutes(a.estimatedCompletionTime) -
            parseCompletionMinutes(b.estimatedCompletionTime) ||
          a.estimatedBudget.minInr - b.estimatedBudget.minInr,
      );
    case 'recommended':
    default:
      return items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }
}

export function hasActiveProjectFilters(filters: ProjectFilterCriteria): boolean {
  return (
    filters.query.trim().length > 0 ||
    filters.classLevel !== 'all' ||
    filters.subject !== 'all' ||
    filters.projectType !== 'all' ||
    (filters.difficulty !== undefined && filters.difficulty !== 'all') ||
    (filters.budgetRange !== undefined && filters.budgetRange !== 'all')
  );
}
