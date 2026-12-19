import {
  CLASS_LEVELS,
  PROJECT_DIFFICULTIES,
  PROJECT_SUBJECTS,
  PROJECT_TYPES,
  PUBLICATION_STATUSES,
} from '../data/sampleProjects';
import type { ClassLevel, EstimatedBudget, SchoolProject } from '../types/project';

export interface ProjectValidationResult {
  valid: boolean;
  errors: string[];
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function formatEstimatedBudget(budget: EstimatedBudget): string {
  return `₹${budget.minInr}–₹${budget.maxInr}`;
}

export function formatClassLabel(classes: readonly ClassLevel[]): string {
  const sorted = [...new Set(classes)].sort((a, b) => a - b);
  if (sorted.length === 0) {
    return '';
  }
  if (sorted.length === 1) {
    return `Class ${sorted[0]}`;
  }
  const isContiguous =
    sorted[sorted.length - 1] - sorted[0] + 1 === sorted.length;
  if (isContiguous) {
    return `Classes ${sorted[0]}–${sorted[sorted.length - 1]}`;
  }
  return `Classes ${sorted.join(', ')}`;
}

export function validateProject(project: SchoolProject): ProjectValidationResult {
  const errors: string[] = [];
  const prefix = `Project "${project.id || project.title || 'unknown'}"`;

  if (!project.id.trim()) {
    errors.push(`${prefix}: id must be non-empty.`);
  }
  if (!project.slug.trim() || !SLUG_PATTERN.test(project.slug)) {
    errors.push(`${prefix}: slug "${project.slug}" must be a valid lowercase kebab-case slug.`);
  }
  if (!project.title.trim()) {
    errors.push(`${prefix}: title is required.`);
  }
  if (!project.shortDescription.trim()) {
    errors.push(`${prefix}: shortDescription is required.`);
  }
  if (!project.detailedDescription.trim()) {
    errors.push(`${prefix}: detailedDescription is required.`);
  }
  if (!project.classLabel.trim()) {
    errors.push(`${prefix}: classLabel is required.`);
  }
  if (!project.estimatedCompletionTime.trim()) {
    errors.push(`${prefix}: estimatedCompletionTime is required.`);
  }
  if (!project.educationalExplanation.trim()) {
    errors.push(`${prefix}: educationalExplanation is required.`);
  }

  if (project.classes.length === 0) {
    errors.push(`${prefix}: at least one class level (6–12) is required.`);
  } else {
    const seenClasses = new Set<ClassLevel>();
    let hasInvalidOrDuplicateClass = false;

    for (const level of project.classes) {
      if (!CLASS_LEVELS.includes(level)) {
        errors.push(`${prefix}: invalid class level ${String(level)}.`);
        hasInvalidOrDuplicateClass = true;
      } else if (seenClasses.has(level)) {
        errors.push(`${prefix}: duplicate class level ${String(level)} in classes.`);
        hasInvalidOrDuplicateClass = true;
      } else {
        seenClasses.add(level);
      }
    }

    if (!hasInvalidOrDuplicateClass && project.classLabel.trim()) {
      const expectedClassLabel = formatClassLabel(project.classes);
      if (project.classLabel.trim() !== expectedClassLabel) {
        errors.push(
          `${prefix}: classLabel "${project.classLabel}" is inconsistent with classes [${[...seenClasses].sort((a, b) => a - b).join(', ')}] (expected "${expectedClassLabel}").`,
        );
      }
    }
  }

  if (!PROJECT_SUBJECTS.includes(project.subject)) {
    errors.push(`${prefix}: invalid subject "${project.subject}".`);
  }
  if (!PROJECT_TYPES.includes(project.projectType)) {
    errors.push(`${prefix}: invalid projectType "${project.projectType}".`);
  }
  if (!PROJECT_DIFFICULTIES.includes(project.difficulty)) {
    errors.push(`${prefix}: invalid difficulty "${project.difficulty}".`);
  }
  if (!PUBLICATION_STATUSES.includes(project.publicationStatus)) {
    errors.push(`${prefix}: invalid publicationStatus "${project.publicationStatus}".`);
  }

  const { currency, minInr, maxInr, note } = project.estimatedBudget;
  if (currency !== 'INR') {
    errors.push(`${prefix}: estimatedBudget currency must be INR.`);
  }
  if (minInr < 0 || maxInr < 0 || !Number.isFinite(minInr) || !Number.isFinite(maxInr)) {
    errors.push(`${prefix}: budget bounds must be non-negative finite numbers.`);
  }
  if (minInr > maxInr) {
    errors.push(`${prefix}: estimatedBudget minInr (${minInr}) cannot exceed maxInr (${maxInr}).`);
  }
  if (!note.trim()) {
    errors.push(`${prefix}: estimatedBudget note is required.`);
  }

  if (project.materials.length === 0) {
    errors.push(`${prefix}: at least one material is required.`);
  } else {
    project.materials.forEach((material, index) => {
      if (!material.name.trim()) {
        errors.push(`${prefix}: material #${index + 1} name is required.`);
      }
      if (!material.unit.trim()) {
        errors.push(`${prefix}: material "${material.name}" unit is required.`);
      }
      if (!Number.isFinite(material.quantity) || material.quantity <= 0) {
        errors.push(`${prefix}: material "${material.name}" quantity must be greater than 0.`);
      }
      if (!Number.isFinite(material.estimatedPriceInr) || material.estimatedPriceInr < 0) {
        errors.push(`${prefix}: material "${material.name}" estimatedPriceInr must be >= 0.`);
      }
    });
  }

  if (project.instructions.length === 0) {
    errors.push(`${prefix}: at least one instruction step is required.`);
  } else {
    project.instructions.forEach((step, index) => {
      const expectedStep = index + 1;
      if (step.stepNumber !== expectedStep) {
        errors.push(
          `${prefix}: instruction at index ${index} has stepNumber ${step.stepNumber}, expected ${expectedStep}.`,
        );
      }
      if (!step.title.trim()) {
        errors.push(`${prefix}: instruction step ${expectedStep} title is required.`);
      }
      if (!step.instruction.trim()) {
        errors.push(`${prefix}: instruction step ${expectedStep} text is required.`);
      }
    });
  }

  if (project.learningObjectives.length === 0) {
    errors.push(`${prefix}: at least one learning objective is required.`);
  } else if (project.learningObjectives.some((item) => !item.trim())) {
    errors.push(`${prefix}: learningObjectives must not contain blank entries.`);
  }

  if (project.safetyInstructions.length === 0) {
    errors.push(`${prefix}: at least one safety instruction is required.`);
  } else if (project.safetyInstructions.some((item) => !item.trim())) {
    errors.push(`${prefix}: safetyInstructions must not contain blank entries.`);
  }

  if (project.imageReferences.length === 0) {
    errors.push(`${prefix}: at least one image reference is required.`);
  } else {
    project.imageReferences.forEach((image, index) => {
      if (!image.alt.trim()) {
        errors.push(`${prefix}: imageReferences[${index}] alt text is required.`);
      }
      if (!image.caption.trim()) {
        errors.push(`${prefix}: imageReferences[${index}] caption is required.`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateProjectCollection(
  projects: readonly SchoolProject[],
): ProjectValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenPublishedIdsLower = new Set<string>();
  const seenPublishedSlugsLower = new Set<string>();

  for (const project of projects) {
    const hasExactIdDuplicate = seenIds.has(project.id);
    if (hasExactIdDuplicate) {
      errors.push(`Duplicate project id detected: "${project.id}".`);
    }
    seenIds.add(project.id);

    const hasExactSlugDuplicate = seenSlugs.has(project.slug);
    if (hasExactSlugDuplicate) {
      errors.push(`Duplicate project slug detected: "${project.slug}".`);
    }
    seenSlugs.add(project.slug);

    if (project.publicationStatus === 'published') {
      const normalizedId = project.id.trim().toLowerCase();
      if (normalizedId) {
        if (!hasExactIdDuplicate && seenPublishedIdsLower.has(normalizedId)) {
          errors.push(
            `Case-insensitive duplicate published project id detected: "${project.id}".`,
          );
        }
        seenPublishedIdsLower.add(normalizedId);
      }

      const normalizedSlug = project.slug.trim().toLowerCase();
      if (normalizedSlug) {
        if (!hasExactSlugDuplicate && seenPublishedSlugsLower.has(normalizedSlug)) {
          errors.push(
            `Case-insensitive duplicate published project slug detected: "${project.slug}".`,
          );
        }
        seenPublishedSlugsLower.add(normalizedSlug);
      }
    }

    const result = validateProject(project);
    errors.push(...result.errors);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
