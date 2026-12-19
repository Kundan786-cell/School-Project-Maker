import { SAMPLE_HOMEPAGE_PROJECTS } from '../data/sampleProjects';
import type {
  ConstructionInstruction,
  ProjectImageReference,
  ProjectMaterial,
  ProjectVisualKey,
  SchoolProject,
} from '../types/project';

export type ExpandedDiagramKey = Exclude<
  ProjectVisualKey,
  | 'solar-purifier'
  | 'electromagnetic-crane'
  | 'chemistry-diagram'
  | 'plant-cell'
  | 'watershed-chart'
>;

export const EXPANDED_DIAGRAM_KEYS: ReadonlySet<ProjectVisualKey> =
  new Set<ExpandedDiagramKey>([
    'clinometer',
    'periscope-optics',
    'solar-oven',
    'hydraulic-lift',
    'ohms-circuit-board',
    'faraday-induction',
    'chromatography-strips',
    'conductivity-tester',
    'potato-osmosis',
    'dna-double-helix',
    'pythagoras-tiles',
    'galton-binomial-board',
    'conic-sections',
    'seasons-tilt-globe',
    'aqi-particulate-chart',
  ]);

export function isExpandedDiagramKey(
  key: ProjectVisualKey | undefined,
): key is ExpandedDiagramKey {
  return key !== undefined && EXPANDED_DIAGRAM_KEYS.has(key);
}

export const APP_NAME = 'School Project Maker';

export const DEFAULT_CHEMISTRY_ALT =
  'Natural acid-base pH indicator test-tube color reference diagram showing illustrative household pH values from ~pH 2 to ~pH 10';

export const DEFAULT_WATERSHED_ALT =
  'Urban rainwater harvesting catchment, filtration pit, and groundwater recharge diagram';

export function resolveVisualAlt(
  alt: string | undefined,
  fallbackAlt: string,
): string {
  const trimmed = alt?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallbackAlt;
}

export type MaterialsTotalResult =
  | {
      valid: true;
      totalInr: number;
      formattedAmount: string;
    }
  | {
      valid: false;
      totalInr: null;
      formattedAmount: null;
      error: string;
    };

export function formatInrAmount(amount: number): string {
  const roundedTotal = Math.round((amount + Number.EPSILON) * 100) / 100;
  return Number.isInteger(roundedTotal)
    ? String(roundedTotal)
    : roundedTotal.toFixed(2);
}

export function formatMaterialLinePrice(estimatedPriceInr: number): string {
  if (!Number.isFinite(estimatedPriceInr) || estimatedPriceInr < 0) {
    return 'Invalid price';
  }
  return `₹${formatInrAmount(estimatedPriceInr)}`;
}

export function buildProjectDetailDocumentTitle(
  project: Pick<SchoolProject, 'title'> | undefined,
): string {
  if (!project) {
    return `Project Not Found — ${APP_NAME}`;
  }
  return `${project.title} — ${APP_NAME}`;
}

const LEGACY_PROJECT_SLUG_ALIASES: Readonly<Record<string, string>> = {
  'salt-electrolysis-conductivity-tester': 'electrolyte-conductivity-tester',
};

