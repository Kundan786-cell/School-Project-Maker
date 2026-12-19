import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { ROUTES } from '../../constants/routes';
import type { SchoolProject } from '../../types/project';
import {
  calculateMaterialsEstimatedTotal,
  calculateRemainingMaterialsCost,
  formatMaterialLinePrice,
  getPrimaryProjectImage,
  getSortedInstructions,
  parseInstructionBlocks,
  toggleIndexSelection,
} from '../../utils/projectDetail';
import { formatEstimatedBudget } from '../../utils/projectValidation';
import { Card, PageContainer } from '../ui';

export interface ProjectDetailViewProps {
  project: SchoolProject;
  visual: ReactNode;
}

export function ProjectDetailView({ project, visual }: ProjectDetailViewProps) {
  const [gatheredByProject, setGatheredByProject] = useState<
    Record<string, number[]>
  >({});
  const [completedStepsByProject, setCompletedStepsByProject] = useState<
    Record<string, number[]>
  >({});

  const primaryImage = getPrimaryProjectImage(project);
  const orderedInstructions = getSortedInstructions(project);
  const materialsTotal = calculateMaterialsEstimatedTotal(project.materials);
  const formattedBudget = formatEstimatedBudget(project.estimatedBudget);

  const gatheredIndices = gatheredByProject[project.id] ?? [];
  const completedStepIndices = completedStepsByProject[project.id] ?? [];
  const remainingCost = calculateRemainingMaterialsCost(
    project.materials,
    gatheredIndices,
  );

  const gatheredCount = gatheredIndices.filter(
    (idx) => idx >= 0 && idx < project.materials.length,
  ).length;
  const completedStepsCount = completedStepIndices.filter(
    (idx) => idx >= 0 && idx < orderedInstructions.length,
  ).length;

  function handleToggleMaterial(index: number) {
    setGatheredByProject((prev) => ({
      ...prev,
      [project.id]: toggleIndexSelection(prev[project.id] ?? [], index),
    }));
  }

  function handleResetMaterials() {
    setGatheredByProject((prev) => ({
      ...prev,
      [project.id]: [],
    }));
  }

  function handleToggleStep(index: number) {
    setCompletedStepsByProject((prev) => ({
      ...prev,
      [project.id]: toggleIndexSelection(prev[project.id] ?? [], index),
    }));
  }

  function handleResetSteps() {
    setCompletedStepsByProject((prev) => ({
      ...prev,
      [project.id]: [],
    }));
  }

  return (
    <article className="pb-14 sm:pb-20">
      <div className="border-b border-border bg-surface py-8 sm:py-12">
        <PageContainer>
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              to={ROUTES.PROJECTS}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-lg)] px-2.5 py-1.5 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50 hover:text-primary-800"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Project Directory</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-primary-700">
                <span>{project.subject}</span>
                <span className="mx-2 text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span>{project.projectType}</span>
                <span className="mx-2 text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted">{project.classLabel}</span>
              </p>

              <h1 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-bold tracking-tight text-ink">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.shortDescription}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.detailedDescription}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">
                    Suitable Classes
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink tabular-nums">
                    {project.classLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">
                    Difficulty
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {project.difficulty}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">
                    Completion Time
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink tabular-nums">
                    {project.estimatedCompletionTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-subtle">
                    Estimated Budget
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-ink tabular-nums">
                    {formattedBudget}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="self-start lg:col-span-5">
              <figure className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-xs)]">
                {visual}
                {primaryImage?.caption ? (
                  <figcaption className="bg-surface px-4 py-3 text-xs leading-relaxed text-ink-muted">
                    {primaryImage.caption}
                  </figcaption>
                ) : null}
              </figure>
            </div>
          </div>
        </PageContainer>
      </div>

      <PageContainer className="mt-8 space-y-10 sm:mt-10 sm:space-y-12">
        <section
          aria-labelledby="safety-heading"
          className="rounded-[var(--radius-xl)] border border-warning-200 bg-warning-50 p-[var(--spacing-card)]"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-warning-700"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h2
                id="safety-heading"
                className="font-display text-lg font-semibold text-ink"
              >
                Safety Instructions & Precautions
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Review all safety guidelines before gathering tools or beginning
                assembly.
              </p>
              {project.safetyInstructions.length > 0 ? (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-ink">
                  {project.safetyInstructions.map((warning, index) => (
                    <li key={`safety-${index}-${warning}`}>{warning}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  No project-specific safety hazards are listed yet. Always
                  follow general classroom tool safety and adult supervision
                  practices.
                </p>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="materials-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2
                id="materials-heading"
                className="font-display text-2xl font-semibold tracking-tight text-ink"
              >
                Required Materials & Estimated Budget
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                All prices shown in INR are approximate estimates and may vary
                by location, shop, and reused household items.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              {project.materials.length > 0 ? (
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
                  {gatheredCount}/{project.materials.length} gathered
                  {gatheredCount > 0 && remainingCost.valid
                    ? ` · Remaining: ₹${remainingCost.formattedAmount}`
                    : ''}
                </span>
              ) : null}
              {gatheredCount > 0 ? (
                <button
                  type="button"
                  onClick={handleResetMaterials}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-border-strong bg-surface px-2.5 py-1 text-xs font-medium whitespace-nowrap text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset list</span>
                </button>
              ) : null}
              <p className="shrink-0 font-mono text-sm font-semibold text-ink tabular-nums">
                Range: {formattedBudget}
              </p>
            </div>
          </div>

          {project.materials.length > 0 ? (
            <>
              <div className="mt-5 hidden overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-xs)] md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-surface-muted text-xs font-semibold text-ink-secondary">
                    <tr>
                      <th
                        scope="col"
                        className="w-20 px-4 py-3.5 text-center whitespace-nowrap"
                      >
                        Got it
                      </th>
                      <th scope="col" className="px-4 py-3.5">
                        Material & Alternatives
                      </th>
                      <th scope="col" className="w-24 px-4 py-3.5 text-right">
                        Quantity
                      </th>
                      <th scope="col" className="w-28 px-4 py-3.5">
                        Unit
                      </th>
                      <th scope="col" className="w-36 px-5 py-3.5 text-right">
                        Est. Cost (INR)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {project.materials.map((material, index) => {
                      const isGathered = gatheredIndices.includes(index);
                      return (
                        <tr
                          key={`material-row-${index}-${material.name}`}
                          className={
                            isGathered
                              ? 'bg-surface-subtle transition-colors'
                              : 'transition-colors hover:bg-surface-subtle'
                          }
                        >
                          <td className="px-4 py-4 text-center align-top">
                            <input
                              type="checkbox"
                              checked={isGathered}
                              onChange={() => handleToggleMaterial(index)}
                              aria-label={`Mark ${material.name} as gathered`}
                              className="mt-0.5 h-4 w-4 cursor-pointer rounded border-border-strong accent-primary-700"
                            />
                          </td>
                          <td className="px-4 py-4 align-top">
                            <p
                              className={
                                isGathered
                                  ? 'break-words font-medium text-ink-muted line-through'
                                  : 'break-words font-medium text-ink'
                              }
                            >
                              {material.name}
                            </p>
                            {material.alternativeMaterial ? (
                              <p className="mt-1 break-words text-xs text-ink-muted">
                                <span className="font-medium text-ink-secondary">
                                  Alternative:
                                </span>{' '}
                                {material.alternativeMaterial}
                              </p>
                            ) : null}
                          </td>
                          <td className="px-4 py-4 text-right align-top font-mono text-ink tabular-nums">
                            {material.quantity}
                          </td>
                          <td className="px-4 py-4 align-top text-ink-muted">
                            {material.unit}
                          </td>
                          <td className="px-5 py-4 text-right align-top font-mono font-medium text-ink tabular-nums">
                            {formatMaterialLinePrice(material.estimatedPriceInr)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="border-t border-border bg-surface-subtle">
                    <tr>
                      <td colSpan={4} className="px-5 py-3.5 font-medium text-ink">
                        Estimated Itemized Total (typical range {formattedBudget})
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono font-semibold tabular-nums">
                        {materialsTotal.valid ? (
                          <span className="text-ink">
                            ₹{materialsTotal.formattedAmount}
                          </span>
                        ) : (
                          <span className="text-danger-700">Unavailable</span>
                        )}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <ul className="mt-5 space-y-3 md:hidden">
                {project.materials.map((material, index) => {
                  const isGathered = gatheredIndices.includes(index);
                  return (
                    <li
                      key={`material-card-${index}-${material.name}`}
                      className={
                        isGathered
                          ? 'rounded-[var(--radius-xl)] border border-border bg-surface-subtle p-4'
                          : 'rounded-[var(--radius-xl)] border border-border bg-surface p-4 shadow-[var(--shadow-xs)]'
                      }
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={isGathered}
                          onChange={() => handleToggleMaterial(index)}
                          aria-label={`Mark ${material.name} as gathered`}
                          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-border-strong accent-primary-700"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <p
                              className={
                                isGathered
                                  ? 'break-words text-sm font-medium text-ink-muted line-through'
                                  : 'break-words text-sm font-medium text-ink'
                              }
                            >
                              {material.name}
                            </p>
                            <span className="shrink-0 font-mono text-sm font-semibold text-ink tabular-nums">
                              {formatMaterialLinePrice(material.estimatedPriceInr)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-ink-muted tabular-nums">
                            Quantity: {material.quantity} {material.unit}
                          </p>
                          {material.alternativeMaterial ? (
                            <p className="mt-1.5 break-words text-xs text-ink-muted">
                              <span className="font-medium text-ink-secondary">
                                Alternative:
                              </span>{' '}
                              {material.alternativeMaterial}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
                <li className="flex items-center justify-between rounded-[var(--radius-xl)] border border-border bg-surface-muted px-4 py-3 text-sm">
                  <span className="font-medium text-ink">
                    Estimated Itemized Total
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {materialsTotal.valid ? (
                      <span className="text-ink">
                        ₹{materialsTotal.formattedAmount}
                      </span>
                    ) : (
                      <span className="text-danger-700">Unavailable</span>
                    )}
                  </span>
                </li>
              </ul>

              {!materialsTotal.valid ? (
                <p className="mt-2.5 text-xs font-medium text-danger-700">
                  Itemized subtotal is unavailable: {materialsTotal.error}
                </p>
              ) : null}
            </>
          ) : (
            <Card variant="muted" padding="md" className="mt-5">
              <p className="text-sm text-ink-muted">
                No itemized materials are listed for this project guide yet.
              </p>
            </Card>
          )}

          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            {project.estimatedBudget.note}
          </p>
        </section>

        <section aria-labelledby="instructions-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Wrench
                className="h-5 w-5 shrink-0 text-primary-700"
                aria-hidden="true"
              />
              <h2
                id="instructions-heading"
                className="font-display text-2xl font-semibold tracking-tight text-ink"
              >
                Step-by-Step Instructions
              </h2>
            </div>

            {orderedInstructions.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
                  {completedStepsCount} of {orderedInstructions.length} steps
                  completed
                </span>
                {completedStepsCount > 0 ? (
                  <button
                    type="button"
                    onClick={handleResetSteps}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-border-strong bg-surface px-2.5 py-1 text-xs font-medium whitespace-nowrap text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset steps</span>
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          {orderedInstructions.length > 0 ? (
            <ol className="mt-5 space-y-4">
              {orderedInstructions.map((step, index) => {
                const subBlocks = parseInstructionBlocks(step.instruction);
                const useStructuredBlocks =
                  subBlocks.length > 1 || Boolean(subBlocks[0]?.heading);
                const isCompleted = completedStepIndices.includes(index);

                return (
                  <li key={`step-${step.stepNumber}-${index}-${step.title}`}>
                    <Card variant="default" padding="md">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={
                            isCompleted
                              ? 'inline-flex h-8 w-fit shrink-0 items-center gap-1.5 rounded-[var(--radius-lg)] border border-success-200 bg-success-50 px-3 font-mono text-xs font-semibold text-success-700 tabular-nums'
                              : 'inline-flex h-8 w-fit shrink-0 items-center rounded-[var(--radius-lg)] border border-primary-200 bg-primary-50 px-3 font-mono text-xs font-semibold text-primary-800 tabular-nums'
                          }
                        >
                          {isCompleted ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : null}
                          Step {step.stepNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleStep(index)}
                          aria-pressed={isCompleted}
                          className={
                            isCompleted
                              ? 'inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-success-200 bg-success-50 px-3 py-1 text-xs font-medium whitespace-nowrap text-success-700 transition-colors hover:bg-surface-muted'
                              : 'inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[var(--radius-md)] border border-border bg-surface-subtle px-3 py-1 text-xs font-medium whitespace-nowrap text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-ink'
                          }
                        >
                          {isCompleted ? 'Completed' : 'Mark complete'}
                        </button>
                      </div>

                      <div className="mt-3 min-w-0">
                        <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                          {step.title}
                        </h3>
                          {useStructuredBlocks ? (
                            <ol
                              className="mt-3 divide-y divide-border"
                              aria-label={`Step ${step.stepNumber} substeps`}
                            >
                              {subBlocks.map((block, blockIndex) => (
                                <li
                                  key={`step-${step.stepNumber}-substep-${blockIndex}`}
                                  className="py-3 first:pt-0 last:pb-0"
                                >
                                  {block.heading ? (
                                    <p className="text-sm font-semibold leading-snug text-ink sm:text-base">
                                      {block.heading}
                                    </p>
                                  ) : null}
                                  {block.paragraphs.length > 0 ? (
                                    <div
                                      className={
                                        block.heading
                                          ? 'mt-1.5 space-y-2'
                                          : 'space-y-2'
                                      }
                                    >
                                      {block.paragraphs.map(
                                        (paragraph, paragraphIndex) => (
                                          <p
                                            key={`step-${step.stepNumber}-substep-${blockIndex}-p-${paragraphIndex}`}
                                            className="break-words text-sm leading-relaxed text-ink-secondary sm:text-base"
                                          >
                                            {paragraph}
                                          </p>
                                        ),
                                      )}
                                    </div>
                                  ) : null}
                                </li>
                              ))}
                            </ol>
                          ) : (
                            <p className="mt-2 break-words text-sm leading-relaxed text-ink-secondary sm:text-base">
                              {step.instruction}
                            </p>
                          )}
                          {step.tip ? (
                            <p className="mt-3 flex items-start gap-2 rounded-[var(--radius-lg)] bg-secondary-50 px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                              <Lightbulb
                                className="mt-0.5 h-4 w-4 shrink-0 text-secondary-700"
                                aria-hidden="true"
                              />
                              <span>
                                <span className="font-semibold text-ink">
                                  Tip:
                                </span>{' '}
                                {step.tip}
                              </span>
                            </p>
                          ) : null}
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ol>
          ) : (
            <Card variant="muted" padding="md" className="mt-5">
              <p className="text-sm text-ink-muted">
                Step-by-step construction instructions are not listed for this
                project guide yet.
              </p>
            </Card>
          )}
        </section>

        <section aria-labelledby="learning-heading">
          <div className="flex items-center gap-2.5">
            <BookOpen
              className="h-5 w-5 shrink-0 text-secondary-700"
              aria-hidden="true"
            />
            <h2
              id="learning-heading"
              className="font-display text-2xl font-semibold tracking-tight text-ink"
            >
              Learning & Scientific Concepts
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Card variant="default" padding="lg" className="lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-ink">
                Educational Explanation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {project.educationalExplanation}
              </p>

              <div className="mt-5 border-t border-border pt-4 text-xs text-ink-muted sm:text-sm">
                <span className="font-medium text-ink-secondary">
                  Subject Focus:
                </span>{' '}
                {project.subject}
                <span className="mx-2 text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-ink-secondary">Format:</span>{' '}
                {project.projectType}
                <span className="mx-2 text-ink-subtle" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-ink-secondary">
                  Grade Eligibility:
                </span>{' '}
                Classes {project.classes.join(', ')}
              </div>
            </Card>

            <Card variant="muted" padding="lg" className="lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-ink">
                Learning Objectives
              </h3>
              {project.learningObjectives.length > 0 ? (
                <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-secondary">
                  {project.learningObjectives.map((objective, index) => (
                    <li
                      key={`objective-${index}-${objective}`}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-secondary-700"
                        aria-hidden="true"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  No specific learning objectives are listed for this project
                  yet.
                </p>
              )}
            </Card>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-ink-muted">
            Looking for another build in {project.subject} or a different class
            level?
          </p>
          <Link
            to={ROUTES.PROJECTS}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-lg)] border border-border-strong bg-surface px-4 py-2 text-sm font-medium whitespace-nowrap text-ink transition-colors hover:bg-surface-muted"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Project Directory</span>
          </Link>
        </div>
      </PageContainer>
    </article>
  );
}

