import test from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_HOMEPAGE_PROJECTS } from '../data/sampleProjects';
import {
  DEFAULT_DIRECTORY_FILTERS,
  DEFAULT_PROJECT_FILTERS,
  filterSampleProjects,
  getPublishedProjects,
  hasActiveProjectFilters,
  parseCompletionMinutes,
  sortProjects,
} from './projectFilter';

test('filterSampleProjects returns all published sample projects with default filters', () => {
  const results = filterSampleProjects(
    SAMPLE_HOMEPAGE_PROJECTS,
    DEFAULT_PROJECT_FILTERS,
  );
  assert.equal(results.length, SAMPLE_HOMEPAGE_PROJECTS.length);
  assert.equal(hasActiveProjectFilters(DEFAULT_PROJECT_FILTERS), false);
});

test('getPublishedProjects and filterSampleProjects exclude draft and archived projects', () => {
  const publishedBase = SAMPLE_HOMEPAGE_PROJECTS[0];
  const draftProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[1],
    id: 'draft-solar-test',
    slug: 'draft-solar-test',
    title: 'Draft Electromagnetic Test',
    publicationStatus: 'draft' as const,
  };
  const archivedProject = {
    ...SAMPLE_HOMEPAGE_PROJECTS[2],
    id: 'archived-ph-test',
    slug: 'archived-ph-test',
    title: 'Archived Chemistry Test',
    publicationStatus: 'archived' as const,
  };

  const mixedDataset = [publishedBase, draftProject, archivedProject];

  const publishedOnly = getPublishedProjects(mixedDataset);
  assert.equal(publishedOnly.length, 1);
  assert.equal(publishedOnly[0]?.id, publishedBase.id);

  const defaultResults = filterSampleProjects(mixedDataset, DEFAULT_PROJECT_FILTERS);
  assert.equal(defaultResults.length, 1);
  assert.equal(defaultResults[0]?.id, publishedBase.id);

  const draftSearchResults = filterSampleProjects(mixedDataset, {
    ...DEFAULT_PROJECT_FILTERS,
    query: 'Draft Electromagnetic Test',
  });
  assert.equal(draftSearchResults.length, 0);

  const archivedFilterResults = filterSampleProjects(mixedDataset, {
    ...DEFAULT_PROJECT_FILTERS,
    subject: archivedProject.subject,
    projectType: archivedProject.projectType,
  });
  assert.equal(archivedFilterResults.length, 0);
});

test('filterSampleProjects filters by class level across Classes 6-12', () => {
  const class6Results = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_PROJECT_FILTERS,
    classLevel: 6,
  });
  assert.ok(class6Results.length >= 2);
  assert.ok(class6Results.every((item) => item.classes.includes(6)));

  const class12Results = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_PROJECT_FILTERS,
    classLevel: 12,
  });
  assert.ok(class12Results.length >= 2);
  assert.ok(class12Results.every((item) => item.classes.includes(12)));
});

test('filterSampleProjects filters by subject and project type', () => {
  const physicsModels = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_PROJECT_FILTERS,
    subject: 'Physics',
    projectType: 'Working Model',
  });
  assert.ok(physicsModels.length >= 2);
  assert.ok(
    physicsModels.every(
      (item) => item.subject === 'Physics' && item.projectType === 'Working Model',
    ),
  );
  assert.ok(physicsModels.some((item) => item.id === 'electromagnetic-crane'));
  assert.ok(physicsModels.some((item) => item.id === 'hydraulic-syringe-lift'));
});

test('filterSampleProjects matches search query against title, summary, and materials', () => {
  const charcoalResults = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_PROJECT_FILTERS,
    query: 'charcoal',
  });
  assert.equal(charcoalResults.length, 1);
  assert.equal(charcoalResults[0]?.id, 'solar-water-purifier');

  const noResults = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_PROJECT_FILTERS,
    query: 'quantum-teleportation-xyz',
  });
  assert.equal(noResults.length, 0);
});

