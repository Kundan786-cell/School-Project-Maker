import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { ProjectVisualContent } from '../components/home/ProjectVisualContent';
import { ProjectDetailView } from '../components/projects/ProjectDetailView';
import { ProjectNotFoundState } from '../components/projects/ProjectNotFoundState';
import { SAMPLE_ROUTE_LINKS } from '../constants/routes';
import { SAMPLE_HOMEPAGE_PROJECTS } from '../data/sampleProjects';
import type { SchoolProject } from '../types/project';
import {
  DEFAULT_CHEMISTRY_ALT,
  DEFAULT_WATERSHED_ALT,
  buildProjectDetailDocumentTitle,
  calculateMaterialsEstimatedTotal,
  calculateRemainingMaterialsCost,
  findPublishedProjectBySlug,
  formatMaterialLinePrice,
  getPrimaryProjectImage,
  getSortedInstructions,
  parseInstructionBlocks,
  toggleIndexSelection,
} from './projectDetail';
import { HYDRAULIC_LIFT_DIAGRAM_COORDS } from './hydraulicLiftMechanics';

function renderDetailMarkup(project: SchoolProject): string {
  const primaryImage = getPrimaryProjectImage(project);

  return renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(ProjectDetailView, {
        project,
        visual: createElement(ProjectVisualContent, {
          visualKey: primaryImage?.visualKey,
          alt: primaryImage?.alt ?? project.title,
          title: project.title,
          showBottomBorder: Boolean(primaryImage?.caption),
        }),
      }),
    ),
  );
}

test('1. resolves and renders all twenty published sample projects with accurate material totals', () => {
  const expectedTotals: Record<string, string> = {
    'solar-water-purifier': '335',
    'electromagnetic-crane': '420',
    'natural-ph-indicator-lab': '160',
    'plant-cell-3d-cross-section': '235',
    'trigonometry-height-clinometer': '110',
    'rainwater-watershed-chart': '150',
    'periscope-reflection-model': '120',
    'solar-oven-box-cooker': '255',
    'hydraulic-syringe-lift': '200',
    'ohms-law-series-parallel-board': '300',
    'faraday-lenz-induction-coil': '300',
    'paper-chromatography-pigments': '135',
    'electrolyte-conductivity-tester': '195',
    'potato-osmosis-experiment': '90',
    'dna-double-helix-3d-model': '250',
    'pythagoras-area-proof-board': '135',
    'pascals-triangle-galton-board': '255',
    'conic-sections-3d-cone': '175',
    'solar-day-night-seasons-globe': '240',
    'aqi-particulate-pollution-chart': '185',
  };

  assert.equal(SAMPLE_HOMEPAGE_PROJECTS.length, 20);
  assert.equal(Object.keys(expectedTotals).length, 20);

  for (const sample of SAMPLE_HOMEPAGE_PROJECTS) {
    const resolved = findPublishedProjectBySlug(sample.slug);
    assert.ok(resolved, `Expected published sample project ${sample.slug}`);
    assert.equal(resolved.id, sample.id);

    const subtotal = calculateMaterialsEstimatedTotal(resolved.materials);
    assert.equal(subtotal.valid, true);
    if (subtotal.valid) {
      assert.equal(subtotal.formattedAmount, expectedTotals[sample.id]);
      assert.ok(subtotal.totalInr >= resolved.estimatedBudget.minInr);
      assert.ok(subtotal.totalInr <= resolved.estimatedBudget.maxInr);
    }

    const html = renderDetailMarkup(resolved);
    const decodedHtml = html.replaceAll('&amp;', '&');
    assert.ok(decodedHtml.includes(resolved.title));
    assert.ok(decodedHtml.includes(resolved.subject));
    assert.ok(decodedHtml.includes(resolved.projectType));
    assert.ok(decodedHtml.includes(resolved.classLabel));
    assert.ok(decodedHtml.includes('Safety Instructions & Precautions'));
    assert.ok(decodedHtml.includes('Required Materials & Estimated Budget'));
    assert.ok(decodedHtml.includes('Step-by-Step Instructions'));
    assert.ok(decodedHtml.includes('Educational Explanation'));
    assert.match(html, /href="\/projects"/);
    assert.match(html, /Back to Project Directory/);
    if (subtotal.valid) {
      assert.ok(html.includes(`₹${subtotal.formattedAmount}`));
    }
  }

  const crane = findPublishedProjectBySlug('electromagnetic-crane');
  assert.ok(crane);
  assert.ok(
    crane.materials.some(
      (m) =>
        m.name.includes('Enameled insulated copper wire (28 SWG, ~0.38 mm)') &&
        m.quantity === 20 &&
        m.unit === 'meters' &&
        m.estimatedPriceInr === 90,
    ),
  );
  assert.ok(
    crane.materials.some(
      (m) =>
        m.name.includes('M4 machine bolts with nuts and wide flat washers') &&
        m.quantity === 5 &&
        m.unit === 'sets' &&
        m.estimatedPriceInr === 20,
    ),
  );
  assert.ok(
    crane.materials.some(
      (m) =>
        m.name.includes('Small plastic or wooden craft pulleys (3 pieces:') &&
        m.quantity === 1 &&
        m.unit === 'set' &&
        m.estimatedPriceInr === 20,
    ),
  );
  assert.ok(
    crane.materials.some(
      (m) =>
        m.name.includes('PVA craft glue') &&
        m.quantity === 1 &&
        m.unit === 'bottle' &&
        m.estimatedPriceInr === 20,
    ),
  );
  const craneHtml = renderDetailMarkup(crane);
  assert.ok(craneHtml.includes('28 SWG, ~0.38 mm'));
  assert.ok(craneHtml.includes('M4 machine bolts with nuts and wide flat washers'));
  assert.ok(craneHtml.includes('Small plastic or wooden craft pulleys'));
  assert.ok(craneHtml.includes('PVA craft glue'));
  assert.ok(craneHtml.includes('₹90'));
  assert.ok(craneHtml.includes('₹20'));
  assert.ok(craneHtml.includes('₹420'));

  for (const routeItem of SAMPLE_ROUTE_LINKS) {
    assert.ok(
      findPublishedProjectBySlug(routeItem.id),
      `Expected SAMPLE_ROUTE_LINKS entry "${routeItem.id}" to resolve cleanly`,
    );
  }
});

