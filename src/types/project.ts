export type ClassLevel = 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type ProjectSubject =
  | 'Science'
  | 'Physics'
  | 'Chemistry'
  | 'Biology'
  | 'Mathematics'
  | 'Social Science';

export type ProjectType =
  | 'Working Model'
  | 'Chart'
  | '3D Model'
  | 'Experiment';

export type ProjectDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type PublicationStatus = 'draft' | 'published' | 'archived';

export type ProjectVisualKey =
  | 'solar-purifier'
  | 'electromagnetic-crane'
  | 'chemistry-diagram'
  | 'plant-cell'
  | 'clinometer'
  | 'watershed-chart'
  | 'periscope-optics'
  | 'solar-oven'
  | 'hydraulic-lift'
  | 'ohms-circuit-board'
  | 'faraday-induction'
  | 'chromatography-strips'
  | 'conductivity-tester'
  | 'potato-osmosis'
  | 'dna-double-helix'
  | 'pythagoras-tiles'
  | 'galton-binomial-board'
  | 'conic-sections'
  | 'seasons-tilt-globe'
  | 'aqi-particulate-chart';

export interface EstimatedBudget {
  currency: 'INR';
  minInr: number;
  maxInr: number;
  note: string;
}

export interface ProjectMaterial {
  name: string;
  quantity: number;
  unit: string;
  estimatedPriceInr: number;
  alternativeMaterial?: string;
}

export interface ConstructionInstruction {
  stepNumber: number;
  title: string;
  instruction: string;
  tip?: string;
}

export interface ProjectImageReference {
  visualKey: ProjectVisualKey;
  alt: string;
  caption: string;
}

export interface SchoolProject {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  classes: readonly ClassLevel[];
  classLabel: string;
  subject: ProjectSubject;
  projectType: ProjectType;
  difficulty: ProjectDifficulty;
  estimatedCompletionTime: string;
  estimatedBudget: EstimatedBudget;
  materials: readonly ProjectMaterial[];
  instructions: readonly ConstructionInstruction[];
  educationalExplanation: string;
  learningObjectives: readonly string[];
  safetyInstructions: readonly string[];
  imageReferences: readonly ProjectImageReference[];
  isFeatured: boolean;
  publicationStatus: PublicationStatus;
}

export type SampleProject = SchoolProject;

export type ProjectBudgetRange = 'all' | 'under-150' | '151-250' | 'above-250';

export type ProjectSortOption =
  | 'recommended'
  | 'budget-asc'
  | 'budget-desc'
  | 'time-asc';

export interface ProjectFilterCriteria {
  query: string;
  classLevel: ClassLevel | 'all';
  subject: ProjectSubject | 'all';
  projectType: ProjectType | 'all';
  difficulty?: ProjectDifficulty | 'all';
  budgetRange?: ProjectBudgetRange;
}

export interface DirectoryFilterCriteria extends ProjectFilterCriteria {
  difficulty: ProjectDifficulty | 'all';
  budgetRange: ProjectBudgetRange;
}