test('hasActiveProjectFilters detects active query, class, subject, or type', () => {
  assert.equal(
    hasActiveProjectFilters({ ...DEFAULT_PROJECT_FILTERS, query: '  ' }),
    false,
  );
  assert.equal(
    hasActiveProjectFilters({ ...DEFAULT_PROJECT_FILTERS, subject: 'Biology' }),
    true,
  );
  assert.equal(
    hasActiveProjectFilters({ ...DEFAULT_PROJECT_FILTERS, classLevel: 9 }),
    true,
  );
  assert.equal(
    hasActiveProjectFilters({ ...DEFAULT_PROJECT_FILTERS, projectType: 'Chart' }),
    true,
  );
  assert.equal(
    hasActiveProjectFilters({
      ...DEFAULT_DIRECTORY_FILTERS,
      difficulty: 'Intermediate',
    }),
    true,
  );
  assert.equal(
    hasActiveProjectFilters({
      ...DEFAULT_DIRECTORY_FILTERS,
      budgetRange: 'under-150',
    }),
    true,
  );
});

test('filterSampleProjects filters by difficulty, budgetRange, detailedDescription, and alternativeMaterial', () => {
  const intermediateProjects = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    difficulty: 'Intermediate',
  });
  assert.ok(intermediateProjects.length >= 2);
  assert.ok(
    intermediateProjects.every((project) => project.difficulty === 'Intermediate'),
  );
  assert.ok(
    intermediateProjects.some((project) => project.id === 'electromagnetic-crane'),
  );
  assert.ok(
    intermediateProjects.some(
      (project) => project.id === 'trigonometry-height-clinometer',
    ),
  );

  const advancedProjects = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    difficulty: 'Advanced',
  });
  assert.ok(advancedProjects.length >= 2);
  assert.ok(advancedProjects.every((project) => project.difficulty === 'Advanced'));

  const under150 = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: 'under-150',
  });
  assert.ok(under150.length >= 3);
  assert.ok(under150.every((project) => project.estimatedBudget.minInr <= 150));

  const midBudget = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: '151-250',
  });
  assert.ok(midBudget.length >= 2);
  assert.ok(
    midBudget.every(
      (project) =>
        project.estimatedBudget.minInr > 150 &&
        project.estimatedBudget.minInr <= 250,
    ),
  );

  const above250 = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: 'above-250',
  });
  assert.ok(above250.length >= 2);
  assert.ok(above250.every((project) => project.estimatedBudget.minInr > 250));

  assert.equal(
    under150.length + midBudget.length + above250.length,
    SAMPLE_HOMEPAGE_PROJECTS.length,
  );

  // Search against alternativeMaterial
  const petBottleResults = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: 'PET water bottles',
  });
  assert.equal(petBottleResults.length, 1);
  assert.equal(petBottleResults[0]?.id, 'solar-water-purifier');

  // Search against detailedDescription across original and expanded projects
  const endoplasmicResults = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: 'endoplasmic reticulum',
  });
  assert.equal(endoplasmicResults.length, 1);
  assert.equal(endoplasmicResults[0]?.id, 'plant-cell-3d-cross-section');

  const galtonResults = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: 'binomial histogram',
  });
  assert.equal(galtonResults.length, 1);
  assert.equal(galtonResults[0]?.id, 'pascals-triangle-galton-board');
});

test('sortProjects orders projects for recommended, budget-asc, budget-desc, and time-asc', () => {
  const budgetAsc = sortProjects(SAMPLE_HOMEPAGE_PROJECTS, 'budget-asc');
  assert.equal(budgetAsc.length, SAMPLE_HOMEPAGE_PROJECTS.length);
  for (let i = 1; i < budgetAsc.length; i += 1) {
    assert.ok(
      budgetAsc[i - 1].estimatedBudget.minInr <=
        budgetAsc[i].estimatedBudget.minInr,
    );
  }

  const budgetDesc = sortProjects(SAMPLE_HOMEPAGE_PROJECTS, 'budget-desc');
  assert.equal(budgetDesc.length, SAMPLE_HOMEPAGE_PROJECTS.length);
  for (let i = 1; i < budgetDesc.length; i += 1) {
    assert.ok(
      budgetDesc[i - 1].estimatedBudget.maxInr >=
        budgetDesc[i].estimatedBudget.maxInr,
    );
  }

  assert.equal(parseCompletionMinutes('45 mins'), 45);
  assert.equal(parseCompletionMinutes('1–2 hours'), 60);
  assert.equal(parseCompletionMinutes('3–4 hours'), 180);

  const timeAsc = sortProjects(SAMPLE_HOMEPAGE_PROJECTS, 'time-asc');
  assert.equal(timeAsc.length, SAMPLE_HOMEPAGE_PROJECTS.length);
  for (let i = 1; i < timeAsc.length; i += 1) {
    assert.ok(
      parseCompletionMinutes(timeAsc[i - 1].estimatedCompletionTime) <=
        parseCompletionMinutes(timeAsc[i].estimatedCompletionTime),
    );
  }

  const recommendedFull = sortProjects(SAMPLE_HOMEPAGE_PROJECTS, 'recommended');
  const firstUnfeaturedIdx = recommendedFull.findIndex((p) => !p.isFeatured);
  assert.ok(firstUnfeaturedIdx > 0);
  assert.ok(
    recommendedFull.slice(0, firstUnfeaturedIdx).every((p) => p.isFeatured),
  );
  assert.ok(
    recommendedFull.slice(firstUnfeaturedIdx).every((p) => !p.isFeatured),
  );

  const unfeaturedFirst = [
    { ...SAMPLE_HOMEPAGE_PROJECTS[1], isFeatured: false },
    { ...SAMPLE_HOMEPAGE_PROJECTS[0], isFeatured: true },
  ];
  const recommended = sortProjects(unfeaturedFirst, 'recommended');
  assert.equal(recommended[0]?.id, SAMPLE_HOMEPAGE_PROJECTS[0].id);
});