test('2. lookup prioritizes exact slug over ID match and handles casing, encoding, and invalid inputs', () => {
  const projectByIdMatch: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    id: 'shared-key',
    slug: 'alpha-project',
    title: 'Project Matched By ID',
    publicationStatus: 'published',
  };
  const projectBySlugMatch: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[1],
    id: 'beta-id',
    slug: 'shared-key',
    title: 'Project Matched By Exact Slug',
    publicationStatus: 'published',
  };

  // Collision: ID-matching entry sits earlier in array, yet exact slug match wins.
  const collisionDataset = [projectByIdMatch, projectBySlugMatch];
  assert.equal(
    findPublishedProjectBySlug('shared-key', collisionDataset)?.title,
    'Project Matched By Exact Slug',
  );

  // Direct ID fallback still works when no slug matches.
  assert.equal(
    findPublishedProjectBySlug('beta-id', collisionDataset)?.title,
    'Project Matched By Exact Slug',
  );

  // Mixed-case, whitespace-padded, and URI-encoded inputs.
  assert.equal(
    findPublishedProjectBySlug('Solar-Water-Purifier')?.id,
    'solar-water-purifier',
  );
  assert.equal(
    findPublishedProjectBySlug('  electromagnetic-crane  ')?.id,
    'electromagnetic-crane',
  );
  assert.equal(
    findPublishedProjectBySlug('natural%2Dph%2Dindicator%2Dlab')?.id,
    'natural-ph-indicator-lab',
  );
  // Legacy conductivity slug alias preserves existing route links
  assert.equal(
    findPublishedProjectBySlug('salt-electrolysis-conductivity-tester')?.id,
    'electrolyte-conductivity-tester',
  );

  // Malformed URI sequence, blank, undefined, and missing slugs fail safely.
  assert.equal(findPublishedProjectBySlug('%E0%A4%A'), undefined);
  assert.equal(findPublishedProjectBySlug('   '), undefined);
  assert.equal(findPublishedProjectBySlug(''), undefined);
  assert.equal(findPublishedProjectBySlug(undefined), undefined);
  assert.equal(findPublishedProjectBySlug('non-existent-project-slug'), undefined);

  const notFoundHtml = renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(ProjectNotFoundState, {
        requestedSlug: 'non-existent-project-slug',
      }),
    ),
  );
  assert.match(notFoundHtml, /Project guide not found/);
  assert.match(notFoundHtml, /non-existent-project-slug/);
  assert.match(notFoundHtml, /break-all/);

  const genericNotFoundHtml = renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(ProjectNotFoundState)),
  );
  assert.match(genericNotFoundHtml, /matching this address/);

  // Ambiguous case-folded published slugs or IDs fail closed instead of picking an arbitrary match
  const slugUpper: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    id: 'upper-id',
    slug: 'Custom-Case',
    title: 'Upper Case Slug',
    publicationStatus: 'published',
  };
  const slugLower: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[1],
    id: 'lower-id',
    slug: 'custom-case',
    title: 'Lower Case Slug',
    publicationStatus: 'published',
  };
  assert.equal(
    findPublishedProjectBySlug('CUSTOM-CASE', [slugUpper, slugLower]),
    undefined,
  );
  // Exact slug match remains deterministic when unique
  assert.equal(
    findPublishedProjectBySlug('Custom-Case', [slugUpper, slugLower])?.id,
    'upper-id',
  );

  const idUpper: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    id: 'ID-A',
    slug: 'unique-slug-one',
    publicationStatus: 'published',
  };
  const idLower: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[1],
    id: 'id-a',
    slug: 'unique-slug-two',
    publicationStatus: 'published',
  };
  assert.equal(
    findPublishedProjectBySlug('Id-A', [idUpper, idLower]),
    undefined,
  );
  assert.equal(
    findPublishedProjectBySlug('id-a', [idUpper, idLower])?.slug,
    'unique-slug-two',
  );

  // Draft/archived entries matching by case must not block a single published match
  const draftCaseCollision: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    id: 'draft-id',
    slug: 'Custom-Case',
    publicationStatus: 'draft',
  };
  const archivedCaseCollision: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[2],
    id: 'archived-id',
    slug: 'CUSTOM-CASE',
    publicationStatus: 'archived',
  };
  assert.equal(
    findPublishedProjectBySlug('CUSTOM-CASE', [
      draftCaseCollision,
      archivedCaseCollision,
      slugLower,
    ])?.id,
    'lower-id',
  );
});

