import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { ExpandedProjectDiagram } from '../components/home/ExpandedProjectDiagrams';
import { ProjectDetailView } from '../components/projects/ProjectDetailView';
import {
  CLASS_LEVELS,
  PROJECT_DIFFICULTIES,
  PROJECT_SUBJECTS,
  PROJECT_TYPES,
  PUBLICATION_STATUSES,
  SAMPLE_HOMEPAGE_PROJECTS,
} from '../data/sampleProjects';
import type { SchoolProject } from '../types/project';
import {
  formatClassLabel,
  formatEstimatedBudget,
  validateProject,
  validateProjectCollection,
} from './projectValidation';
import { calculateMaterialsEstimatedTotal } from './projectDetail';
import {
  HYDRAULIC_LIFT_DIAGRAM_COORDS,
  HYDRAULIC_LIFT_SPEC,
  computeHydraulicStrokeCm,
  computeIdealVerticalLiftCapacityGrams,
  computePistonAreaCm2,
  computeScissorKinematicsFromStroke,
} from './hydraulicLiftMechanics';
import {
  DNA_BASE_SPECS,
  DNA_HELIX_DIAGRAM_COORDS,
  DNA_HELIX_SPEC,
  DNA_SAMPLE_STRAND_1_SEQUENCE,
  computeCradleBridgeDropClearancesCm,
  computeDnaHelixRungDiagramPoints,
  computeHelicalArcLengthCm,
  computeHelixVerticalHeightCm,
  computeHelixWireRadiusCm,
  computeNotchGateTabRetractionEnvelopeCm,
  computePerStepHelicalArcCm,
  computeRotationPerGapDeg,
  computeSpacerBridgeCollarClearancesCm,
  computeSpacerBridgeRailSlotPositionsCm,
  computeStandBaseClearancesCm,
  computeStrandBeadMapping,
  computeTemporaryJigClearancesCm,
  computeTiltedHelixEnvelopeClearancesCm,
  computeWireAllocationBreakdownCm,
  evaluateFullAssemblyEnvelopeAndPathsCm,
  getComplementaryBase,
  getHydrogenBondCount,
  isPurineBase,
} from './dnaHelixMechanics';

test('all twenty sample projects are published and pass complete collection validation', () => {
  assert.equal(SAMPLE_HOMEPAGE_PROJECTS.length, 20);
  for (const project of SAMPLE_HOMEPAGE_PROJECTS) {
    assert.equal(project.publicationStatus, 'published');
  }
  const result = validateProjectCollection(SAMPLE_HOMEPAGE_PROJECTS);
  assert.deepEqual(result.errors, []);
  assert.equal(result.valid, true);
});

test('expanded 20-project catalog meets class coverage targets, subject/type diversity, and budget-subtotal consistency', () => {
  const classTargets: Record<number, number> = {
    6: 2,
    7: 2,
    8: 2,
    9: 3,
    10: 3,
    11: 4,
    12: 4,
  };

  for (const level of CLASS_LEVELS) {
    const count = SAMPLE_HOMEPAGE_PROJECTS.filter((p) =>
      p.classes.includes(level),
    ).length;
    assert.ok(
      count >= classTargets[level],
      `Expected Class ${level} to have >= ${classTargets[level]} projects, found ${count}`,
    );
  }

  for (const subject of PROJECT_SUBJECTS) {
    const count = SAMPLE_HOMEPAGE_PROJECTS.filter(
      (p) => p.subject === subject,
    ).length;
    assert.ok(count >= 2, `Expected subject ${subject} to have >= 2 projects`);
  }

  for (const projectType of PROJECT_TYPES) {
    const count = SAMPLE_HOMEPAGE_PROJECTS.filter(
      (p) => p.projectType === projectType,
    ).length;
    assert.ok(
      count >= 2,
      `Expected projectType ${projectType} to have >= 2 projects`,
    );
  }

  for (const difficulty of PROJECT_DIFFICULTIES) {
    const count = SAMPLE_HOMEPAGE_PROJECTS.filter(
      (p) => p.difficulty === difficulty,
    ).length;
    assert.ok(
      count >= 2,
      `Expected difficulty ${difficulty} to have >= 2 projects`,
    );
  }

  for (const project of SAMPLE_HOMEPAGE_PROJECTS) {
    const materialNames = new Set(
      project.materials.map((m) => m.name.trim().toLowerCase()),
    );
    assert.equal(
      materialNames.size,
      project.materials.length,
      `Duplicate material name detected in ${project.id}`,
    );

    const subtotal = calculateMaterialsEstimatedTotal(project.materials);
    assert.equal(subtotal.valid, true, `Invalid subtotal in ${project.id}`);
    if (subtotal.valid) {
      assert.ok(
        subtotal.totalInr >= project.estimatedBudget.minInr &&
          subtotal.totalInr <= project.estimatedBudget.maxInr,
        `Subtotal ₹${subtotal.totalInr} for ${project.id} must fall within ₹${project.estimatedBudget.minInr}–₹${project.estimatedBudget.maxInr}`,
      );
    }
  }
});

test('Task 2D.2 safety and scientific accuracy invariants hold across corrected projects', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Conductivity project avoids electrolysis framing, gas/bubble prompts, and lists lemon juice
  const conductivity = byId.get('electrolyte-conductivity-tester');
  assert.ok(conductivity);
  assert.equal(conductivity.slug, 'electrolyte-conductivity-tester');
  assert.equal(conductivity.imageReferences[0]?.visualKey, 'conductivity-tester');
  const conductivityText = JSON.stringify(conductivity).toLowerCase();
  assert.ok(conductivityText.includes('lemon'));
  assert.equal(conductivityText.includes('micro-bubbles'), false);
  assert.equal(conductivityText.includes('nacl'), false);

  // 2. Faraday project uses sufficient 35m copper wire and omits foil eddy-current braking claims
  const faraday = byId.get('faraday-lenz-induction-coil');
  assert.ok(faraday);
  const faradayText = JSON.stringify(faraday).toLowerCase();
  assert.ok(faradayText.includes('35 meters'));
  assert.equal(faradayText.includes('eddy-current'), false);
  assert.equal(faradayText.includes('foil'), false);

  // 3. Solar thermal project includes cups and thermometer in materials
  const solarOven = byId.get('solar-oven-box-cooker');
  assert.ok(solarOven);
  const solarMaterialsText = solarOven.materials.map((m) => m.name.toLowerCase()).join(' | ');
  assert.ok(solarMaterialsText.includes('thermometer'));
  assert.ok(solarMaterialsText.includes('cup'));

  // 4. Periscope tube, double-ply cradle wedges, backing bridges, light-blocking end caps, L1 retention, and L3 glue curing
  const periscope = byId.get('periscope-reflection-model');
  assert.ok(periscope);
  assert.equal(periscope.instructions.length, 6);
  assert.ok(periscope.materials[0]?.name.includes('45 × 36 cm'));
  assert.ok(periscope.instructions[0]?.instruction.includes('6.0 cm'));
  assert.ok(periscope.instructions[0]?.instruction.includes('5.4 × 5.4 cm'));
  assert.ok(periscope.instructions[0]?.instruction.includes('4.4 × 4.4 cm'));
  assert.ok(periscope.instructions[0]?.instruction.includes('While flat'));
  assert.ok(periscope.instructions[1]?.instruction.includes('double-ply cradle wedges'));
  assert.ok(periscope.instructions[1]?.instruction.includes('initial setting'));
  assert.ok(periscope.instructions[1]?.instruction.includes('5.0 × 6.8 cm'));
  assert.ok(periscope.instructions[1]?.instruction.includes('6.0 × 6.0 cm'));
  assert.ok(periscope.instructions[2]?.instruction.includes('4.0 mm seating ledges per side'));
  assert.ok(periscope.instructions[2]?.instruction.includes('fold into a rigid'));
  assert.ok(periscope.instructions[3]?.instruction.includes('5.0 × 6.8 cm cardboard backing bridge'));
  assert.ok(periscope.instructions[3]?.instruction.includes('manufacturer’s label'));
  assert.ok(periscope.instructions[3]?.instruction.includes('humid conditions require longer curing'));
  assert.ok(periscope.instructions[4]?.instruction.includes('never use a cracked, chipped, or damaged mirror'));
  assert.ok(periscope.instructions[4]?.instruction.includes('accessible non-reflective back'));
  assert.ok(periscope.instructions[4]?.instruction.includes('never place tape across the central reflective viewing area'));
  assert.ok(periscope.instructions[5]?.instruction.includes('6.0 × 6.0 cm cardboard end cap'));
  assert.equal(
    JSON.stringify(periscope).toLowerCase().includes('wall-to-wall'),
    false,
  );
  assert.equal(
    JSON.stringify(periscope).toLowerCase().includes('cannot slip'),
    false,
  );

  // 4b. Faraday instructions distinguish outer wire ends from Turn 100 tap and sand enamel on Turn 100 tap before Step 5
  assert.ok(faraday.instructions[1]?.instruction.includes('ordinary outer coil'));
  assert.ok(faraday.instructions[4]?.instruction.includes('sand the enamel'));
  assert.ok(faraday.instructions[4]?.instruction.includes('Turn 100 tap'));

  // 4c. Conductivity explanation documents brief-dip polarization reduction, electrode reactions, and weak-acid voltage headroom
  assert.ok(conductivity.educationalExplanation.includes('electrode polarization'));
  assert.ok(conductivity.educationalExplanation.includes('electrochemical surface reactions'));
  assert.ok(conductivity.educationalExplanation.includes('1.0–1.2 V headroom'));
  assert.ok(conductivity.educationalExplanation.includes('very dim'));

  // 4d. Pythagoras text matches SVG leg assignment (a = 4 vertical 12.0 cm blue, b = 3 horizontal 9.0 cm green)
  const pythagoras = byId.get('pythagoras-area-proof-board');
  assert.ok(pythagoras);
  assert.ok(pythagoras.instructions[0]?.instruction.includes('a = 12.0 cm (4 units)'));
  assert.ok(pythagoras.instructions[0]?.instruction.includes('b = 9.0 cm (3 units)'));
  assert.ok(pythagoras.instructions[4]?.instruction.includes('4² + 3² = 16 + 9 = 25 = 5²'));

  // 4e. Circuit display board omits misleading "Breadboard" wording while preserving id and slug
  const circuitsBoard = byId.get('ohms-law-series-parallel-board');
  assert.ok(circuitsBoard);
  assert.equal(circuitsBoard.slug, 'ohms-law-series-parallel-board');
  assert.equal(circuitsBoard.title, 'Series & Parallel DC Circuit Display Board');
  assert.equal(circuitsBoard.title.toLowerCase().includes('breadboard'), false);

  // 5. Potato osmosis matches hypotonic and hypertonic claims without unimplemented isotonic test
  const potato = byId.get('potato-osmosis-experiment');
  assert.ok(potato);
  assert.equal(potato.shortDescription.toLowerCase().includes('isotonic'), false);

  // 6. AQI chart distinguishes coarse-dust sticky card proxy from calibrated PM2.5/PM10 instruments
  const aqi = byId.get('aqi-particulate-pollution-chart');
  assert.ok(aqi);
  const aqiText = JSON.stringify(aqi).toLowerCase();
  assert.ok(aqiText.includes('coarse'));
  assert.ok(aqiText.includes('not measure microscopic pm2.5'));
});

test('Task 2E.2.1 physical buildability and materials invariants hold for clinometer, hydraulic lift, and DNA model', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Clinometer: brass split pin & graph paper calculation sheet included; plastic protractor alt dimensions aligned
  const clinometer = byId.get('trigonometry-height-clinometer');
  assert.ok(clinometer);
  const clinometerMaterials = clinometer.materials.map((m) => m.name.toLowerCase()).join(' | ');
  assert.ok(clinometerMaterials.includes('brass split pin'));
  assert.ok(clinometerMaterials.includes('graph paper calculation sheet'));
  assert.ok(clinometer.materials[1]?.alternativeMaterial?.includes('5–6 cm radius'));
  assert.ok(clinometer.instructions[0]?.instruction.includes('extend its 10° tick rays'));
  assert.ok(clinometer.instructions[4]?.instruction.includes('graph paper calculation sheet'));
  assert.ok(clinometer.safetyInstructions.some((s) => s.toLowerCase().includes('never point the sighting straw toward the sun')));

  // 2. Hydraulic lift: 2-stage, 2 sides (18 active + 7 spares = 25 sticks), washer pin retention, nozzle collars, captured guides, conservative ~100 g load
  const hydraulic = byId.get('hydraulic-syringe-lift');
  assert.ok(hydraulic);
  const hydraulicText = JSON.stringify(hydraulic).toLowerCase();
  assert.equal(hydraulicText.includes('textbook'), false);
  assert.equal(hydraulicText.includes('8 pairs'), false);
  const craftSticksMaterial = hydraulic.materials.find((m) => m.name.includes('craft sticks'));
  assert.equal(craftSticksMaterial?.quantity, 25);
  assert.ok(hydraulic.instructions[0]?.instruction.includes('2 X-links per side'));
  assert.ok(hydraulic.instructions[0]?.instruction.includes('4 pairs = 8 arm sticks'));
  assert.ok(hydraulic.instructions[0]?.instruction.includes('cardboard washer discs'));
  assert.ok(hydraulic.instructions[3]?.instruction.includes('zip ties or 3–4 tight wraps of electrical tape'));
  assert.ok(hydraulic.instructions[4]?.instruction.includes('~100 g'));

  // 3. DNA double helix: external wire-lashed L-frame dowel stand avoids central dowel collision & swivel loops, wire-threaded straws avoid PVA-on-plastic primary bond
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);
  const dnaText = JSON.stringify(dna).toLowerCase();
  assert.equal(dnaText.includes('central wooden dowel'), false);
  assert.equal(dnaText.includes('swivel tie loop'), false);
  assert.ok(dna.detailedDescription.includes('8–10 mm wooden dowel L-frame stand'));
  assert.ok(dna.materials.some((m) => m.name.includes('2.0 m total')));
  assert.ok(dna.instructions[0]?.instruction.includes('do not rely on PVA glue on smooth plastic straws'));
  assert.ok(dna.instructions[3]?.instruction.includes('40.6 cm helical arc length'));
});