export function findPublishedProjectBySlug(
  slugOrId: string | undefined,
  projects: readonly SchoolProject[] = SAMPLE_HOMEPAGE_PROJECTS,
): SchoolProject | undefined {
  if (!slugOrId) {
    return undefined;
  }

  let normalized = slugOrId.trim();
  try {
    normalized = decodeURIComponent(normalized).trim();
  } catch {
    normalized = slugOrId.trim();
  }

  if (!normalized) {
    return undefined;
  }

  const publishedProjects = projects.filter(
    (project) => project.publicationStatus === 'published',
  );
  const normalizedLower = normalized.toLowerCase();

  const exactSlugMatches = publishedProjects.filter(
    (project) => project.slug === normalized,
  );
  if (exactSlugMatches.length > 0) {
    return exactSlugMatches.length === 1 ? exactSlugMatches[0] : undefined;
  }

  const ciSlugMatches = publishedProjects.filter(
    (project) => project.slug.toLowerCase() === normalizedLower,
  );
  if (ciSlugMatches.length > 0) {
    return ciSlugMatches.length === 1 ? ciSlugMatches[0] : undefined;
  }

  const exactIdMatches = publishedProjects.filter(
    (project) => project.id === normalized,
  );
  if (exactIdMatches.length > 0) {
    return exactIdMatches.length === 1 ? exactIdMatches[0] : undefined;
  }

  const ciIdMatches = publishedProjects.filter(
    (project) => project.id.toLowerCase() === normalizedLower,
  );
  if (ciIdMatches.length > 0) {
    return ciIdMatches.length === 1 ? ciIdMatches[0] : undefined;
  }

  const aliasTargetSlug = LEGACY_PROJECT_SLUG_ALIASES[normalizedLower];
  if (aliasTargetSlug) {
    const aliasMatches = publishedProjects.filter(
      (project) => project.slug === aliasTargetSlug,
    );
    if (aliasMatches.length === 1) {
      return aliasMatches[0];
    }
  }

  return undefined;
}

export function getSortedInstructions(
  project: Pick<SchoolProject, 'instructions'>,
): ConstructionInstruction[] {
  return [...project.instructions].sort((a, b) => {
    const aValid = Number.isFinite(a.stepNumber);
    const bValid = Number.isFinite(b.stepNumber);
    if (aValid && bValid) {
      return a.stepNumber - b.stepNumber;
    }
    if (aValid) {
      return -1;
    }
    if (bValid) {
      return 1;
    }
    return 0;
  });
}

export function calculateMaterialsEstimatedTotal(
  materials: readonly ProjectMaterial[],
): MaterialsTotalResult {
  if (materials.length === 0) {
    return {
      valid: true,
      totalInr: 0,
      formattedAmount: '0',
    };
  }

  let rawTotal = 0;

  for (const material of materials) {
    const price = material.estimatedPriceInr;
    if (!Number.isFinite(price)) {
      return {
        valid: false,
        totalInr: null,
        formattedAmount: null,
        error: 'Material prices must be finite numbers.',
      };
    }
    if (price < 0) {
      return {
        valid: false,
        totalInr: null,
        formattedAmount: null,
        error: 'Material prices cannot be negative.',
      };
    }
    rawTotal += price;
  }

  const roundedTotal = Math.round((rawTotal + Number.EPSILON) * 100) / 100;

  return {
    valid: true,
    totalInr: roundedTotal,
    formattedAmount: formatInrAmount(roundedTotal),
  };
}

export function getPrimaryProjectImage(
  project: Pick<SchoolProject, 'imageReferences'>,
): ProjectImageReference | undefined {
  return project.imageReferences[0];
}

export interface InstructionSubBlock {
  heading: string | null;
  paragraphs: string[];
}

export function parseInstructionBlocks(instruction: string): InstructionSubBlock[] {
  const rawBlocks = instruction
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return rawBlocks.map((block) => {
    const lines = block
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      return { heading: null, paragraphs: [] };
    }

    const headingMatch = lines[0].match(/^(\d+\.\s+[^:]+:)\s*(.*)$/);
    if (!headingMatch) {
      return { heading: null, paragraphs: lines };
    }

    const [, heading, remainder] = headingMatch;
    const paragraphs = [...(remainder ? [remainder] : []), ...lines.slice(1)];
    return { heading, paragraphs };
  });
}

export function toggleIndexSelection(
  indices: readonly number[],
  targetIndex: number,
): number[] {
  if (!Number.isInteger(targetIndex) || targetIndex < 0) {
    return [...indices];
  }
  return indices.includes(targetIndex)
    ? indices.filter((item) => item !== targetIndex)
    : [...indices, targetIndex];
}

export function calculateRemainingMaterialsCost(
  materials: readonly ProjectMaterial[],
  gatheredIndices: readonly number[],
): MaterialsTotalResult {
  const gatheredSet = new Set(gatheredIndices);
  const remainingMaterials = materials.filter(
    (_, index) => !gatheredSet.has(index),
  );
  return calculateMaterialsEstimatedTotal(remainingMaterials);
}