test('budgetRange boundary values ₹150 and ₹151 map cleanly to expected categories', () => {
  const baseProject = SAMPLE_HOMEPAGE_PROJECTS[0];
  const min150Project = {
    ...baseProject,
    id: 'budget-150-boundary',
    slug: 'budget-150-boundary',
    estimatedBudget: {
      ...baseProject.estimatedBudget,
      minInr: 150,
      maxInr: 200,
    },
  };
  const min151Project = {
    ...baseProject,
    id: 'budget-151-boundary',
    slug: 'budget-151-boundary',
    estimatedBudget: {
      ...baseProject.estimatedBudget,
      minInr: 151,
      maxInr: 220,
    },
  };

  const boundaryProjects = [min150Project, min151Project];

  const atOrBelow150 = filterSampleProjects(boundaryProjects, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: 'under-150',
  });
  assert.deepEqual(
    atOrBelow150.map((project) => project.id),
    ['budget-150-boundary'],
  );

  const range151To250 = filterSampleProjects(boundaryProjects, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: '151-250',
  });
  assert.deepEqual(
    range151To250.map((project) => project.id),
    ['budget-151-boundary'],
  );

  const above250 = filterSampleProjects(boundaryProjects, {
    ...DEFAULT_DIRECTORY_FILTERS,
    budgetRange: 'above-250',
  });
  assert.equal(above250.length, 0);
});