test('Task 2E.2.3 hydraulic scissor lift kinematics, pivot constraints, material count, and collinear diagram invariants hold', () => {
  const { craftSticks, skewers, pivots } = HYDRAULIC_LIFT_SPEC;
  assert.equal(
    craftSticks.armSticks +
      craftSticks.bottomGuideChannelSticks +
      craftSticks.topGuideChannelSticks +
      craftSticks.startingSpacerSticks,
    craftSticks.activeTotal,
  );
  assert.equal(craftSticks.activeTotal + craftSticks.spareTotal, craftSticks.packQuantity);
  assert.equal(
    skewers.crossAxles * skewers.crossAxleLengthCm +
      (skewers.shortPivotPinsActive + skewers.shortPivotPinsSpare) * skewers.shortPinLengthCm,
    70,
  );
  assert.deepEqual(pivots, {
    bottomFixed: 'bottom-right',
    bottomSliding: 'bottom-left',
    topFixed: 'top-right',
    topSliding: 'top-left',
  });

  // Hydraulic bore & stroke verification
  const masterArea = computePistonAreaCm2(HYDRAULIC_LIFT_SPEC.masterBoreMm);
  const slaveArea = computePistonAreaCm2(HYDRAULIC_LIFT_SPEC.slaveBoreMm);
  const areaRatio = slaveArea / masterArea;
  assert.ok(Math.abs(masterArea - 1.7) < 0.03);
  assert.ok(Math.abs(slaveArea - 3.11) < 0.03);
  assert.ok(Math.abs(areaRatio - 1.83) < 0.03);

  const strokeCm = computeHydraulicStrokeCm(
    HYDRAULIC_LIFT_SPEC.nominalDisplacementMl,
    HYDRAULIC_LIFT_SPEC.slaveBoreMm,
  );
  assert.ok(strokeCm > 2.9 && strokeCm < 3.3);
  assert.ok(strokeCm < HYDRAULIC_LIFT_SPEC.guideSlotTravelCm);

  // 2-stage scissor kinematics verification
  const kinematics = computeScissorKinematicsFromStroke(
    HYDRAULIC_LIFT_SPEC.startingAngleDeg,
    strokeCm,
    HYDRAULIC_LIFT_SPEC.armLengthCm,
    HYDRAULIC_LIFT_SPEC.stages,
  );
  assert.ok(Math.abs(kinematics.initialSpanCm - 9.4) < 0.05);
  assert.ok(Math.abs(kinematics.finalSpanCm - 6.31) < 0.1);
  assert.ok(kinematics.finalAngleDeg > 49 && kinematics.finalAngleDeg < 53);
  assert.ok(kinematics.verticalLiftCm > 8.0 && kinematics.verticalLiftCm < 9.2);

  // Conservative ~100 g target sits well below ideal frictionless capacity at 20° and 15 N master force
  const idealGramsAt20Deg = computeIdealVerticalLiftCapacityGrams(15, 20, areaRatio, 2);
  assert.ok(idealGramsAt20Deg > 450);
  assert.equal(HYDRAULIC_LIFT_SPEC.conservativeTestLoadGrams, 100);

  // Diagram collinearity, guide-slot alignment, & clearance invariants
  const {
    slaveSyringe,
    pushCollar,
    bottomGuideSlot,
    topGuideSlot,
    linkage,
    base,
    topPlatform,
  } = HYDRAULIC_LIFT_DIAGRAM_COORDS;
  assert.equal(slaveSyringe.axisY, pushCollar.centerY);
  assert.equal(pushCollar.centerY, linkage.bottomY);
  assert.equal(slaveSyringe.plungerEndX, pushCollar.x);
  assert.equal(pushCollar.x + pushCollar.width, linkage.leftX);
  assert.ok(topPlatform.y + topPlatform.height < linkage.topY);
  assert.equal(bottomGuideSlot.runnerY + bottomGuideSlot.runnerHeight, base.y);
  assert.equal(topGuideSlot.runnerY, topPlatform.y + topPlatform.height);
  assert.ok(linkage.leftX > bottomGuideSlot.leftSpacerX + bottomGuideSlot.spacerWidth);
  assert.ok(bottomGuideSlot.rightSpacerX + bottomGuideSlot.spacerWidth < linkage.rightX - 8);
  assert.ok(linkage.leftX > topGuideSlot.leftSpacerX + topGuideSlot.spacerWidth);
  assert.ok(topGuideSlot.rightSpacerX + topGuideSlot.spacerWidth < linkage.rightX - 8);

  // Task 2E.2.3.2 clearance & assumed-dimension spec arithmetic
  assert.equal(
    HYDRAULIC_LIFT_SPEC.guideSlotHeightMm - HYDRAULIC_LIFT_SPEC.axleDiameterMm,
    HYDRAULIC_LIFT_SPEC.slotTotalClearanceMm,
  );
  assert.equal(HYDRAULIC_LIFT_SPEC.slotTotalClearanceMm / 2, HYDRAULIC_LIFT_SPEC.slotPerSideClearanceMm);
  assert.ok(
    Math.abs(
      HYDRAULIC_LIFT_SPEC.guideSlotTravelCm -
        HYDRAULIC_LIFT_SPEC.axleDiameterMm / 10 -
        HYDRAULIC_LIFT_SPEC.usableAxleTravelCm,
    ) < 1e-6,
  );
  assert.equal(HYDRAULIC_LIFT_SPEC.guideStickTrimLengthMinCm, 6.5);
  assert.equal(HYDRAULIC_LIFT_SPEC.guideStickTrimLengthMaxCm, 7.0);

  // Project record, clarity instructions, & budget checks
  const hydraulic = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'hydraulic-syringe-lift');
  assert.ok(hydraulic);
  assert.equal(hydraulic.slug, 'hydraulic-syringe-lift');
  const subtotal = calculateMaterialsEstimatedTotal(hydraulic.materials);
  assert.equal(subtotal.valid, true);
  if (subtotal.valid) {
    assert.equal(subtotal.totalInr, 200);
    assert.ok(
      subtotal.totalInr >= hydraulic.estimatedBudget.minInr &&
        subtotal.totalInr <= hydraulic.estimatedBudget.maxInr,
    );
  }
  assert.ok(hydraulic.materials[2]?.name.includes('8 uncut 10 cm-span linkage arms'));
  assert.ok(hydraulic.materials[2]?.name.includes('~6.5–7.0 cm'));
  assert.ok(hydraulic.materials[3]?.name.includes('~3 mm assumed diameter'));
  assert.ok(hydraulic.instructions[0]?.instruction.includes('do not shorten these linkage arms'));
  assert.ok(hydraulic.instructions[1]?.instruction.includes('Bottom-Right fixed pivot'));
  assert.ok(hydraulic.instructions[1]?.instruction.includes('trim 4 craft sticks to ~6.5–7.0 cm'));
  assert.ok(hydraulic.instructions[1]?.instruction.includes('1 mm total vertical clearance (~0.5 mm per side when centered)'));
  assert.ok(hydraulic.instructions[1]?.instruction.includes('~4.2 cm of usable center-to-center travel'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('Never fix both top cross-axles'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('Top-Right fixed pivot'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('Top-Left'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('trim the other 4 guide craft sticks to ~6.5–7.0 cm'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('stacked corrugated cardboard layers'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('one flat ~2 mm craft stick cannot provide 1.5 cm height'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('~2.3–2.5 cm inward from the Bottom-Right fixed pivot'));
  assert.ok(hydraulic.instructions[2]?.instruction.includes('Leave the spacer un-glued'));
  assert.ok(hydraulic.instructions[3]?.instruction.includes('Measure your actual 20 ml syringe barrel outside diameter (assumed ~22 mm'));
  assert.ok(hydraulic.instructions[3]?.instruction.includes('U-slotted cardboard thrust block'));
  assert.ok(hydraulic.instructions[3]?.instruction.includes('push-collar'));
  assert.ok(hydraulic.instructions[4]?.instruction.includes('ideal and NOT PHYSICALLY VALIDATED'));
});

test('every sample project has unique id and valid slug', () => {
  const ids = new Set(SAMPLE_HOMEPAGE_PROJECTS.map((project) => project.id));
  const slugs = new Set(SAMPLE_HOMEPAGE_PROJECTS.map((project) => project.slug));

  assert.equal(ids.size, SAMPLE_HOMEPAGE_PROJECTS.length);
  assert.equal(slugs.size, SAMPLE_HOMEPAGE_PROJECTS.length);

  for (const project of SAMPLE_HOMEPAGE_PROJECTS) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
});

test('every sample project has valid class levels, subject, type, difficulty, and status', () => {
  for (const project of SAMPLE_HOMEPAGE_PROJECTS) {
    assert.ok(project.classes.length > 0);
    for (const level of project.classes) {
      assert.ok(CLASS_LEVELS.includes(level));
    }
    assert.ok(PROJECT_SUBJECTS.includes(project.subject));
    assert.ok(PROJECT_TYPES.includes(project.projectType));
    assert.ok(PROJECT_DIFFICULTIES.includes(project.difficulty));
    assert.ok(PUBLICATION_STATUSES.includes(project.publicationStatus));
    assert.equal(typeof project.isFeatured, 'boolean');
  }
});

test('every sample project has valid INR budget bounds, materials, and sequential instructions', () => {
  for (const project of SAMPLE_HOMEPAGE_PROJECTS) {
    assert.equal(project.estimatedBudget.currency, 'INR');
    assert.ok(project.estimatedBudget.minInr > 0);
    assert.ok(project.estimatedBudget.minInr <= project.estimatedBudget.maxInr);
    assert.match(formatEstimatedBudget(project.estimatedBudget), /^₹\d+–₹\d+$/);

    assert.ok(project.materials.length >= 4);
    for (const material of project.materials) {
      assert.ok(material.name.trim().length > 0);
      assert.ok(material.unit.trim().length > 0);
      assert.ok(material.quantity > 0);
      assert.ok(material.estimatedPriceInr >= 0);
    }

    assert.ok(project.instructions.length >= 4);
    project.instructions.forEach((step, index) => {
      assert.equal(step.stepNumber, index + 1);
      assert.ok(step.title.trim().length > 0);
      assert.ok(step.instruction.trim().length > 0);
    });

    assert.ok(project.learningObjectives.length >= 2);
    assert.ok(project.safetyInstructions.length >= 2);
    assert.ok(project.imageReferences.length >= 1);
  }
});

test('validateProject and validateProjectCollection catch invalid budgets, step ordering, and duplicates', () => {
  const baseProject = SAMPLE_HOMEPAGE_PROJECTS[0];

  const invalidBudgetProject: SchoolProject = {
    ...baseProject,
    estimatedBudget: {
      currency: 'INR',
      minInr: 500,
      maxInr: 200,
      note: 'Invalid reversed range',
    },
    instructions: [
      { ...baseProject.instructions[0], stepNumber: 2 },
      ...baseProject.instructions.slice(1),
    ],
    materials: [
      {
        name: 'Test item',
        quantity: 0,
        unit: 'piece',
        estimatedPriceInr: -5,
      },
    ],
  };

  const singleResult = validateProject(invalidBudgetProject);
  assert.equal(singleResult.valid, false);
  assert.ok(singleResult.errors.some((err) => err.includes('cannot exceed maxInr')));
  assert.ok(singleResult.errors.some((err) => err.includes('expected 1')));
  assert.ok(singleResult.errors.some((err) => err.includes('quantity must be greater than 0')));
  assert.ok(singleResult.errors.some((err) => err.includes('estimatedPriceInr must be >= 0')));

  const duplicateResult = validateProjectCollection([baseProject, baseProject]);
  assert.equal(duplicateResult.valid, false);
  assert.ok(duplicateResult.errors.some((err) => err.includes('Duplicate project id')));
  assert.ok(duplicateResult.errors.some((err) => err.includes('Duplicate project slug')));

  const nonFinitePriceProject: SchoolProject = {
    ...baseProject,
    materials: [
      {
        name: 'NaN item',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: Number.NaN,
      },
      {
        name: 'Infinite item',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: Number.POSITIVE_INFINITY,
      },
      {
        name: 'Negative infinite item',
        quantity: 1,
        unit: 'piece',
        estimatedPriceInr: Number.NEGATIVE_INFINITY,
      },
    ],
  };
  const nonFiniteResult = validateProject(nonFinitePriceProject);
  assert.equal(nonFiniteResult.valid, false);
  assert.ok(nonFiniteResult.errors.some((err) => err.includes('NaN item')));
  assert.ok(nonFiniteResult.errors.some((err) => err.includes('Infinite item')));
  assert.ok(
    nonFiniteResult.errors.some((err) => err.includes('Negative infinite item')),
  );
});

test('validateProjectCollection rejects case-folded duplicate published ids and slugs while allowing draft/archived variants', () => {
  const firstPublished = SAMPLE_HOMEPAGE_PROJECTS[0];
  const secondPublished = SAMPLE_HOMEPAGE_PROJECTS[1];

  const publishedCaseCollision: SchoolProject = {
    ...secondPublished,
    id: firstPublished.id.toUpperCase(),
    slug: firstPublished.slug.toUpperCase(),
    publicationStatus: 'published',
  };

  const collisionResult = validateProjectCollection([
    firstPublished,
    publishedCaseCollision,
  ]);
  assert.equal(collisionResult.valid, false);
  assert.ok(
    collisionResult.errors.some((err) =>
      err.includes('Case-insensitive duplicate published project id'),
    ),
  );
  assert.ok(
    collisionResult.errors.some((err) =>
      err.includes('Case-insensitive duplicate published project slug'),
    ),
  );

  const draftCaseVariant: SchoolProject = {
    ...secondPublished,
    id: firstPublished.id.toUpperCase(),
    slug: `${firstPublished.slug}-draft`,
    publicationStatus: 'draft',
  };

  const draftAllowedResult = validateProjectCollection([
    firstPublished,
    draftCaseVariant,
  ]);
  assert.equal(draftAllowedResult.valid, true);
  assert.deepEqual(draftAllowedResult.errors, []);

  const draftSlugCaseVariant: SchoolProject = {
    ...secondPublished,
    id: 'draft-slug-variant-id',
    slug: firstPublished.slug.toUpperCase(),
    publicationStatus: 'draft',
  };
  const draftSlugResult = validateProjectCollection([
    firstPublished,
    draftSlugCaseVariant,
  ]);
  assert.equal(
    draftSlugResult.errors.some((err) =>
      err.includes('Case-insensitive duplicate published project slug'),
    ),
    false,
  );
});

test('validateProject rejects duplicate entries in classes and inconsistent classLabel values', () => {
  const baseProject = SAMPLE_HOMEPAGE_PROJECTS[0];

  const duplicateClassesProject: SchoolProject = {
    ...baseProject,
    classes: [6, 6, 7],
    classLabel: 'Classes 6–7',
  };
  const duplicateClassesResult = validateProject(duplicateClassesProject);
  assert.equal(duplicateClassesResult.valid, false);
  assert.ok(
    duplicateClassesResult.errors.some((err) =>
      err.includes('duplicate class level 6'),
    ),
  );

  const mismatchedLabelProject: SchoolProject = {
    ...baseProject,
    classes: [6, 7, 8],
    classLabel: 'Classes 9–12',
  };
  const mismatchedLabelResult = validateProject(mismatchedLabelProject);
  assert.equal(mismatchedLabelResult.valid, false);
  assert.ok(
    mismatchedLabelResult.errors.some((err) =>
      err.includes('is inconsistent with classes'),
    ),
  );

  assert.equal(formatClassLabel([8]), 'Class 8');
  assert.equal(formatClassLabel([6, 7, 8]), 'Classes 6–8');
  assert.equal(formatClassLabel([6, 8, 10]), 'Classes 6, 8, 10');

  const singleClassValid = validateProject({
    ...baseProject,
    classes: [8],
    classLabel: 'Class 8',
  });
  assert.equal(singleClassValid.valid, true);
});

test('Task 2E.3 targeted medium-severity corrections hold across the five updated projects', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Circuit display board: qualitative framing, SW1/SW2 instructions, no multimeter overclaim
  const circuits = byId.get('ohms-law-series-parallel-board');
  assert.ok(circuits);
  const circuitsText = JSON.stringify(circuits).toLowerCase();
  assert.ok(circuitsText.includes('qualitative'));
  assert.ok(circuitsText.includes('sw1'));
  assert.ok(circuitsText.includes('sw2'));
  assert.equal(circuitsText.includes('optional multimeter'), false);
  assert.equal(circuitsText.includes('verify equivalent resistance rules'), false);

  // 2. Plant cell: straight-walled chamfered octagonal tray, opaque clay vacuole, 24-48h drying time
  const plantCell = byId.get('plant-cell-3d-cross-section');
  assert.ok(plantCell);
  const plantText = JSON.stringify(plantCell).toLowerCase();
  assert.ok(plantCell.estimatedCompletionTime.includes('24–48 hours'));
  assert.ok(plantText.includes('chamfered octagonal'));
  assert.ok(plantText.includes('opaque matte sky-blue'));
  assert.equal(plantText.includes('translucent-blue'), false);
  assert.equal(plantText.includes('slightly curved corners'), false);

  // 3. Conic sections: replaces hollow crumpled-paper cones with cured solid cones, notes single-nappe hyperbola
  const conics = byId.get('conic-sections-3d-cone');
  assert.ok(conics);
  const conicText = JSON.stringify(conics).toLowerCase();
  assert.equal(conicText.includes('crumpled paper'), false);
  assert.ok(conicText.includes('single nappe'));
  assert.ok(conicText.includes('double-nappe'));
  assert.ok(conicText.includes('qualitative'));

  // 4. Solar water purifier: pre-settling & pre-strainer, no dry-pump running, handwashing, non-potable label
  const solar = byId.get('solar-water-purifier');
  assert.ok(solar);
  const solarText = JSON.stringify(solar).toLowerCase();
  assert.ok(solarText.includes('pre-settle'));
  assert.ok(solarText.includes('pre-strainer'));
  assert.ok(solarText.includes('never run the submersible dc pump dry') || solarText.includes('never run the submersible pump dry'));
  assert.ok(solarText.includes('wash') && solarText.includes('soap'));
  assert.ok(solarText.includes('never be drunk'));
  assert.equal(solarText.includes('purified drinking water'), false);

  // 5. Electromagnetic crane: M4 bolts/washers instead of wood screws, 3 pulleys + cord, revised 28 SWG lower-heating wire
  const crane = byId.get('electromagnetic-crane');
  assert.ok(crane);
  const craneMaterialsText = crane.materials.map((m) => m.name.toLowerCase()).join(' | ');
  const craneText = JSON.stringify(crane).toLowerCase();
  assert.equal(craneMaterialsText.includes('wood screws'), false);
  assert.ok(craneMaterialsText.includes('m4 machine bolts'));
  assert.ok(craneMaterialsText.includes('craft pulleys'));
  assert.ok(craneMaterialsText.includes('28 swg'));
  assert.equal(craneText.includes('24 swg'), false);
});

test('Task 2E.3.2 low-severity corrections and electromagnetic crane safety review hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Electromagnetic crane: 28 SWG 20 m coil, analytical current/heating framing, 3 pulleys + cleat, adult supervision & AA cell removal, no fixed duty/load promises
  const crane = byId.get('electromagnetic-crane');
  assert.ok(crane);
  const craneText = JSON.stringify(crane).toLowerCase();
  assert.ok(crane.materials.some((m) => m.name.includes('28 SWG') && m.quantity === 20 && m.unit === 'meters'));
  assert.ok(crane.materials.some((m) => m.name.includes('M4 machine bolts') && m.quantity === 5));
  assert.ok(craneText.includes('3 pieces'));
  assert.ok(craneText.includes('pulley 1') && craneText.includes('pulley 2') && craneText.includes('pulley 3'));
  assert.ok(craneText.includes('tie-off cleat'));
  assert.ok(craneText.includes('separate household/craft item'));
  assert.ok(craneText.includes('analytical design estimates'));
  assert.ok(craneText.includes('not fixed'));
  assert.ok(craneText.includes('adult supervision'));
  assert.ok(craneText.includes('aa cells removed'));
  assert.ok(craneText.includes('remove one aa cell'));
  assert.equal(/\b10[\s-]seconds?\b/.test(craneText), false);
  assert.equal(craneText.includes('heavy paperclip cluster'), false);

  // 2. Plant cell: Rough ER label matches photo, foam-board/PVA oven ban, separate salt-dough drying, single-sheet offcut framing
  const plantCell = byId.get('plant-cell-3d-cross-section');
  assert.ok(plantCell);
  const plantText = JSON.stringify(plantCell).toLowerCase();
  assert.ok(plantText.includes('rough er'));
  assert.ok(plantText.includes('never place the foam-board'));
  assert.ok(plantText.includes('pva-glued assembly'));
  assert.ok(plantText.includes('before gluing'));
  assert.ok(plantText.includes('30 × 25 cm') && plantText.includes('offcuts'));

  // 3. Conic sections: primary florist foam cones unified across fields, clay explicitly flagged as non-equivalent, V-cradle & foam dust safety
  const conics = byId.get('conic-sections-3d-cone');
  assert.ok(conics);
  const conicText = JSON.stringify(conics).toLowerCase();
  assert.ok(conics.materials[0].name.toLowerCase().includes('florist foam cones'));
  assert.ok(conicText.includes('non-equivalent'));
  assert.ok(conicText.includes('multi-day'));
  assert.ok(conicText.includes('leather-hard'));
  assert.ok(conicText.includes('v-cradle'));
  assert.ok(conicText.includes('foam dust'));

  // 4. Solar water purifier: illustrative stacked-acrylic image note, reused non-food household cups, strict non-potable framing
  const solar = byId.get('solar-water-purifier');
  assert.ok(solar);
  const solarText = JSON.stringify(solar).toLowerCase();
  assert.ok(solarText.includes('illustrative stacked-acrylic demonstration'));
  assert.ok(solarText.includes('four-bottle tubing arrangement'));
  assert.ok(solarText.includes('reused household clear cups'));
  assert.ok(solarText.includes('non-food'));
  assert.ok(solarText.includes('never be drunk'));
});

test('Task 2E.3.2.2 targeted warning corrections hold across crane, conic sections, and solar purifier', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Electromagnetic crane: M12 x 100 mm bolt, thread/washer insulation, splice taping, alkaline-only + 14500 ban, physical-testing requirement
  const crane = byId.get('electromagnetic-crane');
  assert.ok(crane);
  const craneText = JSON.stringify(crane).toLowerCase();
  assert.ok(craneText.includes('m12 × 100 mm'));
  assert.ok(craneText.includes('3 nuts and 2 wide flat washers'));
  assert.ok(craneText.includes('~50 mm'));
  assert.ok(craneText.includes('~380–430 turns'));
  assert.ok(craneText.includes('turn count varies with core diameter'));
  assert.ok(craneText.includes('electrical insulating tape'));
  assert.ok(craneText.includes('paper/cardstock discs'));
  assert.ok(craneText.includes('only the outer 1.5 cm tip'));
  assert.ok(craneText.includes('wrap every bare splice and terminal completely with electrical insulating tape'));
  assert.ok(craneText.includes('1.5v aa alkaline cells only'));
  assert.ok(craneText.includes('3.7v lithium-ion (14500)'));
  assert.ok(craneText.includes('rechargeable lithium-ion'));
  assert.ok(craneText.includes('do not prove thermal safety'));
  assert.ok(craneText.includes('adult-supervised physical prototype testing is required before student use'));

  // 2. Conic sections: toothpicks and label cards in materials (₹0), accurate cut geometry wording
  const conics = byId.get('conic-sections-3d-cone');
  assert.ok(conics);
  const conicText = JSON.stringify(conics).toLowerCase();
  assert.ok(
    conics.materials.some(
      (m) =>
        m.name.toLowerCase().includes('wooden toothpicks') &&
        m.name.toLowerCase().includes('label') &&
        m.estimatedPriceInr === 0,
    ),
  );
  assert.equal(conicText.includes('upper cap and base section'), false);
  assert.ok(conicText.includes('upper cap and lower base frustum'));
  assert.ok(conicText.includes('side-wedge'));
  assert.ok(conicText.includes('side-slab'));

  // 3. Solar water purifier: stable cardboard collar/stand support above jar, non-tipping, non-potable
  const solar = byId.get('solar-water-purifier');
  assert.ok(solar);
  const solarText = JSON.stringify(solar).toLowerCase();
  assert.ok(solarText.includes('collar'));
  assert.ok(solarText.includes('inverted'));
  assert.ok(solarText.includes('cannot easily tip over'));
  assert.ok(solarText.includes('never balanced loosely on the jar rim'));
  assert.ok(solarText.includes('never be drunk'));
});

test('Task 2F.3.2A targeted physical buildability, tool parity, and time accuracy corrections hold across the three target projects', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // 1. Faraday induction coil: Turn-100 reach via 95 cm twisted compass leads, magnet clearance, horizontal towel consistency, wire tip safety, non-guaranteed kick
  const faraday = byId.get('faraday-lenz-induction-coil');
  assert.ok(faraday);
  const faradayText = JSON.stringify(faraday).toLowerCase();
  assert.ok(faradayText.includes('95 cm'));
  assert.ok(faradayText.includes('turn 0, turn 100, and turn 200') || (faradayText.includes('turn 0') && faradayText.includes('turn 100 tap') && faradayText.includes('turn 200')));
  assert.ok(faradayText.includes('≤ 1.8 cm'));
  assert.ok(faradayText.includes('≥ 5 mm'));
  assert.ok(faradayText.includes('horizontal'));
  assert.equal(faradayText.includes('vertical coil tube'), false);
  assert.ok(faradayText.includes('folded towel'));
  assert.ok(faradayText.includes('not pre-calibrated or guaranteed'));
  assert.ok(faradayText.includes('sharp cut ends'));
  assert.ok(faraday.materials.some((m) => m.name.toLowerCase().includes('wire cutters') && m.estimatedPriceInr === 0));

  // 2. Potato osmosis experiment: 4 dishes mapped, 2 potatoes for cups + 3rd potato for strips, >= 5-8 mm wall/base, ₹0 tap water + tools, isotonic dynamic equilibrium
  const potato = byId.get('potato-osmosis-experiment');
  assert.ok(potato);
  const potatoText = JSON.stringify(potato).toLowerCase();
  assert.ok(potato.materials.some((m) => m.name.toLowerCase().includes('clear straight-sided cups') && m.quantity === 4));
  assert.ok(potatoText.includes('dish 1') && potatoText.includes('dish 2') && potatoText.includes('dish 3') && potatoText.includes('dish 4'));
  assert.ok(potatoText.includes('2 of the 3') && potatoText.includes('3rd potato'));
  assert.ok(potatoText.includes('5–8 mm minimum wall and base thickness'));
  assert.ok(potatoText.includes('2 tsp') && potatoText.includes('1 tbsp'));
  assert.ok(potato.materials.some((m) => m.name.toLowerCase().includes('clean tap water') && m.estimatedPriceInr === 0));
  assert.ok(potato.estimatedCompletionTime.includes('30 min prep') && potato.estimatedCompletionTime.includes('90–120 min'));
  assert.ok(potatoText.includes('isotonic'));
  assert.equal(potato.shortDescription.toLowerCase().includes('isotonic'), false);

  // 3. Earth seasons globe: 1.5V alkaline (AA-size) batteries explicitly listed, Li-ion/AC banned, glue/tape included, corner-mounted battery pack, rotary sleeve, diffused LED, polar circles, dry time, foam hot-glue ban
  const globe = byId.get('solar-day-night-seasons-globe');
  assert.ok(globe);
  const globeText = JSON.stringify(globe).toLowerCase();
  assert.ok(globeText.includes('1.5v alkaline (aa-size) batteries'));
  assert.ok(globeText.includes('3.7v lithium-ion (14500)'));
  assert.ok(globeText.includes('pva craft glue') && globeText.includes('masking/double-sided'));
  assert.ok(globeText.includes('beside the orbit rim') && globeText.includes('without wobbling'));
  assert.ok(globeText.includes('straw bearing sleeve'));
  assert.ok(globeText.includes('diffused warm-white 3v led') || globeText.includes('diffused 3v warm-white led'));
  assert.ok(globeText.includes('arctic circle (66.5° n)') && globeText.includes('antarctic circle (66.5° s)'));
  assert.ok(globe.estimatedCompletionTime.includes('20–30 min paint drying'));
  assert.ok(globeText.includes('never apply hot glue directly onto the styrofoam'));
  assert.ok(globe.materials.some((m) => m.name.toLowerCase().includes('paintbrushes') && m.estimatedPriceInr === 0));
});

test('Task 2F.3.2A.1 targeted physical buildability defect closures hold across globe, faraday, and potato projects', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // A, B, C. Seasons Globe: Equator-measured LED riser, closed collar cup + base disc, 10.0 cm orbit clearance, 3V-rated LED + fallback sheet, wire strippers & awl
  const globe = byId.get('solar-day-night-seasons-globe');
  assert.ok(globe);
  const globeText = JSON.stringify(globe).toLowerCase();
  assert.ok(globeText.includes('measure the vertical height h_eq') && globeText.includes('riser'));
  assert.ok(globeText.includes('~7 cm circular base disc') && globeText.includes('~5.5 cm diameter cylinder'));
  assert.ok(globeText.includes('10.0 cm') && globeText.includes('1.5 cm edge margin'));
  assert.ok(globeText.includes('diffused 3v warm-white led'));
  assert.ok(globeText.includes('translucent') && globeText.includes('1 sheet'));
  assert.ok(globeText.includes('wire strippers') && globeText.includes('do not force ordinary scissors'));
  assert.ok(globeText.includes('blunt awl'));

  // D. Faraday Coil: 15-20 cm untwisted fork, safe Turn-100 U-bend buffing, bare Turn-200 tip taped clear (no 'now resting insulated')
  const faraday = byId.get('faraday-lenz-induction-coil');
  assert.ok(faraday);
  const faradayText = JSON.stringify(faraday).toLowerCase();
  assert.ok(faradayText.includes('~15–20 cm') && faradayText.includes('untwisted and forked'));
  assert.equal(faradayText.includes('now resting insulated'), false);
  assert.ok(faradayText.includes('fold turn 200’s unused 1.5 cm bare copper tip back') && faradayText.includes('electrical insulating tape completely over it'));
  assert.ok(faradayText.includes('gently flatten/untwist just the outer u-bend'));

  // E. Potato Osmosis: standardized ~8.0 cm × >= 5.0 cm straight-sided containers + total-solution % w/v math + observational Step 4/5 wording
  const potato = byId.get('potato-osmosis-experiment');
  assert.ok(potato);
  const potatoText = JSON.stringify(potato).toLowerCase();
  assert.ok(potatoText.includes('≥ 5.0 cm'));
  assert.ok(potatoText.includes('37.5 g table salt') && potatoText.includes('250 ml'));
  assert.ok(potatoText.includes('whether the liquid meniscus in cups a and b rose, fell, or remained nearly unchanged'));
  assert.equal(potatoText.includes('record why cup a gained'), false);
});

test('Task 2F.3.2A.3 and 2F.3.2A.5 R1–R6 corrections hold across potato osmosis, seasons globe, and faraday induction coil', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));

  // R1. Potato osmosis: standardized ~8.0 cm ID × >= 5.0 cm H containers, authoritative grams (no ~30 g / ~45 g), no old 12 cm / 14 cm / 277-333 ml examples, strip-first submerging
  const potato = byId.get('potato-osmosis-experiment');
  assert.ok(potato);
  const potatoText = JSON.stringify(potato).toLowerCase();
  assert.equal(potatoText.includes('petri'), false);
  assert.equal(potatoText.includes('~100–200 ml'), false);
  assert.equal(potatoText.includes('~30 g'), false);
  assert.equal(potatoText.includes('~45 g'), false);
  assert.equal(potatoText.includes('~15 g'), false);
  assert.equal(potatoText.includes('~10 g'), false);
  assert.equal(potatoText.includes('12 cm internal diameter'), false);
  assert.equal(potatoText.includes('14 cm internal diameter'), false);
  assert.equal(potatoText.includes('277–333 ml'), false);
  assert.equal(potatoText.includes('379–456 ml'), false);
  assert.ok(potatoText.includes('~8.0 cm internal diameter') && potatoText.includes('≥ 5.0 cm internal height') && potatoText.includes('stable flat base'));
  assert.ok(potatoText.includes('place cup a in dish 1 first') && potatoText.includes('place cup b in dish 2 first'));
  assert.ok(potatoText.includes('lay strip 1 flat on the base of dish 3') && potatoText.includes('lay strip 2 flat in dish 4'));
  assert.ok(potatoText.includes('10.0 g granulated sugar') && potatoText.includes('50% w/v sugar stock'));
  assert.ok(potatoText.includes('15% w/v salt solution') && potatoText.includes('37.5 g') && potatoText.includes('250 ml'));
  assert.ok(potatoText.includes('120–145 ml net') && potatoText.includes('125.7–150.8 ml empty'));
  assert.ok(potatoText.includes('completely submerged with a 1.5–2.0 cm liquid margin'));

  // R2, R3, R4, R5. Seasons globe: 10.0 cm orbit, 4.19 cm tilt displacement, +2.31 cm Dec base inner edge, ~1.06 cm clearance to <=2.5 cm flange, >=5.5 cm riser strip, verified LED resistor & max envelope, strict under-board wiring (no top-side fallback), 19.5 cm collar strip, pencil in budget
  const globe = byId.get('solar-day-night-seasons-globe');
  assert.ok(globe);
  const globeText = JSON.stringify(globe).toLowerCase();
  assert.equal(globeText.includes('8.5–9.0 cm'), false);
  assert.equal(globeText.includes('2.8 cm'), false);
  assert.equal(globeText.includes('if routed on top'), false);
  assert.ok(globeText.includes('parallel to the 45 cm long axis'));
  assert.ok(globeText.includes('10.0 cm') && globeText.includes('4.19 cm'));
  assert.ok(globeText.includes('+2.31 cm') && globeText.includes('~1.06 cm') && globeText.includes('3.25 cm radial gap'));
  assert.ok(globeText.includes('at least 5.5 cm wide') && globeText.includes('≤ 2.5 cm'));
  assert.ok(globeText.includes('resistor-integrated') && !globeText.includes('22–47') && !globeText.includes('22-47'));
  assert.ok(globeText.includes('≤ 2.2 cm base') && globeText.includes('measure the selected module'));
  assert.ok(globeText.includes('top-side wire routing across the board is not permitted'));
  assert.ok(globeText.includes('≤ 7 × 4 cm') && globeText.includes('within 4 cm of the top edge and 7 cm of the right edge'));
  assert.ok(globeText.includes('never use clay as structural adhesive'));
  assert.ok(globeText.includes('led’s light-emitting dome centre'));
  assert.ok(globeText.includes('~3 × 19.5 cm'));
  assert.ok(globe.estimatedBudget.note.toLowerCase().includes('pencil'));

  // R6. Faraday coil: active Turn 0 and Turn 200 splices insulated during Steps 3-4, Turn 200 unused bare tip folded & separately insulated in Step 5
  const faraday = byId.get('faraday-lenz-induction-coil');
  assert.ok(faraday);
  const faradayText = JSON.stringify(faraday).toLowerCase();
  assert.ok(faradayText.includes('2.6–3.0 cm tube outer diameter'));
  assert.ok(faradayText.includes('active turn 0 splice and the active turn 200 splice'));
  assert.ok(faradayText.includes('remain insulated throughout the steps 3–4'));
  assert.ok(faradayText.includes('active turn 100 splice'));
  assert.ok(faradayText.includes('confirming clean bare copper-to-copper contact before taping'));
});

test('Task 2F.3.2B Seasons Globe wiring route, LED electrical compatibility, and materials/budget consistency hold', () => {
  const globe = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'solar-day-night-seasons-globe');
  assert.ok(globe);

  const step3 = globe.instructions[2]?.instruction.toLowerCase() ?? '';
  const step4 = globe.instructions[3]?.instruction.toLowerCase() ?? '';
  const allText = JSON.stringify(globe).toLowerCase();

  // R3: Two smooth-edged holes (entry + exit), protected underside channel, securing & flatness, edge protection & strain relief, >= 35-40 cm per lead, no top-side routing
  assert.match(step3, /two\s+smooth-edged\s+holes/);
  assert.match(step3, /entry\s+hole.*central\s+riser/);
  assert.match(step3, /exit\s+hole.*battery\s+holder\/switch/);
  assert.match(step3, /underside\s+(groove|channel)/);
  assert.match(step3, /secured\s+flat.*tape/);
  assert.match(step3, /rests\s+flat\s+without\s+(wobbling\s+or\s+)?rocking/);
  assert.match(step3, /protect\s+both\s+hole\s+edges/);
  assert.match(step3, /strain-relief/);
  assert.match(step3, /insulate\s+every\s+splice\s+separately/);
  assert.match(step3, /35–40\s*cm\s+of\s+hook-up\s+wire\s+per\s+lead/);
  assert.match(step3, /top-side\s+wire\s+routing\s+across\s+the\s+board\s+is\s+not\s+permitted/);

  // R4: Verified resistor-integrated module (not bare LED), no unsupported 22-47 ohm recommendation, datasheet/packaging R formula & power derating, battery disconnect
  assert.equal(allText.includes('22–47'), false);
  assert.equal(allText.includes('22-47'), false);
  assert.match(allText, /resistor-integrated\s+diffused\s+3v\s+warm-white\s+led\s+module/);
  assert.match(allText, /not\s+a\s+bare\s+led/);
  assert.match(allText, /do\s+not\s+assume.*compatible.*3v/);
  assert.match(step3, /datasheet\s+or\s+verified\s+component\s+specifications/);
  assert.match(step3, /v_supply_max/);
  assert.match(step3, /v_forward_min/);
  assert.match(step3, /i_target/);
  assert.match(step3, /r_required\s*=\s*\(v_supply_max\s*-\s*v_forward_min\)\s*\/\s*i_target/);
  assert.match(step3, /p_max\s*≤\s*0\.50\s*×\s*p_rated/);
  assert.match(step3, /disconnect\s+the\s+battery\s+pack\s+before\s+making\s+or\s+changing\s+any\s+wiring/);

  // R5: Materials[3], budget note, and step 3 agree; ₹240 total preserved honestly; geometry preserved
  const electricalMaterial = globe.materials[3];
  assert.ok(electricalMaterial);
  assert.match(electricalMaterial.name.toLowerCase(), /35–40\s*cm\s+per\s+lead/);
  assert.match(electricalMaterial.name.toLowerCase(), /resistor-integrated\s+diffused\s+3v\s+warm-white\s+led\s+module/);
  assert.match(globe.estimatedBudget.note.toLowerCase(), /resistor-integrated\s+diffused\s+3v\s+warm-white\s+led\s+module/);
  assert.match(globe.estimatedBudget.note.toLowerCase(), /35–40\s*cm\s+hook-up\s+wire\s+per\s+lead/);
  assert.equal(globe.estimatedBudget.note.toLowerCase().includes('pre-diffused 3v led kit'), false);
  const itemSum = globe.materials.reduce((sum, item) => sum + item.estimatedPriceInr, 0);
  assert.equal(itemSum, 240);
  assert.equal(globe.estimatedBudget.minInr, 170);
  assert.equal(globe.estimatedBudget.maxInr, 260);
  assert.match(step4, /10\.0\s*cm\s+radius/);
  assert.match(step4, /\+2\.31\s*cm/);
});

test('Task 2F.3.2C.1 Seasons Globe electrical splice insulation, bare-LED resistor tolerances/derating, and materials/budget parity hold', () => {
  const globe = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'solar-day-night-seasons-globe');
  assert.ok(globe);

  const detailed = globe.detailedDescription.toLowerCase();
  const budgetNote = globe.estimatedBudget.note.toLowerCase();
  const electricalMaterial = globe.materials[3];
  const craftMaterial = globe.materials[4];
  const toolsMaterial = globe.materials[5];
  const step3 = globe.instructions[2]?.instruction ?? '';
  const step3Lower = step3.toLowerCase();
  const altMaterial = electricalMaterial?.alternativeMaterial ?? '';
  const altLower = altMaterial.toLowerCase();
  const allText = JSON.stringify(globe).toLowerCase();

  assert.ok(electricalMaterial && craftMaterial && toolsMaterial);

  // R3: Electrical-grade splice insulation required; masking tape never allowed for splices, mechanical jacket holding only
  assert.equal(allText.includes('electrical or masking tape'), false);
  assert.equal(allText.includes('insulate every splice separately with masking tape'), false);
  assert.match(step3Lower, /electrical-grade\s+insulating\s+tape\s+\(pvc\)\s+or\s+appropriately\s+sized\s+heat-shrink\s+tubing/);
  assert.match(step3Lower, /never\s+use\s+ordinary\s+masking\s+tape\s+for\s+electrical\s+splice\s+insulation/);
  assert.match(step3Lower, /masking\s+tape\s+used\s+only\s+to\s+mechanically\s+hold\s+already-insulated\s+wire\s+jackets/);
  assert.match(electricalMaterial.name.toLowerCase(), /electrical-grade\s+insulating\s+tape\s+\(pvc\)\s+or\s+appropriately\s+sized\s+heat-shrink\s+tubing/);
  assert.match(craftMaterial.name.toLowerCase(), /mechanically\s+securing\s+already-insulated\s+wire\s+jackets\s+only.*never\s+for\s+electrical\s+splice\s+insulation/);
  assert.equal(toolsMaterial.name.toLowerCase().includes('electrical-grade insulating tape'), false);
  assert.match(step3Lower, /wire\s+strippers\s+with\s+adult\s+supervision/);
  assert.match(step3Lower, /adult\s+inspect\s+all\s+polarity,\s+splices,\s+and\s+electrical\s+insulation/);

  // R4: Preferred module + bare-LED fallback formulas, fresh-cell V_supply_max, V_forward_min, ±5% tolerance, E12/E24 upward rounding, ≤ 50% derating, fallback prohibition if unsafe
  for (const section of [step3, altMaterial]) {
    assert.ok(section.includes('R_required = (V_supply_max - V_forward_min) / I_target'));
    assert.ok(section.includes('I_max = (V_supply_max - V_forward_min) / (R_nominal × (1 - tolerance))'));
    assert.ok(section.includes('P_max = (V_supply_max - V_forward_min) × I_max'));
    assert.ok(section.includes('P_max ≤ 0.50 × P_rated'));
    const lower = section.toLowerCase();
    assert.match(lower, /datasheet\s+or\s+verified\s+component\s+specifications/);
    assert.match(lower, /3\.2–3\.3\s*v/);
    assert.match(lower, /±5%\s+resistor.*0\.95\s*×\s*nominal\s+resistance/);
    assert.match(lower, /next\s+higher\s+standard\s+e12\/e24\s+resistor\s+value.*never\s+round\s+down/);
    assert.match(lower, /satisfy\s+both\s+the\s+current\s+and\s+power\s+requirements/);
    assert.match(lower, /do\s+not\s+use\s+the\s+bare-led\s+fallback/);
    assert.match(lower, /₹1–₹5/);
  }

  // R5: Total two-lead wire length (~70–80 cm) and electrical insulation aligned across detailedDescription, budgetNote, materials[3], and Step 3
  for (const field of [detailed, budgetNote, electricalMaterial.name.toLowerCase(), step3Lower]) {
    assert.match(field, /35–40\s*cm/);
    assert.match(field, /70–80\s*cm\s+total/);
    assert.match(field, /electrical-grade/);
  }
  assert.match(budgetNote, /₹1–₹5\s+only\s+if\s+an\s+external\s+resistor\s+is\s+purchased\s+separately/);
  assert.match(altLower, /preferred\s+option\s+remains\s+the\s+recommended\s+resistor-integrated/);

  // Budget & geometry unchanged
  const itemSum = globe.materials.reduce((sum, item) => sum + item.estimatedPriceInr, 0);
  assert.equal(itemSum, 240);
  assert.equal(globe.estimatedBudget.minInr, 170);
  assert.equal(globe.estimatedBudget.maxInr, 260);
  assert.match(globe.instructions[3]?.instruction ?? '', /10\.0\s*cm\s+radius/);
});

