import { ROUTES } from '../constants/routes';

export function buildProjectDetailPath(id: string): string {
  const trimmed = id.trim();
  if (!trimmed) {
    return ROUTES.PROJECTS;
  }
  return `${ROUTES.PROJECTS}/${encodeURIComponent(trimmed)}`;
}

export function formatProjectIdToTitle(id: string | undefined): string {
  if (!id) {
    return 'Untitled Project';
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(id);
  } catch {
    decoded = id;
  }

  const words = decoded
    .trim()
    .split(/[-_\s]+/)
    .filter((word) => word.length > 0);

  if (words.length === 0) {
    return 'Untitled Project';
  }

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function isNavLinkActive(currentPathname: string, linkPath: string): boolean {
  if (linkPath === ROUTES.HOME) {
    return currentPathname === ROUTES.HOME;
  }
  if (linkPath === ROUTES.PROJECTS) {
    return (
      currentPathname === ROUTES.PROJECTS ||
      currentPathname.startsWith(`${ROUTES.PROJECTS}/`)
    );
  }
  return currentPathname === linkPath;
}