test('3. hides draft and archived projects even when slug or id matches', () => {
  const draftProject: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    id: 'draft-wind-turbine-id',
    slug: 'draft-wind-turbine',
    title: 'Draft Wind Turbine',
    publicationStatus: 'draft',
  };
  const archivedProject: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[1],
    id: 'archived-periscope-id',
    slug: 'archived-periscope',
    title: 'Archived Periscope',
    publicationStatus: 'archived',
  };
  const dataset = [
    SAMPLE_HOMEPAGE_PROJECTS[0],
    draftProject,
    archivedProject,
  ];

  assert.equal(
    findPublishedProjectBySlug('draft-wind-turbine', dataset),
    undefined,
  );
  assert.equal(
    findPublishedProjectBySlug('draft-wind-turbine-id', dataset),
    undefined,
  );
  assert.equal(
    findPublishedProjectBySlug('archived-periscope', dataset),
    undefined,
  );
  assert.equal(
    findPublishedProjectBySlug('archived-periscope-id', dataset),
    undefined,
  );
  assert.ok(findPublishedProjectBySlug('solar-water-purifier', dataset));
});

test('4. material calculation rounds decimals accurately and rejects negative, NaN, and Infinity values', () => {
  const mkMaterials = (prices: number[]) =>
    prices.map((estimatedPriceInr, index) => ({
      name: `Item ${index + 1}`,
      quantity: 1,
      unit: 'piece',
      estimatedPriceInr,
    }));

  const wholeResult = calculateMaterialsEstimatedTotal(mkMaterials([30, 60, 25]));
  assert.deepEqual(wholeResult, {
    valid: true,
    totalInr: 115,
    formattedAmount: '115',
  });

  const decimalResult = calculateMaterialsEstimatedTotal(mkMaterials([0.1, 0.2]));
  assert.deepEqual(decimalResult, {
    valid: true,
    totalInr: 0.3,
    formattedAmount: '0.30',
  });

  const zeroAndPositiveResult = calculateMaterialsEstimatedTotal(
    mkMaterials([0, 50]),
  );
  assert.deepEqual(zeroAndPositiveResult, {
    valid: true,
    totalInr: 50,
    formattedAmount: '50',
  });

  const emptyResult = calculateMaterialsEstimatedTotal([]);
  assert.deepEqual(emptyResult, {
    valid: true,
    totalInr: 0,
    formattedAmount: '0',
  });

  const negativeResult = calculateMaterialsEstimatedTotal(
    mkMaterials([50, -10]),
  );
  assert.equal(negativeResult.valid, false);
  assert.equal(negativeResult.totalInr, null);

  const nanResult = calculateMaterialsEstimatedTotal(
    mkMaterials([50, Number.NaN]),
  );
  assert.equal(nanResult.valid, false);
  assert.equal(nanResult.totalInr, null);

  const infResult = calculateMaterialsEstimatedTotal(
    mkMaterials([Number.POSITIVE_INFINITY]),
  );
  assert.equal(infResult.valid, false);
  assert.equal(infResult.totalInr, null);

  const negInfResult = calculateMaterialsEstimatedTotal(
    mkMaterials([Number.NEGATIVE_INFINITY]),
  );
  assert.equal(negInfResult.valid, false);
  assert.equal(negInfResult.totalInr, null);

  // Line-item currency formatting matches subtotal rounding discipline
  assert.equal(formatMaterialLinePrice(10), '₹10');
  assert.equal(formatMaterialLinePrice(10.5), '₹10.50');
  assert.equal(formatMaterialLinePrice(0.1), '₹0.10');
  assert.equal(formatMaterialLinePrice(-5), 'Invalid price');
  assert.equal(formatMaterialLinePrice(Number.NaN), 'Invalid price');

  const decimalLineProject: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    materials: mkMaterials([0.1, 10.5]),
  };
  const decimalLineHtml = renderDetailMarkup(decimalLineProject);
  assert.ok(decimalLineHtml.includes('₹0.10'));
  assert.ok(decimalLineHtml.includes('₹10.50'));
  assert.ok(decimalLineHtml.includes('₹10.60'));

  // Detail view gracefully renders "Unavailable" instead of "₹0" when invalid data reaches UI
  const invalidPriceProject: SchoolProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[0],
    materials: mkMaterials([50, -10]),
  };
  const invalidHtml = renderDetailMarkup(invalidPriceProject);
  assert.match(invalidHtml, /Unavailable/);
  assert.match(invalidHtml, /Material prices cannot be negative/);
});

test('5. instruction sorting handles out-of-order, duplicate, gapped, non-finite steps without mutating input', () => {
  const base = SAMPLE_HOMEPAGE_PROJECTS[4];
  const originalSteps = [...base.instructions].reverse();
  const originalOrderSnapshot = originalSteps.map((s) => s.stepNumber);

  const reversedProject: SchoolProject = {
    ...base,
    instructions: originalSteps,
  };

  const ordered = getSortedInstructions(reversedProject);
  assert.deepEqual(
    ordered.map((step) => step.stepNumber),
    [1, 2, 3, 4, 5],
  );
  // Ensure source instructions array was not mutated
  assert.deepEqual(
    originalSteps.map((s) => s.stepNumber),
    originalOrderSnapshot,
  );

  const duplicateAndNonFinite = getSortedInstructions({
    instructions: [
      { stepNumber: Number.NaN, title: 'Corrupted step', instruction: 'Check' },
      { stepNumber: 5, title: 'Step five', instruction: 'Finish' },
      { stepNumber: 2, title: 'Second A', instruction: 'First two' },
      { stepNumber: 2, title: 'Second B', instruction: 'Second two' },
      { stepNumber: 1, title: 'Step one', instruction: 'Start' },
    ],
  });
  assert.deepEqual(
    duplicateAndNonFinite.map((s) => s.title),
    ['Step one', 'Second A', 'Second B', 'Step five', 'Corrupted step'],
  );
});