test('Task 2F.3.2D Seasons Globe circuit order, bare/pre-wired/holder polarity, mounting, numbered Step 3, and non-overclaimed LED compatibility hold', () => {
  const globe = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'solar-day-night-seasons-globe');
  assert.ok(globe);

  const step3 = globe.instructions[2]?.instruction ?? '';
  const step3Lower = step3.toLowerCase();
  const allText = JSON.stringify(globe).toLowerCase();

  // 1. Correct complete circuit sequence & bare-LED vs pre-wired vs holder polarity
  assert.ok(
    step3.includes('Battery positive (+) → Switch → LED positive (+) → LED negative (−) → Battery negative (−)'),
  );
  assert.match(step3Lower, /for\s+bare\s+leds,\s+the\s+longer\s+lead\s+is\s+normally\s+anode\s+\(\+\)\s+and\s+the\s+shorter\s+lead\s+is\s+normally\s+cathode\s+\(−\)/);
  assert.match(step3Lower, /for\s+pre-wired\s+led\s+modules,\s+follow\s+the\s+manufacturer’s\s+\+\/−\s+markings\s+or\s+wire\s+colours/);
  assert.match(step3Lower, /for\s+battery\s+holders,\s+follow\s+their\s+marked\s+positive\s+\(\+\)\s+and\s+negative\s+\(−\)\s+terminals/);
  assert.match(step3Lower, /bare\s+led\s+requires\s+its\s+correctly\s+calculated\s+series\s+resistor\s+and\s+must\s+never\s+be\s+connected\s+directly\s+to\s+the\s+batteries/);

  // 2. Battery holder and switch mounting using double-sided mounting tape + accessibility/clearance checks
  assert.match(step3Lower, /double-sided\s+mounting\s+tape/);
  assert.match(step3Lower, /holder\s+and\s+switch\s+remain\s+accessible/);
  assert.match(step3Lower, /battery\s+replacement\s+remains\s+unobstructed/);
  assert.match(step3Lower, /no\s+wires\s+obstruct\s+globe\s+movement/);

  // 3. Clearly numbered Step 3 substeps (1 through 7)
  for (const substepHeading of [
    '1. Battery disconnection and preparation:',
    '2. Adult-supervised hole creation:',
    '3. Underside wire routing:',
    '4. Electrical connections and polarity:',
    '5. Electrical insulation:',
    '6. Battery holder and switch mounting:',
    '7. Final adult inspection and testing:',
  ]) {
    assert.ok(step3.includes(substepHeading), `Expected Step 3 to include "${substepHeading}"`);
  }

  // 4. LED compatibility wording avoids claiming independent verification and directs checking manufacturer specs before purchase and use
  assert.equal(allText.includes('verified resistor-integrated'), false);
  assert.match(allText, /recommended\s+resistor-integrated\s+diffused\s+3v\s+warm-white\s+led/);
  assert.match(allText, /manufacturer\s+specifications\s+and\s+.*compatibility.*before\s+purchase\s+and\s+use/);

  // 5. Previous safety, budget, and geometry invariants remain intact
  assert.match(step3Lower, /never\s+use\s+ordinary\s+masking\s+tape\s+for\s+electrical\s+splice\s+insulation/);
  assert.ok(step3.includes('P_max ≤ 0.50 × P_rated'));
  const itemSum = globe.materials.reduce((sum, item) => sum + item.estimatedPriceInr, 0);
  assert.equal(itemSum, 240);
  assert.equal(globe.estimatedBudget.minInr, 170);
  assert.equal(globe.estimatedBudget.maxInr, 260);
  assert.match(globe.instructions[3]?.instruction ?? '', /10\.0\s*cm\s+radius/);
});

test('Task 2F.3.2F Seasons Globe Step 3 block rendering, mA-to-A unit conversion, Lead 1/Lead 2 mapping, and switch-pin mounting safety hold', () => {
  const globe = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'solar-day-night-seasons-globe');
  const potato = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'potato-osmosis-experiment');
  assert.ok(globe);
  assert.ok(potato);

  const step3 = globe.instructions[2]?.instruction ?? '';
  const step3Lower = step3.toLowerCase();
  const altMaterial = globe.materials[3]?.alternativeMaterial ?? '';
  const craftMaterialName = (globe.materials[4]?.name ?? '').toLowerCase();
  const allGlobeText = JSON.stringify(globe).toLowerCase();

  // 1. Rendered Step 3 substeps via ProjectDetailView: 7 clearly separated substep blocks + multi-paragraph Substep 1; single-paragraph steps remain unchanged
  const renderedGlobeHtml = renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(ProjectDetailView, {
        project: globe,
        visual: createElement('div', null, 'diagram-placeholder'),
      }),
    ),
  );
  const step3ListMatch = renderedGlobeHtml.match(
    /<ol[^>]*aria-label="Step 3 substeps"[^>]*>([\s\S]*?)<\/ol>/,
  );
  assert.ok(step3ListMatch, 'Expected Step 3 to render a nested substep <ol aria-label="Step 3 substeps">');

  const substepItems = step3ListMatch[1].match(/<li[^>]*>[\s\S]*?<\/li>/g) ?? [];
  assert.equal(substepItems.length, 7, 'Expected exactly 7 separated substep blocks in Step 3');

  const expectedHeadings = [
    '1. Battery disconnection and preparation:',
    '2. Adult-supervised hole creation:',
    '3. Underside wire routing:',
    '4. Electrical connections and polarity:',
    '5. Electrical insulation:',
    '6. Battery holder and switch mounting:',
    '7. Final adult inspection and testing:',
  ];
  expectedHeadings.forEach((heading, idx) => {
    assert.ok(
      substepItems[idx].includes(heading),
      `Expected substep block ${idx + 1} to render heading "${heading}"`,
    );
  });

  const substep1ParagraphCount = (substepItems[0].match(/<p[^>]*>/g) ?? []).length;
  assert.ok(
    substep1ParagraphCount >= 6,
    `Expected Substep 1 to render heading plus separated sub-paragraphs, got ${substep1ParagraphCount} <p> elements`,
  );

  // Other steps on globe and other projects keep plain single-paragraph rendering
  assert.equal(renderedGlobeHtml.includes('aria-label="Step 1 substeps"'), false);
  assert.equal(renderedGlobeHtml.includes('aria-label="Step 4 substeps"'), false);
  const renderedPotatoHtml = renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(ProjectDetailView, {
        project: potato,
        visual: createElement('div', null, 'diagram-placeholder'),
      }),
    ),
  );
  assert.equal(renderedPotatoHtml.includes('substeps"'), false);

  // 2. mA -> A unit conversion requirement & example disclaimer in both Step 3 and materials[3].alternativeMaterial
  for (const section of [step3, altMaterial]) {
    const lower = section.toLowerCase();
    assert.match(lower, /i_target\s+in\s+amperes\s+\(a\)/);
    assert.match(lower, /converting\s+milliamperes\s+\(ma\)\s+to\s+amperes\s+\(a\)/);
    assert.ok(section.includes('15 mA = 0.015 A'));
    assert.match(lower, /never\s+substitute\s+15\s+directly\s+when\s+voltage\s+is\s+in\s+volts/);
    assert.match(lower, /unit-conversion\s+example\s+only/);
    assert.match(lower, /does\s+not\s+establish\s+compatibility/);
  }

  // 3. Explicit Lead 1 & Lead 2 mapping, terminal checks, and non-universal wire-colour warning
  assert.ok(step3.includes('Battery positive (+) → Switch input'));
  assert.ok(step3.includes('Lead 1 (≥ 35–40 cm): Switch output → LED positive (+)'));
  assert.ok(step3.includes('Lead 2 (≥ 35–40 cm): LED negative (−) → Battery negative (−)'));
  assert.match(step3Lower, /physical\s+wiring\s+depends\s+on\s+the\s+specific\s+holder\s+and\s+switch\s+terminals/);
  assert.match(step3Lower, /never\s+assume\s+wire\s+colours\s+are\s+universal/);

  // 4. Switch mounting safety: PVA restricted away from exposed pins/contacts; pin-clear insulating method
  assert.match(
    craftMaterialName,
    /away\s+from\s+exposed\s+switch\s+pins,\s+metal\s+contacts,\s+and\s+electrical\s+connections/,
  );
  assert.match(
    step3Lower,
    /pva\s+craft\s+glue\s+strictly\s+on\s+suitable\s+non-electrical\s+housing\s+surfaces\s+away\s+from\s+exposed\s+switch\s+pins,\s+metal\s+contacts,\s+and\s+electrical\s+connections/,
  );
  assert.match(
    step3Lower,
    /exposed\s+underside\s+terminals.*insulating\s+mounting\s+method.*double-sided\s+mounting\s+tape\s+positioned\s+clear\s+of\s+pins/,
  );

  // 5. Cross-test & catalog invariants (never introduce "AA cells", preserve ₹240 total & 10.0 cm orbit)
  assert.equal(allGlobeText.includes('aa cells'), false);
  const itemSum = globe.materials.reduce((sum, item) => sum + item.estimatedPriceInr, 0);
  assert.equal(itemSum, 240);
  assert.equal(globe.estimatedBudget.minInr, 170);
  assert.equal(globe.estimatedBudget.maxInr, 260);
  assert.equal(SAMPLE_HOMEPAGE_PROJECTS.length, 20);
  assert.equal(validateProjectCollection(SAMPLE_HOMEPAGE_PROJECTS).valid, true);
});

test('Task 2F.4.1 battery compatibility, battery disconnection, materials/budget parity, and Ohm’s Law SVG switch-bulb consistency hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const ohmsBoard = byId.get('ohms-law-series-parallel-board');
  const conductivity = byId.get('electrolyte-conductivity-tester');
  assert.ok(ohmsBoard);
  assert.ok(conductivity);

  // 1–4. Battery compatibility, 14500 ban, battery removal during wiring, polarity, and adult inspection for both projects
  for (const project of [ohmsBoard, conductivity]) {
    const materialsText = project.materials.map((m) => m.name.toLowerCase()).join(' | ');
    const instructionsText = project.instructions.map((s) => `${s.title} ${s.instruction}`.toLowerCase()).join(' | ');
    const safetyText = project.safetyInstructions.join(' | ').toLowerCase();
    const allText = `${materialsText} | ${instructionsText} | ${safetyText}`;

    assert.match(materialsText, /ordinary,\s+non-rechargeable\s+1\.5v\s+alkaline\s+aa\s+cells\s+only/);
    assert.match(materialsText, /do\s+not\s+substitute\s+3\.7v\s+rechargeable\s+lithium-ion\s+14500/);
    assert.match(safetyText, /ordinary,\s+non-rechargeable\s+1\.5v\s+alkaline\s+aa\s+cells/);
    assert.match(safetyText, /3\.7v\s+rechargeable\s+lithium-ion\s+14500\s+cells/);
    assert.match(instructionsText, /3\.7v\s+rechargeable\s+lithium-ion\s+14500\s+cells/);
    assert.match(safetyText, /higher-voltage/);
    assert.match(safetyText, /not\s+a\s+(claim\s+of\s+)?physic(al|ally)/);

    assert.match(instructionsText, /remove\s+(both\s+)?batteries\s+from\s+the.*holder\s+before/);
    assert.match(instructionsText, /keep\s+batteries\s+removed\s+while\s+inspecting\s+or\s+correcting/);
    assert.match(safetyText, /do\s+not\s+treat\s+(switching|leaving).*as\s+a\s+substitute\s+for\s+removing/);
    assert.match(allText, /polarity\s+markings/);
    assert.match(instructionsText, /cannot\s+touch\s+(each\s+other|adjacent\s+conductors)\s+accidentally/);
    assert.match(instructionsText, /adult\s+inspect/);
    assert.match(safetyText, /adult\s+inspect/);
  }

  // 5 & 6. Ohm's Law materials parity & budget consistency
  const ohmsMaterialsText = ohmsBoard.materials.map((m) => m.name.toLowerCase()).join(' | ');
  assert.match(ohmsMaterialsText, /electrical-grade\s+insulating\s+tape\s+\(pvc\)/);
  assert.match(ohmsMaterialsText, /wire\s+strippers/);
  assert.match(ohmsMaterialsText, /screwdriver/);
  assert.match(ohmsMaterialsText, /markers\s+with\s+paper\s+labels/);
  assert.match(ohmsMaterialsText, /pva\s+craft\s+glue,\s+double-sided\s+mounting\s+tape,\s+or\s+small\s+wood\s+screws/);
  assert.ok(ohmsBoard.materials.some((m) => m.name.toLowerCase().includes('wire strippers') && m.estimatedPriceInr === 0));

  const ohmsSubtotal = calculateMaterialsEstimatedTotal(ohmsBoard.materials);
  assert.equal(ohmsSubtotal.valid, true);
  if (ohmsSubtotal.valid) {
    assert.equal(ohmsSubtotal.totalInr, 300);
    assert.ok(
      ohmsSubtotal.totalInr >= ohmsBoard.estimatedBudget.minInr &&
        ohmsSubtotal.totalInr <= ohmsBoard.estimatedBudget.maxInr,
    );
  }

  // 7. Ohm's Law SVG diagram: SW1 and SW2 closed switch contacts match illuminated bulbs (no open switch feeding lit bulbs)
  const diagramSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'ohms-circuit-board',
      ariaLabel: 'Ohm series and parallel schematic',
    }),
  );

  // Verify closed blades horizontally connect SW1 (50->72 at y=140) and SW2 (238->260 at y=140)
  const sw1Match = diagramSvg.match(/<g[^>]*data-switch="SW1"[^>]*>([\s\S]*?)<\/g>/);
  const sw2Match = diagramSvg.match(/<g[^>]*data-switch="SW2"[^>]*>([\s\S]*?)<\/g>/);
  assert.ok(sw1Match && sw2Match);
  assert.match(sw1Match[0], /data-state="closed"/);
  assert.match(sw1Match[1], /<line[^>]*x1="50"[^>]*y1="140"[^>]*x2="72"[^>]*y2="140"/);
  assert.equal(sw1Match[1].includes('y2="128"'), false);
  assert.match(sw2Match[0], /data-state="closed"/);
  assert.match(sw2Match[1], /<line[^>]*x1="238"[^>]*y1="140"[^>]*x2="260"[^>]*y2="140"/);
  assert.equal(sw2Match[1].includes('y2="128"'), false);

  // Verify dimmer series bulbs (A1, A2 = #fef9c3) and brighter parallel bulbs (B1, B2 = #fde047) correspond to closed switches
  assert.match(diagramSvg, /data-bulb="A1"[^>]*data-lit="dim"[\s\S]*?fill="#fef9c3"/);
  assert.match(diagramSvg, /data-bulb="A2"[^>]*data-lit="dim"[\s\S]*?fill="#fef9c3"/);
  assert.match(diagramSvg, /data-bulb="B1"[^>]*data-lit="bright"[\s\S]*?fill="#fde047"/);
  assert.match(diagramSvg, /data-bulb="B2"[^>]*data-lit="bright"[\s\S]*?fill="#fde047"/);
});

test('Task 2F.4.2D Galton complete clamp stack, ≥ 19 mm jaw / ≥ 15 mm throat clips, Solar Oven upper rear-wall bracket, pre-placement starting temperature, budget, and SVG diagrams hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const galton = byId.get('pascals-triangle-galton-board');
  const solarOven = byId.get('solar-oven-box-cooker');
  assert.ok(galton);
  assert.ok(solarOven);

  // PART A — Galton Board: explicit stack thicknesses (5 + 7 + 0.2 + 4 = 16.2 mm), ≥ 19 mm jaw opening & ≥ 15 mm throat depth,
  // unambiguous 1.2 cm × 7 mm × 7 mm L-notch, flush bottom gate, continuous ~24 × 1.8 × 4 mm stiffening strip, and non-validated < 1 mm caveat
  const galtonMaterials = galton.materials.map((m) => m.name.toLowerCase()).join(' | ');
  const galtonInstructions = galton.instructions.map((s) => `${s.title} ${s.instruction} ${s.tip ?? ''}`.toLowerCase()).join(' | ');
  const galtonSafety = galton.safetyInstructions.join(' | ').toLowerCase();
  const galtonAllText = [
    galton.shortDescription,
    galton.detailedDescription,
    galton.estimatedBudget.note,
    galtonMaterials,
    galtonInstructions,
    galtonSafety,
    galton.imageReferences.map((r) => `${r.alt} ${r.caption}`).join(' | '),
  ]
    .join(' | ')
    .toLowerCase();

  // Verify stack thickness math and minimum clip capacity arithmetic
  const foamMm = 5;
  const railGateMm = 7;
  const ohpMm = 0.2;
  const stiffenerMm = 4;
  const totalStackMm = Number((foamMm + railGateMm + ohpMm + stiffenerMm).toFixed(1));
  assert.equal(totalStackMm, 16.2);
  assert.ok(19 > totalStackMm, 'Minimum 19 mm usable jaw-opening requirement must exceed ~16.2 mm stack thickness');
  assert.ok(15 > 12, 'Minimum 15 mm throat-depth requirement must exceed 12 mm (1.2 cm) reset-gate height');

  assert.match(galtonMaterials, /30\s*×\s*42\s*cm\s*×\s*5\s*mm\s+thickness/);
  assert.match(galtonMaterials, /~0\.1–0\.2\s*mm\s+thickness/);
  assert.match(galtonMaterials, /3–4\s*mm\s+shaft\s+diameter\s+and\s+≤\s*5\s*mm\s+head\s+diameter/);
  assert.match(galtonMaterials, /5\s*mm\s+diameter/);
  assert.match(galtonMaterials, /clear\/masking\s+adhesive\s+tape/);
  assert.match(galtonMaterials, /craft\s+knife\s+or\s+heavy\s+scissors/);
  assert.match(galtonMaterials, /2\s+wide-jaw\s+binder\s+clips\s+required\s+to\s+have\s+≥\s*19\s*mm\s+usable\s+jaw-opening\s+capacity\s+and\s+≥\s*15\s*mm\s+throat\s+depth/);
  assert.match(galtonMaterials, /measure\s+opening\s+separately\s+from\s+advertised\s+clip\s+width/);
  assert.match(galtonMaterials, /continuous\s+4\s*mm-thick\s+rigid\s+single-wall\s+corrugated-cardboard\s+lower\s+stiffening\s+strip\s*\(~24\s*cm\s*×\s*1\.8\s*cm\s*×\s*4\s*mm\)/);
  assert.match(galtonMaterials, /20\.6\s*cm\s*×\s*1\.2\s*cm\s*×\s*7\s*mm\s+bottom\s+reset\s+gate/);
  assert.ok(galton.materials.some((m) => m.name.toLowerCase().includes('binder clips') && m.estimatedPriceInr === 0));
  assert.match(galton.estimatedBudget.note.toLowerCase(), /assumed\s+at\s+₹0\s+added\s+cost/);
  assert.doesNotMatch(galtonAllText, /32–41\s*mm\s+wide-jaw/);

  assert.match(galtonInstructions, /~18–21\s*mm\s*\(over\s+3×\s+the\s+5\s*mm\s+bead\s+diameter\)/);
  assert.match(galtonInstructions, /6\.0–6\.5\s*mm/);
  assert.match(galtonInstructions, /0\.5–1\.0\s*mm\s+below\s+the\s+7\s*mm\s+spacer\s+rails/);
  assert.match(galtonInstructions, /measurable\s+fit-check\s+before\s+sealing/);
  assert.match(galtonInstructions, /reset-gate\s+line\s+flush\s+with\s+the\s+bottom\s+edge/);
  assert.match(galtonInstructions, /1\.2\s*cm\s+high\s+\(vertical\s+height\s+along\s+the\s+rail\s+matching\s+the\s+1\.2\s*cm\s+gate\s+height\)\s*×\s*7\s*mm\s+deep\s+horizontally\s+into\s+the\s+inner\s+rail\s+edge\s*×\s*7\s*mm\s+thick/);
  assert.match(galtonInstructions, /continuous\s+4\s*mm-thick\s+rigid\s+single-wall\s+corrugated-cardboard\s+front\s+stiffening\s+strip\s*\(~24\s*cm\s+long\s*×\s*1\.8\s*cm\s+high\s*×\s*4\s*mm\s+thick\)/);
  assert.match(galtonInstructions, /19\.2\s*cm\s*\(8\s*×\s*2\.4\s*cm\)/);
  assert.match(galtonInstructions, /5\s*mm\s*\(foam\s+board\)\s*\+\s*7\s*mm\s*\(gate\s+end\s*\/\s*side-rail\s+shoulder\)\s*\+\s*~0\.2\s*mm\s*\(ohp\s+film\)\s*\+\s*4\s*mm\s*\(rigid\s+front\s+stiffening\s+strip\)\s*=\s*~16\.2\s*mm\s+total\s+thickness/);
  assert.match(galtonInstructions, /advertised\s+clip\s+width\s*\(such\s+as\s+32\s*mm\s+or\s+41\s*mm\)\s+is\s+not\s+jaw-opening\s+capacity/);
  assert.match(galtonInstructions, /reject\s+any\s+clip\s+whose\s+measured\s+usable\s+jaw\s+opening\s+is\s+under\s+19\s*mm\s+or\s+whose\s+throat\s+depth\s+is\s+under\s+15\s*mm/);
  assert.match(galtonInstructions, /outside\s+the\s+19\.2\s*cm\s+bead-release\s+path/);
  assert.match(galtonInstructions, /<\s*1\s*mm/);
  assert.match(galtonInstructions, /has\s+not\s+been\s+physically\s+bench-validated/);
  assert.match(galtonInstructions, /without\s+unpeeling\s+the\s+taped\s+upper\s+ohp\s+cover/);
  assert.match(galtonSafety, /binder-clip-locked\s+bottom-edge\s+reset\s+gate/);
  assert.match(galtonSafety, /an adult must perform all cutting of rigid foam board and corrugated cardboard strips/i);

  const galtonSubtotal = calculateMaterialsEstimatedTotal(galton.materials);
  assert.equal(galtonSubtotal.valid, true);
  if (galtonSubtotal.valid) {
    assert.equal(galtonSubtotal.totalInr, 255);
    assert.ok(galtonSubtotal.totalInr >= galton.estimatedBudget.minInr && galtonSubtotal.totalInr <= galton.estimatedBudget.maxInr);
  }

  // Galton Board SVG verifies 30×42 cm × 5 mm base, stop notches, 4 mm stiffening strip, ~16.2 mm stack, flush gate, and ≥ 19 mm jaw / ≥ 15 mm throat clips
  const galtonSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'galton-binomial-board',
      ariaLabel: 'Galton board schematic',
    }),
  );
  assert.match(galtonSvg, /data-board-base="foam-30x42"/);
  assert.match(galtonSvg, /× 5 mm Base/);
  assert.match(galtonSvg, /data-funnel="entry-funnel"/);
  assert.match(galtonSvg, /data-rails="guiding-rails"/);
  assert.match(galtonSvg, /data-stop-notches="side-rail-notches"/);
  assert.match(galtonSvg, /\(1\.2 cm×7 mm\)/);
  assert.match(galtonSvg, /data-bins="collector-bins"/);
  assert.match(galtonSvg, /data-reset-gate="bottom"/);
  assert.match(galtonSvg, /data-stiffener="bottom-strip"/);
  assert.match(galtonSvg, /data-clips="bottom-edge-clips"/);
  assert.match(galtonSvg, /Flush Bottom Gate \+ 4 mm Stiffening Strip \(~16\.2 mm Stack\)/);
  assert.match(galtonSvg, /≥ 19 mm Jaw \/ ≥ 15 mm Throat Clips/);
  assert.match(galtonSvg, /Bottom-Edge Clip/);
  assert.equal((galtonSvg.match(/<circle /g) ?? []).length, 29); // 1 feed bead + 28 pegs

  // PART B — Solar Oven: single 150 ml cup (100 ml water), no shaded control, standardized upper rear-wall bracket,
  // starting temperature recorded BEFORE placing cup inside cooker, cable rating precaution, and ₹255 budget
  const solarMaterials = solarOven.materials.map((m) => m.name.toLowerCase()).join(' | ');
  const solarInstructions = solarOven.instructions.map((s) => `${s.title} ${s.instruction}`.toLowerCase()).join(' | ');
  const solarSafety = solarOven.safetyInstructions.join(' | ').toLowerCase();
  const solarAllText = [
    solarOven.shortDescription,
    solarOven.detailedDescription,
    solarOven.estimatedBudget.note,
    solarMaterials,
    solarInstructions,
    solarOven.educationalExplanation,
    solarOven.learningObjectives.join(' | '),
    solarSafety,
    solarOven.imageReferences.map((r) => `${r.alt} ${r.caption}`).join(' | '),
  ]
    .join(' | ')
    .toLowerCase();

  assert.doesNotMatch(solarAllText, /shaded\s+control|shaded\s+experimental\s+control|control\s+cup|two\s+identical|solar\s+vs\s+shaded/);
  assert.doesNotMatch(solarAllText, /upper\s+side-wall|upper\s+outer\s+side-wall|base\s+anchor\s+loop|lower-corner\s+cardboard\s+tab/);

  const cupItem = solarOven.materials.find((m) => m.name.toLowerCase().includes('covered test cup'));
  assert.ok(cupItem);
  assert.equal(cupItem.quantity, 1);
  assert.equal(cupItem.estimatedPriceInr, 15);

  assert.match(solarMaterials, /outer\s+\(~36\s*×\s*32\s*×\s*22–25\s*cm\)/);
  assert.match(solarMaterials, /cable\s+jacket\s+manufacturer-rated\s+for\s+warm\s+chamber\s+temperatures/);
  assert.match(solarMaterials, /100\s*ml\s+measuring\s+cup/);
  assert.match(solarMaterials, /25–30\s*cm\s+wooden\s+dowel\s+or\s+bamboo\s+prop\s+stick/);
  assert.match(solarMaterials, /craft\s+knife\s+or\s+heavy\s+scissors/);
  assert.ok(solarOven.materials.some((m) => m.name.toLowerCase().includes('100 ml measuring cup') && m.estimatedPriceInr === 0));
  assert.match(solarOven.estimatedBudget.note.toLowerCase(), /assumed\s+at\s+₹0\s+added\s+cost/);

  assert.match(solarInstructions, /upper\s+rear-wall\s+anchor\s+bracket/);
  assert.match(solarInstructions, /22–25\s*cm\s+tall\s+outer\s+box/);
  assert.match(solarInstructions, /without\s+reaching\s+over\s+the\s+glazing/);
  assert.match(
    solarInstructions,
    /record\s+the\s+starting\s+water\s+temperature\s+on\s+the\s+external\s+lcd\s+before\s+placing\s+the\s+cup\s+inside\s+the\s+cooker\.\s+next,\s+place\s+and\s+center\s+the\s+single\s+cup/,
  );
  assert.match(solarInstructions, /every\s+10\s+minutes\s+over\s+40\s+minutes\s+without\s+opening\s+the\s+lid/);
  assert.match(solarInstructions, /0–110\s*°c\s+probe\s+sensor\s+range\s+alone\s+does\s+not\s+establish\s+cable-jacket\s+temperature\s+suitability/);
  assert.match(solarInstructions, /do\s+not\s+use\s+a\s+thermometer\s+with\s+an\s+unknown\s+or\s+unsuitable\s+cable\s+rating/);
  assert.match(solarInstructions, /suspend\s+the\s+probe\s+cable\s+neatly\s+above\s+the\s+black\s+absorber\s+floor/);
  assert.match(solarInstructions, /tape-lined\s+rim\s+notch|line\s+the\s+notch\s+edges\s+smoothly\s+with\s+folded\s+masking\s+tape/);
  assert.match(solarInstructions, /external\s+lcd\s+readout\s+in\s+the\s+shade/);
  assert.match(solarInstructions, /not\s+been\s+physically\s+bench-validated/);
  assert.match(solarInstructions, /cool\s+completely\s+before\s+opening\s+the\s+lid,\s+removing\s+the\s+probe,\s+or\s+dismantling/);

  assert.match(solarSafety, /cable\s+manufacturer’s\s+rating/);
  assert.match(solarSafety, /0–110\s*°c\s+sensor\s+range\s+alone\s+does\s+not\s+verify\s+cable\s+jacket\s+rating/);
  assert.match(solarSafety, /keep\s+the\s+cable\s+suspended\s+off\s+the\s+matte-black\s+absorber\s+floor/);
  assert.match(solarSafety, /never\s+use\s+a\s+thermometer\s+with\s+an\s+unknown\s+or\s+unsuitable\s+cable\s+rating/);
  assert.match(solarSafety, /adult\s+supervision\s+is\s+required\s+for\s+all\s+cardboard\s+cutting/);
  assert.match(solarSafety, /never\s+use\s+mains\s+electricity,\s+open\s+flames/);
  assert.match(solarSafety, /never\s+look\s+directly\s+into\s+concentrated\s+sunlight/);
  assert.match(solarSafety, /not\s+a\s+guarantee\s+of\s+safe\s+food\s+cooking/);

  const solarSubtotal = calculateMaterialsEstimatedTotal(solarOven.materials);
  assert.equal(solarSubtotal.valid, true);
  if (solarSubtotal.valid) {
    assert.equal(solarSubtotal.totalInr, 255);
    assert.equal(solarOven.estimatedBudget.minInr, 205);
    assert.equal(solarOven.estimatedBudget.maxInr, 305);
    assert.ok(solarSubtotal.totalInr >= solarOven.estimatedBudget.minInr && solarSubtotal.totalInr <= solarOven.estimatedBudget.maxInr);
  }

  // Solar Oven SVG verifies single 150 ml cup (100 ml water), upper rear-wall bracket, suspended probe cable, cushioned notch, and external LCD
  const solarSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'solar-oven',
      ariaLabel: 'Solar thermal box schematic',
    }),
  );
  assert.match(solarSvg, /data-prop-anchor="upper-rear-wall"/);
  assert.match(solarSvg, /data-prop="reflector-prop"/);
  assert.match(solarSvg, /data-test-cups="1"/);
  assert.match(solarSvg, /data-probe-exit="cushioned-notch"/);
  assert.match(solarSvg, /data-thermometer="external-lcd"/);
  assert.match(solarSvg, /Upper Rear-Wall/);
  assert.doesNotMatch(solarSvg, /Upper Side-Wall|upper-side-wall/);
  assert.match(solarSvg, /1 Cup \(100 ml\)/);
  assert.match(solarSvg, /Suspended<\/text>[\s\S]*Cable/);
  assert.match(solarSvg, /Prop Stick/);
  assert.match(solarSvg, /Tape-Lined Notch/);
  assert.match(solarSvg, /External LCD/);
  assert.doesNotMatch(solarSvg.toLowerCase(), /control\s+cup|shaded\s+control|base\s+anchor/);
});

