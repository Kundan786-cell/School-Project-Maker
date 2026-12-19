import type { NavItem, ProjectPillar, SampleRouteItem } from '../types/navigation';

export const ROUTES = {
  HOME: '/',
  PROJECTS: '/projects',
  CREATE_PROJECT: '/create-project',
  PROJECT_DETAIL: '/projects/:id',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

export const NAV_LINKS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Projects', path: ROUTES.PROJECTS },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Contact', path: ROUTES.CONTACT },
] as const;

export const FOOTER_LINKS: readonly NavItem[] = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Projects', path: ROUTES.PROJECTS },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Contact', path: ROUTES.CONTACT },
] as const;

export const PROJECT_PILLARS: readonly ProjectPillar[] = [
  {
    index: '01',
    title: 'Project Ideas',
    description:
      'Topic frameworks tailored to science, mathematics, social studies, and applied technology syllabi for Classes 6–12.',
  },
  {
    index: '02',
    title: 'Required Materials',
    description:
      'Clear component checklists specifying quantities, dimensions, and everyday school-safe alternatives.',
  },
  {
    index: '03',
    title: 'Step-by-Step Instructions',
    description:
      'Ordered build stages written in plain language so students can assemble, test, and refine independently.',
  },
  {
    index: '04',
    title: 'Estimated Budgets',
    description:
      'Transparent cost breakdowns helping students and parents plan affordable builds before purchasing supplies.',
  },
  {
    index: '05',
    title: 'Visual References',
    description:
      'Clean layout diagrams and assembly checkpoints illustrating how parts fit together.',
  },
  {
    index: '06',
    title: 'Educational Explanations',
    description:
      'Concise principle summaries linking each physical build back to classroom concepts and viva questions.',
  },
] as const;

export const SAMPLE_ROUTE_LINKS: readonly SampleRouteItem[] = [
  {
    id: 'solar-water-purifier',
    title: 'Solar Water Purifier Model',
    classRange: 'Classes 6–8',
    subject: 'Science',
  },
  {
    id: 'electromagnetic-crane',
    title: 'Electromagnetic Lifting Crane',
    classRange: 'Classes 8–10',
    subject: 'Physics',
  },
  {
    id: 'natural-ph-indicator-lab',
    title: 'Natural Acid-Base pH Indicator Lab',
    classRange: 'Classes 7–10',
    subject: 'Chemistry',
  },
] as const;