test('6. SVG diagrams receive project-specific alt text and fall back cleanly when alt is empty', () => {
  const chemistryCustomHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'chemistry-diagram',
      alt: 'Custom chemistry test tube alt label',
      title: 'pH Lab',
    }),
  );
  assert.match(
    chemistryCustomHtml,
    /aria-label="Custom chemistry test tube alt label"/,
  );

  const watershedCustomHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'watershed-chart',
      alt: 'Custom watershed aquifer cross section alt',
      title: 'Watershed Chart',
    }),
  );
  assert.match(
    watershedCustomHtml,
    /aria-label="Custom watershed aquifer cross section alt"/,
  );

  const chemistryFallbackHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'chemistry-diagram',
      alt: '   ',
      title: 'pH Lab',
    }),
  );
  assert.ok(chemistryFallbackHtml.includes(DEFAULT_CHEMISTRY_ALT));

  const watershedFallbackHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'watershed-chart',
      alt: undefined,
      title: 'Watershed Chart',
    }),
  );
  assert.ok(watershedFallbackHtml.includes(DEFAULT_WATERSHED_ALT));

  const missingPhotoFallbackHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: undefined,
      alt: '',
      title: 'Fallback Project Title',
    }),
  );
  assert.match(missingPhotoFallbackHtml, /Fallback Project Title/);

  // All 14 expanded curated projects render their schematic SVG with alt text
  for (const expandedProject of SAMPLE_HOMEPAGE_PROJECTS.slice(6)) {
    const primary = expandedProject.imageReferences[0];
    assert.ok(primary);
    const svgHtml = renderToStaticMarkup(
      createElement(ProjectVisualContent, {
        visualKey: primary.visualKey,
        alt: primary.alt,
        title: expandedProject.title,
      }),
    );
    assert.match(svgHtml, /<svg[^>]*role="img"/);
    assert.ok(svgHtml.includes(primary.alt));
  }

  // Specific Task 2D.2 diagram accuracy assertions
  assert.doesNotMatch(chemistryFallbackHtml, /pH 12/);
  assert.match(chemistryFallbackHtml, /~pH 10/);

  const conicHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'conic-sections',
      alt: 'Conic sections diagram',
      title: 'Conic Sections',
    }),
  );
  assert.match(conicHtml, /<path /);
  assert.match(conicHtml, /Closed \(Circle, Ellipse\) vs Open Curves/);

  const pythagorasHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'pythagoras-tiles',
      alt: 'Pythagoras diagram',
      title: 'Pythagoras',
    }),
  );
  assert.match(pythagorasHtml, /width="64" height="64"/);
  assert.match(pythagorasHtml, /width="48" height="48"/);
  assert.match(pythagorasHtml, /16 \+ 9 = 25 Square Units/);

  const galtonHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'galton-binomial-board',
      alt: 'Galton board diagram',
      title: 'Galton Board',
    }),
  );
  assert.match(galtonHtml, /7 Peg Rows \(28 Pegs\)/);

  const conductivityHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'conductivity-tester',
      alt: 'Conductivity tester diagram',
      title: 'Conductivity Tester',
    }),
  );
  assert.match(conductivityHtml, /100Ω/);
  assert.match(conductivityHtml, /Weak Acid = Dim/);
  assert.match(conductivityHtml, /points="54,146 54,220 114,220"/);
  assert.match(conductivityHtml, /points="88,114 88,94 251,94 251,122"/);
  assert.doesNotMatch(conductivityHtml, /Strong Ions/);

  const faradayHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'faraday-induction',
      alt: 'Faraday diagram',
      title: 'Faraday Induction',
    }),
  );
  // Blue S pole sits outside (x=28), Red N pole enters the coil tube at x=82 (x=62..96)
  assert.match(faradayHtml, /x="62" y="144" width="34" height="26" rx="2" fill="#dc2626"/);
  assert.match(faradayHtml, /x="79" y="161"[^>]*>N<\/text>/);

  const periscopeHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'periscope-optics',
      alt: 'Periscope diagram',
      title: 'Periscope',
    }),
  );
  assert.match(periscopeHtml, /0\.8 cm Window Lips/);
  assert.match(periscopeHtml, /Corner Wedge \+ Separate Backing Bridge/);
  assert.match(periscopeHtml, /points="172,82 215,82 172,125"/);
  assert.match(periscopeHtml, /points="172,125 215,82 218,85 175,128"/);
  assert.match(periscopeHtml, /points="228,266 228,223 185,266"/);
  assert.match(periscopeHtml, /points="304,111 200,111 200,237 96,237"/);

  // Task 2E.2.1 SVG accuracy assertions for clinometer, hydraulic-lift, and dna-double-helix
  const clinometerHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'clinometer',
      alt: 'Clinometer technical diagram',
      title: 'Trigonometry Height Clinometer',
    }),
  );
  assert.match(clinometerHtml, /<svg[^>]*role="img"/);
  assert.doesNotMatch(clinometerHtml, /<img /);
  for (const degLabel of ['0°', '30°', '60°', '90°', '120°', '150°', '180°']) {
    assert.ok(clinometerHtml.includes(`>${degLabel}<`), `Missing ${degLabel} tick`);
  }
  assert.doesNotMatch(clinometerHtml, /160°/);
  assert.match(clinometerHtml, /Sighting Straw/);
  assert.match(clinometerHtml, /Split-Pin Vertex/);
  assert.match(clinometerHtml, /Plumb Line/);
  assert.match(clinometerHtml, /Washer/);
  assert.match(clinometerHtml, /H = d·tan\(θ\) \+ h_eye/);

  const hydraulicHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'hydraulic-lift',
      alt: 'Hydraulic scissor lift diagram',
      title: 'Hydraulic Lift',
    }),
  );
  const {
    slaveSyringe,
    pushCollar,
    bottomGuideSlot,
    topGuideSlot,
    linkage,
  } = HYDRAULIC_LIFT_DIAGRAM_COORDS;
  assert.match(hydraulicHtml, /Mid-Lift Schematic/);
  assert.match(hydraulicHtml, /Active ~31° Lift Pose/);
  assert.match(hydraulicHtml, /1\.5 cm 20° rest spacer omitted/);
  assert.match(hydraulicHtml, /10 ml \(F₁\)/);
  assert.match(hydraulicHtml, /20 ml Slave/);
  assert.match(hydraulicHtml, /~100 g/);
  assert.doesNotMatch(hydraulicHtml, /~150 g/);
  assert.match(hydraulicHtml, /Top Slide Slot/);
  assert.match(hydraulicHtml, /Top Fixed/);
  assert.match(hydraulicHtml, /Flange Stop/);
  assert.match(hydraulicHtml, /Bottom Slide Slot/);
  assert.match(hydraulicHtml, /Bottom Fixed/);
  assert.match(hydraulicHtml, /Collinear 12 mm Axis/);
  assert.match(hydraulicHtml, /stroke="#fde68a"/);
  assert.match(hydraulicHtml, /stroke="#fef3c7"/);
  assert.ok(
    hydraulicHtml.includes(
      `y1="${slaveSyringe.axisY}" x2="${slaveSyringe.plungerEndX}" y2="${slaveSyringe.axisY}"`,
    ),
    'Slave plunger rod must remain strictly horizontal and collinear with bottom sliding axle',
  );
  assert.ok(
    hydraulicHtml.includes(
      `x="${pushCollar.x}" y="${pushCollar.y}" width="${pushCollar.width}" height="${pushCollar.height}"`,
    ),
    'Push-collar must bridge slave plunger end to Bottom-Left cross-axle',
  );
  assert.ok(
    hydraulicHtml.includes(
      `x="${bottomGuideSlot.x}" y="${bottomGuideSlot.bridgeY}" width="${bottomGuideSlot.width}" height="${bottomGuideSlot.bridgeHeight}"`,
    ),
    'Bottom guide retaining bridge must render from HYDRAULIC_LIFT_DIAGRAM_COORDS.bottomGuideSlot',
  );
  assert.ok(
    hydraulicHtml.includes(
      `x="${topGuideSlot.x}" y="${topGuideSlot.bridgeY}" width="${topGuideSlot.width}" height="${topGuideSlot.bridgeHeight}"`,
    ),
    'Top guide retaining bridge must render from HYDRAULIC_LIFT_DIAGRAM_COORDS.topGuideSlot',
  );
  assert.equal(slaveSyringe.axisY, linkage.bottomY);
  assert.doesNotMatch(hydraulicHtml, /y1="212"[^>]*y2="224"/);

  const dnaHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'dna-double-helix',
      alt: 'DNA double helix diagram',
      title: 'DNA Double Helix',
    }),
  );
  assert.match(dnaHtml, /10 Base Pairs · 20 Nucleotides/);
  assert.match(dnaHtml, /8\.5 cm Rail Span/);
  assert.match(dnaHtml, /data-stand="l-frame"/);
  assert.match(dnaHtml, /data-gusset="cardboard-8x6-perp"/);
  assert.match(dnaHtml, /data-gusset="cardboard-inplane-8x2\.2"/);
  assert.match(dnaHtml, /data-ballast="250-300g"/);
  assert.match(dnaHtml, /data-l-joint="notched-wire-lashed"/);
  assert.match(dnaHtml, /data-top-spreader="locked-u-saddle"/);
  assert.match(dnaHtml, /data-bottom-spreader="base-anchored"/);
  assert.match(dnaHtml, /data-rail-span="8\.5cm"/);
  assert.match(dnaHtml, /data-polarity="antiparallel-flags"/);
  assert.match(dnaHtml, /data-legend="dna-key"/);
  assert.match(dnaHtml, /data-coupler="paper-shimmed-toothpick"/);
  assert.match(dnaHtml, /White Sugar \(20/);
  assert.match(dnaHtml, /Orange Phosphate \(20/);
  assert.match(dnaHtml, /40\.6 cm/);
  assert.match(dnaHtml, /4\.51 cm arc\/gap/);
  assert.match(dnaHtml, /Open-Front U-Saddle Lock \(0°\/360°\)/);
  assert.match(dnaHtml, /Twin-Tower Jig \(Removed\)/);
  assert.match(dnaHtml, /<text x="28" y="168"/);
  assert.match(dnaHtml, /250–300 g Ballast/);
  assert.match(dnaHtml, /rolled paper shim/);
  assert.doesNotMatch(dnaHtml, /strokeDasharray="2 2"/);
});