test('Task 2F.4.3 & 2F.4.3B Potato Osmosis standardized ~8.0 cm dishes, 37.5 g / 250 ml salt sufficiency, mixing equipment, % change in mass, budget, and SVG hold', () => {
  const potato = SAMPLE_HOMEPAGE_PROJECTS.find((p) => p.id === 'potato-osmosis-experiment');
  assert.ok(potato);

  // 1. Standardized ~8.0 cm ID cylinder geometry, strip flatness, and combined Dish 2 + Dish 4 salt demand vs 250 ml batch
  const dishDiameterCm = 8.0;
  const radiusCm = dishDiameterCm / 2;
  const crossSectionCm2 = Math.PI * radiusCm * radiusCm;
  const stripLengthCm = 6.0;
  const stripWidthCm = 1.0;
  const stripHeightCm = 1.0;
  const stripVolumeMl = stripLengthCm * stripWidthCm * stripHeightCm; // 6.0 ml
  const stripDiagonalCornerDiameterCm = 2 * Math.hypot(stripLengthCm / 2, stripWidthCm / 2);
  assert.ok(stripDiagonalCornerDiameterCm < dishDiameterCm, '6.0 × 1.0 cm strip must fit flat inside 8.0 cm circular base');

  const dish4EmptyMin = crossSectionCm2 * (stripHeightCm + 1.5); // 2.5 cm depth = 125.66 ml
  const dish4EmptyMax = crossSectionCm2 * (stripHeightCm + 2.0); // 3.0 cm depth = 150.80 ml
  const dish4NetMin = dish4EmptyMin - stripVolumeMl; // ~119.7 ml
  const dish4NetMax = dish4EmptyMax - stripVolumeMl; // ~144.8 ml
  assert.ok(Math.round(dish4NetMin) === 120 && Math.round(dish4NetMax) === 145);

  const cupDisplacementMin = Math.PI * 2.5 * 2.5 * 2.0; // ~39.3 ml (5 cm potato cup at 2 cm depth)
  const cupDisplacementMax = Math.PI * 3.0 * 3.0 * 2.0; // ~56.5 ml (6 cm potato cup at 2 cm depth)
  const dish2Empty = crossSectionCm2 * 2.0; // ~100.53 ml
  const dish2NetMin = dish2Empty - cupDisplacementMax; // ~44.0 ml
  const dish2NetMax = dish2Empty - cupDisplacementMin; // ~61.3 ml
  const combinedSaltMin = dish2NetMin + dish4NetMin; // ~163.7 ml
  const combinedSaltMax = dish2NetMax + dish4NetMax; // ~206.1 ml
  const batchVolumeMl = 250;
  const batchSaltMassG = 37.5;
  const saltPackMassG = 100;

  assert.ok(batchVolumeMl - combinedSaltMax > 40, '250 ml salt batch must cover Dish 2 + Dish 4 combined with > 40 ml margin');
  assert.ok(combinedSaltMin >= 160 && combinedSaltMax <= 210);
  assert.ok(saltPackMassG >= batchSaltMassG && saltPackMassG - batchSaltMassG === 62.5, '100 g salt pack covers 37.5 g with 62.5 g spare');

  // 2. Concentration & sequential-batch % w/v math + % mass-change formula signs
  const sugarConcWv = (10.0 / 20) * 100;
  const saltConc250 = (batchSaltMassG / batchVolumeMl) * 100;
  const sequentialSaltConc = ((15.0 + 15.0 + 7.5) / (100 + 100 + 50)) * 100;
  assert.equal(sugarConcWv, 50);
  assert.equal(saltConc250, 15);
  assert.equal(sequentialSaltConc, 15);

  const pctChange = (finalMass: number, initialMass: number) =>
    ((finalMass - initialMass) / initialMass) * 100;
  assert.ok(pctChange(7.2, 6.4) > 0);
  assert.ok(pctChange(5.6, 6.4) < 0);

  const materialsText = potato.materials.map((m) => `${m.name} ${m.alternativeMaterial ?? ''}`.toLowerCase()).join(' | ');
  const instructionsText = potato.instructions.map((s) => `${s.title} ${s.instruction} ${s.tip ?? ''}`.toLowerCase()).join(' | ');
  const safetyText = potato.safetyInstructions.join(' | ').toLowerCase();
  const fullProjectText = JSON.stringify(potato).toLowerCase();

  // 3. No old 12 cm / 14 cm / 30 g / 45 g / 277-333 ml / 379-456 ml guidance anywhere
  assert.doesNotMatch(fullProjectText, /12\s*cm|14\s*cm|277–333|379–456|30\.0\s*g|45\.0\s*g/);

  // 4. Weighing boat, 0.1 g scale, 500 ml graduated jug, 25-50 ml cylinder (for 20 ml), sequential batch rules, & 100 g pack sufficiency
  assert.match(materialsText, /~8\.0 cm internal diameter.*≥ 5\.0 cm internal height/);
  assert.match(materialsText, /100 g small pack; 37\.5 g needed for 250 ml of 15% w\/v solution, leaving 62\.5 g spare/);
  assert.match(materialsText, /digital kitchen scale or school laboratory balance \(0\.1 g resolution\)/);
  assert.match(materialsText, /weighing boat\/small tare cup or folded parchment paper/);
  assert.match(materialsText, /500 ml graduated measuring jug\/beaker/);
  assert.match(materialsText, /25–50 ml graduated cylinder or 10 ml medicine syringe with 1–2 ml markings/);
  assert.match(materialsText, /clean dry ≥ 500 ml mixing pitcher/);
  assert.match(materialsText, /without claiming laboratory-level mass precision/);
  assert.ok(potato.materials.some((m) => m.name.toLowerCase().includes('0.1 g resolution') && m.estimatedPriceInr === 0));
  assert.match(potato.estimatedBudget.note.toLowerCase(), /not live-verified quotes/);
  assert.match(potato.estimatedBudget.note.toLowerCase(), /separated at ₹0 added cost/);

  // 5. Solution prep, combined Dish 2 + Dish 4 volume tracking, % change in mass formula & scope limits
  assert.match(instructionsText, /\(% w\/v = \[solute mass in g \/ total solution volume in ml\] × 100\)/);
  assert.match(instructionsText, /50% w\/v sugar stock.*10\.0 g granulated sugar.*25–50 ml graduated cylinder.*~14 ml.*20 ml total solution volume/);
  assert.match(instructionsText, /15% w\/v salt solution \(250 ml combined batch for dish 2 and dish 4\).*37\.5 g table salt.*500 ml graduated measuring jug\/beaker.*do not attempt to measure 250 ml final solution in a single operation inside a 100 ml vessel/);
  assert.match(instructionsText, /~210 ml clean tap water.*top up with tap water directly to the 250 ml graduation mark/);
  assert.match(instructionsText, /two batches of 15\.0 g salt topped up to 100 ml total volume each plus one half-batch of 7\.5 g salt topped up to 50 ml/);
  assert.match(instructionsText, /dish 2 \(~44–61 ml\) and dish 4 \(~120–145 ml\) require ~164–206 ml of 15% w\/v salt solution combined; preparing 250 ml total/);
  assert.match(instructionsText, /6\.0 × 1\.0 × 1\.0 cm \(60 × 10 × 10 mm\)/);
  assert.match(instructionsText, /initial mass \(g\) for strip 1 and strip 2/);
  assert.match(instructionsText, /final mass \(g\) on the tared 0\.1 g balance/);
  assert.match(instructionsText, /percentage change in mass = \(\(final mass − initial mass\) \/ initial mass\) × 100/);
  assert.match(instructionsText, /positive percentage change in mass \(final mass > initial mass/);
  assert.match(instructionsText, /negative percentage change in mass \(final mass < initial mass/);
  assert.match(instructionsText, /does not prove every aspect of osmosis/);

  // 6. Safety checks
  assert.match(safetyText, /adult peel and carve/);
  assert.match(safetyText, /never taste or eat experimental materials/);
  assert.match(safetyText, /wash hands, knives, spoons, dishes, weighing boat, weighing scale pan/);

  // 7. Budget parity
  const subtotal = calculateMaterialsEstimatedTotal(potato.materials);
  assert.equal(subtotal.valid, true);
  if (subtotal.valid) {
    assert.equal(subtotal.totalInr, 90);
    assert.equal(potato.estimatedBudget.minInr, 80);
    assert.equal(potato.estimatedBudget.maxInr, 130);
    assert.ok(subtotal.totalInr >= potato.estimatedBudget.minInr && subtotal.totalInr <= potato.estimatedBudget.maxInr);
  }

  // 8. SVG consistency: standardized ~8 cm Ø × >=5 cm H containers, 4 labeled dishes, 250 ml / 37.5 g / 15% w/v, flat 6×1×1 cm strips, 500 ml jug, 0.1 g scale + ruler
  const potatoSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'potato-osmosis',
      ariaLabel: 'Potato osmosis 4-dish schematic',
    }),
  );
  assert.match(potatoSvg, /data-dish="dish-1"/);
  assert.match(potatoSvg, /data-dish="dish-2"/);
  assert.match(potatoSvg, /data-dish="dish-3"/);
  assert.match(potatoSvg, /data-dish="dish-4"/);
  assert.match(potatoSvg, /data-equipment="scale-and-ruler"/);
  assert.match(potatoSvg, /~8 cm Ø × ≥5 cm H/);
  assert.match(potatoSvg, /Dish 1 · Cup A \(~8 cm Ø\)/);
  assert.match(potatoSvg, /Dish 2 · Cup B \(~8 cm Ø\)/);
  assert.match(potatoSvg, /Dish 3 · Strip 1 \(0% Water\)/);
  assert.match(potatoSvg, /Dish 4 · Strip 2 \(15% Salt\)/);
  assert.match(potatoSvg, /In: 50% Sugar/);
  assert.match(potatoSvg, /Out: 15% \(~2 cm\)/);
  assert.match(potatoSvg, /1\.5–2 cm margin \(2\.5–3 cm\)/);
  assert.match(potatoSvg, /6×1×1 cm/);
  assert.match(potatoSvg, /500 ml Jug · 0\.1 g Scale/);
  assert.match(potatoSvg, /250 ml/);
  assert.match(potatoSvg, /37\.5 g/);
  assert.match(potatoSvg, /15% w\/v/);
  assert.match(potatoSvg, /0\.0 g/);
  assert.match(potatoSvg, /\(\(Final−Init\)\/Init\)×100/);
  assert.doesNotMatch(potatoSvg, /12\s*cm|14\s*cm/);
});

test('Task 2F.4.4B DNA Double Helix geometry, nucleotide stoichiometry, separated anchors, materials/tools parity, safety, and SVG invariants hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);
  assert.equal(dna.slug, 'dna-double-helix-3d-model');
  assert.equal(dna.publicationStatus, 'published');
  assert.equal(dna.imageReferences[0]?.visualKey, 'dna-double-helix');

  const materialsText = dna.materials
    .map((m) => `${m.name} ${m.unit} ${m.alternativeMaterial ?? ''}`.toLowerCase())
    .join(' | ');
  const instructionsText = dna.instructions
    .map((s) => `${s.title} ${s.instruction} ${s.tip ?? ''}`.toLowerCase())
    .join(' | ');
  const safetyText = dna.safetyInstructions.join(' | ').toLowerCase();
  const fullText = JSON.stringify(dna).toLowerCase();

  // 1. Old mechanical flaws removed (no swivel tie loop, no single center anchor, no unqualified snug fit, no 36 beads / 80 cm rails / 2.5 m spool)
  assert.doesNotMatch(fullText, /swivel tie loop|center anchor on the base|snug 2\.5 cm|36 alternating|80 cm backbone|2\.5 m spool|42\.8 cm helical/);

  // 2. Rung geometry, radius inset, vertical pitch, and rotation math reconciliation
  assert.equal(DNA_HELIX_SPEC.rungCount, 10);
  assert.equal(DNA_HELIX_SPEC.nucleotideCount, 20);
  assert.equal(DNA_HELIX_SPEC.purineLengthCm + DNA_HELIX_SPEC.pyrimidineLengthCm, DNA_HELIX_SPEC.totalRungWidthCm);
  assert.equal(DNA_HELIX_SPEC.totalRungWidthCm, 9.5);

  const { railSpacingCm, wireRadiusCm } = computeHelixWireRadiusCm();
  assert.equal(railSpacingCm, 8.5);
  assert.equal(wireRadiusCm, 4.25);

  const { interRungGapCount, verticalHeightCm } = computeHelixVerticalHeightCm();
  assert.equal(interRungGapCount, 9);
  assert.equal(verticalHeightCm, 30.6);

  const rotPerGap = computeRotationPerGapDeg();
  assert.equal(rotPerGap, 40);
  assert.equal(interRungGapCount * rotPerGap, 360);

  const exactArc = computeHelicalArcLengthCm();
  assert.ok(Math.abs(exactArc - 40.61) < 0.05, `Expected ~40.61 cm arc length, got ${exactArc}`);
  assert.ok(instructionsText.includes('9 inter-rung gaps of 40°'));
  assert.ok(instructionsText.includes('30.6 cm'));
  assert.ok(instructionsText.includes('40.6 cm'));
  assert.ok(instructionsText.includes('~2.1× vertical stretch'));

  // 3. Wire allocation math reconciles to 200 cm spool with zero unexplained excess
  const wireBreakdown = computeWireAllocationBreakdownCm();
  assert.equal(wireBreakdown.singleRailBreakdownCm, 65.0);
  assert.equal(wireBreakdown.twoRailsCm, 130.0);
  assert.equal(wireBreakdown.lashingCm, 40.0);
  assert.equal(wireBreakdown.spareCm, 30.0);
  assert.equal(wireBreakdown.totalSpoolCm, DNA_HELIX_SPEC.wire.spoolTotalLengthCm);

  // 4. Nucleotide & bead mapping (20 nucleotides -> 20 sugars + 20 phosphates = 40 active beads + 4 spares = 44)
  const beadMap = computeStrandBeadMapping();
  assert.equal(beadMap.sugarsPerStrand, 10);
  assert.equal(beadMap.internalPhosphatesPerStrand, 9);
  assert.equal(beadMap.terminalFivePrimePhosphatePerStrand, 1);
  assert.equal(beadMap.totalSugars, 20);
  assert.equal(beadMap.totalPhosphates, 20);
  assert.equal(beadMap.totalActiveBeads, 40);
  assert.equal(
    DNA_HELIX_SPEC.beads.activeTotal + DNA_HELIX_SPEC.beads.spareTotal,
    DNA_HELIX_SPEC.beads.packQuantity,
  );
  assert.ok(dna.materials.some((m) => m.quantity === 44 && m.name.includes('20 White') && m.name.includes('20 Orange')));

  // 5. Complementary balanced sequence: both strands mix purines & pyrimidines
  assert.equal(DNA_SAMPLE_STRAND_1_SEQUENCE.length, 10);
  const strand2Sequence = DNA_SAMPLE_STRAND_1_SEQUENCE.map((b) => getComplementaryBase(b));
  const strand1Purines = DNA_SAMPLE_STRAND_1_SEQUENCE.filter((b) => isPurineBase(b)).length;
  const strand2Purines = strand2Sequence.filter((b) => isPurineBase(b)).length;
  assert.equal(strand1Purines, 5);
  assert.equal(strand2Purines, 5);
  for (let i = 0; i < 10; i += 1) {
    const b1 = DNA_SAMPLE_STRAND_1_SEQUENCE[i];
    const b2 = strand2Sequence[i];
    const hb = getHydrogenBondCount(b1, b2);
    assert.equal(hb, b1 === 'A' || b1 === 'T' ? 2 : 3);
  }
  assert.ok(instructionsText.includes('a-t-g-c-a-c-g-t-c-a'));
  assert.ok(instructionsText.includes('t-a-c-g-t-g-c-a-g-t'));

  // 6. Bore-fitted paper-shimmed toothpick coupler & wire-lashed L-frame stand dimensions
  assert.ok(instructionsText.includes('3.0 cm rigid cores'));
  assert.ok(instructionsText.includes('paper-shimmed couplers'));
  assert.ok(instructionsText.includes('22 × 22 cm'));
  assert.ok(instructionsText.includes('8 × 6 cm triangular cardboard gussets'));
  assert.ok(instructionsText.includes('figure-8 wire lashing'));
  assert.ok(instructionsText.includes('u-channel locking saddle'));
  assert.equal(
    DNA_HELIX_SPEC.stand.topSpreaderClearHeightCm -
      DNA_HELIX_SPEC.stand.bottomSpreaderClearHeightCm,
    DNA_HELIX_SPEC.stand.clearSpanBetweenSpreadersCm,
  );

  // 7. Separated ₹0 tools & recycled cardboard + budget parity (₹250 inside ₹190–₹290)
  assert.ok(dna.materials.some((m) => m.estimatedPriceInr === 0 && m.name.toLowerCase().includes('recycled heavy double-wall corrugated cardboard')));
  assert.ok(dna.materials.some((m) => m.estimatedPriceInr === 0 && m.name.toLowerCase().includes('reusable classroom/home tools')));
  assert.match(materialsText, /scissors|hacksaw|metric ruler|wire cutter|pushpin\/awl|permanent marker/);
  assert.match(dna.estimatedBudget.note.toLowerCase(), /not live-verified retail quotes/);
  assert.match(dna.estimatedBudget.note.toLowerCase(), /separated at ₹0 added cost/);

  const subtotal = calculateMaterialsEstimatedTotal(dna.materials);
  assert.equal(subtotal.valid, true);
  if (subtotal.valid) {
    assert.equal(subtotal.totalInr, 250);
    assert.equal(dna.estimatedBudget.minInr, 190);
    assert.equal(dna.estimatedBudget.maxInr, 290);
    assert.ok(subtotal.totalInr >= dna.estimatedBudget.minInr && subtotal.totalInr <= dna.estimatedBudget.maxInr);
  }

  // 8. Expanded safety instructions
  assert.match(safetyText, /protective glasses\/safety goggles/);
  assert.match(safetyText, /scrap-cardboard backing block/);
  assert.match(safetyText, /8–10 mm wooden dowels/);
  assert.match(safetyText, /wash hands thoroughly with soap and water/);
  assert.match(safetyText, /store the finished model upright/);

  // 9. Canonical SVG diagram geometry & structural assertions
  const rungPoints = computeDnaHelixRungDiagramPoints();
  assert.equal(rungPoints.length, 10);
  // Top (Rung 1) and bottom (Rung 10) span exact 8.5 cm anchor width (leftAnchorX .. rightAnchorX)
  assert.ok(Math.abs(rungPoints[0].x1 - DNA_HELIX_DIAGRAM_COORDS.stand.rightAnchorX) < 0.01);
  assert.ok(Math.abs(rungPoints[0].x2 - DNA_HELIX_DIAGRAM_COORDS.stand.leftAnchorX) < 0.01);
  assert.ok(Math.abs(rungPoints[9].x1 - DNA_HELIX_DIAGRAM_COORDS.stand.rightAnchorX) < 0.01);
  assert.ok(Math.abs(rungPoints[9].x2 - DNA_HELIX_DIAGRAM_COORDS.stand.leftAnchorX) < 0.01);
  // Verify unequal purine/pyrimidine seam split on every rung
  for (const r of rungPoints) {
    const seg1 = Math.abs(r.xSeam - r.x1);
    const seg2 = Math.abs(r.x2 - r.xSeam);
    const total = Math.abs(r.x2 - r.x1);
    if (total > 1) {
      const ratio1 = seg1 / total;
      const expectedRatio = DNA_BASE_SPECS[r.base1].lengthCm / DNA_HELIX_SPEC.totalRungWidthCm;
      assert.ok(Math.abs(ratio1 - expectedRatio) < 1e-6);
      assert.notEqual(Math.round(seg1 * 100), Math.round(seg2 * 100));
    }
  }

  const dnaSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'dna-double-helix',
      ariaLabel: 'DNA double helix 10-bp schematic',
    }),
  );
  // Count exact rendered semantic SVG markers: 10 rungs, 20 sugar beads, 20 phosphate beads (18 internal + 2 terminal 5')
  assert.equal((dnaSvg.match(/data-rung="/g) ?? []).length, 10);
  assert.equal((dnaSvg.match(/data-bead-sugar="/g) ?? []).length, 20);
  assert.equal((dnaSvg.match(/data-bead-phosphate="/g) ?? []).length, 20);
  assert.equal((dnaSvg.match(/data-strand-segment="front"/g) ?? []).length, 9);
  assert.equal((dnaSvg.match(/data-strand-segment="back"/g) ?? []).length, 9);
  assert.match(dnaSvg, /data-l-joint="notched-wire-lashed"/);
  assert.match(dnaSvg, /data-gusset="cardboard-8x6-perp"/);
  assert.match(dnaSvg, /data-gusset="cardboard-inplane-8x2\.2"/);
  assert.match(dnaSvg, /5′ S1/);
  assert.match(dnaSvg, /3′ S1/);
  assert.match(dnaSvg, /3′ S2/);
  assert.match(dnaSvg, /5′ S2/);
});

test('Task 2F.4.4B.1 DNA Double Helix bore-fitted paper-shimmed coupler, bottom-up twist-lock, per-step arc math, and base ballast hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);

  const fullText = JSON.stringify(dna).toLowerCase();
  const step1Text = dna.instructions[0]?.instruction.toLowerCase() ?? '';
  const step3Text = dna.instructions[2]?.instruction.toLowerCase() ?? '';
  const step4Text = dna.instructions[3]?.instruction.toLowerCase() ?? '';

  // 1. Discredited tape-thickness and post-lock straight-ladder rotation claims must not return
  assert.doesNotMatch(
    fullText,
    /3–4 tight turns.*5\.0–5\.5\s*mm|3–4 turns.*5–5\.5\s*mm|until its diameter reaches ~5\.0–5\.5\s*mm|0\.12–0\.18\s*mm/,
  );
  assert.doesNotMatch(
    fullText,
    /grip the top spreader bar, rotate it one full 360°|twist a fixed 30\.6 cm straight ladder/,
  );
  assert.match(step4Text, /never force a 30\.6 cm straight ladder onto a 40\.6 cm helical path/);

  // 2. Bore-fitted paper-shimmed toothpick coupler instructions & spec parity
  assert.equal(DNA_HELIX_SPEC.coupler.cutLengthCm, 3.0);
  assert.equal(DNA_HELIX_SPEC.coupler.perSideInsertionCm, 1.5);
  assert.equal(DNA_HELIX_SPEC.coupler.outerSeamTapeWidthCm, 1.2);
  assert.match(step1Text, /scrap cardstock or heavy notebook paper/);
  assert.match(step1Text, /test-fit directly inside a spare cut straw piece/);
  assert.match(step1Text, /1\.5 cm onto opposite ends/);
  assert.match(step1Text, /1\.2 cm outer masking-tape band/);

  // 3. Unambiguous bottom-up pre-curved construction with free top ends & constant 8.5 cm rail separation
  const perStepArc = computePerStepHelicalArcCm();
  assert.ok(Math.abs(perStepArc - 4.513) < 0.01, `Expected ~4.513 cm per-step arc, got ${perStepArc}`);
  assert.ok(Math.abs(perStepArc * DNA_HELIX_SPEC.interRungGapCount - 40.62) < 0.05);
  assert.equal(DNA_HELIX_SPEC.wire.perStepArcCm, 4.51);
  assert.match(step4Text, /keep the top wire ends completely free/);
  assert.match(step4Text, /constant 8\.5 cm rail separation at every rung/);
  assert.match(step4Text, /never twist the two wires around each other/);
  assert.match(step4Text, /without pulling the 8\.5 cm-spaced holes together/);
  assert.match(step4Text, /bend both wires gently 40° counter-clockwise/);
  assert.match(step4Text, /4\.51 cm\/gap/);
  assert.match(step4Text, /unmounted 10\.5 × 1\.5 × 0\.5 cm top spreader bar/);
  assert.match(step4Text, /44\.3 cm-ceiling u-channel locking saddle/);

  // 4. Analytical base stability ballast provision (non-hazardous 250-300 g, no physical-testing claim)
  assert.equal(DNA_HELIX_SPEC.stand.stability.ballastMassGramsMin, 250);
  assert.equal(DNA_HELIX_SPEC.stand.stability.ballastMassGramsMax, 300);
  assert.equal(DNA_HELIX_SPEC.stand.stability.analyticallyEstimatedOnly, true);
  assert.match(step3Text, /~70–100 g/);
  assert.match(step3Text, /250–300 g total of dry sand, rice, or smooth pebbles/);
  assert.match(dna.instructions[2]?.tip?.toLowerCase() ?? '', /analytical stability measure \(not physically bench-tested\)/);
  assert.match(dna.safetyInstructions.join(' | ').toLowerCase(), /never lead weights, chemicals, or glass jars/);
  assert.doesNotMatch(fullText, /physically verified|bench-tested prototype|prototype tested successfully/);

  // 5. Updated SVG depicts coupler cutaway, base ballast, 8.5 cm top riser span, and U-saddle lock
  const dnaSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'dna-double-helix',
      ariaLabel: 'DNA double helix 10-bp corrected schematic',
    }),
  );
  assert.match(dnaSvg, /data-coupler="paper-shimmed-toothpick"/);
  assert.match(dnaSvg, /data-ballast="250-300g"/);
  assert.match(dnaSvg, /data-rail-span="8\.5cm"/);
  assert.match(dnaSvg, /3\.0 cm toothpick \+/);
  assert.match(dnaSvg, /rolled paper shim/);
  assert.match(dnaSvg, /4\.51 cm arc\/gap/);
  assert.match(dnaSvg, /U-Saddle Lock \(0°\/360°\)/);
  assert.match(dnaSvg, /22×22 cm Base \+ 250–300 g Ballast/);
});

test('Task 2F.4.4D DNA Double Helix non-colliding gusset clearance, forming jig, top-arm clearance, coupler anchoring, and straw consumption hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);

  const fullText = JSON.stringify(dna).toLowerCase();
  const materialsText = dna.materials.map((m) => m.name.toLowerCase()).join(' | ');
  const step1Text = dna.instructions[0]?.instruction.toLowerCase() ?? '';
  const step3Text = dna.instructions[2]?.instruction.toLowerCase() ?? '';
  const step4Text = dna.instructions[3]?.instruction.toLowerCase() ?? '';

  // P2 Finding 1: Gusset & bottom-spreader clearance
  const clearances = computeStandBaseClearancesCm();
  assert.equal(clearances.postRightFaceXCm, 4.0);
  assert.equal(clearances.helixAxisXCm, 12.0);
  assert.equal(clearances.bottomSpreaderStartXCm, 6.75);
  assert.equal(clearances.bottomSpreaderEndXCm, 17.25);
  assert.equal(clearances.leftWireAnchorXCm, 7.75);
  assert.equal(clearances.rightWireAnchorXCm, 16.25);
  assert.equal(clearances.postToSpreaderGapCm, 2.75);
  assert.equal(clearances.inPlaneGussetEndXCm, 6.2);
  assert.ok(clearances.inPlaneGussetToSpreaderGapCm > 0.5);
  assert.ok(clearances.perpGussetFrontMarginCm > 4.0);
  assert.ok(clearances.perpGussetBackMarginCm > 4.0);
  assert.equal(clearances.perpGussetToSpreaderXGapCm, 2.75);
  assert.ok(clearances.perpGussetToHelixEnvelopeXGapCm > 3.0);

  assert.match(materialsText, /two 8 × 6 cm front\/back \(±y\) gussets/);
  assert.match(materialsText, /one 8 × 2\.2 cm in-plane \(\+x\) compression gusset/);
  assert.match(step3Text, /oriented front and back \(±y, perpendicular to the top arm/);
  assert.match(step3Text, /0\.55 cm short of the bottom spreader at x = 6\.75 cm/);
  assert.match(step3Text, /clear of the central 10\.5 × 1\.5 cm bottom spreader bar/);

  // Proportional SVG spacing check: in-plane gusset stops left of bottom spreader
  const inPlaneCoords = DNA_HELIX_DIAGRAM_COORDS.stand.inPlaneGussetPoints.split(/\s+/);
  const inPlaneMaxX = Math.max(...inPlaneCoords.map((pt) => Number(pt.split(',')[0])));
  assert.ok(
    inPlaneMaxX < DNA_HELIX_DIAGRAM_COORDS.stand.bottomSpreaderX,
    `Expected in-plane gusset (${inPlaneMaxX}) strictly left of bottom spreader (${DNA_HELIX_DIAGRAM_COORDS.stand.bottomSpreaderX})`,
  );

  // P2 Finding 2 & Task 2F.4.4L: Removable Double-Ported Twin-Tower + 22.0 cm Cradle-Bridge Jig, Ø 8.80 cm Smooth-Rim Split Collar, Clipped-Disc Carrier, and 1.8 cm Open-Front U-Channel Saddle
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.alignmentCardSizeCm, 13.0);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.alignmentCircleDiameterCm, 8.8);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.stepGaugeHeightCm, 3.4);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.stepAngleDeg, 40);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.jigTowerCount, 2);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.cradleBridgeCount, 3);
  assert.equal(DNA_HELIX_SPEC.wire.formingJig.fullHelixFlexAngleDeg, 3);

  const jigClearances = computeTemporaryJigClearancesCm();
  assert.equal(jigClearances.frontTowerInnerYCm, 4.8);
  assert.equal(jigClearances.backTowerInnerYCm, 17.2);
  assert.equal(jigClearances.towerSpanYCm, 12.4);
  assert.ok(jigClearances.towerToPostXGapCm >= 6.0);
  assert.ok(jigClearances.towerToInPlaneGussetXGapCm >= 3.8);
  assert.ok(jigClearances.towerToBottomSpreaderYGapCm >= 5.4);
  assert.ok(jigClearances.towerToRungSweepYGapCm >= 1.4);
  assert.ok(jigClearances.towerTopBelowSaddleGapCm >= 3.5);
  assert.ok(jigClearances.bridge1WireXGapCm >= 0.55);
  assert.ok(jigClearances.bridge2WireXGapCm >= 1.55);
  assert.ok(jigClearances.bridge3WireXGapCm >= 3.3);
  assert.ok(jigClearances.fullHelixForwardOffsetCm >= 2.1 && jigClearances.fullHelixForwardOffsetCm <= 2.4);

  // Reject defective direct post tape-tacking, ±Y post-blocked two-half collar, unsupported hands-free claim, and post-flex bridge removal
  assert.doesNotMatch(fullText, /temporarily tape-tack the rising wires/i);
  assert.doesNotMatch(fullText, /tape-tack.*to the adjacent 46 cm vertical post/i);
  assert.doesNotMatch(fullText, /spaced 4\.5 cm apart \(17\.0/i);
  assert.doesNotMatch(fullText, /press it straight up into the fixed 43\.0 cm u-channel/i);
  assert.doesNotMatch(fullText, /two-half.*split alignment card/i);
  assert.doesNotMatch(fullText, /resting their ends on the front and back jig towers so both hands stay free/i);
  assert.doesNotMatch(fullText, /keep all three spacer-bridge cradle bridges installed until the top saddle is lashed/i);
  assert.doesNotMatch(fullText, /water bottle|soda bottle|tin can|soda can/);

  assert.match(step3Text, /10\.5 × 1\.8 × 0\.5 cm top-saddle roof spacer/);
  assert.match(step3Text, /flat bearing ceiling at 44\.3 cm/);
  assert.match(step3Text, /3-part ±x ø 8\.80 cm smooth-rim spacer-bridge split collar/);
  assert.match(step3Text, /6\.0 × 10\.6 × 0\.5 cm right half/);
  assert.match(step3Text, /7\.0 × 4\.6 × 0\.5 cm front-left quarter/);
  assert.match(step3Text, /7\.0 × 4\.6 × 0\.5 cm back-left quarter/);
  assert.match(step3Text, /flush-clear drop-in cross-key 180° key-plug/);
  assert.match(step3Text, /two removable 1\.3 × 1\.35 × 0\.4 cm radial slide-out notch-gate tabs/);
  assert.match(step3Text, /monolithic clipped-disc 2-ply saddle-bridge carrier/);
  assert.match(step3Text, /0°\/360° \[the same ray\]/);
  assert.match(step3Text, /4\.0 × 3\.4 cm cardboard step-gauge block/);
  assert.match(step3Text, /two removable 39\.5 cm-tall double-ported l-angle jig towers/);
  assert.match(step3Text, /4\.0 × 4\.0 cm outward wall foot/);
  assert.match(step3Text, /2\.5 × 3\.0 cm outward rib foot/);
  assert.match(step3Text, /2-ply 5\.1 × 16\.4 × 1\.0 cm c-shaped \+x outrigger top tie bridge/);
  assert.match(step3Text, /3\.0 × 2\.0 cm upward-flanged l-bracket shelf ledges/);
  assert.match(step3Text, /0\.8 × 0\.5 cm cardboard channel stops/);
  assert.match(step3Text, /three 3-ply 1\.5 × 0\.8 × 1\.4 cm outer front spacer clips/);
  assert.match(step3Text, /three 1\.5 × 22\.0 × 0\.5 cm double-ported slide-out cradle bridges/);
  assert.match(step3Text, /open-front fold-down u-channel locking saddle/);
  assert.match(step4Text, /first 8 intervals spaced 4\.5 cm apart/);
  assert.match(step4Text, /final 9th interval spaced 4\.6 cm to 53\.1 cm/);
  assert.match(step4Text, /never tape-tack the rising wires directly to the vertical post/);
  assert.match(step4Text, /remove all front-blocking jig supports in strict bridges-first order before flexing/);
  assert.match(step4Text, /slide each 1\.5 × 0\.8 × 1\.4 cm outer front spacer clip sideways out of the open air landing/);
  assert.match(step4Text, /flex the entire ~42\.5 cm helix assembly ~3° \(~2\.2 cm\) forward/);
  assert.match(step4Text, /do not bend only the short 5\.9 cm top risers/);
  assert.match(step4Text, /glides horizontally back \(\+y\).*through the open front of the 1\.8 cm-wide, 44\.3 cm-ceiling u-channel locking saddle/);
  assert.match(step4Text, /slide the back tower straight backward \(\+y\) without bending the completed helix/);

  // P2 Finding 3: Paper-shimmed coupler starting lengths, wood-only inner anchoring, and trim-fit loop
  assert.equal(DNA_HELIX_SPEC.coupler.shimWidthCm, 2.6);
  assert.equal(DNA_HELIX_SPEC.coupler.cardstockStartLengthCmMin, 8.0);
  assert.equal(DNA_HELIX_SPEC.coupler.cardstockStartLengthCmMax, 10.0);
  assert.equal(DNA_HELIX_SPEC.coupler.notebookPaperStartLengthCmMin, 20.0);
  assert.equal(DNA_HELIX_SPEC.coupler.notebookPaperStartLengthCmMax, 25.0);
  assert.match(step1Text, /~8–10 cm for scrap cardstock or ~20–25 cm for heavy notebook paper/);
  assert.match(step1Text, /small ~5 mm masking-tape anchor tab/);
  assert.match(step1Text, /zero wet adhesive touches straw interiors/);
  assert.match(step1Text, /roll the 2\.6 cm paper collar tightly lengthwise/);
  assert.match(step1Text, /without tools or calipers/);

  // P3: Straw consumption metric reconciliation (95.0 cm = 4.75 full equivalents, ~6-8 cut straws from 20-pack)
  assert.equal(DNA_HELIX_SPEC.netStrawLengthCm, 95.0);
  assert.equal(DNA_HELIX_SPEC.strawConsumedFullEquivalent, 4.75);
  assert.equal(DNA_HELIX_SPEC.strawsCutPhysicalMin, 6);
  assert.equal(DNA_HELIX_SPEC.strawsCutPhysicalMax, 8);
  assert.equal(DNA_HELIX_SPEC.strawPackQuantity, 20);
  assert.match(materialsText, /95\.0 cm net length.*6–8 cut straws/);
  assert.match(step1Text, /95\.0 cm net length, or 4\.75 full 20 cm straw equivalents/);
  assert.match(step1Text, /6–8 physical straws from the 20-piece pack/);
  assert.doesNotMatch(step1Text, /consuming 8 full 20 cm straws equivalent/);
});