test('filterSampleProjects indexes educational concepts, learning objectives, and topic keywords with normalized whitespace', () => {
  const requiredTopicExpectations: ReadonlyArray<{
    query: string;
    expectedIds: readonly string[];
    excludedIds: readonly string[];
  }> = [
    {
      query: 'osmosis',
      expectedIds: ['potato-osmosis-experiment'],
      excludedIds: ['solar-water-purifier', 'plant-cell-3d-cross-section'],
    },
    {
      query: 'electricity',
      expectedIds: [
        'ohms-law-series-parallel-board',
        'electromagnetic-crane',
        'faraday-lenz-induction-coil',
        'electrolyte-conductivity-tester',
      ],
      excludedIds: [
        'rainwater-watershed-chart',
        'conic-sections-3d-cone',
        'potato-osmosis-experiment',
      ],
    },
    {
      query: 'AA cells',
      expectedIds: [
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
      ],
      excludedIds: [
        'plant-cell-3d-cross-section',
        'potato-osmosis-experiment',
        'solar-day-night-seasons-globe',
      ],
    },
    {
      query: 'alkaline cells',
      expectedIds: ['electromagnetic-crane'],
      excludedIds: [
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
        'solar-day-night-seasons-globe',
        'plant-cell-3d-cross-section',
        'potato-osmosis-experiment',
      ],
    },
    {
      query: 'battery',
      expectedIds: [
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
        'solar-day-night-seasons-globe',
      ],
      excludedIds: ['plant-cell-3d-cross-section', 'potato-osmosis-experiment'],
    },
    {
      query: 'AA battery',
      expectedIds: [
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
        'solar-day-night-seasons-globe',
      ],
      excludedIds: ['plant-cell-3d-cross-section', 'potato-osmosis-experiment'],
    },
    {
      query: 'circuit',
      expectedIds: [
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
      ],
      excludedIds: ['plant-cell-3d-cross-section', 'potato-osmosis-experiment'],
    },
    {
      query: 'magnet',
      expectedIds: ['electromagnetic-crane', 'faraday-lenz-induction-coil'],
      excludedIds: ['potato-osmosis-experiment'],
    },
    {
      query: 'reflection',
      expectedIds: ['periscope-reflection-model', 'solar-oven-box-cooker'],
      excludedIds: ['dna-double-helix-3d-model'],
    },
    {
      query: 'water purification',
      expectedIds: ['solar-water-purifier'],
      excludedIds: ['aqi-particulate-pollution-chart', 'potato-osmosis-experiment'],
    },
    {
      query: 'cells',
      expectedIds: ['plant-cell-3d-cross-section', 'potato-osmosis-experiment'],
      excludedIds: [
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
        'solar-water-purifier',
      ],
    },
    {
      query: 'plant cells',
      expectedIds: ['plant-cell-3d-cross-section'],
      excludedIds: [
        'potato-osmosis-experiment',
        'electromagnetic-crane',
        'ohms-law-series-parallel-board',
        'electrolyte-conductivity-tester',
      ],
    },
    {
      query: 'geometry',
      expectedIds: [
        'pythagoras-area-proof-board',
        'trigonometry-height-clinometer',
        'conic-sections-3d-cone',
      ],
      excludedIds: [
        'electromagnetic-crane',
        'solar-water-purifier',
        'potato-osmosis-experiment',
        'aqi-particulate-pollution-chart',
      ],
    },
    {
      query: 'probability',
      expectedIds: ['pascals-triangle-galton-board'],
      excludedIds: ['conic-sections-3d-cone'],
    },
    {
      query: 'chromatography',
      expectedIds: ['paper-chromatography-pigments'],
      excludedIds: ['natural-ph-indicator-lab'],
    },
    {
      query: 'induction',
      expectedIds: ['faraday-lenz-induction-coil'],
      excludedIds: ['ohms-law-series-parallel-board'],
    },
    {
      query: 'environment',
      expectedIds: [
        'solar-water-purifier',
        'rainwater-watershed-chart',
        'solar-oven-box-cooker',
        'aqi-particulate-pollution-chart',
      ],
      excludedIds: [
        'potato-osmosis-experiment',
        'electromagnetic-crane',
        'pythagoras-area-proof-board',
      ],
    },
    {
      query: 'external environments',
      expectedIds: [],
      excludedIds: [
        'potato-osmosis-experiment',
        'solar-water-purifier',
        'rainwater-watershed-chart',
      ],
    },
  ];

  for (const { query, expectedIds, excludedIds } of requiredTopicExpectations) {
    const matches = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query,
    });
    const matchedIds = matches.map((project) => project.id);

    for (const expectedId of expectedIds) {
      assert.ok(
        matchedIds.includes(expectedId),
        `Expected query "${query}" to match "${expectedId}", got [${matchedIds.join(', ')}]`,
      );
    }

    for (const excludedId of excludedIds) {
      assert.ok(
        !matchedIds.includes(excludedId),
        `Expected query "${query}" NOT to match unrelated project "${excludedId}", got [${matchedIds.join(', ')}]`,
      );
    }
  }

  // Exact ID assertions for Task 2F.2.3 & Task 2F.2.3.2 symmetric query normalization
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'AA cells',
    }).map((project) => project.id),
    [
      'electromagnetic-crane',
      'ohms-law-series-parallel-board',
      'electrolyte-conductivity-tester',
    ],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'alkaline cells',
    }).map((project) => project.id),
    ['electromagnetic-crane'],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'plant cells',
    }).map((project) => project.id),
    ['plant-cell-3d-cross-section'],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'external environments',
    }).map((project) => project.id),
    [],
  );

  // Voltage & battery phrase symmetry (derived from published corpus entries)
  const expectedThreeVoltAaProjects = [
    'electromagnetic-crane',
    'ohms-law-series-parallel-board',
    'electrolyte-conductivity-tester',
    'solar-day-night-seasons-globe',
  ];
  for (const voltageBatteryQuery of [
    '3V AA battery',
    '2 × AA (3V) battery',
    'AA battery',
  ]) {
    const matchedIds = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: voltageBatteryQuery,
    }).map((project) => project.id);
    assert.deepEqual(matchedIds, expectedThreeVoltAaProjects);
    assert.ok(!matchedIds.includes('plant-cell-3d-cross-section'));
    assert.ok(!matchedIds.includes('faraday-lenz-induction-coil'));
  }

  for (const alkalineBatteryCellQuery of [
    '1.5V AA alkaline cells',
    'AA alkaline cells',
  ]) {
    const matchedIds = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: alkalineBatteryCellQuery,
    }).map((project) => project.id);
    assert.deepEqual(matchedIds, ['electromagnetic-crane']);
    assert.ok(!matchedIds.includes('natural-ph-indicator-lab'));
    assert.ok(!matchedIds.includes('ohms-law-series-parallel-board'));
  }

  // Punctuation, hyphen, case, and whitespace variants for AA cells
  const expectedAaCellsIds = [
    'electromagnetic-crane',
    'ohms-law-series-parallel-board',
    'electrolyte-conductivity-tester',
  ];
  for (const aaCellsVariant of [
    'AA cells',
    'AA-cells',
    'AA cells.',
    'AA-cells!',
    'AA CELLS',
    ' AA   cells ',
    'AA\u2011cells',
    'AA\u00A0cells',
  ]) {
    const matchedIds = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: aaCellsVariant,
    }).map((project) => project.id);
    assert.deepEqual(matchedIds, expectedAaCellsIds);
    assert.ok(!matchedIds.includes('plant-cell-3d-cross-section'));
    assert.ok(!matchedIds.includes('potato-osmosis-experiment'));
    assert.ok(!matchedIds.includes('solar-day-night-seasons-globe'));
  }

  // AA alkaline phrase without "cells" & alkaline solutions distinction
  for (const aaAlkalineVariant of ['AA alkaline', 'AA-alkaline', 'AA alkaline.']) {
    const matchedIds = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: aaAlkalineVariant,
    }).map((project) => project.id);
    assert.deepEqual(matchedIds, ['electromagnetic-crane']);
    assert.ok(!matchedIds.includes('natural-ph-indicator-lab'));
    assert.ok(!matchedIds.includes('ohms-law-series-parallel-board'));
  }

  const alkalineSolutionsIds = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: 'alkaline solutions',
  }).map((project) => project.id);
  assert.deepEqual(alkalineSolutionsIds, ['natural-ph-indicator-lab']);
  assert.ok(!alkalineSolutionsIds.includes('electromagnetic-crane'));

  // Full-width compatibility ASCII normalization
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'ａａ battery',
    }).map((project) => project.id),
    expectedThreeVoltAaProjects,
  );

  // External environments vs external solutions vs environment vs osmosis
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'external environments',
    }).map((project) => project.id),
    [],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'external solutions',
    }).map((project) => project.id),
    ['potato-osmosis-experiment'],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'environment',
    }).map((project) => project.id),
    [
      'solar-water-purifier',
      'rainwater-watershed-chart',
      'solar-oven-box-cooker',
      'aqi-particulate-pollution-chart',
    ],
  );
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'osmosis',
    }).map((project) => project.id),
    ['potato-osmosis-experiment'],
  );

  // Ordinary punctuation preserved for unrelated queries & synthetic/PUA tokens do not match or fall back to empty-query results
  assert.deepEqual(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: 'osmosis.',
    }).map((project) => project.id),
    [],
  );
  for (const internalOrInjectedQuery of [
    '\uE001',
    '\uE002',
    '\uE001\uE002',
    '   \uE001\uE002   ',
    'AA \uE001 cells',
    'bunit',
    'aa_bunit',
    'alkaline_bunit',
    'nonexistent\uE001token',
  ]) {
    const puaFilters = {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: internalOrInjectedQuery,
    };
    assert.equal(hasActiveProjectFilters(puaFilters), true);
    assert.deepEqual(
      filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, puaFilters).map(
        (project) => project.id,
      ),
      [],
    );
  }

  // Ordinary empty and whitespace-only queries preserve all 20 published projects
  for (const emptyOrWhitespaceQuery of ['', '   ', '\t\n  ']) {
    const emptyFilters = {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: emptyOrWhitespaceQuery,
    };
    assert.equal(hasActiveProjectFilters(emptyFilters), false);
    assert.equal(
      filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, emptyFilters).length,
      SAMPLE_HOMEPAGE_PROJECTS.length,
    );
  }

  // Case-insensitive and multi-space normalization
  const uppercaseOsmosis = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  OSMOSIS  ',
  });
  assert.deepEqual(
    uppercaseOsmosis.map((project) => project.id),
    ['potato-osmosis-experiment'],
  );

  const uppercaseCells = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  CELLS  ',
  });
  assert.deepEqual(
    uppercaseCells.map((project) => project.id),
    ['plant-cell-3d-cross-section', 'potato-osmosis-experiment'],
  );

  const spacedPlantCells = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  Plant   Cells ',
  });
  assert.deepEqual(
    spacedPlantCells.map((project) => project.id),
    ['plant-cell-3d-cross-section'],
  );

  const spacedAaCells = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  aa   CELLS ',
  });
  assert.deepEqual(
    spacedAaCells.map((project) => project.id),
    expectedAaCellsIds,
  );

  const spacedAlkalineCells = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  Alkaline   Cells ',
  });
  assert.deepEqual(
    spacedAlkalineCells.map((project) => project.id),
    ['electromagnetic-crane'],
  );

  const spacedAaBattery = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  aa   BATTERY ',
  });
  assert.deepEqual(
    spacedAaBattery.map((project) => project.id),
    expectedThreeVoltAaProjects,
  );

  const spacedExternalEnvironments = filterSampleProjects(
    SAMPLE_HOMEPAGE_PROJECTS,
    {
      ...DEFAULT_DIRECTORY_FILTERS,
      query: '  External   Environments ',
    },
  );
  assert.deepEqual(
    spacedExternalEnvironments.map((project) => project.id),
    [],
  );

  const spacedPurification = filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: '  Water   Purification ',
  });
  assert.deepEqual(
    spacedPurification.map((project) => project.id),
    ['solar-water-purifier'],
  );

  // Combined filters and sorting remain compatible with refined search index
  const combinedElectricityChemistry = filterSampleProjects(
    SAMPLE_HOMEPAGE_PROJECTS,
    {
      ...DEFAULT_DIRECTORY_FILTERS,
      subject: 'Chemistry',
      query: 'electricity',
    },
  );
  assert.deepEqual(
    combinedElectricityChemistry.map((project) => project.id),
    ['electrolyte-conductivity-tester'],
  );

  const combinedAaCellsPhysics = sortProjects(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      subject: 'Physics',
      query: 'AA cells',
    }),
    'budget-asc',
  );
  assert.deepEqual(
    combinedAaCellsPhysics.map((project) => project.id),
    ['ohms-law-series-parallel-board', 'electromagnetic-crane'],
  );

  const combinedAaHyphenChemistry = filterSampleProjects(
    SAMPLE_HOMEPAGE_PROJECTS,
    {
      ...DEFAULT_DIRECTORY_FILTERS,
      subject: 'Chemistry',
      query: 'AA-cells',
    },
  );
  assert.deepEqual(
    combinedAaHyphenChemistry.map((project) => project.id),
    ['electrolyte-conductivity-tester'],
  );

  const combinedThreeVoltSocialScience = filterSampleProjects(
    SAMPLE_HOMEPAGE_PROJECTS,
    {
      ...DEFAULT_DIRECTORY_FILTERS,
      subject: 'Social Science',
      query: '3V AA battery',
    },
  );
  assert.deepEqual(
    combinedThreeVoltSocialScience.map((project) => project.id),
    ['solar-day-night-seasons-globe'],
  );

  const combinedAaBatteryPhysics = sortProjects(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      subject: 'Physics',
      query: 'AA battery',
    }),
    'budget-asc',
  );
  assert.deepEqual(
    combinedAaBatteryPhysics.map((project) => project.id),
    ['ohms-law-series-parallel-board', 'electromagnetic-crane'],
  );

  const combinedEnvironmentWorkingModel = sortProjects(
    filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
      ...DEFAULT_DIRECTORY_FILTERS,
      projectType: 'Working Model',
      query: 'environment',
    }),
    'budget-desc',
  );
  assert.deepEqual(
    combinedEnvironmentWorkingModel.map((project) => project.id),
    ['solar-water-purifier', 'solar-oven-box-cooker'],
  );

  // Does not mutate project records
  const snapshotBefore = JSON.stringify(SAMPLE_HOMEPAGE_PROJECTS);
  filterSampleProjects(SAMPLE_HOMEPAGE_PROJECTS, {
    ...DEFAULT_DIRECTORY_FILTERS,
    query: 'water purification',
  });
  assert.equal(JSON.stringify(SAMPLE_HOMEPAGE_PROJECTS), snapshotBefore);
});