test('7. empty optional sections and missing tips/alternatives/captions render safe fallback content', () => {
  const base = SAMPLE_HOMEPAGE_PROJECTS[0];
  const sparseProject: SchoolProject = {
    ...base,
    materials: [],
    instructions: [],
    safetyInstructions: [],
    learningObjectives: [],
    imageReferences: [],
  };

  assert.equal(getPrimaryProjectImage(sparseProject), undefined);
  const sparseHtml = renderDetailMarkup(sparseProject);

  assert.match(sparseHtml, /No itemized materials are listed/);
  assert.match(sparseHtml, /Step-by-step construction instructions are not listed/);
  assert.match(sparseHtml, /No project-specific safety hazards are listed yet/);
  assert.match(sparseHtml, /No specific learning objectives are listed/);
  // Must not render an empty materials table claiming ₹0
  assert.doesNotMatch(sparseHtml, /<table/);
  // Empty imageReferences / missing caption suppresses inner bottom border inside <figure>
  assert.doesNotMatch(sparseHtml, /<figure[^>]*>[\s\S]*border-b border-border[\s\S]*<\/figure>/);

  const visualNoBorderHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: undefined,
      alt: '',
      title: 'Unbordered Fallback',
      showBottomBorder: false,
    }),
  );
  assert.doesNotMatch(visualNoBorderHtml, /border-b border-border/);

  const visualWithBorderHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'chemistry-diagram',
      alt: 'Chemistry diagram',
      title: 'Captioned Diagram',
    }),
  );
  assert.match(visualWithBorderHtml, /border-b border-border/);

  // Optional tip and alternativeMaterial absent
  const noOptionalsProject: SchoolProject = {
    ...base,
    materials: [
      {
        name: 'Plain glass beaker',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: 40,
      },
    ],
    instructions: [
      {
        stepNumber: 1,
        title: 'Fill beaker',
        instruction: 'Pour clean water carefully.',
      },
    ],
  };
  const noOptionalsHtml = renderDetailMarkup(noOptionalsProject);
  assert.doesNotMatch(noOptionalsHtml, /Alternative:/);
  assert.doesNotMatch(noOptionalsHtml, /Tip:/);
});