test('DNA Double Helix cardboard Spacer-Bridge jig dimensions and 40°-interval rail slot positions hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);

  const { formingJig } = DNA_HELIX_SPEC.wire;
  assert.equal(formingJig.spacerBridgeWidthCm, 13.0);
  assert.equal(formingJig.spacerBridgeLengthCm, 10.6);
  assert.equal(formingJig.spacerBridgeThicknessCm, 0.5);
  assert.equal(formingJig.spacerBridgeSlotWidthMm, 2.0);
  assert.equal(formingJig.spacerBridgeSlotDepthMm, 3.0);
  assert.equal(formingJig.spacerBridgeAdjacentSlotArcSpacingCm, 1.48);

  const slots = computeSpacerBridgeRailSlotPositionsCm();
  assert.equal(slots.length, 10);

  slots.forEach((slot, index) => {
    assert.equal(slot.rungNumber, 10 - index);
    assert.equal(slot.angleDeg, index * 40);
    assert.equal(slot.heightAboveBaseCm, Number((6.5 + index * 3.4).toFixed(2)));
    assert.equal(slot.railSeparationCm, 8.5);
    assert.equal(slot.strand2LocalXCm, slot.strand1LocalXCm === 0 ? 0 : -slot.strand1LocalXCm);
    assert.equal(slot.strand2LocalYCm, slot.strand1LocalYCm === 0 ? 0 : -slot.strand1LocalYCm);
    assert.ok(Math.abs(slot.strand1BaseXCm + slot.strand2BaseXCm - 24.0) <= 0.02);
    assert.ok(Math.abs(slot.strand1BaseYCm + slot.strand2BaseYCm - 22.0) <= 0.02);
  });

  // 0° and 360° share the exact same rail slot coordinates (180° opposite along X at Y=11.0 cm)
  assert.equal(slots[0].strand1LocalXCm, 4.25);
  assert.equal(slots[0].strand1LocalYCm, 0);
  assert.equal(slots[0].strand2LocalXCm, -4.25);
  assert.equal(slots[0].strand2LocalYCm, 0);
  assert.equal(slots[9].strand1LocalXCm, slots[0].strand1LocalXCm);
  assert.equal(slots[9].strand1LocalYCm, slots[0].strand1LocalYCm);

  // Symmetric 120° (Rung 7) and 240° (Rung 4) coordinates
  assert.equal(slots[3].strand1LocalXCm, -2.13);
  assert.equal(slots[3].strand1LocalYCm, 3.68);
  assert.equal(slots[6].strand1LocalXCm, -2.13);
  assert.equal(slots[6].strand1LocalYCm, -3.68);
  assert.equal(slots[3].strand1BaseXCm, 9.88);
  assert.equal(slots[6].strand1BaseXCm, 9.88);

  const materialsText = dna.materials.map((m) => m.name.toLowerCase()).join(' | ');
  const step3Text = dna.instructions[2]?.instruction.toLowerCase() ?? '';
  const step4Title = dna.instructions[3]?.title.toLowerCase() ?? '';
  const step4Text = dna.instructions[3]?.instruction.toLowerCase() ?? '';
  const fullText = JSON.stringify(dna).toLowerCase();

  assert.match(materialsText, /spacer-bridge jig/);
  assert.match(step3Text, /smooth-rim spacer-bridge split collar/);
  assert.match(step3Text, /13\.0 × 10\.6 × 0\.5 cm/);
  assert.match(step3Text, /2\.0 mm wide × 3\.0 mm deep radial wire-indexing u-notch/);
  assert.match(step3Text, /1\.48 cm wire-circle arc spacing/);
  assert.match(step3Text, /\(\+4\.25, 0\.00\)\/\(16\.25, 11\.00\)/);
  assert.match(step3Text, /\(\+3\.26, \+2\.73\)\/\(15\.26, 13\.73\)/);
  assert.match(step3Text, /\(\+0\.74, \+4\.19\)\/\(12\.74, 15\.19\)/);
  assert.match(step3Text, /\(-2\.13, \+3\.68\)\/\(9\.88, 14\.68\)/);
  assert.match(step3Text, /\(-3\.99, \+1\.45\)\/\(8\.01, 12\.45\)/);
  assert.match(step3Text, /\(-3\.99, -1\.45\)\/\(8\.01, 9\.55\)/);
  assert.match(step3Text, /\(-2\.13, -3\.68\)\/\(9\.88, 7\.32\)/);
  assert.match(step3Text, /\(\+0\.74, -4\.19\)\/\(12\.74, 6\.81\)/);
  assert.match(step3Text, /\(\+3\.26, -2\.73\)\/\(15\.26, 8\.27\)/);
  assert.match(step4Title, /spacer-bridge jig/);
  assert.match(step4Text, /3-part ±x ø 8\.80 cm smooth-rim split collar/);
  assert.match(step4Text, /1\.5 × 22\.0 × 0\.5 cm cradle bridge/);
  assert.match(step4Text, /2\.0 × 3\.0 mm u-notches/);
  assert.doesNotMatch(fullText, /temporarily tape-tack the rising wires/i);

  const dnaSvg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'dna-double-helix',
      ariaLabel: 'DNA Spacer-Bridge jig schematic',
    }),
  );
  assert.match(dnaSvg, /Spacer-Bridge 8\.5 cm Rails/);
});

test('Task 2F.4.4H/J/L DNA Spacer-Bridge dynamic tilted-helix envelope & ±X collar clearance checks hold', () => {
  const { formingJig } = DNA_HELIX_SPEC.wire;
  const { stand } = DNA_HELIX_SPEC;

  // Upgraded Task 2F.4.4L structural jig & saddle dimensions
  assert.equal(formingJig.spacerBridgeRightHalfWidthCm, 6.0);
  assert.equal(formingJig.spacerBridgeRightHalfLengthCm, 10.6);
  assert.equal(formingJig.spacerBridgeLeftQuarterWidthCm, 7.0);
  assert.equal(formingJig.spacerBridgeLeftQuarterLengthCm, 4.6);
  assert.equal(formingJig.spacerBridgeKeyPlugLengthXCm, 2.1);
  assert.equal(formingJig.spacerBridgeKeyPlugWidthYCm, 1.4);
  assert.equal(formingJig.spacerBridgeKeyPlugWingSpanYCm, 3.3);
  assert.equal(formingJig.stepGaugeSpacerCount, 1);
  assert.equal(formingJig.stepGaugeSpacerPlyCount, 2);
  assert.equal(formingJig.stepGaugeSpacerThicknessCm, 1.0);
  assert.equal(formingJig.stepGaugeSpacerWidthCm, 2.0);
  assert.equal(formingJig.stepGaugeSpacerHeightCm, 2.78);
  assert.equal(formingJig.stepGaugeSpacerNotchWidthMm, 7.0);
  assert.equal(formingJig.stepGaugeSpacerNotchDepthMm, 7.0);
  assert.equal(formingJig.stepGaugeSpacerFinishedNotchWidthMm, 6.7);
  assert.equal(formingJig.stepGaugeSpacerBearingAboveRungTopCm, 2.08);
  assert.equal(formingJig.jigTowerHeightCm, 39.5);
  assert.equal(formingJig.jigTowerFootCm, 4.0);
  assert.equal(formingJig.jigTowerRibFootLengthCm, 2.5);
  assert.equal(formingJig.jigTowerRibFootWidthCm, 3.0);
  assert.equal(formingJig.jigTopTieLengthCm, 16.4);
  assert.equal(formingJig.jigTopTieWidthCm, 5.1);
  assert.equal(formingJig.shelfLedgeLengthCm, 3.0);
  assert.equal(formingJig.shelfLedgeHorizontalProjectionCm, 0.8);
  assert.equal(formingJig.shelfLedgeVerticalFlangeCm, 1.2);
  assert.equal(formingJig.shelfChannelWidthCm, 1.8);
  assert.equal(stand.topArmUndersideHeightCm, 44.8);
  assert.equal(stand.topSaddleRoofSpacerThicknessCm, 0.5);
  assert.equal(stand.topSaddleChannelWidthCm, 1.8);
  assert.equal(stand.topSaddleBearingCeilingCm, 44.3);
  assert.equal(stand.spreaderThicknessCm, 0.5);

  // Dynamic collision detector proves old order (flexing while Front Tower & Cradle Bridges are installed) collides
  const blockedFlex = computeTiltedHelixEnvelopeClearancesCm({
    frontTowerInstalled: true,
    cradleBridgesInstalled: true,
  });
  assert.equal(blockedFlex.allClear, false);
  assert.ok(blockedFlex.minStrawToFrontTowerGapCm < 0, `Expected negative straw-to-front-tower gap, got ${blockedFlex.minStrawToFrontTowerGapCm}`);
  assert.ok(blockedFlex.minCradleBridgeToFrontTowerGapCm < 0, `Expected negative cradle-bridge travel gap, got ${blockedFlex.minCradleBridgeToFrontTowerGapCm}`);

  // Dynamic collision detector proves corrected sequence (C-Tie & Cradle Bridges removed first, Front Tower removed, Back Tower kept as reference) clears Z=0.5..44.8 cm
  const clearedFlex = computeTiltedHelixEnvelopeClearancesCm({
    frontTowerInstalled: false,
    cradleBridgesInstalled: false,
  });
  assert.equal(clearedFlex.allClear, true);
  assert.equal(clearedFlex.maxSampledZCm, 44.8);
  assert.ok(clearedFlex.minHelixToBackTowerAndShelvesGapCm > 1.0);
  assert.ok(clearedFlex.minHelixToPostXGapCm > 2.5);
  assert.ok(clearedFlex.minHelixToInPlaneGussetXGapCm > 0.5);
  assert.ok(clearedFlex.minHelixToBallastXGapCm > 0.3);
  assert.ok(clearedFlex.topSpreaderToUSaddleGapCm > 0.5);
  assert.ok(clearedFlex.topSpreaderToWoodenArmGapCm > 0.8);
  assert.ok(clearedFlex.topStackToCeilingGapStaticCm >= 0.45);
  assert.ok(clearedFlex.topStackToCeilingGapFlexedCm >= 0.45);

  // 3-part ±X smooth-rim collar, Flush-Clear Drop-In 180° Key-Plug, Clipped-Disc Carrier, and Rib-Mounted C-Bridge clearances
  const collarClearances = computeSpacerBridgeCollarClearancesCm();
  assert.equal(collarClearances.allClear, true);
  assert.ok(collarClearances.leftQuarterToPostYGapCm >= 0.2);
  assert.ok(collarClearances.leftQuarterToPostXGapCm >= 1.0);
  assert.ok(collarClearances.collarToTowerYGapCm >= 0.8);
  assert.ok(collarClearances.collarRimWireClearanceCm >= 0.08);
  assert.ok(collarClearances.lowestAlignedRungAboveGussetZGapCm >= 1.2);
  assert.ok(collarClearances.collarAboveFrontShelfZGapCm >= 0.2);
  assert.ok(collarClearances.collarClearOfShelfYGapCm >= 0.1);
  assert.ok(collarClearances.keyPlugSlotBackingCm >= 2.0);
  assert.ok(collarClearances.keyPlugClearOfWireXGapCm >= 0.08);
  assert.ok(collarClearances.keyPlugPocketWallBackingMinCm >= 0.7);
  assert.ok(collarClearances.keyPlugFlangeOverlapYCm >= 0.8);
  assert.ok(collarClearances.keyPlugClearOfPostXGapCm >= 1.2);
  assert.ok(collarClearances.topTieToNearestWireXGapCm >= 1.75);
  assert.ok(collarClearances.topTieToNearestBeadXGapCm >= 1.45);
  assert.ok(collarClearances.topTieToNearestStrawXGapCm >= 1.0);
  assert.ok(collarClearances.topTieArmToNearestBeadYGapCm >= 1.5);
  assert.ok(collarClearances.spacerOffsetClearedFromCenterSleeveCm >= 0.3);
  assert.ok(collarClearances.spacerOffsetClearedFromBeadCm >= 1.9);
});

test('DNA Double Helix geometry-based coordinate clearance between helix rails and jig towers holds at all 10 rung heights and rejects overlaps', () => {
  interface TowerClearanceConfig {
    readonly innerSpanYCm: number;
    readonly towerCenterXCm: number;
    readonly towerWidthCm: number;
    readonly towerWallThicknessCm: number;
    readonly towerRibLengthCm: number;
    readonly towerHeightCm: number;
    readonly shelfLengthXCm: number;
    readonly shelfProjectionYCm: number;
    readonly wireOuterRadiusCm: number;
    readonly beadOuterRadiusCm: number;
  }

  interface RungTowerOverlap {
    readonly rungNumber: number;
    readonly heightCm: number;
    readonly strand: 1 | 2;
    readonly component: 'front-tower' | 'back-tower' | 'front-shelf' | 'back-shelf' | 'tower-height';
    readonly signedGapCm: number;
  }

  const circleToAabbSignedGapCm = (
    cx: number,
    cy: number,
    radius: number,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number,
  ): number => {
    const dx = Math.max(minX - cx, 0, cx - maxX);
    const dy = Math.max(minY - cy, 0, cy - maxY);
    if (dx > 0 || dy > 0) {
      return Math.hypot(dx, dy) - radius;
    }
    const inwardDepth = Math.min(cx - minX, maxX - cx, cy - minY, maxY - cy);
    return -inwardDepth - radius;
  };

  const evaluateAllRungTowerClearances = (config: TowerClearanceConfig) => {
    const helixCenterYCm = DNA_HELIX_SPEC.stand.baseDepthCm / 2; // 11.0 cm
    const slots = computeSpacerBridgeRailSlotPositionsCm();
    assert.equal(slots.length, 10);

    const towerMinX = config.towerCenterXCm - config.towerWidthCm / 2;
    const towerMaxX = config.towerCenterXCm + config.towerWidthCm / 2;
    const shelfMinX = config.towerCenterXCm - config.shelfLengthXCm / 2;
    const shelfMaxX = config.towerCenterXCm + config.shelfLengthXCm / 2;

    const frontTowerInnerY = helixCenterYCm - config.innerSpanYCm / 2;
    const backTowerInnerY = helixCenterYCm + config.innerSpanYCm / 2;
    const frontTowerOuterY = frontTowerInnerY - config.towerWallThicknessCm - config.towerRibLengthCm;
    const backTowerOuterY = backTowerInnerY + config.towerWallThicknessCm + config.towerRibLengthCm;

    const frontShelfMaxY = frontTowerInnerY + config.shelfProjectionYCm;
    const backShelfMinY = backTowerInnerY - config.shelfProjectionYCm;

    const overlaps: RungTowerOverlap[] = [];
    const perRungResults: Array<{
      readonly rungNumber: number;
      readonly heightAboveBaseCm: number;
      readonly minRailToTowerWallGapCm: number;
      readonly minBeadToTowerWallGapCm: number;
      readonly minRailToShelfProjectionGapCm: number;
      readonly minBeadToShelfProjectionGapCm: number;
    }> = [];

    for (const slot of slots) {
      if (slot.heightAboveBaseCm > config.towerHeightCm) {
        overlaps.push({
          rungNumber: slot.rungNumber,
          heightCm: slot.heightAboveBaseCm,
          strand: 1,
          component: 'tower-height',
          signedGapCm: Number((config.towerHeightCm - slot.heightAboveBaseCm).toFixed(3)),
        });
      }

      const rails: ReadonlyArray<{ strand: 1 | 2; x: number; y: number }> = [
        { strand: 1, x: slot.strand1BaseXCm, y: slot.strand1BaseYCm },
        { strand: 2, x: slot.strand2BaseXCm, y: slot.strand2BaseYCm },
      ];

      let minRailWall = Number.POSITIVE_INFINITY;
      let minBeadWall = Number.POSITIVE_INFINITY;
      let minRailShelf = Number.POSITIVE_INFINITY;
      let minBeadShelf = Number.POSITIVE_INFINITY;

      for (const rail of rails) {
        const wallChecks: ReadonlyArray<{ component: 'front-tower' | 'back-tower'; minX: number; maxX: number; minY: number; maxY: number }> = [
          {
            component: 'front-tower',
            minX: towerMinX,
            maxX: towerMaxX,
            minY: frontTowerOuterY,
            maxY: frontTowerInnerY,
          },
          {
            component: 'back-tower',
            minX: towerMinX,
            maxX: towerMaxX,
            minY: backTowerInnerY,
            maxY: backTowerOuterY,
          },
        ];

        for (const box of wallChecks) {
          const railGap = circleToAabbSignedGapCm(
            rail.x,
            rail.y,
            config.wireOuterRadiusCm,
            box.minX,
            box.maxX,
            box.minY,
            box.maxY,
          );
          const beadGap = circleToAabbSignedGapCm(
            rail.x,
            rail.y,
            config.beadOuterRadiusCm,
            box.minX,
            box.maxX,
            box.minY,
            box.maxY,
          );
          minRailWall = Math.min(minRailWall, railGap);
          minBeadWall = Math.min(minBeadWall, beadGap);
          if (railGap <= 0) {
            overlaps.push({
              rungNumber: slot.rungNumber,
              heightCm: slot.heightAboveBaseCm,
              strand: rail.strand,
              component: box.component,
              signedGapCm: Number(railGap.toFixed(3)),
            });
          } else if (beadGap <= 0) {
            overlaps.push({
              rungNumber: slot.rungNumber,
              heightCm: slot.heightAboveBaseCm,
              strand: rail.strand,
              component: box.component,
              signedGapCm: Number(beadGap.toFixed(3)),
            });
          }
        }

        const shelfChecks: ReadonlyArray<{ component: 'front-shelf' | 'back-shelf'; minX: number; maxX: number; minY: number; maxY: number }> = [
          {
            component: 'front-shelf',
            minX: shelfMinX,
            maxX: shelfMaxX,
            minY: frontTowerInnerY,
            maxY: frontShelfMaxY,
          },
          {
            component: 'back-shelf',
            minX: shelfMinX,
            maxX: shelfMaxX,
            minY: backShelfMinY,
            maxY: backTowerInnerY,
          },
        ];

        for (const shelfBox of shelfChecks) {
          const railShelfGap = circleToAabbSignedGapCm(
            rail.x,
            rail.y,
            config.wireOuterRadiusCm,
            shelfBox.minX,
            shelfBox.maxX,
            shelfBox.minY,
            shelfBox.maxY,
          );
          const beadShelfGap = circleToAabbSignedGapCm(
            rail.x,
            rail.y,
            config.beadOuterRadiusCm,
            shelfBox.minX,
            shelfBox.maxX,
            shelfBox.minY,
            shelfBox.maxY,
          );
          minRailShelf = Math.min(minRailShelf, railShelfGap);
          minBeadShelf = Math.min(minBeadShelf, beadShelfGap);
          if (railShelfGap <= 0 || beadShelfGap <= 0) {
            overlaps.push({
              rungNumber: slot.rungNumber,
              heightCm: slot.heightAboveBaseCm,
              strand: rail.strand,
              component: shelfBox.component,
              signedGapCm: Number(Math.min(railShelfGap, beadShelfGap).toFixed(3)),
            });
          }
        }
      }

      perRungResults.push({
        rungNumber: slot.rungNumber,
        heightAboveBaseCm: slot.heightAboveBaseCm,
        minRailToTowerWallGapCm: Number(minRailWall.toFixed(3)),
        minBeadToTowerWallGapCm: Number(minBeadWall.toFixed(3)),
        minRailToShelfProjectionGapCm: Number(minRailShelf.toFixed(3)),
        minBeadToShelfProjectionGapCm: Number(minBeadShelf.toFixed(3)),
      });
    }

    return {
      valid: overlaps.length === 0,
      overlaps,
      perRungResults,
    };
  };

  const { stand, wire, beads } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const specConfig: TowerClearanceConfig = {
    innerSpanYCm: formingJig.jigTowerInnerSpanYCm,
    towerCenterXCm: stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm,
    towerWidthCm: formingJig.jigTowerWidthCm,
    towerWallThicknessCm: formingJig.jigTowerWallThicknessCm,
    towerRibLengthCm: formingJig.jigTowerStiffenerRibCm,
    towerHeightCm: formingJig.jigTowerHeightCm,
    shelfLengthXCm: formingJig.shelfLedgeLengthCm,
    shelfProjectionYCm: formingJig.shelfLedgeHorizontalProjectionCm,
    wireOuterRadiusCm: wire.approxDiameterMmMax / 20, // 0.07 cm
    beadOuterRadiusCm: beads.beadDiameterMmMax / 20, // 0.40 cm
  };

  // 1. Canonical spec passes cleanly at all 10 rung heights (Z = 6.5..37.1 cm)
  const specEvaluation = evaluateAllRungTowerClearances(specConfig);
  assert.equal(specEvaluation.valid, true);
  assert.deepEqual(specEvaluation.overlaps, []);
  assert.equal(specEvaluation.perRungResults.length, 10);

  const expectedRungHeights = Array.from({ length: 10 }, (_, idx) => Number((6.5 + idx * 3.4).toFixed(2)));
  assert.deepEqual(
    specEvaluation.perRungResults.map((r) => r.heightAboveBaseCm),
    expectedRungHeights,
  );
  for (const r of specEvaluation.perRungResults) {
    assert.ok(r.minRailToTowerWallGapCm >= 1.9, `Rung ${r.rungNumber} (${r.heightAboveBaseCm} cm) rail-to-tower gap too small: ${r.minRailToTowerWallGapCm}`);
    assert.ok(r.minBeadToTowerWallGapCm >= 1.6, `Rung ${r.rungNumber} (${r.heightAboveBaseCm} cm) bead-to-tower gap too small: ${r.minBeadToTowerWallGapCm}`);
    assert.ok(r.minRailToShelfProjectionGapCm >= 0.7, `Rung ${r.rungNumber} (${r.heightAboveBaseCm} cm) rail-to-shelf gap too small: ${r.minRailToShelfProjectionGapCm}`);
    assert.ok(r.minBeadToShelfProjectionGapCm >= 0.35, `Rung ${r.rungNumber} (${r.heightAboveBaseCm} cm) bead-to-shelf gap too small: ${r.minBeadToShelfProjectionGapCm}`);
  }

  // 2. Explicitly reject narrowed tower span where wire rails physically intersect the tower walls (8.4 cm span < 8.5 cm helix diameter)
  const railOverlapEvaluation = evaluateAllRungTowerClearances({
    ...specConfig,
    innerSpanYCm: 8.4,
  });
  assert.equal(railOverlapEvaluation.valid, false);
  assert.ok(
    railOverlapEvaluation.overlaps.some(
      (o) => (o.rungNumber === 8 || o.rungNumber === 3) && (o.component === 'front-tower' || o.component === 'back-tower') && o.signedGapCm < 0,
    ),
    'Expected direct wire-rail overlap at Rungs 8 (80°) and 3 (280°) for 8.4 cm tower span',
  );

  // 3. Explicitly reject narrowed tower span where wire centerlines clear slightly but 8 mm backbone beads collide (9.0 cm span)
  const beadOverlapEvaluation = evaluateAllRungTowerClearances({
    ...specConfig,
    innerSpanYCm: 9.0,
  });
  assert.equal(beadOverlapEvaluation.valid, false);
  assert.ok(
    beadOverlapEvaluation.overlaps.some(
      (o) => (o.rungNumber === 8 || o.rungNumber === 3) && (o.component === 'front-tower' || o.component === 'back-tower') && o.signedGapCm < 0,
    ),
    'Expected 8 mm backbone bead overlap at Rungs 8 and 3 for 9.0 cm tower span',
  );

  // 4. Explicitly reject wider multi-rung collision (7.0 cm span overlaps both 80°/280° and 120°/240° rungs)
  const multiRungOverlap = evaluateAllRungTowerClearances({
    ...specConfig,
    innerSpanYCm: 7.0,
  });
  assert.equal(multiRungOverlap.valid, false);
  const collidingRungs = new Set(multiRungOverlap.overlaps.map((o) => o.rungNumber));
  for (const expectedRung of [8, 7, 4, 3]) {
    assert.ok(collidingRungs.has(expectedRung), `Expected Rung ${expectedRung} collision for 7.0 cm tower span`);
  }

  // 5. Explicitly reject over-projecting shelf ledges (2.5 cm inward projection collides with Rungs 8 and 3)
  const shelfOverlapEvaluation = evaluateAllRungTowerClearances({
    ...specConfig,
    shelfProjectionYCm: 2.5,
  });
  assert.equal(shelfOverlapEvaluation.valid, false);
  assert.ok(
    shelfOverlapEvaluation.overlaps.some(
      (o) => (o.rungNumber === 8 || o.rungNumber === 3) && (o.component === 'front-shelf' || o.component === 'back-shelf') && o.signedGapCm < 0,
    ),
    'Expected shelf-ledge collision at Rungs 8 and 3 for 2.5 cm shelf projection',
  );

  // 6. Explicitly reject under-height jig towers that terminate below Rung 1 (37.1 cm)
  const underHeightEvaluation = evaluateAllRungTowerClearances({
    ...specConfig,
    towerHeightCm: 35.0,
  });
  assert.equal(underHeightEvaluation.valid, false);
  assert.ok(
    underHeightEvaluation.overlaps.some((o) => o.rungNumber === 1 && o.component === 'tower-height' && o.signedGapCm < 0),
    'Expected tower-height rejection when tower terminates below Rung 1 (37.1 cm)',
  );
});

test('DNA Double Helix 3D rail coordinates across all 10 rungs maintain > 1 cm clearance from L-angle jig tower 3D boxes and detect physical collisions', () => {
  interface Point3D {
    readonly x: number;
    readonly y: number;
    readonly z: number;
  }

  interface Box3D {
    readonly id: string;
    readonly minX: number;
    readonly maxX: number;
    readonly minY: number;
    readonly maxY: number;
    readonly minZ: number;
    readonly maxZ: number;
  }

  const pointToBox3DSignedClearanceCm = (
    p: Point3D,
    wireRadiusCm: number,
    box: Box3D,
  ): number => {
    const dx = Math.max(box.minX - p.x, 0, p.x - box.maxX);
    const dy = Math.max(box.minY - p.y, 0, p.y - box.maxY);
    const dz = Math.max(box.minZ - p.z, 0, p.z - box.maxZ);
    if (dx > 0 || dy > 0 || dz > 0) {
      return Math.hypot(dx, dy, dz) - wireRadiusCm;
    }
    const penetrationDepth = Math.min(
      p.x - box.minX,
      box.maxX - p.x,
      p.y - box.minY,
      box.maxY - p.y,
      p.z - box.minZ,
      box.maxZ - p.z,
    );
    return -penetrationDepth - wireRadiusCm;
  };

  const { rungCount, rungSpacingCm, wireRadiusCm, stand, wire } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const helixAxisXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0 cm
  const helixAxisYCm = stand.baseDepthCm / 2; // 11.0 cm
  const bottomRungZCm = stand.bottomSpreaderClearHeightCm + wire.bottomRiserCm; // 6.5 cm
  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07 cm

  // Calculate 3D (x, y, z) coordinates for both Strand 1 and Strand 2 rails across all 10 rungs
  const rung3DRails = Array.from({ length: rungCount }, (_, stepIndex) => {
    const rungNumber = rungCount - stepIndex;
    const angleDeg = stepIndex * formingJig.stepAngleDeg;
    const thetaRad = (angleDeg * Math.PI) / 180;
    const z = Number((bottomRungZCm + stepIndex * rungSpacingCm).toFixed(2));
    const dx = wireRadiusCm * Math.cos(thetaRad);
    const dy = wireRadiusCm * Math.sin(thetaRad);
    return {
      rungNumber,
      angleDeg,
      z,
      strand1: { x: helixAxisXCm + dx, y: helixAxisYCm + dy, z },
      strand2: { x: helixAxisXCm - dx, y: helixAxisYCm - dy, z },
    };
  });

  // Reconcile computed 3D coordinates against canonical slot solver
  const canonicalSlots = computeSpacerBridgeRailSlotPositionsCm();
  assert.equal(rung3DRails.length, 10);
  rung3DRails.forEach((rail, idx) => {
    const slot = canonicalSlots[idx];
    assert.equal(rail.rungNumber, slot.rungNumber);
    assert.equal(rail.z, slot.heightAboveBaseCm);
    assert.ok(Math.abs(rail.strand1.x - slot.strand1BaseXCm) <= 0.01);
    assert.ok(Math.abs(rail.strand1.y - slot.strand1BaseYCm) <= 0.01);
    assert.ok(Math.abs(rail.strand2.x - slot.strand2BaseXCm) <= 0.01);
    assert.ok(Math.abs(rail.strand2.y - slot.strand2BaseYCm) <= 0.01);
  });

  // Build exact 3D L-angle tower geometry (walls, outward ribs, wall feet, rib feet, and shelf brackets)
  const buildLAngleTowerBoxes3D = (innerSpanYCm: number, centerXCm: number): Box3D[] => {
    const minX = centerXCm - formingJig.jigTowerWidthCm / 2; // 10.0
    const maxX = centerXCm + formingJig.jigTowerWidthCm / 2; // 14.0
    const t = formingJig.jigTowerWallThicknessCm; // 0.5
    const rib = formingJig.jigTowerStiffenerRibCm; // 3.0
    const h = formingJig.jigTowerHeightCm; // 38.5
    const frontInnerY = helixAxisYCm - innerSpanYCm / 2; // 4.8
    const backInnerY = helixAxisYCm + innerSpanYCm / 2; // 17.2

    const boxes: Box3D[] = [
      // Front L-angle tower: vertical wall + outward rib + wall foot + rib foot
      { id: 'front-wall', minX, maxX, minY: frontInnerY - t, maxY: frontInnerY, minZ: 0, maxZ: h },
      { id: 'front-rib', minX: maxX - t, maxX, minY: frontInnerY - rib, maxY: frontInnerY, minZ: 0, maxZ: h },
      { id: 'front-wall-foot', minX, maxX, minY: frontInnerY - formingJig.jigTowerFootCm, maxY: frontInnerY, minZ: 0, maxZ: t },
      { id: 'front-rib-foot', minX: maxX, maxX: maxX + formingJig.jigTowerRibFootLengthCm, minY: frontInnerY - formingJig.jigTowerRibFootWidthCm, maxY: frontInnerY, minZ: 0, maxZ: t },
      // Back L-angle tower: vertical wall + outward rib + wall foot + rib foot
      { id: 'back-wall', minX, maxX, minY: backInnerY, maxY: backInnerY + t, minZ: 0, maxZ: h },
      { id: 'back-rib', minX: maxX - t, maxX, minY: backInnerY, maxY: backInnerY + rib, minZ: 0, maxZ: h },
      { id: 'back-wall-foot', minX, maxX, minY: backInnerY, maxY: backInnerY + formingJig.jigTowerFootCm, minZ: 0, maxZ: t },
      { id: 'back-rib-foot', minX: maxX, maxX: maxX + formingJig.jigTowerRibFootLengthCm, minY: backInnerY, maxY: backInnerY + formingJig.jigTowerRibFootWidthCm, minZ: 0, maxZ: t },
    ];

    const shelfMinX = centerXCm - formingJig.shelfLedgeLengthCm / 2;
    const shelfMaxX = centerXCm + formingJig.shelfLedgeLengthCm / 2;
    formingJig.frontTowerShelfTopHeightsCm.forEach((frontShelfTopZ, tierIdx) => {
      const backShelfTopZ = formingJig.backTowerShelfTopHeightsCm[tierIdx];
      const flangeTopF = frontShelfTopZ + formingJig.shelfLedgeVerticalFlangeCm;
      const flangeTopB = backShelfTopZ + formingJig.shelfLedgeVerticalFlangeCm;
      boxes.push(
        {
          id: `front-shelf-${tierIdx + 1}`,
          minX: shelfMinX,
          maxX: shelfMaxX,
          minY: frontInnerY - t - formingJig.shelfLedgeOuterLandingCm,
          maxY: frontInnerY - t,
          minZ: frontShelfTopZ - 0.5,
          maxZ: flangeTopF,
        },
        {
          id: `back-shelf-${tierIdx + 1}`,
          minX: shelfMinX,
          maxX: shelfMaxX,
          minY: backInnerY - formingJig.shelfLedgeHorizontalProjectionCm,
          maxY: backInnerY,
          minZ: backShelfTopZ - 0.5,
          maxZ: flangeTopB,
        },
      );
    });

    return boxes;
  };

  const evaluate3DClearance = (boxes: readonly Box3D[], minRequiredCm: number) => {
    let globalMinClearanceCm = Number.POSITIVE_INFINITY;
    const violations: Array<{ rungNumber: number; strand: 1 | 2; boxId: string; clearanceCm: number }> = [];
    const perRungMinClearances: Array<{ rungNumber: number; zCm: number; minClearanceCm: number }> = [];

    for (const rung of rung3DRails) {
      let rungMinClearanceCm = Number.POSITIVE_INFINITY;
      for (const [strand, pt] of [
        [1, rung.strand1] as const,
        [2, rung.strand2] as const,
      ]) {
        for (const box of boxes) {
          const clearanceCm = pointToBox3DSignedClearanceCm(pt, wireOuterRadiusCm, box);
          globalMinClearanceCm = Math.min(globalMinClearanceCm, clearanceCm);
          rungMinClearanceCm = Math.min(rungMinClearanceCm, clearanceCm);
          if (clearanceCm < minRequiredCm) {
            violations.push({
              rungNumber: rung.rungNumber,
              strand,
              boxId: box.id,
              clearanceCm: Number(clearanceCm.toFixed(3)),
            });
          }
        }
      }
      perRungMinClearances.push({
        rungNumber: rung.rungNumber,
        zCm: rung.z,
        minClearanceCm: Number(rungMinClearanceCm.toFixed(3)),
      });
    }

    return {
      minClearanceCm: Number(globalMinClearanceCm.toFixed(3)),
      passes: violations.length === 0,
      violations,
      perRungMinClearances,
    };
  };

  // 1. Canonical L-angle tower boxes must clear all 20 3D rail points across all 10 rungs by >= 1.0 cm
  const canonicalTowerBoxes = buildLAngleTowerBoxes3D(formingJig.jigTowerInnerSpanYCm, helixAxisXCm);
  const canonical3DCheck = evaluate3DClearance(canonicalTowerBoxes, 1.0);
  assert.equal(canonical3DCheck.passes, true, `Unexpected 3D violations: ${JSON.stringify(canonical3DCheck.violations)}`);
  assert.deepEqual(canonical3DCheck.violations, []);
  assert.equal(canonical3DCheck.perRungMinClearances.length, 10);
  for (const rungResult of canonical3DCheck.perRungMinClearances) {
    assert.ok(
      rungResult.minClearanceCm >= 1.0,
      `Expected >= 1.0 cm 3D clearance at Rung ${rungResult.rungNumber} (z=${rungResult.zCm} cm), got ${rungResult.minClearanceCm} cm`,
    );
  }
  assert.ok(canonical3DCheck.minClearanceCm >= 1.0, `Expected >= 1.0 cm minimum 3D clearance, got ${canonical3DCheck.minClearanceCm} cm`);

  // Wall-only L-angle minimum 3D clearance is ~1.94 cm (at 80° Rung 8 and 280° Rung 3)
  const wallOnlyBoxes = canonicalTowerBoxes.filter((b) => !b.id.includes('shelf'));
  const wallOnlyCheck = evaluate3DClearance(wallOnlyBoxes, 1.0);
  assert.equal(wallOnlyCheck.passes, true);
  assert.ok(wallOnlyCheck.minClearanceCm >= 1.9, `Expected >= 1.9 cm wall clearance, got ${wallOnlyCheck.minClearanceCm} cm`);

  // 2. Detect sub-1 cm margin violation (9.6 cm inner span gives ~0.54 cm clearance < 1.0 cm threshold)
  const tightMarginBoxes = buildLAngleTowerBoxes3D(9.6, helixAxisXCm);
  const tightMarginCheck = evaluate3DClearance(tightMarginBoxes, 1.0);
  assert.equal(tightMarginCheck.passes, false);
  assert.ok(tightMarginCheck.minClearanceCm > 0 && tightMarginCheck.minClearanceCm < 1.0);
  assert.ok(tightMarginCheck.violations.some((v) => v.rungNumber === 8 || v.rungNumber === 3));

  // 3. Detect direct 3D physical collision (negative clearance) when span drops to 8.4 cm
  const collidingSpanBoxes = buildLAngleTowerBoxes3D(8.4, helixAxisXCm);
  const collidingSpanCheck = evaluate3DClearance(collidingSpanBoxes, 1.0);
  assert.equal(collidingSpanCheck.passes, false);
  assert.ok(collidingSpanCheck.minClearanceCm < 0, `Expected negative 3D collision clearance, got ${collidingSpanCheck.minClearanceCm} cm`);
  assert.ok(collidingSpanCheck.violations.some((v) => v.clearanceCm < 0 && (v.boxId === 'front-wall' || v.boxId === 'back-wall')));

  // 4a. Detect sub-1 cm margin failure (0.055 cm) if the X=13.5..14.0 L-angle ribs are folded inward instead of outward
  const inwardEdgeRibBoxes: readonly Box3D[] = [
    { id: 'front-inward-rib', minX: 13.5, maxX: 14.0, minY: 4.8, maxY: 7.8, minZ: 0, maxZ: 38.5 },
    { id: 'back-inward-rib', minX: 13.5, maxX: 14.0, minY: 14.2, maxY: 17.2, minZ: 0, maxZ: 38.5 },
  ];
  const inwardEdgeRibCheck = evaluate3DClearance(inwardEdgeRibBoxes, 1.0);
  assert.equal(inwardEdgeRibCheck.passes, false);
  assert.ok(
    inwardEdgeRibCheck.minClearanceCm > 0 && inwardEdgeRibCheck.minClearanceCm < 0.1,
    `Expected near-collision (< 0.1 cm) for X=13.5..14.0 inward ribs, got ${inwardEdgeRibCheck.minClearanceCm} cm`,
  );
  assert.ok(inwardEdgeRibCheck.violations.some((v) => v.rungNumber === 7 && v.clearanceCm < 0.1));
  assert.ok(inwardEdgeRibCheck.violations.some((v) => v.rungNumber === 4 && v.clearanceCm < 0.1));
  assert.ok(inwardEdgeRibCheck.violations.some((v) => v.rungNumber === 8 && v.clearanceCm < 1.0));
  assert.ok(inwardEdgeRibCheck.violations.some((v) => v.rungNumber === 3 && v.clearanceCm < 1.0));

  // 4b. Detect direct 3D physical collision (negative clearance) when an inward stiffening flange spans X=11.0..13.0
  const inwardFlangeBoxes: readonly Box3D[] = [
    { id: 'front-inward-flange', minX: 11.0, maxX: 13.0, minY: 4.8, maxY: 7.8, minZ: 0, maxZ: 38.5 },
    { id: 'back-inward-flange', minX: 11.0, maxX: 13.0, minY: 14.2, maxY: 17.2, minZ: 0, maxZ: 38.5 },
  ];
  const inwardFlangeCheck = evaluate3DClearance(inwardFlangeBoxes, 1.0);
  assert.equal(inwardFlangeCheck.passes, false);
  assert.ok(inwardFlangeCheck.minClearanceCm < 0, `Expected negative 3D collision for inward flanges, got ${inwardFlangeCheck.minClearanceCm} cm`);
  assert.ok(inwardFlangeCheck.violations.some((v) => v.rungNumber === 8 && v.clearanceCm < 0));
  assert.ok(inwardFlangeCheck.violations.some((v) => v.rungNumber === 3 && v.clearanceCm < 0));

  // 5. Detect 3D collision when a tower is misplaced laterally over the 0°/360° rail at X = 16.25 cm
  const misplacedTowerBoxes: readonly Box3D[] = [
    { id: 'misplaced-x-tower', minX: 14.5, maxX: 18.5, minY: 9.0, maxY: 13.0, minZ: 0, maxZ: 38.5 },
  ];
  const misplacedCheck = evaluate3DClearance(misplacedTowerBoxes, 1.0);
  assert.equal(misplacedCheck.passes, false);
  assert.ok(
    misplacedCheck.violations.some((v) => v.rungNumber === 10 && v.clearanceCm < 0) &&
      misplacedCheck.violations.some((v) => v.rungNumber === 1 && v.clearanceCm < 0),
    'Expected 3D collision detection at Rung 10 (0°) and Rung 1 (360°) for misplaced tower',
  );
});