test('8. duplicate list values render safely without React warnings and document title helper formats route titles', () => {
  const base = SAMPLE_HOMEPAGE_PROJECTS[0];
  const duplicateContentProject: SchoolProject = {
    ...base,
    safetyInstructions: ['Wear eye protection', 'Wear eye protection'],
    learningObjectives: ['Measure flow rate', 'Measure flow rate'],
    materials: [
      { name: 'Connector wire', quantity: 2, unit: 'pieces', estimatedPriceInr: 10 },
      { name: 'Connector wire', quantity: 1, unit: 'piece', estimatedPriceInr: 5 },
    ],
    instructions: [
      { stepNumber: 1, title: 'Mount part', instruction: 'Attach left bracket.' },
      { stepNumber: 1, title: 'Mount part', instruction: 'Attach right bracket.' },
    ],
  };

  const errorMessages: string[] = [];
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    errorMessages.push(args.map(String).join(' '));
  };

  try {
    const html = renderDetailMarkup(duplicateContentProject);
    assert.match(html, /Attach left bracket/);
    assert.match(html, /Attach right bracket/);
    assert.match(html, /₹15/);
  } finally {
    console.error = originalConsoleError;
  }

  assert.equal(errorMessages.length, 0);

  // Document title formatting helper
  assert.equal(
    buildProjectDetailDocumentTitle(SAMPLE_HOMEPAGE_PROJECTS[0]),
    'Solar Water Purifier Model — School Project Maker',
  );
  assert.equal(
    buildProjectDetailDocumentTitle(undefined),
    'Project Not Found — School Project Maker',
  );
});

test('9. renders Task 2E.3 SVG circuit battery/switch symbols and conic-sections angle conditions', () => {
  const circuitProject = findPublishedProjectBySlug('ohms-law-series-parallel-board');
  assert.ok(circuitProject);
  const circuitHtml = renderDetailMarkup(circuitProject);
  assert.match(circuitHtml, /3V AA/);
  assert.match(circuitHtml, /SW1/);
  assert.match(circuitHtml, /SW2/);
  assert.match(circuitHtml, /A1/);
  assert.match(circuitHtml, /A2/);
  assert.match(circuitHtml, /B1/);
  assert.match(circuitHtml, /B2/);
  assert.match(circuitHtml, /Series Circuit \(SW1\)/);
  assert.match(circuitHtml, /Parallel Branches \(SW2\)/);
  assert.match(circuitHtml, /Qualitative Brightness/);

  const conicProject = findPublishedProjectBySlug('conic-sections-3d-cone');
  assert.ok(conicProject);
  const conicHtml = renderDetailMarkup(conicProject);
  assert.match(conicHtml, /β = 90°/);
  assert.match(conicHtml, /β = α/);
  assert.match(conicHtml, /β = 0° \(1 branch\)/);
  assert.match(conicHtml, /Single-Cone Hyperbola Nappe/);
});