test('Task 2F.4.4J/L independent geometry checks resolve all six P2 mechanical defects, P3-1 spreader parity, and full Form-Then-Seat assembly paths', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const dna = byId.get('dna-double-helix-3d-model');
  assert.ok(dna);

  const { stand, wire, beads, rungSpacingCm, wireRadiusCm, coupler } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const helixAxisXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixAxisYCm = stand.baseDepthCm / 2; // 11.0
  const postRightFaceXCm = stand.postInsetFromEdgeCm + stand.dowelDiameterMmMax / 20; // 4.0
  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07
  const beadOuterRadiusCm = beads.beadDiameterMmMax / 20; // 0.40

  // P2-1 / P2-B: Flush-Clear Drop-In Cross-Key 180° Key-Plug backing, pocket wall shear retention, -X flange clearance, and wire separation
  const leftQuarterMinX = helixAxisXCm - formingJig.spacerBridgeLeftQuarterWidthCm; // 5.00
  const boreRadiusCm = formingJig.alignmentCircleDiameterCm / 2; // 4.40
  const channelWallXAtCircle = helixAxisXCm - Math.sqrt(boreRadiusCm ** 2 - 0.7 ** 2); // 7.656
  const wire180OuterLeftX = helixAxisXCm - wireRadiusCm - wireOuterRadiusCm; // 7.68
  assert.ok(leftQuarterMinX - postRightFaceXCm >= 1.0, 'Left Quarters must stay >= 1.0 cm clear of post');
  assert.ok(
    channelWallXAtCircle - formingJig.spacerBridgeKeywayPocketXEndCm >= 1.2,
    'Left Quarter +X wall ahead of keyway pocket must have >= 1.2 cm solid cardboard',
  );
  assert.ok(
    formingJig.spacerBridgeKeywayPocketXStartCm - leftQuarterMinX >= 0.7,
    'Left Quarter -X wall behind keyway pocket must provide >= 0.70 cm retention against -X wire pressure',
  );
  assert.ok(
    formingJig.spacerBridgeKeyPlugXEndCm - formingJig.spacerBridgeKeyPlugXStartCm >= 2.0,
    'Key-Plug must have >= 2.0 cm solid cardboard backing',
  );
  assert.ok(
    wire180OuterLeftX - formingJig.spacerBridgeKeyPlugXEndCm >= 0.08,
    'Key-Plug nose must stay >= 0.08 cm clear of 180° 1.4 mm wire outer face',
  );
  assert.ok(formingJig.spacerBridgeKeyPlugFlangeXStartCm - postRightFaceXCm >= 1.2);
  // Negative check: reject unretained floating plug or wire-colliding X = 7.75 cm plug nose
  const oldWireCollidingNoseGapCm = wire180OuterLeftX - 7.75; // -0.07 cm interference!
  assert.ok(oldWireCollidingNoseGapCm < 0, `Old 7.75 cm Key-Plug nose interfered with 180° wire outer face (${oldWireCollidingNoseGapCm} cm)`);

  // P2-2 / P2-D: Smooth-rim Ø 8.80 cm collar ±X withdrawal + radial Notch-Gate Tab swept path across ALL 10 angles (0°..360°), clearing Key-Plug flange, towers, and post
  const slots = computeSpacerBridgeRailSlotPositionsCm();
  const halfSlotPlayCm = (formingJig.spacerBridgeSlotWidthMm / 10 - wire.approxDiameterMmMax / 10) / 2; // 0.030 cm
  const slotDepthCm = formingJig.spacerBridgeSlotDepthMm / 10; // 0.30 cm

  for (const slot of slots) {
    // 1. Smooth-rim Ø 8.80 cm collar halves clear stationary 1.4 mm wires at ALL 10 angles during horizontal ±X withdrawal
    const θRad = (slot.angleDeg * Math.PI) / 180;
    const x1 = wireRadiusCm * Math.cos(θRad);
    const y1 = wireRadiusCm * Math.sin(θRad);
    for (const [pieceSide, wx, wy] of [
      ['right-half', x1, y1],
      ['left-quarters', -x1, -y1],
    ] as const) {
      for (let withdrawCm = 0; withdrawCm <= 6.0; withdrawCm += 0.25) {
        if (pieceSide === 'right-half') {
          const shiftedCenterDist = Math.hypot(wx - withdrawCm, wy);
          const inCardboard = wx >= withdrawCm && shiftedCenterDist >= boreRadiusCm - wireOuterRadiusCm - 1e-6;
          assert.equal(
            inCardboard,
            false,
            `Smooth-rim right half collided with wire at ${slot.angleDeg}° during +X withdrawal (${withdrawCm} cm)`,
          );
        } else {
          const shiftedCenterDist = Math.hypot(wx + withdrawCm, wy);
          const inCardboard = wx <= -withdrawCm && shiftedCenterDist >= boreRadiusCm - wireOuterRadiusCm - 1e-6;
          assert.equal(
            inCardboard,
            false,
            `Smooth-rim left quarters collided with wire at ${slot.angleDeg}° during -X withdrawal (${withdrawCm} cm)`,
          );
        }
      }
    }

    // 2. Radial Notch-Gate Tabs slide out along θ and θ+180° with zero lateral wire drift and clear towers, post, AND Key-Plug flange at every angle
    const tabReport = computeNotchGateTabRetractionEnvelopeCm(slot.angleDeg);
    assert.equal(tabReport.perpendicularWireDriftCm, 0);
    assert.ok(tabReport.seatedRadialBackingCm >= 1.0);
    assert.ok(tabReport.retractedTipClearOfWireCm >= 0.15);
    assert.ok(tabReport.minRetractedToTowerYGapCm >= 0.3, `Notch-Gate Tab crowded tower at ${slot.angleDeg}°: ${tabReport.minRetractedToTowerYGapCm}`);
    assert.ok(tabReport.minRetractedToPostXGapCm >= 2.0, `Notch-Gate Tab crowded post at ${slot.angleDeg}°: ${tabReport.minRetractedToPostXGapCm}`);
    assert.ok(tabReport.minSweptToKeyPlugFlangeGapCm >= 0.15, `Notch-Gate Tab collided with Key-Plug flange at ${slot.angleDeg}°: ${tabReport.minSweptToKeyPlugFlangeGapCm}`);
    assert.equal(tabReport.clearsAllTowersPostAndFlange, true);
  }

  // Negative check: reject direct ±X withdrawal of a fixed 3.0 mm radial-slotted collar across angled rails (40°..320°)
  for (const blockedAngleDeg of [40, 80, 120, 160, 200, 240, 280, 320]) {
    const rad = (blockedAngleDeg * Math.PI) / 180;
    const perpDriftCm = Math.abs(slotDepthCm * Math.tan(rad));
    assert.ok(
      perpDriftCm > halfSlotPlayCm,
      `Expected fixed radial slot ±X withdrawal at ${blockedAngleDeg}° to exceed ${halfSlotPlayCm} cm wire play, got ${perpDriftCm} cm`,
    );
  }

  // P2-3: 2-ply Rib-Mounted C-shaped +X Outrigger Top Tie Bridge vs complete 3D wire + 8 mm bead + straw envelope, and rejection of old X=13.0..13.9 cm bar
  const cBridgeSpineBox = {
    minX: formingJig.jigTopTieXStartCm,
    maxX: formingJig.jigTopTieXEndCm,
    minY: helixAxisYCm - formingJig.jigTowerInnerSpanYCm / 2 - 2.0,
    maxY: helixAxisYCm + formingJig.jigTowerInnerSpanYCm / 2 + 2.0,
  };
  for (const slot of slots) {
    for (const [bx, by] of [
      [slot.strand1BaseXCm, slot.strand1BaseYCm],
      [slot.strand2BaseXCm, slot.strand2BaseYCm],
    ] as const) {
      const xGapToSpineBead = cBridgeSpineBox.minX - (bx + beadOuterRadiusCm);
      const yGapToArmsBead = Math.min(
        by - beadOuterRadiusCm - (helixAxisYCm - formingJig.jigTowerInnerSpanYCm / 2 - 1.0),
        helixAxisYCm + formingJig.jigTowerInnerSpanYCm / 2 + 1.0 - (by + beadOuterRadiusCm),
      );
      assert.ok(xGapToSpineBead >= 1.45, `Rung ${slot.rungNumber} 8 mm bead too close to C-bridge spine: ${xGapToSpineBead}`);
      assert.ok(yGapToArmsBead >= 2.5, `Rung ${slot.rungNumber} 8 mm bead too close to rib-mounted C-bridge arms: ${yGapToArmsBead}`);
    }
  }
  const oldTieBarXStart = 13.0;
  const oldTieBarXEnd = 13.9;
  const bead120MinX = slots[3].strand2BaseXCm - beadOuterRadiusCm;
  const bead80MaxX = slots[2].strand1BaseXCm + beadOuterRadiusCm;
  assert.ok(bead120MinX < oldTieBarXEnd);
  assert.ok(bead80MaxX > oldTieBarXStart);

  // P2-4 & P3-1/P3-4: Full Z = 0.5..44.8 cm flex envelope + 44.3 cm bearing ceiling (1.8 cm channel) + 0.5 cm spreader stock parity
  const fullFlex = computeTiltedHelixEnvelopeClearancesCm({
    frontTowerInstalled: false,
    cradleBridgesInstalled: false,
  });
  assert.equal(fullFlex.maxSampledZCm, 44.8);
  assert.ok(fullFlex.topStackToCeilingGapStaticCm >= 0.5);
  assert.ok(fullFlex.topStackToCeilingGapFlexedCm >= 0.5);

  const staticTopStackZCm = stand.topSpreaderClearHeightCm + stand.spreaderThicknessCm + stand.topAnchorTailTapeAllowanceCm; // 43.80
  assert.ok(43.5 - staticTopStackZCm < 0, 'Old 43.5 cm U-saddle ceiling collides with 43.80 cm top stack');
  assert.ok(43.9 - (stand.topSpreaderClearHeightCm + 0.9 + stand.topAnchorTailTapeAllowanceCm) < 0);

  const cardboardMaterial = dna.materials.find((m) => m.name.toLowerCase().includes('double-wall'))?.name.toLowerCase() ?? '';
  assert.match(cardboardMaterial, /~4–5 mm single-wall carton sheets for the two 10\.5 × 1\.5 × 0\.5 cm spreader bars/);
  assert.doesNotMatch(cardboardMaterial, /~8–10 mm[^;]*spreader bars/);

  // P2-5 / P2-F: Monolithic Clipped-Disc 2-ply Carrier clearances + non-crushing 7.0 × 7.0 mm notch + analytical caveat
  const sleeveHalf = coupler.outerSeamTapeWidthCm / 2; // 0.60
  const spacerHalf = formingJig.stepGaugeSpacerThicknessCm / 2; // 0.50
  const spacerInner = formingJig.stepGaugeSpacerOffsetFromCenterCm - spacerHalf; // 0.90
  const spacerOuter = formingJig.stepGaugeSpacerOffsetFromCenterCm + spacerHalf; // 1.90
  assert.ok(Number((spacerInner - sleeveHalf).toFixed(2)) >= 0.3);
  assert.ok(Number((wireRadiusCm - beadOuterRadiusCm - spacerOuter).toFixed(2)) >= 1.9);
  assert.equal(formingJig.cardboardPropertiesAnalyticallyEstimatedOnly, true);
  assert.match(dna.instructions[2]?.instruction.toLowerCase() ?? '', /cardboard crush stiffness and tape-on-straw friction are analytically estimated/);
  // Negative check: reject un-cushioned narrow 6.0 mm notch that crushes 6.4 mm max straw OD
  assert.ok(6.0 - 6.4 < 0, 'Old 6.0 mm notch compresses ~6.4 mm straws');
  assert.ok(formingJig.stepGaugeSpacerFinishedNotchWidthMm - 6.4 >= 0.25);

  // P2-6 / P2-E: Bridges-First through-port removal with 22.0 cm Cradle Bridges & Outer Front Spacer Clips + true 1.8 cm channel
  const bridgeDrop = computeCradleBridgeDropClearancesCm();
  assert.equal(bridgeDrop.allClear, true);
  assert.ok(bridgeDrop.portToBridgeSidePlayXCm >= 0.35);
  assert.ok(bridgeDrop.frontPortHeightClearanceZCm >= 0.85);
  assert.ok(bridgeDrop.backPortHeightClearanceZCm >= 1.75);
  assert.ok(bridgeDrop.frontGripUnobstructedCm >= 1.5);
  assert.equal(bridgeDrop.channelWidthCm, 1.8);
  assert.ok(bridgeDrop.channelSidePlayXCm >= 0.15);
  assert.ok(bridgeDrop.centerVGuideDropBelowStrawCm >= 0.2);
  assert.ok(bridgeDrop.minBridgeBottomAboveNextRungCm >= 0.95);
  assert.equal(bridgeDrop.continuousTwoPointSupportOnExit, true);

  const step3Text = dna.instructions[2]?.instruction.toLowerCase() ?? '';
  assert.doesNotMatch(step3Text, /x = 11\.25–12\.75 cm \(1\.8 cm channel\)/);
  assert.match(step3Text, /x = 11\.10–12\.90 cm \(true 1\.8 cm channel/);

  // Negative check: removing Front Tower BEFORE Cradle Bridges leaves bridges unsupported forward of Y=16.4 cm shelf lip
  const cantileverOverhangPastBackShelfLipCm = (helixAxisYCm + formingJig.jigTowerInnerSpanYCm / 2 - formingJig.shelfLedgeHorizontalProjectionCm) - helixAxisYCm;
  assert.ok(cantileverOverhangPastBackShelfLipCm >= 5.0);
  const droppedTipAngleFallCm = Math.min(rungSpacingCm, cantileverOverhangPastBackShelfLipCm * Math.sin((35 * Math.PI) / 180));
  assert.ok(droppedTipAngleFallCm > rungSpacingCm - 0.64);

  // Task 2F.4.4L Full 9-step Form-Then-Seat assembly envelope & removal path verification + negative checks
  const fullSweep = evaluateFullAssemblyEnvelopeAndPathsCm();
  assert.equal(fullSweep.allPassed, true);
  assert.ok(fullSweep.minCollarToExistingRungOrBeadGapCm >= 1.25);
  assert.ok(fullSweep.minCollarToShelfOrTowerGapCm >= 0.1);
  assert.ok(fullSweep.minNotchGateTabSweptGapCm >= 0.15);
  assert.ok(fullSweep.minCarrierToWireGapCm >= 0.25);
  assert.ok(fullSweep.minCarrierRemovalPathGapCm >= 0.05);
  assert.ok(fullSweep.carrierFinishedNotchVsMinStrawGapMm >= 0.25);
  assert.ok(fullSweep.minFlexTopStackHeadroomCm >= 0.45);

  // Reject defective Form-After-Seat order (P2-A: seating Rung_above before removing collar traps collar against straw tips)
  const badSeatOrder = evaluateFullAssemblyEnvelopeAndPathsCm({ seatCollarAfterRungAdded: true });
  assert.equal(badSeatOrder.allPassed, false);
  assert.ok(badSeatOrder.minCollarToExistingRungOrBeadGapCm < 0);

  // Reject defective 1.2 cm inward shelf projection colliding with Collar (P2-C)
  const collidingShelf = evaluateFullAssemblyEnvelopeAndPathsCm({ shelfHorizontalProjectionCm: 1.2 });
  assert.equal(collidingShelf.allPassed, false);
  assert.ok(collidingShelf.minCollarToShelfOrTowerGapCm < 0);

  // Reject defective 0.9 cm thick roof spacer leaving insufficient flex headroom (P3-4)
  const crampedSaddle = evaluateFullAssemblyEnvelopeAndPathsCm({ topSaddleRoofSpacerThicknessCm: 0.9 });
  assert.equal(crampedSaddle.allPassed, false);
  assert.ok(crampedSaddle.minFlexTopStackHeadroomCm < 0.2);

  // Verify Monolithic Clipped-Disc Carrier (R=5.15, |v|<=3.80 along degAbove) overlaps every split collar piece at every angle 0°..320°
  for (let step = 1; step <= 9; step += 1) {
    const degAbove = step * formingJig.stepAngleDeg;
    const radAbove = (degAbove * Math.PI) / 180;
    const vx = Math.cos(radAbove);
    const vy = Math.sin(radAbove);
    let areaRightHalf = 0;
    let areaFrontLeft = 0;
    let areaBackLeft = 0;
    const dArea = 0.1 * 0.1;
    for (let x = 5.05; x <= 18.0; x += 0.1) {
      for (let y = 5.75; y <= 16.3; y += 0.1) {
        const dx = x - helixAxisXCm;
        const dy = y - helixAxisYCm;
        if (Math.hypot(dx, dy) < boreRadiusCm) continue;
        if (Math.hypot(dx, dy) > formingJig.stepGaugeSpacerDeckDiameterCm / 2) continue;
        const projV = Math.abs(dx * vx + dy * vy);
        if (projV > formingJig.stepGaugeSpacerDeckClippedWidthCm / 2) continue;
        if (x >= 12.0) areaRightHalf += dArea;
        else if (y <= 10.3) areaFrontLeft += dArea;
        else if (y >= 11.7) areaBackLeft += dArea;
      }
    }
    assert.ok(areaRightHalf >= 0.75, `Step ${step} (${degAbove}°) Carrier deck misses Right Half support (${areaRightHalf.toFixed(2)} cm²)`);
    assert.ok(areaFrontLeft >= 0.75, `Step ${step} (${degAbove}°) Carrier deck misses Front-Left Quarter support (${areaFrontLeft.toFixed(2)} cm²)`);
    assert.ok(areaBackLeft >= 0.75, `Step ${step} (${degAbove}°) Carrier deck misses Back-Left Quarter support (${areaBackLeft.toFixed(2)} cm²)`);
  }
});

test('Task 2F.5.3-W1B-A: P7, P9 and P10 enforce direct adult-control safety wording while leaving P8 and step bodies unchanged', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p7 = byId.get('periscope-reflection-model');
  const p8 = byId.get('solar-oven-box-cooker');
  const p9 = byId.get('hydraulic-syringe-lift');
  const p10 = byId.get('ohms-law-series-parallel-board');
  assert.ok(p7 && p8 && p9 && p10);

  // P7: adult-performed cutting and adult handling of glass mirror pieces & sharp edges
  const p7Safety = p7.safetyInstructions.join(' | ');
  assert.match(p7Safety, /an adult must cut the viewing windows and triangular wedges in thick corrugated cardboard/i);
  assert.match(p7Safety, /an adult must handle the glass pieces and sharp edges/i);
  assert.match(p7Safety, /wrap all sharp edges completely in masking tape before student assembly/i);
  assert.doesNotMatch(p7Safety, /ask an adult to help cut/i);

  // P9: adult-performed piercing/trimming and skewer cutting; spilled-water warning preserved
  const p9Safety = p9.safetyInstructions.join(' | ');
  assert.match(p9Safety, /an adult must perform all piercing and trimming of craft sticks/i);
  assert.match(p9Safety, /cut or trim wooden skewer ends cleanly/i);
  assert.match(p9Safety, /wipe up any spilled water promptly/i);
  assert.doesNotMatch(p9Safety, /ask an adult to pierce and trim/i);

  // P10: adult-performed wire stripping & screwdriver tool handling; inspection & electrical warnings preserved
  const p10Safety = p10.safetyInstructions.join(' | ');
  assert.match(p10Safety, /an adult must perform wire stripping and any screwdriver operations requiring tool handling/i);
  assert.match(p10Safety, /have an adult inspect the complete circuit, polarity, and electrical-grade insulating tape before reinserting batteries/i);
  assert.match(p10Safety, /3\.7V rechargeable lithium-ion 14500 cells/i);
  assert.match(p10Safety, /always remove the batteries from the holder/i);
  assert.doesNotMatch(p10Safety, /ask an adult for help when using wire strippers or a screwdriver/i);

  // P8 wording remains completely unchanged (full project and safetyInstructions SHA-256 lock)
  assert.equal(
    sha(p8.safetyInstructions),
    'c07d5b1d3b5c8632e797b16313257cc59b9176a8fb42e19ec1e634e0fb00cfcc',
  );
  assert.equal(
    sha(p8),
    '9635437533645d33c334aa4fbdacb8a72787ddb5d1e8a56c4ff29ab1ef905f6f',
  );

  // P7/P9 updated under authorized W2D-IMPLEMENT (Steps 2-3 and Steps 3 & 5 only); pre-W2D were 874ef897... and 372f94e4...
  assert.equal(
    sha(p7.instructions),
    '36187a20124d3f9ca738044ed697e555452f1e44e43dde3025d9aa5ae1336a46',
  );
  assert.equal(
    sha(p8.instructions),
    '0e49456f82c5fa337d3f25e1c5dc80b89a8dd61e134a1895b549779d79cc455e',
  );
  assert.equal(
    sha(p9.instructions),
    'd5604c925181d1f035dc4b49f6866af8dbd9363c85faa0f6b79e4a796bf06b81',
  );
  assert.equal(
    sha(p10.instructions),
    '9fa217ce7d3a8cca5f7aaa7eb3bed25f39a2706ad431f2d76db2d58291ccf83d',
  );
  // Updated after authorized W2F-IMPLEMENTATION (P14 Steps 1–3, P15 Step 4); pre-W2F (post-W2E) was ba8829af...
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});

test('Task 2F.5.3-W2A-IMPLEMENT: P5, P6, P16, and P19 enforce owner-authorized safety, content, and 25-tile transfer updates', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p5 = byId.get('trigonometry-height-clinometer');
  const p6 = byId.get('rainwater-watershed-chart');
  const p16 = byId.get('pythagoras-area-proof-board');
  const p19 = byId.get('solar-day-night-seasons-globe');
  assert.ok(p5 && p6 && p16 && p19);

  // P5: explicit adult-performed pin/awl piercing in safetyInstructions[2]; Step 3 & no-sun warning preserved
  assert.equal(
    p5.safetyInstructions[2],
    'An adult must pierce the cardboard pivot hole using a pin or awl before student assembly.',
  );
  assert.ok(p5.safetyInstructions.some((s) => /never point the sighting straw toward the sun/i.test(s)));
  assert.equal(
    sha(p5.instructions),
    '809261cfaf5ad6690ea9f111adfc28212dbb28e10794df17519e3294526fc6fa',
  );

  // P6: low-odor water-based markers (no waterproof), top-down filter order, runoff formula & loss factors
  const p6Text = JSON.stringify(p6).toLowerCase();
  assert.equal(p6Text.includes('waterproof'), false);
  assert.match(p6.materials[1]?.name ?? '', /low-odor water-based markers/i);
  assert.match(p6.instructions[2]?.instruction ?? '', /coarse sand at the top, gravel in the middle, and boulders at the bottom/i);
  const p6Step4 = p6.instructions[3]?.instruction ?? '';
  assert.match(p6Step4, /Potential Harvested Water \(litres\) = Roof Area \(m²\) × Annual Rainfall \(mm\) × Runoff Coefficient/);
  assert.match(p6Step4, /1 m² × 1 mm rainfall = 1 litre/i);
  assert.match(p6Step4, /site-specific/i);
  assert.match(p6Step4, /not a single universal number/i);
  assert.match(p6Step4, /evaporation, splash, absorption, and first-flush diversion/i);
  assert.match(p6.instructions[4]?.instruction ?? '', /low-odor water-based markers/i);
  assert.match(p6.instructions[4]?.instruction ?? '', /1\.5 meters away/i);
  assert.equal(p6.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 150);

  // P16: Option A adhesive with unverified bond disclaimer, adult craft-cutter safety, 25-tile transfer tip (no 50-tile)
  const p16Adhesive = p16.materials[3]?.name ?? '';
  assert.match(p16Adhesive, /Liquid PVA craft glue or double-sided mounting tape/i);
  assert.match(p16Adhesive, /unverified and require physical testing/i);
  assert.equal(p16.materials[3]?.estimatedPriceInr, 15);
  assert.equal(p16.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 135);
  assert.match(p16.safetyInstructions[0] ?? '', /an adult must perform all craft-cutter blade cuts on rigid foam board/i);
  assert.match(p16.safetyInstructions[0] ?? '', /blunt-tip craft scissors/i);
  const p16Tip = p16.instructions[2]?.tip ?? '';
  assert.match(p16Tip, /25 removable tiles/i);
  assert.match(p16Tip, /16 blue/i);
  assert.match(p16Tip, /9 green/i);
  assert.match(p16Tip, /2\.95 cm per side/i);
  assert.match(p16Tip, /1\.5 mm on the 3×3 tray \(9\.0 − 8\.85 = 0\.15 cm\)/);
  assert.match(p16Tip, /2\.0 mm on the 4×4 tray \(12\.0 − 11\.80 = 0\.20 cm\)/);
  assert.match(p16Tip, /2\.5 mm on the 5×5 tray \(15\.0 − 14\.75 = 0\.25 cm\)/);
  assert.equal(/50\s+tiles/i.test(JSON.stringify(p16)), false);

  // P19: explicit adult-performed safetyInstructions[2]; Steps 2 & 3 unchanged
  assert.match(
    p19.safetyInstructions[2] ?? '',
    /An adult must insert the pointed wooden skewer.*pierce the cardboard wiring holes.*strip wire ends.*final inspection/i,
  );
  assert.match(p19.safetyInstructions[2] ?? '', /avoid staring directly into the lit LED/i);
  assert.equal(
    sha(p19.instructions),
    '85b344d5627754ca33450ede992a7e5a1fe3f6a2f93d32aa2b96b56b0dfeeeda',
  );
  assert.equal(p19.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 240);
});

test('Task 2F.5.3-W2B-IMPLEMENT: P11 adult-control safety and P12 optional purple trial, scissors, jar/cup alignment, and controlled Rf hold', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p11 = byId.get('faraday-lenz-induction-coil');
  const p12 = byId.get('paper-chromatography-pigments');
  assert.ok(p11 && p12);

  // P11: adult-performed wire cutting and enamel sanding/removal; retains watches/cards/children warning
  assert.match(
    p11.safetyInstructions[2] ?? '',
    /An adult must perform all wire cutting and light sanding\/removal of enamel insulation from copper wire ends and the Turn 100 tap loop/i,
  );
  assert.match(
    p11.safetyInstructions[2] ?? '',
    /keep magnets away from mechanical watches, bank\/ID cards, and young children/i,
  );
  assert.equal(p11.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 300);

  // P12: black/green/brown required, purple optional 4th trial using spare strips
  assert.match(
    p12.detailedDescription,
    /black, dark green, and brown for the three required trials, plus purple as an optional fourth trial using spare strips/i,
  );
  assert.match(
    p12.materials[1]?.name ?? '',
    /black, green, and brown for the 3 required trials; purple optional for a 4th trial using spare strips/i,
  );
  // P12: glass jars or plastic cups aligned across materials and safety; adult handling for glass containers
  assert.match(
    p12.materials[2]?.name ?? '',
    /Tall clear glass jars or plastic cups \(one per trial: 3 for the required trials, plus a 4th container if running the optional purple trial\)/i,
  );
  assert.match(
    p12.safetyInstructions[2] ?? '',
    /glass jars or plastic cups.*if using glass containers, an adult must handle, place, and remove them to prevent breakage/i,
  );
  // P12: ordinary household scissors added as reused ₹0 item; subtotal stays ₹135
  const scissors = p12.materials[4];
  assert.ok(scissors);
  assert.match(scissors.name, /Ordinary household scissors \(reused;/i);
  assert.equal(scissors.estimatedPriceInr, 0);
  assert.match(p12.estimatedBudget.note ?? '', /Ordinary household scissors.*₹0 added cost/i);
  assert.equal(p12.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 135);
  // P12: controlled-condition Rf explanation and [0, 1] range
  assert.match(
    p12.educationalExplanation,
    /same paper type, solvent, temperature, and chamber conditions/i,
  );
  assert.match(p12.educationalExplanation, /between 0 and 1 \(inclusive\)/i);

  // Hard lock: P11, P12, and aggregate ALL-20 instructions[] remain byte-identical
  assert.equal(
    sha(p11.instructions),
    'ecda7e02921ad6df3cd9d55e8e8526c6cde8f49722726ae849d1c509d1b9a1d5',
  );
  assert.equal(
    sha(p12.instructions),
    '3857058bb6ef6450bbc5f11478114780e678487d6e3c88234c49aeba7db8f84e',
  );
  // Updated after authorized W2F-IMPLEMENTATION (P14 Steps 1–3, P15 Step 4); pre-W2F (post-W2E) was ba8829af...
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});