test('10. parses structured instruction substeps and computes checklist selection and remaining material costs', () => {
  const plainBlocks = parseInstructionBlocks('Single plain instruction paragraph.');
  assert.deepEqual(plainBlocks, [
    { heading: null, paragraphs: ['Single plain instruction paragraph.'] },
  ]);

  const structuredBlocks = parseInstructionBlocks(
    '1. First phase: Prepare board\nCheck alignment.\n\n2. Second phase:\nMount switch securely.',
  );
  assert.deepEqual(structuredBlocks, [
    {
      heading: '1. First phase:',
      paragraphs: ['Prepare board', 'Check alignment.'],
    },
    {
      heading: '2. Second phase:',
      paragraphs: ['Mount switch securely.'],
    },
  ]);

  assert.deepEqual(toggleIndexSelection([0, 2], 1), [0, 2, 1]);
  assert.deepEqual(toggleIndexSelection([0, 2, 1], 2), [0, 1]);
  assert.deepEqual(toggleIndexSelection([0], -1), [0]);
  assert.deepEqual(toggleIndexSelection([0], 1.5), [0]);

  const materials = [
    { name: 'Wood base', quantity: 1, unit: 'piece', estimatedPriceInr: 120 },
    { name: 'Copper wire', quantity: 5, unit: 'meters', estimatedPriceInr: 45 },
    { name: 'Switch', quantity: 1, unit: 'piece', estimatedPriceInr: 15 },
  ];

  assert.deepEqual(calculateRemainingMaterialsCost(materials, []), {
    valid: true,
    totalInr: 180,
    formattedAmount: '180',
  });
  assert.deepEqual(calculateRemainingMaterialsCost(materials, [0]), {
    valid: true,
    totalInr: 60,
    formattedAmount: '60',
  });
  assert.deepEqual(calculateRemainingMaterialsCost(materials, [0, 1, 2]), {
    valid: true,
    totalInr: 0,
    formattedAmount: '0',
  });

  const sampleHtml = renderDetailMarkup(SAMPLE_HOMEPAGE_PROJECTS[0]);
  assert.match(sampleHtml, /0\/6 gathered/);
  assert.match(sampleHtml, /0 of 5 steps completed/);
  assert.match(sampleHtml, /Mark .* as gathered/);
});

test('11. renders Wave 2A upgraded pythagoras-tiles and seasons-tilt-globe SVG diagrams', () => {
  const pythagorasHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'pythagoras-tiles',
      alt: 'Pythagoras area-tile proof diagram',
      title: 'Pythagoras',
    }),
  );
  // Preserved core geometry & subtitle
  assert.match(pythagorasHtml, /points="148,134 148,198 196,198"/);
  assert.match(pythagorasHtml, /width="64" height="64"/);
  assert.match(pythagorasHtml, /width="48" height="48"/);
  assert.match(pythagorasHtml, /points="148,134 196,198 260,150 212,86"/);
  assert.match(pythagorasHtml, /16 \+ 9 = 25 Square Units/);
  // Internal unit grids, right-angle symbol, side labels, and 25-tile transfer caption
  assert.match(pythagorasHtml, /data-component="right-angle-symbol"/);
  assert.match(pythagorasHtml, /data-grid="leg-a-4x4"/);
  assert.match(pythagorasHtml, /data-grid="leg-b-3x3"/);
  assert.match(pythagorasHtml, /data-grid="hyp-c-5x5"/);
  assert.match(pythagorasHtml, />a = 4</);
  assert.match(pythagorasHtml, />b = 3</);
  assert.match(pythagorasHtml, />c = 5</);
  assert.match(pythagorasHtml, /25 transferable tiles \(16 blue \+ 9 green, 2\.95 cm each\)/);

  const seasonsHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'seasons-tilt-globe',
      alt: 'Earth seasons axial tilt diagram',
      title: 'Seasons Globe',
    }),
  );
  // Orbit ellipse & all 4 seasonal stations positioned directly on the ellipse rim
  assert.match(seasonsHtml, /data-component="orbit-ellipse"[^>]*cx="200"[^>]*cy="158"[^>]*rx="122"[^>]*ry="50"/);
  assert.match(seasonsHtml, /data-station="june-solstice" transform="translate\(78, 158\)"/);
  assert.match(seasonsHtml, /data-station="september-equinox" transform="translate\(200, 208\)"/);
  assert.match(seasonsHtml, /data-station="december-solstice" transform="translate\(322, 158\)"/);
  assert.match(seasonsHtml, /data-station="march-equinox" transform="translate\(200, 108\)"/);
  // Terminator shading on all 4 stations
  for (const station of ['march-equinox', 'june-solstice', 'september-equinox', 'december-solstice']) {
    assert.ok(seasonsHtml.includes(`data-terminator="${station}"`), `Missing terminator on ${station}`);
  }
  // Latitude arcs, Polaris reference, N/S poles, CCW orbit arrow, spin cue, and oblique-perspective note
  assert.match(seasonsHtml, /data-latitudes="june-solstice"/);
  assert.match(seasonsHtml, /data-latitudes="december-solstice"/);
  assert.match(seasonsHtml, /data-component="polaris-reference"/);
  assert.match(seasonsHtml, />Polaris</);
  assert.match(seasonsHtml, />N</);
  assert.match(seasonsHtml, />S</);
  assert.match(seasonsHtml, /data-component="ccw-orbit-arrow"/);
  assert.match(seasonsHtml, /CCW Orbit/);
  assert.match(seasonsHtml, /data-component="earth-spin-cue"/);
  assert.match(seasonsHtml, /Oblique perspective of a nearly circular orbit \(CCW from above North Pole\)/);
  assert.match(seasonsHtml, /Latitude arcs: Equator \(solid\), Tropics \(dashed\), Polar circles \(dotted\)/);
});

test('12. renders Wave 2B upgraded faraday-induction and three-jar chromatography-strips SVG diagrams', () => {
  const faradayHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'faraday-induction',
      alt: 'Faraday induction diagram',
      title: 'Faraday Induction',
    }),
  );
  // Preserved magnet N-pole lock
  assert.match(faradayHtml, /<rect x="62" y="144" width="34" height="26" rx="2" fill="#dc2626"/);
  assert.match(faradayHtml, /<text x="79" y="161"[^>]*>N<\/text>/);
  // T0, T100 Tap, T200 labels and markers
  assert.match(faradayHtml, /data-component="coil-taps"/);
  assert.match(faradayHtml, />T100 Tap</);
  assert.match(faradayHtml, />T200</);
  assert.match(faradayHtml, />T0</);
  // Motion arrow, twisted leads, rim coil, deflection cue, and compass needle
  assert.match(faradayHtml, /data-component="magnet-motion-arrow"/);
  assert.match(faradayHtml, /Move In \/ Out/);
  assert.match(faradayHtml, /data-component="twisted-leads"/);
  assert.match(faradayHtml, />Twisted</);
  assert.match(faradayHtml, /data-component="compass-rim-coil"/);
  assert.match(faradayHtml, /data-component="deflection-cue"/);
  assert.match(faradayHtml, /data-component="compass-needle"/);
  assert.match(faradayHtml, />θ</);
  assert.match(faradayHtml, />N</);
  assert.match(faradayHtml, />S</);

  const chromHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'chromatography-strips',
      alt: 'Paper chromatography diagram',
      title: 'Paper Chromatography',
    }),
  );
  // Three separate jars/cups
  assert.match(chromHtml, /data-jar="jar-black"/);
  assert.match(chromHtml, /data-jar="jar-green"/);
  assert.match(chromHtml, /data-jar="jar-brown"/);
  // Reference annotations and Rf measurement cues
  assert.match(chromHtml, /Solvent Front/);
  assert.match(chromHtml, /Pencil Baseline/);
  assert.match(chromHtml, /Water \(1 cm\)/);
  assert.match(chromHtml, /0\.5 cm strip dip/);
  assert.match(chromHtml, /data-component="rf-measurement-cues"/);
  assert.match(chromHtml, />d_dye</);
  assert.match(chromHtml, />d_solv</);
  // Optional 4th trial and schematic disclaimer
  assert.match(chromHtml, /Optional 4th trial: Purple \(spare strip\)/);
  assert.match(chromHtml, /Schematic only — illustrated dye positions are not experimental results/);
});

test('13. renders Wave 2C upgraded conic-sections and aqi-particulate-chart SVG diagrams', () => {
  const conicHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'conic-sections',
      alt: 'Conic sections diagram',
      title: 'Conic Sections',
    }),
  );
  // 4 distinct cone groups matching 3:1 height:half-base (h=108, r=36 -> α = arctan(4/12) ≈ 18.43°)
  for (const name of ['circle', 'ellipse', 'parabola', 'hyperbola']) {
    assert.ok(conicHtml.includes(`data-cone="${name}"`), `Missing cone group ${name}`);
  }
  assert.match(conicHtml, /points="62,108 26,216 98,216"/);
  assert.match(conicHtml, /points="246,108 210,216 282,216"/);
  assert.match(conicHtml, /Hand-Cut Florist Foam Cones \(Adult Cutting Only\)/);
  assert.match(conicHtml, /Single-Cone Hyperbola Nappe/);
  assert.match(conicHtml, /α ≈ 18\.43° \(18\.4° rounded, h = 12 cm, r = 4 cm\)/);
  assert.match(conicHtml, /Clay is non-equivalent/);
  assert.equal(/Foam\/Clay Cones/.test(conicHtml), false);

  const aqiHtml = renderToStaticMarkup(
    createElement(ProjectVisualContent, {
      visualKey: 'aqi-particulate-chart',
      alt: 'AQI chart diagram',
      title: 'AQI Chart',
    }),
  );
  // Centered NAQI band group containing all 6 numeric bands symmetrically across x=35..365
  const bandMatch = aqiHtml.match(/<g data-component="naqi-bands">([\s\S]*?)<\/g><circle/);
  assert.ok(bandMatch, 'Missing naqi-bands group');
  for (const range of ['0–50', '51–100', '101–200', '201–300', '301–400', '401–500']) {
    assert.ok(bandMatch[1].includes(range), `Missing NAQI range ${range} inside naqi-bands`);
  }
  assert.match(bandMatch[1], /x="35" y="90" width="50"/);
  assert.match(bandMatch[1], /x="315" y="90" width="50"/);
  // Scoped PM2.5 highlight-ring disclosure & visibility sizing note
  const ringMatch = aqiHtml.match(/<g data-component="pm25-highlight-ring">([\s\S]*?)<\/g>/);
  assert.ok(ringMatch, 'Missing pm25-highlight-ring group');
  assert.match(ringMatch[1], /Highlight ring/);
  assert.match(ringMatch[1], /\(not to scale\)/);
  assert.match(aqiHtml, /dot enlarged \(r=1\.5 vs 1\.0 px\)/);
  assert.match(aqiHtml, /calibrated station sub-indices/);
  assert.match(aqiHtml, /cannot measure PM2\.5 or AQI/);
});