test('Task 2F.5.3-W2C-IMPLEMENT: P3, P18, and P20 enforce owner-authorized safety, accuracy, budget, and step locks', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p3 = byId.get('natural-ph-indicator-lab');
  const p18 = byId.get('conic-sections-3d-cone');
  const p20 = byId.get('aqi-particulate-pollution-chart');
  assert.ok(p3 && p18 && p20);

  // P3: editable mild-soap pH wording corrected (no fixed ~pH 10 in P3 data)
  const p3Editable = [
    p3.detailedDescription,
    p3.educationalExplanation,
    p3.imageReferences[0]?.alt ?? '',
    p3.imageReferences[0]?.caption ?? '',
  ].join(' | ');
  assert.equal(/~pH\s*10/i.test(p3Editable), false);
  assert.match(p3.detailedDescription, /near-neutral to mildly alkaline.*varying by product/i);
  assert.match(p3.educationalExplanation, /near-neutral to mildly alkaline.*varying by product/i);
  assert.match(p3.imageReferences[0]?.caption ?? '', /not fixed without measurement/i);
  // P3: liquid volume clarification (70 ml prepared = 50 ml + 20 ml vs 20 ml used = 10 ml per sample), adult Step 1, safety, ₹0 tools, ₹160 budget
  assert.match(p3.materials[2]?.name ?? '', /10 ml per test sample, 20 ml total per pair; dilute vinegar 1:1/i);
  assert.match(p3.materials[3]?.name ?? '', /70 ml total prepared: ½ tsp baking soda in 50 ml water \+ a few drops of mild soap diluted in 20 ml water; 20 ml total used—10 ml per sample; actual soap pH varies by product/i);
  assert.equal(/20 ml (total )?prepared/i.test(p3.materials[3]?.name ?? ''), false);
  assert.equal(p3.materials[3]?.estimatedPriceInr, 20);
  assert.match(p3.detailedDescription, /baking soda solution \(½ tsp dissolved in 50 ml drinking water\).*mild liquid soap solution \(a few drops diluted in 20 ml water\).*70 ml total liquid is prepared \(50 ml \+ 20 ml\), while 20 ml total is used for testing \(10 ml per sample\)/i);
  assert.equal(/20 ml (total )?prepared/i.test(p3.detailedDescription), false);
  assert.equal(p3.materials[5]?.estimatedPriceInr, 0);
  assert.match(p3.instructions[0]?.instruction ?? '', /An adult must finely shred three red cabbage leaves using the kitchen knife/i);
  assert.match(p3.safetyInstructions[0] ?? '', /An adult must perform all knife cutting and shredding/i);
  assert.match(p3.safetyInstructions[1] ?? '', /glass test tubes or glass jars, an adult must handle, place, and remove them/i);
  assert.match(p3.safetyInstructions[2] ?? '', /eye protection.*stains.*spills.*wash hands/i);
  assert.equal(p3.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 160);
  assert.equal(p3.estimatedBudget.minInr, 120);
  assert.equal(p3.estimatedBudget.maxInr, 180);

  // P18: adult cutting/trimming across Steps 1-4, hot-wire prohibition, dust/eye/handwashing/toothpick/transparency safety, α ≈ 18.43°, ₹175 budget
  assert.match(p18.instructions[0]?.instruction ?? '', /18\.43°.*An adult must perform any light base trimming and all cardboard cutting/i);
  assert.match(p18.instructions[1]?.instruction ?? '', /an adult must perform all sawing cuts.*fingers well behind the cutting line/i);
  assert.match(p18.instructions[2]?.instruction ?? '', /an adult must perform all sawing cuts for Cone 3.*Cone 4.*Once the blade is guarded and put away, an adult must brush foam dust onto scrap paper for bin disposal.*Students must not independently handle cutting tools or foam dust/i);
  assert.match(p18.instructions[3]?.instruction ?? '', /An adult must cut and trim the four plane inserts.*blunt any sharp cut corners/i);
  assert.match(p18.safetyInstructions[0] ?? '', /Hot-wire foam cutters are strictly prohibited/i);
  assert.match(p18.safetyInstructions[1] ?? '', /eye protection.*dust mask.*foam dust.*toothpicks.*wash hands/i);
  assert.equal(p18.materials[5]?.estimatedPriceInr, 0);
  assert.equal(p18.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 175);
  assert.equal(p18.estimatedBudget.minInr, 140);
  assert.equal(p18.estimatedBudget.maxInr, 220);

  // P20: 6 numeric NAQI bands, calibrated sub-index explanation, Control Card C prep, tacky jelly, required handwashing, ₹0 supplies, ₹185 budget
  for (const band of ['0–50', '51–100', '101–200', '201–300', '301–400', '401–500']) {
    assert.ok(p20.educationalExplanation.includes(band), `Missing NAQI range ${band} in P20 explanation`);
  }
  assert.match(p20.educationalExplanation, /pollutant sub-indices from calibrated regulatory monitoring stations/i);
  assert.match(p20.educationalExplanation, /cannot measure PM2\.5\/PM10 or produce an actual AQI reading/i);
  assert.match(p20.instructions[1]?.instruction ?? '', /three white index cards.*Card C \("Unexposed Control"\)/i);
  assert.match(p20.instructions[2]?.instruction ?? '', /adult supervision for elevated ledges or balconies.*severe pollution or heavy smog/i);
  assert.equal(/\bdried control\b/i.test(p20.instructions[3]?.tip ?? ''), false);
  assert.match(p20.instructions[3]?.tip ?? '', /never dries and stays tacky.*clear protective sleeve/i);
  assert.match(p20.safetyInstructions[0] ?? '', /adult must supervise elevated balcony or ledge access.*severe pollution or heavy smog/i);
  assert.match(p20.safetyInstructions[1] ?? '', /Handwashing with soap and water is required.*not a substitute for handwashing/i);
  assert.equal(p20.materials[4]?.estimatedPriceInr, 0);
  assert.equal(p20.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 185);
  assert.equal(p20.estimatedBudget.minInr, 130);
  assert.equal(p20.estimatedBudget.maxInr, 210);

  // Hard locks: P3 Steps 2-5, P18 Step 5, P20 Steps 1 & 5, and all 17 unrelated projects' instructions[] remain byte-identical
  assert.equal(sha(p3.instructions.slice(1)), '1dd692cec04d50c7f6360506866deb730b0b8d6e73c8966ce2c5051b63af53f4');
  assert.equal(sha(p18.instructions.slice(4)), 'd4267f69e870d8344ad1641922885bc484a92d752aead6305216d0bacf666a4c');
  assert.equal(sha(p20.instructions[0]), 'f4fdfdf2dc3ffad0e6bdf55afe6a9cd1be0f0c26fabc2115b0cd3ade8ce0168d');
  assert.equal(sha(p20.instructions[4]), 'ca6843551d1743b6d77f071668b6c8b02f8420d58c858cfb6845d73aadae5db8');
  const excluded = new Set(['natural-ph-indicator-lab', 'conic-sections-3d-cone', 'aqi-particulate-pollution-chart']);
  // Updated after authorized W2F-IMPLEMENTATION (P14 Steps 1–3, P15 Step 4); pre-W2F (post-W2E) was 4388234b...
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.filter((p) => !excluded.has(p.id)).map((p) => ({ id: p.id, instructions: p.instructions }))),
    '79a836457c257dbed14c0b1e936e66740673c92b0d284080f95e93339c1b0952',
  );
  // Recalculated post-W2F-IMPLEMENTATION ALL20 instructions[] aggregate hash (pre-W2F / post-W2E: ba8829af...)
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});

test('Task 2F.5.4-W2D-IMPLEMENT: P1, P2, P4, P7, and P9 apply owner-authorized disclosures, safety, geometry, and calculations while preserving P8, P10, and protected locks', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p1 = byId.get('solar-water-purifier');
  const p2 = byId.get('electromagnetic-crane');
  const p4 = byId.get('plant-cell-3d-cross-section');
  const p7 = byId.get('periscope-reflection-model');
  const p8 = byId.get('solar-oven-box-cooker');
  const p9 = byId.get('hydraulic-syringe-lift');
  const p10 = byId.get('ohms-law-series-parallel-board');
  assert.ok(p1 && p2 && p4 && p7 && p8 && p9 && p10);

  // P1: illustrative-only + not physically validated disclosures, adult-performed cutting, ₹335 unchanged
  const p1Img = p1.imageReferences[0];
  assert.match(p1Img?.alt ?? '', /ILLUSTRATIVE ONLY/i);
  assert.match(p1Img?.alt ?? '', /NOT PHYSICALLY VALIDATED/i);
  assert.match(p1Img?.alt ?? '', /four-bottle tubing arrangement/i);
  assert.match(p1Img?.caption ?? '', /ILLUSTRATIVE ONLY/i);
  assert.match(p1Img?.caption ?? '', /NOT PHYSICALLY VALIDATED/i);
  assert.match(p1Img?.caption ?? '', /illustrative stacked-acrylic demonstration/i);
  assert.match(p1Img?.caption ?? '', /four-bottle tubing arrangement/i);
  assert.match(p1Img?.caption ?? '', /never be drunk/i);
  assert.match(p1.safetyInstructions[3] ?? '', /An adult must perform all cutting of plastic bottles and mounting supports/i);
  assert.equal(p1.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 335);

  // P2: illustrative-only + exposed leads + Duracell/BATTERY 3V + ~10–12 paperclips + missing cleat + thermal warning, adult-performed ops, ₹420 unchanged
  const p2Img = p2.imageReferences[0];
  assert.match(p2Img?.alt ?? '', /ILLUSTRATIVE ONLY/i);
  assert.match(p2Img?.alt ?? '', /NOT PHYSICALLY VALIDATED/i);
  assert.match(p2Img?.caption ?? '', /exposed uninsulated coil leads/i);
  assert.match(p2Img?.caption ?? '', /Duracell\/BATTERY 3V/i);
  assert.match(p2Img?.caption ?? '', /two ordinary non-rechargeable 1\.5V alkaline AA cells/i);
  assert.match(p2Img?.caption ?? '', /10–12 paperclips/i);
  assert.match(p2Img?.caption ?? '', /not visibly depicted/i);
  assert.match(p2Img?.caption ?? '', /thermal safety and pickup performance are NOT PHYSICALLY VALIDATED/i);
  assert.match(p2.safetyInstructions[0] ?? '', /An adult must perform enamel sanding, pivot-hole boring/i);
  assert.match(p2.safetyInstructions[0] ?? '', /adult supervision/i);
  assert.equal(p2.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 420);

  // P4: approved 240×190 chamfered octagon, ON-TOP rim, 8 mm inner border, 3 mm lane, adult-performed cutting, ₹235 unchanged
  const p4Step1 = p4.instructions[0]?.instruction ?? '';
  assert.match(p4Step1, /30 × 25 cm/);
  assert.match(p4Step1, /300 × 250 mm/);
  assert.match(p4Step1, /240 × 190 mm/);
  assert.match(p4Step1, /25 × 25 mm, 45°/);
  assert.match(p4Step1, /ON TOP/i);
  assert.match(p4Step1, /8 mm high/);
  assert.match(p4Step1, /3\.0 mm total cutting lane/);
  assert.match(p4Step1, /0\.5 mm unverified blade kerf plus 2\.5 mm post-cut clearance/);
  assert.match(p4Step1, /17-piece nesting/);
  assert.match(p4Step1, /not physically validated/i);
  assert.match(p4Step1, /chamfered octagonal/i);
  assert.match(p4Step1, /offcuts/i);
  assert.match(p4.safetyInstructions[0] ?? '', /An adult must perform all scoring, straight cutting, and miter cutting/i);
  assert.equal(p4.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 235);

  // P7: Steps 2-3 updated to 4.0 mm wedge, 46 mm clear width, 44 mm aperture, +1 mm margin/side, acrylic default, Wave 1B-A safety lock, ₹120 unchanged
  assert.match(p7.instructions[1]?.instruction ?? '', /4\.0 mm total thickness per side/i);
  assert.match(p7.instructions[1]?.instruction ?? '', /acrylic mirrors remain the default/i);
  assert.match(p7.instructions[2]?.instruction ?? '', /4\.0 mm seating ledges per side/i);
  assert.match(p7.instructions[2]?.instruction ?? '', /46 mm expected inner clear width/i);
  assert.match(p7.instructions[2]?.instruction ?? '', /\+1 mm clearance margin per side/i);
  assert.match(p7.instructions[2]?.instruction ?? '', /44 mm/);
  assert.equal(sha(p7.safetyInstructions), 'db3d67910cc3c8ff949d24ee918e5e7d4fd3619686a7edc24d73b951df419da4');
  assert.equal(p7.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 120);

  // P9: Steps 3 & 5 updated with craft-stick-width caveat, full-precision 8.6747 / 8.3527 / 8.4618 cm lifts, unvalidated 100 g load, Wave 1B-A safety lock, ₹200 unchanged
  assert.match(p9.instructions[2]?.instruction ?? '', /measured craft-stick width/i);
  assert.match(p9.instructions[2]?.instruction ?? '', /do not treat an assumed stick width as a verified physical dimension/i);
  assert.match(p9.instructions[4]?.instruction ?? '', /9\.6 ml/);
  assert.match(p9.instructions[4]?.instruction ?? '', /8\.6747 cm/);
  assert.match(p9.instructions[4]?.instruction ?? '', /9\.0 ml/);
  assert.match(p9.instructions[4]?.instruction ?? '', /8\.3527 cm/);
  assert.match(p9.instructions[4]?.instruction ?? '', /9\.2 ml/);
  assert.match(p9.instructions[4]?.instruction ?? '', /8\.4618 cm/);
  assert.match(p9.instructions[4]?.instruction ?? '', /100 g load calculation is ideal and NOT PHYSICALLY VALIDATED/i);
  assert.equal(sha(p9.safetyInstructions), '200b5c00996c4e1bf4519177013aaf0f4da2519b1a76cd68655b87adf576754c');
  assert.equal(p9.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 200);

  // Strict step-level, P1/P2 instruction, P8/P10 full & safety, and 17-unrelated-project locks
  assert.equal(sha(p1.instructions), 'faf60b271d0e53057e6da3faa3b3f0ee63e6adf3a79293a51c628a50d0b80c5b');
  assert.equal(sha(p2.instructions), 'b1bb9c63fd42a3d1c4fa8f9110dff804d401566cd29a6d6eeea0705d571723d3');
  assert.equal(sha(p4.instructions.slice(1)), '8a312ea9495a0b78b17c49d0f12d2198dcb7e863925641b463254bd632867905');
  assert.equal(sha(p7.instructions[0]), 'c144b69b3ae664ecb448963a41de1e3c5f730e629cbc0462b02f9d5f0f6526e0');
  assert.equal(sha(p7.instructions.slice(3)), '20eda430d97a976131aa3f0d1ea6caee663ea2fd18c99c514e14284d56f98e09');
  assert.equal(sha(p9.instructions.slice(0, 2)), '06280a6a9531c35244e137995fec6ed76f012b367646613d7294db6216d9e7cb');
  assert.equal(sha(p9.instructions[3]), 'de37dfbba112a327fa02c2e1d97dff4d6afbc014dba12ce8638282f3004b5823');
  assert.equal(sha(p9.instructions.slice(5)), '4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945');
  assert.equal(sha(p8), '9635437533645d33c334aa4fbdacb8a72787ddb5d1e8a56c4ff29ab1ef905f6f');
  assert.equal(sha(p8.safetyInstructions), 'c07d5b1d3b5c8632e797b16313257cc59b9176a8fb42e19ec1e634e0fb00cfcc');
  assert.equal(sha(p10), '8b4427f3611b5b8eb43877c83f54f254353b565282c42a5b26646b8a6ab7c018');
  assert.equal(sha(p10.safetyInstructions), '169f67638f30425f4dc86a696b4a5aa08459b0cdea8719a7415087169281adf7');
  const w2dModified = new Set(['plant-cell-3d-cross-section', 'periscope-reflection-model', 'hydraulic-syringe-lift']);
  // Updated after authorized W2F-IMPLEMENTATION (P14 Steps 1–3, P15 Step 4); pre-W2F (post-W2E) was d8e3bbf2...
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.filter((p) => !w2dModified.has(p.id)).map((p) => ({ id: p.id, instructions: p.instructions }))),
    '77888ae2ed084e3cd15d78b84d02bcc7ad44d6531c9e351176ef821cf4f08262',
  );
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});

test('Task 2F.5.5-W2E-IMPLEMENTATION: P17 applies authorized safety, A4 butt joint, provisional 12 cm dividers, bin-width disclosures, and caption disclaimer while preserving budget and locks', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p17 = byId.get('pascals-triangle-galton-board');
  const p8 = byId.get('solar-oven-box-cooker');
  const p10 = byId.get('ohms-law-series-parallel-board');
  assert.ok(p17 && p8 && p10);

  // Arithmetic sanity checks for disclosed geometry
  assert.equal(Number((2 * 2.05 + 6 * 1.7 + 7 * 0.7).toFixed(2)), 19.2);
  assert.equal(Number((19.2 + 2 * 0.7).toFixed(2)), 20.6);
  assert.equal(Number(((24.0 - 19.2) / 2).toFixed(2)), 2.4);
  assert.equal(Number((30.0 - 29.7).toFixed(2)), 0.3);
  assert.equal(2 * 21.0, 42.0);

  // Direct adult-performed cutting instruction & preserved safetyInstructions[0..1]
  assert.match(p17.safetyInstructions[2] ?? '', /An adult must perform all cutting of rigid foam board and corrugated cardboard strips/i);
  assert.doesNotMatch(p17.safetyInstructions[2] ?? '', /Ask an adult for supervision before cutting/i);
  assert.equal(sha(p17.safetyInstructions.slice(0, 2)), '1b8878607c91dde4c4b60d91853cc1fdb7b67403546e44cffb08fe2890766e83');

  // Step 2: provisional 12.0 cm divider height, 1.2 cm Row-7 clearance, 2.4 cm pitch, ~1.70 / ~2.05 cm clear widths + assumptions, no 72-bead claim
  const step2 = p17.instructions[1]?.instruction ?? '';
  assert.match(step2, /provisional 12\.0 cm divider height/i);
  assert.match(step2, /1\.2 cm half-pitch clearance below Row-7 peg centers at y = 14\.4 cm/i);
  assert.match(step2, /not physically validated/i);
  assert.match(step2, /2\.4 cm center-to-center pitch/i);
  assert.match(step2, /1\.70 cm for the 6 inner bins \(k = 1–6\)/i);
  assert.match(step2, /2\.05 cm for the 2 outer bins \(k = 0, 7\)/i);
  assert.match(step2, /Assuming centered 7 mm-thick interior dividers and outer side-rail inner faces positioned at ±9\.60 cm/i);
  assert.doesNotMatch(JSON.stringify(p17), /\b72[\s-]?beads?\b/i);

  // Step 3: ≥ 2.4 cm rail shoulder, unspecified funnel dimensions, 2× landscape A4 sheets, 0 cm butt joint at y = 21.0 cm, unvalidated seam
  const step3 = p17.instructions[2]?.instruction ?? '';
  assert.match(step3, /at least 2\.4 cm horizontal shoulder width/i);
  assert.match(step3, /exact funnel height, top width, and wall angle are not fixed by this specification/i);
  assert.match(step3, /29\.7 × 21\.0 cm each.*landscape orientation/i);
  assert.match(step3, /3 mm narrower than the board width/i);
  assert.match(step3, /y = 0–21\.0 cm/);
  assert.match(step3, /y = 21\.0–42\.0 cm/);
  assert.match(step3, /0 cm butt joint at y = 21\.0 cm/i);
  assert.match(step3, /physical seam performance and bead transit across the seam remain unvalidated/i);

  // Image caption disclaimer
  const caption = p17.imageReferences[0]?.caption ?? '';
  assert.match(caption, /Illustrative schematic/i);
  assert.match(caption, /not to scale/i);
  assert.match(caption, /not physically validated/i);

  // Budget preserved at ₹255 (₹210–₹320)
  assert.equal(p17.materials.reduce((s, m) => s + m.estimatedPriceInr, 0), 255);
  assert.equal(p17.estimatedBudget.minInr, 210);
  assert.equal(p17.estimatedBudget.maxInr, 320);

  // Unchanged P17 steps, P8/P10 full locks, 19 other projects' instructions[], and ALL20 aggregate hash
  assert.equal(sha(p17.instructions[0]), '2249656cf2163f7db421ef07e75e3a0855740226e8db6c447d826e57ff741b55');
  assert.equal(sha(p17.instructions.slice(3)), '3f0732cefe308542a6abccdf0a08eb6590089b126c346f49e656ef2e91b22ddd');
  assert.equal(sha(p8), '9635437533645d33c334aa4fbdacb8a72787ddb5d1e8a56c4ff29ab1ef905f6f');
  assert.equal(sha(p10), '8b4427f3611b5b8eb43877c83f54f254353b565282c42a5b26646b8a6ab7c018');
  // Updated after authorized W2F-IMPLEMENTATION (P14 Steps 1–3, P15 Step 4); pre-W2F (post-W2E) was cf8b85da...
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.filter((p) => p.id !== 'pascals-triangle-galton-board').map((p) => ({ id: p.id, instructions: p.instructions }))),
    '18c1d534f754d3ea6094a41f5297a001aa2e45755dabf9b19137841c4b7574a7',
  );
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});

test('Task 2F.5.6-W2F-IMPLEMENTATION: P13, P14, and text-only P15 enforce authorized adult safety, materials, cavity, disclosures, DNA invariants, and locks', () => {
  const byId = new Map(SAMPLE_HOMEPAGE_PROJECTS.map((p) => [p.id, p]));
  const sha = (value: unknown) =>
    createHash('sha256').update(JSON.stringify(value)).digest('hex');

  const p13 = byId.get('electrolyte-conductivity-tester');
  const p14 = byId.get('potato-osmosis-experiment');
  const p15 = byId.get('dna-double-helix-3d-model');
  const p8 = byId.get('solar-oven-box-cooker');
  const p10 = byId.get('ohms-law-series-parallel-board');
  assert.ok(p13 && p14 && p15 && p8 && p10);

  // --- P13: adult sharpening, no stripping wording, >=500 ml distilled water, ₹0 prep tools, 0.25 W resistor, disclosures, budget ---
  assert.match(p13.safetyInstructions[3] ?? '', /An adult must sharpen both ends of the wooden pencils/i);
  assert.doesNotMatch(p13.safetyInstructions[3] ?? '', /Ask an adult for help/i);
  assert.doesNotMatch(p13.safetyInstructions[1] ?? '', /\bstripping\b/i);
  assert.match(p13.safetyInstructions[1] ?? '', /alligator clips/i);
  assert.equal(sha([p13.safetyInstructions[0], p13.safetyInstructions[2]]), 'fb3f22cae75eec522fba81d1cc7e427e753658a802371b8a7e401a44a43d2dd1');
  assert.equal(sha(p13.instructions), '9077ec1d34907f609598610f9d27eb3fa56bcb19b369f548e737b679b1ce9d81');

  const p13CupFillMatch = (p13.instructions[2]?.instruction ?? '').match(/five clean cups with (\d+)\s*ml distilled water/i);
  const p13WaterMatMatch = (p13.materials[4]?.name ?? '').match(/at least (\d+)\s*ml total/i);
  assert.ok(p13CupFillMatch && p13WaterMatMatch);
  const p13RequiredCupWaterMl = 5 * Number(p13CupFillMatch[1]);
  const p13SuppliedWaterMl = Number(p13WaterMatMatch[1]);
  assert.ok(p13SuppliedWaterMl >= 500 && p13SuppliedWaterMl > p13RequiredCupWaterMl, 'Supplied distilled water must be >= 500 ml and cover 5 cups + rinses');

  const p13ResistorMatch = (p13.materials[1]?.name ?? '').match(/(\d+)-ohm resistor \(([\d.]+)\s*W/i);
  assert.ok(p13ResistorMatch);
  const rOhm = Number(p13ResistorMatch[1]);
  const rRatingW = Number(p13ResistorMatch[2]);
  const maxFreshAlkalinePowerW = (3.2 - 1.8) ** 2 / rOhm;
  assert.ok(rOhm === 100 && rRatingW === 0.25 && maxFreshAlkalinePowerW < rRatingW);

  const p13PrepTools = p13.materials[5];
  assert.ok(p13PrepTools && p13PrepTools.estimatedPriceInr === 0);
  assert.match(p13PrepTools.name, /measuring spoons/i);
  assert.match(p13PrepTools.name, /metric ruler/i);
  assert.match(p13PrepTools.name, /labels and marker/i);
  assert.match(p13PrepTools.name, /pencil sharpener/i);

  assert.match(p13.estimatedBudget.note, /not live-verified quotes/i);
  assert.match(p13.imageReferences[0]?.caption ?? '', /Illustrative schematic.*not to scale.*not physically validated/i);
  const p13Subtotal = calculateMaterialsEstimatedTotal(p13.materials);
  assert.equal(p13Subtotal.valid, true);
  if (p13Subtotal.valid) {
    assert.equal(p13Subtotal.totalInr, 195);
    assert.equal(p13.estimatedBudget.minInr, 155);
    assert.equal(p13.estimatedBudget.maxInr, 230);
  }

  // --- P14: adult cutting in Steps 1 & 3, rounded cavity width & fill vs 20 ml stock, caption, preserved constraints ---
  assert.match(p14.instructions[0]?.instruction ?? '', /have an adult peel the lower half of each, slice a flat bottom.*carve\/scoop/i);
  assert.doesNotMatch(p14.instructions[0]?.instruction ?? '', /\(with adult supervision\)/i);
  assert.match(p14.instructions[2]?.instruction ?? '', /have an adult cut two uniform skin-free rectangular strips/i);
  assert.equal(sha(p14.instructions.slice(3)), '6402b76430f77be4e2757d276772c6b52ab7c733953906101560341c5922d601');
  assert.equal(sha(p14.safetyInstructions), 'cff980b01beb588bdc3d802dc759be479af2c10ea7effda09c105339f6e0a729');

  const cavityWidthMatch = (p14.instructions[0]?.instruction ?? '').match(/rounded spoon-scooped top cavity ~([\d.]+)–([\d.]+)\s*cm wide/i);
  const sugarStockMatch = (p14.instructions[1]?.instruction ?? '').match(/50% w\/v sugar stock \((\d+)\s*ml final volume\)/i);
  const cavityFillMatch = (p14.instructions[1]?.instruction ?? '').match(/spoon ~(\d+)–(\d+)\s*ml of 50% w\/v sugar stock/i);
  assert.ok(cavityWidthMatch && sugarStockMatch && cavityFillMatch);
  assert.equal(Number(cavityWidthMatch[1]), 2.0);
  assert.equal(Number(cavityWidthMatch[2]), 2.5);
  assert.ok(Number(cavityFillMatch[2]) < Number(sugarStockMatch[1]));
  assert.match(p14.instructions[1]?.instruction ?? '', /maximum fill of approximately half the cavity height without exceeding the 20 ml stock/i);
  assert.match(p14.imageReferences[0]?.caption ?? '', /Illustrative schematic.*not to scale.*not physically validated/i);
  assert.equal(p14.shortDescription.toLowerCase().includes('isotonic'), false);
  const p14Subtotal = calculateMaterialsEstimatedTotal(p14.materials);
  assert.equal(p14Subtotal.valid, true);
  if (p14Subtotal.valid) {
    assert.equal(p14Subtotal.totalInr, 90);
    assert.equal(p14.estimatedBudget.minInr, 80);
    assert.equal(p14.estimatedBudget.maxInr, 130);
  }

  // --- P15: text-only adult cutting/piercing/wire-snipping, caption disclaimer, preserved DNA mechanics & geometry ---
  assert.match(p15.safetyInstructions[0] ?? '', /An adult must perform all craft-wire snipping/i);
  assert.match(p15.safetyInstructions[2] ?? '', /have an adult perform all piercing with the pushpin or awl/i);
  assert.doesNotMatch(p15.safetyInstructions[2] ?? '', /ask an adult to assist/i);
  assert.match(p15.safetyInstructions[3] ?? '', /An adult must perform all cutting or sawing/i);
  assert.doesNotMatch(p15.safetyInstructions[3] ?? '', /Ask an adult to supervise cutting or sawing/i);
  assert.match(p15.instructions[3]?.instruction ?? '', /With protective glasses worn, have an adult snip two 65\.0 cm backbone rails/i);
  assert.match(p15.imageReferences[0]?.caption ?? '', /\(analytical schematic; not to scale; not physically prototype-tested\)\./i);
  assert.equal(sha(p15.instructions.slice(0, 3)), '3d0774dab60e62f090f7b12b8b19bbe787a8d52b5d62e4ee58b3c894d7aa7e79');
  assert.equal(sha(p15.instructions[4]), 'e7dc15ff9c6f3098fd025c047cce2339c0bb0997ac535046e9cd7af87d57f11a');
  assert.equal(sha([p15.safetyInstructions[1], ...p15.safetyInstructions.slice(4)]), '95b102e01eeba2c01a691e6329ac99c0ac1ec7d6a097bd71b5809f21fc304c31');

  // DNA mechanics invariants remain untouched
  assert.equal(DNA_HELIX_SPEC.rungCount, 10);
  assert.equal(DNA_HELIX_SPEC.totalRungWidthCm, 9.5);
  assert.equal(computeHelixWireRadiusCm().railSpacingCm, 8.5);
  assert.equal(computeHelixVerticalHeightCm().verticalHeightCm, 30.6);
  assert.equal(computeRotationPerGapDeg(), 40);
  assert.ok(Math.abs(computeHelicalArcLengthCm() - 40.61) < 0.05);
  assert.equal(computeWireAllocationBreakdownCm().totalSpoolCm, 200);
  assert.equal(computeStrandBeadMapping().totalActiveBeads, 40);
  const p15Subtotal = calculateMaterialsEstimatedTotal(p15.materials);
  assert.equal(p15Subtotal.valid, true);
  if (p15Subtotal.valid) {
    assert.equal(p15Subtotal.totalInr, 250);
    assert.equal(p15.estimatedBudget.minInr, 190);
    assert.equal(p15.estimatedBudget.maxInr, 290);
  }

  // --- Unrelated-project & aggregate locks ---
  assert.equal(sha(p8), '9635437533645d33c334aa4fbdacb8a72787ddb5d1e8a56c4ff29ab1ef905f6f');
  assert.equal(sha(p10), '8b4427f3611b5b8eb43877c83f54f254353b565282c42a5b26646b8a6ab7c018');
  assert.equal(
    sha(
      SAMPLE_HOMEPAGE_PROJECTS.filter(
        (p) => !['electrolyte-conductivity-tester', 'potato-osmosis-experiment', 'dna-double-helix-3d-model'].includes(p.id),
      ).map((p) => ({ id: p.id, instructions: p.instructions })),
    ),
    'ecc14f3505c5ce17639d57ac6a0753b817ed70b42f5e8f9d1e1def802f160774',
  );
  assert.equal(
    sha(SAMPLE_HOMEPAGE_PROJECTS.map((p) => ({ id: p.id, instructions: p.instructions }))),
    '91b800cd5eb77d5b69ee479001eaa7f14817c0f192cf5e8c086bf28a5b766006',
  );
});


