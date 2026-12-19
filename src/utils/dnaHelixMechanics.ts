export type DnaBaseCode = 'A' | 'T' | 'G' | 'C';

export interface DnaBaseSpec {
  readonly code: DnaBaseCode;
  readonly name: string;
  readonly category: 'purine' | 'pyrimidine';
  readonly lengthCm: number;
  readonly colorName: string;
  readonly fillHex: string;
  readonly complementary: DnaBaseCode;
  readonly hydrogenBonds: 2 | 3;
}

export const DNA_BASE_SPECS: Readonly<Record<DnaBaseCode, DnaBaseSpec>> = {
  A: {
    code: 'A',
    name: 'Adenine',
    category: 'purine',
    lengthCm: 5.5,
    colorName: 'Blue',
    fillHex: '#0284c7',
    complementary: 'T',
    hydrogenBonds: 2,
  },
  T: {
    code: 'T',
    name: 'Thymine',
    category: 'pyrimidine',
    lengthCm: 4.0,
    colorName: 'Yellow',
    fillHex: '#eab308',
    complementary: 'A',
    hydrogenBonds: 2,
  },
  G: {
    code: 'G',
    name: 'Guanine',
    category: 'purine',
    lengthCm: 5.5,
    colorName: 'Green',
    fillHex: '#059669',
    complementary: 'C',
    hydrogenBonds: 3,
  },
  C: {
    code: 'C',
    name: 'Cytosine',
    category: 'pyrimidine',
    lengthCm: 4.0,
    colorName: 'Red',
    fillHex: '#dc2626',
    complementary: 'G',
    hydrogenBonds: 3,
  },
};

export function getComplementaryBase(base: DnaBaseCode): DnaBaseCode {
  return DNA_BASE_SPECS[base].complementary;
}

export function isPurineBase(base: DnaBaseCode): boolean {
  return DNA_BASE_SPECS[base].category === 'purine';
}

export function getHydrogenBondCount(
  left: DnaBaseCode,
  right: DnaBaseCode,
): 2 | 3 {
  if (DNA_BASE_SPECS[left].complementary !== right) {
    throw new Error(`Invalid non-complementary base pair: ${left}-${right}`);
  }
  return DNA_BASE_SPECS[left].hydrogenBonds;
}

/**
 * Balanced 10-bp model sequence (top Rung 1 -> bottom Rung 10 on 5'->3' Strand 1).
 * Both strands contain mixed purines and pyrimidines (5 purines, 5 pyrimidines each).
 */
export const DNA_SAMPLE_STRAND_1_SEQUENCE: readonly DnaBaseCode[] = [
  'A',
  'T',
  'G',
  'C',
  'A',
  'C',
  'G',
  'T',
  'C',
  'A',
];

export interface DnaHelixMechanismSpec {
  readonly rungCount: 10;
  readonly interRungGapCount: 9;
  readonly nucleotideCount: 20;
  readonly purineLengthCm: 5.5;
  readonly pyrimidineLengthCm: 4.0;
  readonly totalRungWidthCm: 9.5;
  readonly wireHoleInsetCm: 0.5;
  readonly wireRailSpacingCm: 8.5;
  readonly wireRadiusCm: 4.25;
  readonly rungSpacingCm: 3.4;
  readonly helixVerticalHeightCm: 30.6;
  readonly rotationPerGapDeg: 40;
  readonly totalRotationDeg: 360;
  readonly nominalRealBnaDiameterNm: 2.0;
  readonly nominalRealBnaRisePerBpNm: 0.34;
  readonly radialScaleCmPerNm: 4.75;
  readonly axialScaleCmPerNm: 10.0;
  readonly strawInnerBoreMmMin: 5.0;
  readonly strawInnerBoreMmMax: 6.0;
  readonly strawLengthCm: 20.0;
  readonly strawPackQuantity: 20;
  readonly netStrawLengthCm: 95.0;
  readonly strawConsumedFullEquivalent: 4.75;
  readonly strawsCutPhysicalMin: 6;
  readonly strawsCutPhysicalMax: 8;
  readonly coupler: {
    readonly toothpickDiameterMm: 2.0;
    readonly cutLengthCm: 3.0;
    readonly perSideInsertionCm: 1.5;
    readonly shimMaterial: 'Scrap cardstock or heavy notebook paper strip (test-fitted by trimming strip length to actual straw bore)';
    readonly shimWidthCm: 2.6;
    readonly cardstockStartLengthCmMin: 8.0;
    readonly cardstockStartLengthCmMax: 10.0;
    readonly notebookPaperStartLengthCmMin: 20.0;
    readonly notebookPaperStartLengthCmMax: 25.0;
    readonly innerAnchorMethod: 'Small ~5 mm masking-tape anchor tab to wooden toothpick center (or cured PVA dot strictly on wood center before rolling; no wet glue on straw insertion surface)';
    readonly targetFitRangeMmMin: 5.0;
    readonly targetFitRangeMmMax: 6.0;
    readonly outerSeamTapeWidthCm: 1.2;
  };
  readonly wire: {
    readonly gaugeSwg: '18–20 SWG';
    readonly approxDiameterMmMin: 1.0;
    readonly approxDiameterMmMax: 1.4;
    readonly spoolTotalLengthCm: 200.0;
    readonly helicalArcLengthCm: 40.6;
    readonly perStepArcCm: 4.51;
    readonly bottomAnchorFoldCm: 6.5;
    readonly bottomRiserCm: 6.0;
    readonly topRiserCm: 5.9;
    readonly topAnchorFoldCm: 6.0;
    readonly railCutLengthCm: 65.0;
    readonly lashingWireTotalCm: 40.0;
    readonly spareWireCm: 30.0;
    readonly formingJig: {
      readonly alignmentCardSizeCm: 13.0;
      readonly alignmentCircleDiameterCm: 8.8;
      readonly alignmentCardSplitType: '3-part 13.0 × 10.6 × 0.5 cm smooth-rim collar (Ø 8.80 cm bore, R_rim = 4.40 cm) split along 90°–270° (X = 12.0 cm) + Y = 10.3–11.7 cm post-clearance channel + 2.10 × 3.30 cm Drop-In Cross-Key 180° Key-Plug + two 1.3 × 1.35 × 0.4 cm Radial Slide-Out Notch-Gate Tabs';
      readonly spacerBridgeName: 'Cardboard Spacer-Bridge Jig (3-Part ±X Ø 8.80 cm Smooth-Rim Collar + Flush-Clear Drop-In 180° Key-Plug + 2 Radial Notch-Gate Tabs + Monolithic Clipped-Disc 2-Ply Saddle-Bridge Carrier + 2 Double-Ported 39.5 cm Braced Jig Towers + 2-Ply Rib-Mounted C-Outrigger Top Tie Bridge + 3 Double-Ported 22.0 cm Cradle Bridges & Outer Front Spacer Clips)';
      readonly spacerBridgeWidthCm: 13.0;
      readonly spacerBridgeLengthCm: 10.6;
      readonly spacerBridgeThicknessCm: 0.5;
      readonly spacerBridgeRightHalfWidthCm: 6.0;
      readonly spacerBridgeRightHalfLengthCm: 10.6;
      readonly spacerBridgeLeftQuarterWidthCm: 7.0;
      readonly spacerBridgeLeftQuarterLengthCm: 4.6;
      readonly spacerBridgeKeywayPocketXStartCm: 5.7;
      readonly spacerBridgeKeywayPocketXEndCm: 6.4;
      readonly spacerBridgeKeywayPocketDepthYCm: 1.0;
      readonly spacerBridgeKeyPlugXStartCm: 5.5;
      readonly spacerBridgeKeyPlugXEndCm: 7.6;
      readonly spacerBridgeKeyPlugLengthXCm: 2.1;
      readonly spacerBridgeKeyPlugWidthYCm: 1.4;
      readonly spacerBridgeKeyPlugWingSpanYCm: 3.3;
      readonly spacerBridgeKeyPlugWingXStartCm: 5.75;
      readonly spacerBridgeKeyPlugWingXEndCm: 6.35;
      readonly spacerBridgeKeyPlugFlangeXStartCm: 5.2;
      readonly spacerBridgeKeyPlugFlangeXEndCm: 6.0;
      readonly spacerBridgeKeyPlugFlangeWidthYCm: 3.4;
      readonly spacerBridgeKeyPlugFlangeThicknessCm: 0.4;
      readonly spacerBridgeKeyPlugLiftClearanceCm: 0.6;
      readonly spacerBridgeNotchGateTabCount: 2;
      readonly spacerBridgeNotchGateTabWidthCm: 1.3;
      readonly spacerBridgeNotchGateTabLengthCm: 1.35;
      readonly spacerBridgeNotchGateTabThicknessCm: 0.4;
      readonly spacerBridgeNotchGateSeatRadiusCm: 4.32;
      readonly spacerBridgeNotchGateRetractCm: 0.45;
      readonly spacerBridgeSlotWidthMm: 2.0;
      readonly spacerBridgeSlotDepthMm: 3.0;
      readonly spacerBridgeAdjacentSlotArcSpacingCm: 1.48;
      readonly stepGaugeHeightCm: 3.4;
      readonly stepGaugeSpacerCount: 1;
      readonly stepGaugeSpacerPlyCount: 2;
      readonly stepGaugeSpacerDeckDiameterCm: 10.3;
      readonly stepGaugeSpacerDeckClippedWidthCm: 7.6;
      readonly stepGaugeSpacerDeckThicknessCm: 0.5;
      readonly stepGaugeSpacerThicknessCm: 1.0;
      readonly stepGaugeSpacerWidthCm: 2.0;
      readonly stepGaugeSpacerHeightCm: 2.78;
      readonly stepGaugeSpacerNotchWidthMm: 7.0;
      readonly stepGaugeSpacerNotchDepthMm: 7.0;
      readonly stepGaugeSpacerFinishedNotchWidthMm: 6.7;
      readonly stepGaugeSpacerBearingAboveRungTopCm: 2.08;
      readonly stepGaugeSpacerOffsetFromCenterCm: 1.4;
      readonly stepAngleDeg: 40;
      readonly jigTowerCount: 2;
      readonly jigTowerWidthCm: 4.0;
      readonly jigTowerStiffenerRibCm: 3.0;
      readonly jigTowerFootCm: 4.0;
      readonly jigTowerRibFootLengthCm: 2.5;
      readonly jigTowerRibFootWidthCm: 3.0;
      readonly jigTowerHeightCm: 39.5;
      readonly jigTowerWallThicknessCm: 0.5;
      readonly jigTowerInnerSpanYCm: 12.4;
      readonly jigTopTiePlyCount: 2;
      readonly jigTopTieLengthCm: 16.4;
      readonly jigTopTieWidthCm: 5.1;
      readonly jigTopTieArmThicknessCm: 1.0;
      readonly jigTopTiePlyThicknessCm: 1.0;
      readonly jigTopTieSpineWidthCm: 1.0;
      readonly jigTopTieXStartCm: 18.1;
      readonly jigTopTieXEndCm: 19.1;
      readonly jigTopTieArmXStartCm: 14.0;
      readonly jigTopTieArmXEndCm: 19.1;
      readonly jigTopTieZStartCm: 39.5;
      readonly shelfLedgeLengthCm: 3.0;
      readonly shelfLedgeHorizontalProjectionCm: 0.8;
      readonly shelfLedgeOuterLandingCm: 0.8;
      readonly shelfLedgeVerticalFlangeCm: 1.2;
      readonly shelfChannelWidthCm: 1.8;
      readonly shelfChannelXStartCm: 11.1;
      readonly shelfChannelXEndCm: 12.9;
      readonly frontTowerPortWidthCm: 2.2;
      readonly frontTowerPortHeightCm: 2.8;
      readonly backTowerPortWidthCm: 2.2;
      readonly backTowerPortHeightCm: 2.3;
      readonly frontTowerShimWidthCm: 1.5;
      readonly frontTowerShimDepthYCm: 0.8;
      readonly frontTowerShimHeightCm: 1.4;
      readonly frontTowerShelfTopHeightsCm: readonly [14.4, 24.6, 34.8];
      readonly backTowerShelfTopHeightsCm: readonly [15.8, 26.0, 36.2];
      readonly cradleBridgeCount: 3;
      readonly cradleBridgeWidthCm: 1.5;
      readonly cradleBridgeLengthCm: 22.0;
      readonly cradleBridgeThicknessCm: 0.5;
      readonly cradleBridgeVGuideHeightCm: 0.4;
      readonly cradleTierRungs: readonly [7, 4, 1];
      readonly cradleTierTopHeightsCm: readonly [16.3, 26.5, 36.7];
      readonly fullHelixFlexAngleDeg: 3;
      readonly fullHelixForwardOffsetCm: 2.2;
      readonly cardboardPropertiesAnalyticallyEstimatedOnly: true;
    };
  };
  readonly beads: {
    readonly beadDiameterMmMin: 6;
    readonly beadDiameterMmMax: 8;
    readonly minHoleBoreMm: 2.0;
    readonly sugarsActive: 20;
    readonly phosphatesActive: 20;
    readonly activeTotal: 40;
    readonly spareTotal: 4;
    readonly packQuantity: 44;
    readonly sugarColor: 'White';
    readonly phosphateColor: 'Orange';
  };
  readonly stand: {
    readonly baseWidthCm: 22.0;
    readonly baseDepthCm: 22.0;
    readonly baseThicknessMmMin: 8;
    readonly baseThicknessMmMax: 10;
    readonly dowelDiameterMmMin: 8;
    readonly dowelDiameterMmMax: 10;
    readonly verticalPostTotalCm: 46.0;
    readonly postSocketDepthCm: 1.0;
    readonly postHeightAboveBaseCm: 45.0;
    readonly postInsetFromEdgeCm: 3.5;
    readonly topArmLengthCm: 16.0;
    readonly topArmNotchDepthCm: 0.2;
    readonly topArmUndersideHeightCm: 44.8;
    readonly topSaddleRoofSpacerThicknessCm: 0.5;
    readonly topSaddleChannelWidthCm: 1.8;
    readonly topSaddleBearingCeilingCm: 44.3;
    readonly helixCenterFromPostCm: 8.5;
    readonly topArmOverhangPastAxisCm: 7.5;
    readonly gussetHeightCm: 8.0;
    readonly gussetWidthCm: 6.0;
    readonly gussetCount: 2;
    readonly gussetOrientation: 'Front and back (+/-Y), perpendicular to the top arm';
    readonly inPlaneCompressionGussetHeightCm: 8.0;
    readonly inPlaneCompressionGussetWidthCm: 2.2;
    readonly spreaderLengthCm: 10.5;
    readonly spreaderWidthCm: 1.5;
    readonly spreaderThicknessCm: 0.5;
    readonly topAnchorTailTapeAllowanceCm: 0.3;
    readonly spreaderHoleSpacingCm: 8.5;
    readonly topSpreaderClearHeightCm: 43.0;
    readonly bottomSpreaderClearHeightCm: 0.5;
    readonly clearSpanBetweenSpreadersCm: 42.5;
    readonly stability: {
      readonly ballastMassGramsMin: 250;
      readonly ballastMassGramsMax: 300;
      readonly ballastType: 'Two sealed household sand, rice, or pebble pouches (or wrapped flat steel washers) taped flat onto baseplate';
      readonly analyticallyEstimatedOnly: true;
    };
  };
}

export const DNA_HELIX_SPEC: DnaHelixMechanismSpec = {
  rungCount: 10,
  interRungGapCount: 9,
  nucleotideCount: 20,
  purineLengthCm: 5.5,
  pyrimidineLengthCm: 4.0,
  totalRungWidthCm: 9.5,
  wireHoleInsetCm: 0.5,
  wireRailSpacingCm: 8.5,
  wireRadiusCm: 4.25,
  rungSpacingCm: 3.4,
  helixVerticalHeightCm: 30.6,
  rotationPerGapDeg: 40,
  totalRotationDeg: 360,
  nominalRealBnaDiameterNm: 2.0,
  nominalRealBnaRisePerBpNm: 0.34,
  radialScaleCmPerNm: 4.75,
  axialScaleCmPerNm: 10.0,
  strawInnerBoreMmMin: 5.0,
  strawInnerBoreMmMax: 6.0,
  strawLengthCm: 20.0,
  strawPackQuantity: 20,
  netStrawLengthCm: 95.0,
  strawConsumedFullEquivalent: 4.75,
  strawsCutPhysicalMin: 6,
  strawsCutPhysicalMax: 8,
  coupler: {
    toothpickDiameterMm: 2.0,
    cutLengthCm: 3.0,
    perSideInsertionCm: 1.5,
    shimMaterial: 'Scrap cardstock or heavy notebook paper strip (test-fitted by trimming strip length to actual straw bore)',
    shimWidthCm: 2.6,
    cardstockStartLengthCmMin: 8.0,
    cardstockStartLengthCmMax: 10.0,
    notebookPaperStartLengthCmMin: 20.0,
    notebookPaperStartLengthCmMax: 25.0,
    innerAnchorMethod: 'Small ~5 mm masking-tape anchor tab to wooden toothpick center (or cured PVA dot strictly on wood center before rolling; no wet glue on straw insertion surface)',
    targetFitRangeMmMin: 5.0,
    targetFitRangeMmMax: 6.0,
    outerSeamTapeWidthCm: 1.2,
  },
  wire: {
    gaugeSwg: '18–20 SWG',
    approxDiameterMmMin: 1.0,
    approxDiameterMmMax: 1.4,
    spoolTotalLengthCm: 200.0,
    helicalArcLengthCm: 40.6,
    perStepArcCm: 4.51,
    bottomAnchorFoldCm: 6.5,
    bottomRiserCm: 6.0,
    topRiserCm: 5.9,
    topAnchorFoldCm: 6.0,
    railCutLengthCm: 65.0,
    lashingWireTotalCm: 40.0,
    spareWireCm: 30.0,
    formingJig: {
      alignmentCardSizeCm: 13.0,
      alignmentCircleDiameterCm: 8.8,
      alignmentCardSplitType: '3-part 13.0 × 10.6 × 0.5 cm smooth-rim collar (Ø 8.80 cm bore, R_rim = 4.40 cm) split along 90°–270° (X = 12.0 cm) + Y = 10.3–11.7 cm post-clearance channel + 2.10 × 3.30 cm Drop-In Cross-Key 180° Key-Plug + two 1.3 × 1.35 × 0.4 cm Radial Slide-Out Notch-Gate Tabs',
      spacerBridgeName: 'Cardboard Spacer-Bridge Jig (3-Part ±X Ø 8.80 cm Smooth-Rim Collar + Flush-Clear Drop-In 180° Key-Plug + 2 Radial Notch-Gate Tabs + Monolithic Clipped-Disc 2-Ply Saddle-Bridge Carrier + 2 Double-Ported 39.5 cm Braced Jig Towers + 2-Ply Rib-Mounted C-Outrigger Top Tie Bridge + 3 Double-Ported 22.0 cm Cradle Bridges & Outer Front Spacer Clips)',
      spacerBridgeWidthCm: 13.0,
      spacerBridgeLengthCm: 10.6,
      spacerBridgeThicknessCm: 0.5,
      spacerBridgeRightHalfWidthCm: 6.0,
      spacerBridgeRightHalfLengthCm: 10.6,
      spacerBridgeLeftQuarterWidthCm: 7.0,
      spacerBridgeLeftQuarterLengthCm: 4.6,
      spacerBridgeKeywayPocketXStartCm: 5.7,
      spacerBridgeKeywayPocketXEndCm: 6.4,
      spacerBridgeKeywayPocketDepthYCm: 1.0,
      spacerBridgeKeyPlugXStartCm: 5.5,
      spacerBridgeKeyPlugXEndCm: 7.6,
      spacerBridgeKeyPlugLengthXCm: 2.1,
      spacerBridgeKeyPlugWidthYCm: 1.4,
      spacerBridgeKeyPlugWingSpanYCm: 3.3,
      spacerBridgeKeyPlugWingXStartCm: 5.75,
      spacerBridgeKeyPlugWingXEndCm: 6.35,
      spacerBridgeKeyPlugFlangeXStartCm: 5.2,
      spacerBridgeKeyPlugFlangeXEndCm: 6.0,
      spacerBridgeKeyPlugFlangeWidthYCm: 3.4,
      spacerBridgeKeyPlugFlangeThicknessCm: 0.4,
      spacerBridgeKeyPlugLiftClearanceCm: 0.6,
      spacerBridgeNotchGateTabCount: 2,
      spacerBridgeNotchGateTabWidthCm: 1.3,
      spacerBridgeNotchGateTabLengthCm: 1.35,
      spacerBridgeNotchGateTabThicknessCm: 0.4,
      spacerBridgeNotchGateSeatRadiusCm: 4.32,
      spacerBridgeNotchGateRetractCm: 0.45,
      spacerBridgeSlotWidthMm: 2.0,
      spacerBridgeSlotDepthMm: 3.0,
      spacerBridgeAdjacentSlotArcSpacingCm: 1.48,
      stepGaugeHeightCm: 3.4,
      stepGaugeSpacerCount: 1,
      stepGaugeSpacerPlyCount: 2,
      stepGaugeSpacerDeckDiameterCm: 10.3,
      stepGaugeSpacerDeckClippedWidthCm: 7.6,
      stepGaugeSpacerDeckThicknessCm: 0.5,
      stepGaugeSpacerThicknessCm: 1.0,
      stepGaugeSpacerWidthCm: 2.0,
      stepGaugeSpacerHeightCm: 2.78,
      stepGaugeSpacerNotchWidthMm: 7.0,
      stepGaugeSpacerNotchDepthMm: 7.0,
      stepGaugeSpacerFinishedNotchWidthMm: 6.7,
      stepGaugeSpacerBearingAboveRungTopCm: 2.08,
      stepGaugeSpacerOffsetFromCenterCm: 1.4,
      stepAngleDeg: 40,
      jigTowerCount: 2,
      jigTowerWidthCm: 4.0,
      jigTowerStiffenerRibCm: 3.0,
      jigTowerFootCm: 4.0,
      jigTowerRibFootLengthCm: 2.5,
      jigTowerRibFootWidthCm: 3.0,
      jigTowerHeightCm: 39.5,
      jigTowerWallThicknessCm: 0.5,
      jigTowerInnerSpanYCm: 12.4,
      jigTopTiePlyCount: 2,
      jigTopTieLengthCm: 16.4,
      jigTopTieWidthCm: 5.1,
      jigTopTieArmThicknessCm: 1.0,
      jigTopTiePlyThicknessCm: 1.0,
      jigTopTieSpineWidthCm: 1.0,
      jigTopTieXStartCm: 18.1,
      jigTopTieXEndCm: 19.1,
      jigTopTieArmXStartCm: 14.0,
      jigTopTieArmXEndCm: 19.1,
      jigTopTieZStartCm: 39.5,
      shelfLedgeLengthCm: 3.0,
      shelfLedgeHorizontalProjectionCm: 0.8,
      shelfLedgeOuterLandingCm: 0.8,
      shelfLedgeVerticalFlangeCm: 1.2,
      shelfChannelWidthCm: 1.8,
      shelfChannelXStartCm: 11.1,
      shelfChannelXEndCm: 12.9,
      frontTowerPortWidthCm: 2.2,
      frontTowerPortHeightCm: 2.8,
      backTowerPortWidthCm: 2.2,
      backTowerPortHeightCm: 2.3,
      frontTowerShimWidthCm: 1.5,
      frontTowerShimDepthYCm: 0.8,
      frontTowerShimHeightCm: 1.4,
      frontTowerShelfTopHeightsCm: [14.4, 24.6, 34.8],
      backTowerShelfTopHeightsCm: [15.8, 26.0, 36.2],
      cradleBridgeCount: 3,
      cradleBridgeWidthCm: 1.5,
      cradleBridgeLengthCm: 22.0,
      cradleBridgeThicknessCm: 0.5,
      cradleBridgeVGuideHeightCm: 0.4,
      cradleTierRungs: [7, 4, 1],
      cradleTierTopHeightsCm: [16.3, 26.5, 36.7],
      fullHelixFlexAngleDeg: 3,
      fullHelixForwardOffsetCm: 2.2,
      cardboardPropertiesAnalyticallyEstimatedOnly: true,
    },
  },
  beads: {
    beadDiameterMmMin: 6,
    beadDiameterMmMax: 8,
    minHoleBoreMm: 2.0,
    sugarsActive: 20,
    phosphatesActive: 20,
    activeTotal: 40,
    spareTotal: 4,
    packQuantity: 44,
    sugarColor: 'White',
    phosphateColor: 'Orange',
  },
  stand: {
    baseWidthCm: 22.0,
    baseDepthCm: 22.0,
    baseThicknessMmMin: 8,
    baseThicknessMmMax: 10,
    dowelDiameterMmMin: 8,
    dowelDiameterMmMax: 10,
    verticalPostTotalCm: 46.0,
    postSocketDepthCm: 1.0,
    postHeightAboveBaseCm: 45.0,
    postInsetFromEdgeCm: 3.5,
    topArmLengthCm: 16.0,
    topArmNotchDepthCm: 0.2,
    topArmUndersideHeightCm: 44.8,
    topSaddleRoofSpacerThicknessCm: 0.5,
    topSaddleChannelWidthCm: 1.8,
    topSaddleBearingCeilingCm: 44.3,
    helixCenterFromPostCm: 8.5,
    topArmOverhangPastAxisCm: 7.5,
    gussetHeightCm: 8.0,
    gussetWidthCm: 6.0,
    gussetCount: 2,
    gussetOrientation: 'Front and back (+/-Y), perpendicular to the top arm',
    inPlaneCompressionGussetHeightCm: 8.0,
    inPlaneCompressionGussetWidthCm: 2.2,
    spreaderLengthCm: 10.5,
    spreaderWidthCm: 1.5,
    spreaderThicknessCm: 0.5,
    topAnchorTailTapeAllowanceCm: 0.3,
    spreaderHoleSpacingCm: 8.5,
    topSpreaderClearHeightCm: 43.0,
    bottomSpreaderClearHeightCm: 0.5,
    clearSpanBetweenSpreadersCm: 42.5,
    stability: {
      ballastMassGramsMin: 250,
      ballastMassGramsMax: 300,
      ballastType: 'Two sealed household sand, rice, or pebble pouches (or wrapped flat steel washers) taped flat onto baseplate',
      analyticallyEstimatedOnly: true,
    },
  },
};

export function computeHelixWireRadiusCm(
  totalRungWidthCm: number = DNA_HELIX_SPEC.totalRungWidthCm,
  wireHoleInsetCm: number = DNA_HELIX_SPEC.wireHoleInsetCm,
): { railSpacingCm: number; wireRadiusCm: number } {
  const railSpacingCm = totalRungWidthCm - 2 * wireHoleInsetCm;
  return {
    railSpacingCm,
    wireRadiusCm: railSpacingCm / 2,
  };
}

export function computeHelixVerticalHeightCm(
  rungCount: number = DNA_HELIX_SPEC.rungCount,
  rungSpacingCm: number = DNA_HELIX_SPEC.rungSpacingCm,
): { interRungGapCount: number; verticalHeightCm: number } {
  const interRungGapCount = rungCount - 1;
  return {
    interRungGapCount,
    verticalHeightCm: Number((interRungGapCount * rungSpacingCm).toFixed(2)),
  };
}

export function computeRotationPerGapDeg(
  totalRotationDeg: number = DNA_HELIX_SPEC.totalRotationDeg,
  rungCount: number = DNA_HELIX_SPEC.rungCount,
): number {
  return totalRotationDeg / (rungCount - 1);
}

export function computeHelicalArcLengthCm(
  wireRadiusCm: number = DNA_HELIX_SPEC.wireRadiusCm,
  verticalHeightCm: number = DNA_HELIX_SPEC.helixVerticalHeightCm,
  turns: number = DNA_HELIX_SPEC.totalRotationDeg / 360,
): number {
  const circumferenceTerm = 2 * Math.PI * wireRadiusCm * turns;
  return Math.hypot(circumferenceTerm, verticalHeightCm);
}

export function computePerStepHelicalArcCm(
  wireRadiusCm: number = DNA_HELIX_SPEC.wireRadiusCm,
  rungSpacingCm: number = DNA_HELIX_SPEC.rungSpacingCm,
  interRungGapCount: number = DNA_HELIX_SPEC.interRungGapCount,
  turns: number = DNA_HELIX_SPEC.totalRotationDeg / 360,
): number {
  const circumferentialStep = (2 * Math.PI * wireRadiusCm * turns) / interRungGapCount;
  return Math.hypot(circumferentialStep, rungSpacingCm);
}

export function computeWireAllocationBreakdownCm(): {
  twoRailsCm: number;
  lashingCm: number;
  spareCm: number;
  totalSpoolCm: number;
  singleRailBreakdownCm: number;
} {
  const {
    bottomAnchorFoldCm,
    bottomRiserCm,
    helicalArcLengthCm,
    topRiserCm,
    topAnchorFoldCm,
    railCutLengthCm,
    lashingWireTotalCm,
    spareWireCm,
  } = DNA_HELIX_SPEC.wire;
  const singleRailBreakdownCm = Number(
    (
      bottomAnchorFoldCm +
      bottomRiserCm +
      helicalArcLengthCm +
      topRiserCm +
      topAnchorFoldCm
    ).toFixed(1),
  );
  const twoRailsCm = railCutLengthCm * 2;
  return {
    twoRailsCm,
    lashingCm: lashingWireTotalCm,
    spareCm: spareWireCm,
    totalSpoolCm: twoRailsCm + lashingWireTotalCm + spareWireCm,
    singleRailBreakdownCm,
  };
}

export function computeStrandBeadMapping(
  rungCount: number = DNA_HELIX_SPEC.rungCount,
): {
  sugarsPerStrand: number;
  internalPhosphatesPerStrand: number;
  terminalFivePrimePhosphatePerStrand: number;
  phosphatesPerStrand: number;
  totalSugars: number;
  totalPhosphates: number;
  totalActiveBeads: number;
} {
  const sugarsPerStrand = rungCount;
  const internalPhosphatesPerStrand = rungCount - 1;
  const terminalFivePrimePhosphatePerStrand = 1;
  const phosphatesPerStrand =
    internalPhosphatesPerStrand + terminalFivePrimePhosphatePerStrand;
  return {
    sugarsPerStrand,
    internalPhosphatesPerStrand,
    terminalFivePrimePhosphatePerStrand,
    phosphatesPerStrand,
    totalSugars: sugarsPerStrand * 2,
    totalPhosphates: phosphatesPerStrand * 2,
    totalActiveBeads: (sugarsPerStrand + phosphatesPerStrand) * 2,
  };
}

export function computeStandBaseClearancesCm(): {
  postRightFaceXCm: number;
  helixAxisXCm: number;
  bottomSpreaderStartXCm: number;
  bottomSpreaderEndXCm: number;
  leftWireAnchorXCm: number;
  rightWireAnchorXCm: number;
  postToSpreaderGapCm: number;
  inPlaneGussetEndXCm: number;
  inPlaneGussetToSpreaderGapCm: number;
  perpGussetFrontMarginCm: number;
  perpGussetBackMarginCm: number;
  perpGussetToSpreaderXGapCm: number;
  perpGussetToHelixEnvelopeXGapCm: number;
} {
  const {
    baseDepthCm,
    dowelDiameterMmMax,
    postInsetFromEdgeCm,
    helixCenterFromPostCm,
    spreaderLengthCm,
    spreaderHoleSpacingCm,
    gussetWidthCm,
    inPlaneCompressionGussetWidthCm,
  } = DNA_HELIX_SPEC.stand;
  const postRadiusCm = dowelDiameterMmMax / 20; // 10 mm max dowel -> 0.5 cm radius
  const postRightFaceXCm = postInsetFromEdgeCm + postRadiusCm;
  const helixAxisXCm = postInsetFromEdgeCm + helixCenterFromPostCm;
  const bottomSpreaderStartXCm = helixAxisXCm - spreaderLengthCm / 2;
  const bottomSpreaderEndXCm = helixAxisXCm + spreaderLengthCm / 2;
  const leftWireAnchorXCm = helixAxisXCm - spreaderHoleSpacingCm / 2;
  const rightWireAnchorXCm = helixAxisXCm + spreaderHoleSpacingCm / 2;
  const postToSpreaderGapCm = Number((bottomSpreaderStartXCm - postRightFaceXCm).toFixed(2));
  const inPlaneGussetEndXCm = Number((postRightFaceXCm + inPlaneCompressionGussetWidthCm).toFixed(2));
  const inPlaneGussetToSpreaderGapCm = Number((bottomSpreaderStartXCm - inPlaneGussetEndXCm).toFixed(2));
  const halfDepth = baseDepthCm / 2;
  const perpGussetFrontMarginCm = Number((halfDepth - postRadiusCm - gussetWidthCm).toFixed(2));
  const perpGussetBackMarginCm = Number((halfDepth - postRadiusCm - gussetWidthCm).toFixed(2));
  const perpGussetToSpreaderXGapCm = Number((bottomSpreaderStartXCm - postRightFaceXCm).toFixed(2));
  const helixOuterStartXCm = helixAxisXCm - DNA_HELIX_SPEC.totalRungWidthCm / 2;
  const perpGussetToHelixEnvelopeXGapCm = Number((helixOuterStartXCm - postRightFaceXCm).toFixed(2));
  return {
    postRightFaceXCm,
    helixAxisXCm,
    bottomSpreaderStartXCm,
    bottomSpreaderEndXCm,
    leftWireAnchorXCm,
    rightWireAnchorXCm,
    postToSpreaderGapCm,
    inPlaneGussetEndXCm,
    inPlaneGussetToSpreaderGapCm,
    perpGussetFrontMarginCm,
    perpGussetBackMarginCm,
    perpGussetToSpreaderXGapCm,
    perpGussetToHelixEnvelopeXGapCm,
  };
}

export function computeTemporaryJigClearancesCm(): {
  frontTowerInnerYCm: number;
  backTowerInnerYCm: number;
  towerSpanYCm: number;
  towerToPostXGapCm: number;
  towerToInPlaneGussetXGapCm: number;
  towerToBottomSpreaderYGapCm: number;
  towerToRungSweepYGapCm: number;
  towerTopBelowSaddleGapCm: number;
  bridge1WireXGapCm: number;
  bridge2WireXGapCm: number;
  bridge3WireXGapCm: number;
  fullHelixForwardOffsetCm: number;
} {
  const { stand, wire, rungSpacingCm, wireRadiusCm, totalRungWidthCm } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const round2 = (v: number): number => Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100;

  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const postRightFaceXCm = stand.postInsetFromEdgeCm + stand.dowelDiameterMmMax / 20; // 4.0
  const inPlaneGussetEndXCm = postRightFaceXCm + stand.inPlaneCompressionGussetWidthCm; // 6.2
  const towerMinXCm = helixCenterXCm - formingJig.jigTowerWidthCm / 2; // 10.0

  const frontTowerInnerYCm = helixCenterYCm - formingJig.jigTowerInnerSpanYCm / 2; // 4.8
  const backTowerInnerYCm = helixCenterYCm + formingJig.jigTowerInnerSpanYCm / 2; // 17.2
  const bottomSpreaderMinYCm = helixCenterYCm - stand.spreaderWidthCm / 2; // 10.25
  const rungSweepMinYCm = helixCenterYCm - totalRungWidthCm / 2; // 6.25

  const bottomRungZCm = stand.bottomSpreaderClearHeightCm + wire.bottomRiserCm; // 6.5
  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07
  const bridgeHalfW = formingJig.cradleBridgeWidthCm / 2; // 0.75

  const minWireXGapOverBridgeZ = (bridgeTopZCm: number): number => {
    let minGap = Number.POSITIVE_INFINITY;
    for (let z = bridgeTopZCm - formingJig.cradleBridgeThicknessCm; z <= bridgeTopZCm + 1e-6; z += 0.1) {
      const stepFloat = (z - bottomRungZCm) / rungSpacingCm;
      const thetaRad = (stepFloat * formingJig.stepAngleDeg * Math.PI) / 180;
      const absDx = Math.abs(wireRadiusCm * Math.cos(thetaRad));
      minGap = Math.min(minGap, absDx - wireOuterRadiusCm - bridgeHalfW);
    }
    return round2(minGap);
  };

  const fullHelixForwardOffsetCm = round2(
    stand.clearSpanBetweenSpreadersCm * Math.sin((formingJig.fullHelixFlexAngleDeg * Math.PI) / 180),
  );

  return {
    frontTowerInnerYCm: round2(frontTowerInnerYCm),
    backTowerInnerYCm: round2(backTowerInnerYCm),
    towerSpanYCm: round2(formingJig.jigTowerInnerSpanYCm),
    towerToPostXGapCm: round2(towerMinXCm - postRightFaceXCm),
    towerToInPlaneGussetXGapCm: round2(towerMinXCm - inPlaneGussetEndXCm),
    towerToBottomSpreaderYGapCm: round2(bottomSpreaderMinYCm - frontTowerInnerYCm),
    towerToRungSweepYGapCm: round2(rungSweepMinYCm - frontTowerInnerYCm),
    towerTopBelowSaddleGapCm: round2(stand.topSpreaderClearHeightCm - formingJig.jigTowerHeightCm),
    bridge1WireXGapCm: minWireXGapOverBridgeZ(formingJig.cradleTierTopHeightsCm[0]),
    bridge2WireXGapCm: minWireXGapOverBridgeZ(formingJig.cradleTierTopHeightsCm[1]),
    bridge3WireXGapCm: minWireXGapOverBridgeZ(formingJig.cradleTierTopHeightsCm[2]),
    fullHelixForwardOffsetCm,
  };
}

export interface DnaSpacerBridgeRailSlotPosition {
  readonly rungNumber: number;
  readonly angleDeg: number;
  readonly heightAboveBaseCm: number;
  readonly railSeparationCm: number;
  readonly strand1LocalXCm: number;
  readonly strand1LocalYCm: number;
  readonly strand2LocalXCm: number;
  readonly strand2LocalYCm: number;
  readonly strand1BaseXCm: number;
  readonly strand1BaseYCm: number;
  readonly strand2BaseXCm: number;
  readonly strand2BaseYCm: number;
}

export function computeSpacerBridgeRailSlotPositionsCm(): readonly DnaSpacerBridgeRailSlotPosition[] {
  const { rungCount, rungSpacingCm, wireRailSpacingCm, wireRadiusCm, stand, wire } = DNA_HELIX_SPEC;
  const { stepAngleDeg } = wire.formingJig;
  const round2 = (value: number): number => {
    const scaled = value * 100;
    const rounded =
      (value >= 0 ? Math.round(scaled + 1e-9) : -Math.round(-scaled + 1e-9)) / 100;
    return rounded === 0 ? 0 : rounded;
  };
  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const bottomRungZCm = stand.bottomSpreaderClearHeightCm + wire.bottomRiserCm; // 6.5

  return Array.from({ length: rungCount }, (_, index) => {
    const angleDeg = index * stepAngleDeg;
    const thetaRad = (angleDeg * Math.PI) / 180;
    const dx = wireRadiusCm * Math.cos(thetaRad);
    const dy = wireRadiusCm * Math.sin(thetaRad);
    const strand1LocalXCm = round2(dx);
    const strand1LocalYCm = round2(dy);
    const strand2LocalXCm = strand1LocalXCm === 0 ? 0 : -strand1LocalXCm;
    const strand2LocalYCm = strand1LocalYCm === 0 ? 0 : -strand1LocalYCm;

    return {
      rungNumber: rungCount - index,
      angleDeg,
      heightAboveBaseCm: round2(bottomRungZCm + index * rungSpacingCm),
      railSeparationCm: wireRailSpacingCm,
      strand1LocalXCm,
      strand1LocalYCm,
      strand2LocalXCm,
      strand2LocalYCm,
      strand1BaseXCm: round2(helixCenterXCm + dx),
      strand1BaseYCm: round2(helixCenterYCm + dy),
      strand2BaseXCm: round2(helixCenterXCm - dx),
      strand2BaseYCm: round2(helixCenterYCm - dy),
    };
  });
}

export interface DnaTiltedHelixClearanceReport {
  readonly frontTowerInstalled: boolean;
  readonly cradleBridgesInstalled: boolean;
  readonly topForwardOffsetCm: number;
  readonly minWireToFrontTowerGapCm: number;
  readonly minBeadToFrontTowerGapCm: number;
  readonly minStrawToFrontTowerGapCm: number;
  readonly minCradleBridgeToFrontTowerGapCm: number;
  readonly minHelixToBackTowerAndShelvesGapCm: number;
  readonly minHelixToPostXGapCm: number;
  readonly minHelixToInPlaneGussetXGapCm: number;
  readonly minHelixToBallastXGapCm: number;
  readonly topSpreaderToUSaddleGapCm: number;
  readonly topSpreaderToWoodenArmGapCm: number;
  readonly topStackToCeilingGapStaticCm: number;
  readonly topStackToCeilingGapFlexedCm: number;
  readonly maxSampledZCm: number;
  readonly allClear: boolean;
}

export function computeTiltedHelixEnvelopeClearancesCm(options?: {
  readonly frontTowerInstalled?: boolean;
  readonly cradleBridgesInstalled?: boolean;
}): DnaTiltedHelixClearanceReport {
  const frontTowerInstalled = options?.frontTowerInstalled ?? false;
  const cradleBridgesInstalled = options?.cradleBridgesInstalled ?? false;
  const { rungSpacingCm, totalRungWidthCm, wireRadiusCm, stand, wire, beads } = DNA_HELIX_SPEC;
  const {
    jigTowerWidthCm,
    jigTowerInnerSpanYCm,
    jigTowerHeightCm,
    backTowerShelfTopHeightsCm,
    shelfLedgeHorizontalProjectionCm,
    shelfLedgeVerticalFlangeCm,
    fullHelixFlexAngleDeg,
  } = wire.formingJig;

  const round2 = (value: number): number => {
    const scaled = value * 100;
    const rounded =
      (value >= 0 ? Math.round(scaled + 1e-9) : -Math.round(-scaled + 1e-9)) / 100;
    return rounded === 0 ? 0 : rounded;
  };

  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const bottomRungZCm = stand.bottomSpreaderClearHeightCm + wire.bottomRiserCm; // 6.5
  const topRungZCm = bottomRungZCm + 9 * rungSpacingCm; // 37.1
  const flexRad = (fullHelixFlexAngleDeg * Math.PI) / 180;
  const topForwardOffsetCm = stand.clearSpanBetweenSpreadersCm * Math.sin(flexRad);

  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07 cm
  const beadOuterRadiusCm = beads.beadDiameterMmMax / 20; // 0.40 cm
  const strawTipRadiusCm = totalRungWidthCm / 2; // 4.75 cm
  const strawOuterRadiusCm = 0.32; // ~6.4 mm OD for 5-6 mm bore straw

  const towerMinXCm = helixCenterXCm - jigTowerWidthCm / 2; // 10.0
  const towerMaxXCm = helixCenterXCm + jigTowerWidthCm / 2; // 14.0
  const frontTowerInnerYCm = helixCenterYCm - jigTowerInnerSpanYCm / 2; // 4.8
  const backTowerInnerYCm = helixCenterYCm + jigTowerInnerSpanYCm / 2; // 17.2

  const shiftAtZCm = (z: number): number =>
    -((z - stand.bottomSpreaderClearHeightCm) / stand.clearSpanBetweenSpreadersCm) * topForwardOffsetCm;

  let minWireToFrontTowerGapCm = Number.POSITIVE_INFINITY;
  let minBeadToFrontTowerGapCm = Number.POSITIVE_INFINITY;
  let minStrawToFrontTowerGapCm = Number.POSITIVE_INFINITY;
  let minHelixToBackTowerAndShelvesGapCm = Number.POSITIVE_INFINITY;
  let maxSampledZCm: number = stand.bottomSpreaderClearHeightCm;

  // Sample complete helix + top assembly + U-saddle ceiling / arm region across Z = 0.5..44.8 cm
  const zSamples: number[] = [];
  for (let z = stand.bottomSpreaderClearHeightCm; z <= stand.topArmUndersideHeightCm + 1e-6; z += 0.25) {
    zSamples.push(z);
  }
  if (zSamples[zSamples.length - 1] < stand.topArmUndersideHeightCm - 1e-6) {
    zSamples.push(stand.topArmUndersideHeightCm);
  }
  for (const z of zSamples) {
    maxSampledZCm = Math.max(maxSampledZCm, Number(z.toFixed(2)));
    const clampedZ = Math.min(z, stand.topSpreaderClearHeightCm);
    const shiftY = shiftAtZCm(clampedZ);

    let coords: readonly [number, number][];
    if (z <= stand.topSpreaderClearHeightCm) {
      if (z < bottomRungZCm || z > topRungZCm) {
        coords = [
          [helixCenterXCm + wireRadiusCm, helixCenterYCm + shiftY],
          [helixCenterXCm - wireRadiusCm, helixCenterYCm + shiftY],
        ];
      } else {
        const thetaRad = (((z - bottomRungZCm) / rungSpacingCm) * 40 * Math.PI) / 180;
        const dx = wireRadiusCm * Math.cos(thetaRad);
        const dy = wireRadiusCm * Math.sin(thetaRad);
        coords = [
          [helixCenterXCm + dx, helixCenterYCm + dy + shiftY],
          [helixCenterXCm - dx, helixCenterYCm - dy + shiftY],
        ];
      }

      for (const [x, y] of coords) {
        if (
          z <= jigTowerHeightCm &&
          frontTowerInstalled &&
          x + wireOuterRadiusCm >= towerMinXCm &&
          x - wireOuterRadiusCm <= towerMaxXCm
        ) {
          minWireToFrontTowerGapCm = Math.min(minWireToFrontTowerGapCm, y - wireOuterRadiusCm - frontTowerInnerYCm);
          minBeadToFrontTowerGapCm = Math.min(minBeadToFrontTowerGapCm, y - beadOuterRadiusCm - frontTowerInnerYCm);
        }
        // Back tower + inward shelf ledges (0.8 cm inward, 0.5 cm slab + 1.2 cm upward flange)
        const inTowerX = x + beadOuterRadiusCm >= towerMinXCm && x - beadOuterRadiusCm <= towerMaxXCm;
        if (z <= jigTowerHeightCm && inTowerX) {
          let backSurfaceY = backTowerInnerYCm;
          for (const shelfTopZ of backTowerShelfTopHeightsCm) {
            if (z >= shelfTopZ - 0.5 - 0.05 && z <= shelfTopZ + shelfLedgeVerticalFlangeCm + 0.05) {
              backSurfaceY = backTowerInnerYCm - shelfLedgeHorizontalProjectionCm;
            }
          }
          minHelixToBackTowerAndShelvesGapCm = Math.min(
            minHelixToBackTowerAndShelvesGapCm,
            backSurfaceY - (y + beadOuterRadiusCm),
          );
        }
      }
    }
  }

  // Check all 10 exact straw rung tips & outer straw cylinders
  for (let stepIndex = 0; stepIndex < DNA_HELIX_SPEC.rungCount; stepIndex += 1) {
    const z = bottomRungZCm + stepIndex * rungSpacingCm;
    const shiftY = shiftAtZCm(z);
    const thetaRad = (stepIndex * 40 * Math.PI) / 180;
    const tips: readonly [number, number][] = [
      [helixCenterXCm + strawTipRadiusCm * Math.cos(thetaRad), helixCenterYCm + strawTipRadiusCm * Math.sin(thetaRad) + shiftY],
      [helixCenterXCm - strawTipRadiusCm * Math.cos(thetaRad), helixCenterYCm - strawTipRadiusCm * Math.sin(thetaRad) + shiftY],
    ];
    for (const [tx, ty] of tips) {
      if (frontTowerInstalled && tx + strawOuterRadiusCm >= towerMinXCm && tx - strawOuterRadiusCm <= towerMaxXCm) {
        minStrawToFrontTowerGapCm = Math.min(minStrawToFrontTowerGapCm, ty - strawOuterRadiusCm - frontTowerInnerYCm);
      }
      if (tx + strawOuterRadiusCm >= towerMinXCm && tx - strawOuterRadiusCm <= towerMaxXCm) {
        minHelixToBackTowerAndShelvesGapCm = Math.min(
          minHelixToBackTowerAndShelvesGapCm,
          backTowerInnerYCm - (ty + strawOuterRadiusCm),
        );
      }
    }
  }

  // Cradle bridge travel blockage if left installed during flex (Bridge 3 at Rung 1 Z = 37.1 cm moves most)
  const bridge3ShiftCm = Math.abs(shiftAtZCm(topRungZCm));
  const minCradleBridgeToFrontTowerGapCm = cradleBridgesInstalled ? -bridge3ShiftCm : 99.0;

  if (!frontTowerInstalled) {
    minWireToFrontTowerGapCm = 99.0;
    minBeadToFrontTowerGapCm = 99.0;
    minStrawToFrontTowerGapCm = 99.0;
  }

  // Stand / gusset / ballast lateral X-clearances
  const postRightFaceXCm = stand.postInsetFromEdgeCm + stand.dowelDiameterMmMax / 20; // 4.0
  const inPlaneGussetEndXCm = postRightFaceXCm + stand.inPlaneCompressionGussetWidthCm; // 6.2
  const rungOuterLeftXCm = helixCenterXCm - strawTipRadiusCm - strawOuterRadiusCm; // 6.93
  const rungOuterRightXCm = helixCenterXCm + strawTipRadiusCm + strawOuterRadiusCm; // 17.07
  const minHelixToPostXGapCm = rungOuterLeftXCm - postRightFaceXCm;
  const minHelixToInPlaneGussetXGapCm = rungOuterLeftXCm - inPlaneGussetEndXCm;
  const rightBallastStartXCm = 17.5;
  const minHelixToBallastXGapCm = rightBallastStartXCm - rungOuterRightXCm;

  // Flexed top spreader vs widened 1.8 cm open-front U-saddle, 44.3 cm ceiling, and wooden arm (Z = 43.0..44.8 cm)
  const flexedSpreaderRearYCm = helixCenterYCm - topForwardOffsetCm + stand.spreaderWidthCm / 2;
  const uSaddleFrontYCm = helixCenterYCm - stand.topSaddleChannelWidthCm / 2; // 10.10
  const woodenArmFrontYCm = helixCenterYCm - stand.dowelDiameterMmMax / 20; // 10.50
  const topSpreaderToUSaddleGapCm = uSaddleFrontYCm - flexedSpreaderRearYCm;
  const topSpreaderToWoodenArmGapCm = woodenArmFrontYCm - flexedSpreaderRearYCm;

  // Exact vertical stack height above bottom spreader (top spreader + folded 6.0 cm wire tails + generous 0.16 cm multi-layer tape allowance)
  const staticTopStackZCm =
    stand.topSpreaderClearHeightCm + stand.spreaderThicknessCm + stand.topAnchorTailTapeAllowanceCm; // 43.80 cm
  const stackHeightAbovePivotCm = staticTopStackZCm - stand.bottomSpreaderClearHeightCm; // 43.30 cm
  const flexedRearStackTopZCm =
    stand.bottomSpreaderClearHeightCm +
    (stand.spreaderWidthCm / 2) * Math.sin(flexRad) +
    stackHeightAbovePivotCm * Math.cos(flexRad); // ~43.78 cm
  const topStackToCeilingGapStaticCm = stand.topSaddleBearingCeilingCm - staticTopStackZCm; // +0.50 cm
  const topStackToCeilingGapFlexedCm = stand.topSaddleBearingCeilingCm - flexedRearStackTopZCm; // +0.52 cm

  const allClear =
    minWireToFrontTowerGapCm > 0.25 &&
    minBeadToFrontTowerGapCm > 0.1 &&
    minStrawToFrontTowerGapCm > 0.1 &&
    minCradleBridgeToFrontTowerGapCm >= 0 &&
    minHelixToBackTowerAndShelvesGapCm > 1.0 &&
    minHelixToPostXGapCm > 2.5 &&
    minHelixToInPlaneGussetXGapCm > 0.5 &&
    minHelixToBallastXGapCm > 0.3 &&
    topSpreaderToUSaddleGapCm > 0.5 &&
    topSpreaderToWoodenArmGapCm > 0.8 &&
    topStackToCeilingGapStaticCm >= 0.45 &&
    topStackToCeilingGapFlexedCm >= 0.45;

  return {
    frontTowerInstalled,
    cradleBridgesInstalled,
    topForwardOffsetCm: round2(topForwardOffsetCm),
    minWireToFrontTowerGapCm: round2(minWireToFrontTowerGapCm),
    minBeadToFrontTowerGapCm: round2(minBeadToFrontTowerGapCm),
    minStrawToFrontTowerGapCm: round2(minStrawToFrontTowerGapCm),
    minCradleBridgeToFrontTowerGapCm: round2(minCradleBridgeToFrontTowerGapCm),
    minHelixToBackTowerAndShelvesGapCm: round2(minHelixToBackTowerAndShelvesGapCm),
    minHelixToPostXGapCm: round2(minHelixToPostXGapCm),
    minHelixToInPlaneGussetXGapCm: round2(minHelixToInPlaneGussetXGapCm),
    minHelixToBallastXGapCm: round2(minHelixToBallastXGapCm),
    topSpreaderToUSaddleGapCm: round2(topSpreaderToUSaddleGapCm),
    topSpreaderToWoodenArmGapCm: round2(topSpreaderToWoodenArmGapCm),
    topStackToCeilingGapStaticCm: round2(topStackToCeilingGapStaticCm),
    topStackToCeilingGapFlexedCm: round2(topStackToCeilingGapFlexedCm),
    maxSampledZCm: round2(maxSampledZCm),
    allClear,
  };
}

export interface DnaSpacerBridgeCollarClearanceReport {
  readonly leftQuarterToPostYGapCm: number;
  readonly leftQuarterToPostXGapCm: number;
  readonly collarToTowerYGapCm: number;
  readonly collarRimWireClearanceCm: number;
  readonly lowestAlignedRungAboveGussetZGapCm: number;
  readonly collarAboveFrontShelfZGapCm: number;
  readonly collarClearOfShelfYGapCm: number;
  readonly keyPlugSlotBackingCm: number;
  readonly keyPlugClearOfWireXGapCm: number;
  readonly keyPlugPocketWallBackingMinCm: number;
  readonly keyPlugFlangeOverlapYCm: number;
  readonly keyPlugClearOfPostXGapCm: number;
  readonly topTieToNearestWireXGapCm: number;
  readonly topTieToNearestBeadXGapCm: number;
  readonly topTieToNearestStrawXGapCm: number;
  readonly topTieArmToNearestBeadYGapCm: number;
  readonly spacerOffsetClearedFromCenterSleeveCm: number;
  readonly spacerOffsetClearedFromBeadCm: number;
  readonly allClear: boolean;
}

export function computeSpacerBridgeCollarClearancesCm(): DnaSpacerBridgeCollarClearanceReport {
  const { stand, wire, rungSpacingCm, beads, totalRungWidthCm, wireRadiusCm } = DNA_HELIX_SPEC;
  const {
    alignmentCircleDiameterCm,
    spacerBridgeLengthCm,
    spacerBridgeThicknessCm,
    spacerBridgeLeftQuarterWidthCm,
    spacerBridgeLeftQuarterLengthCm,
    spacerBridgeKeywayPocketXStartCm,
    spacerBridgeKeywayPocketXEndCm,
    spacerBridgeKeywayPocketDepthYCm,
    spacerBridgeKeyPlugXStartCm,
    spacerBridgeKeyPlugXEndCm,
    spacerBridgeKeyPlugFlangeXStartCm,
    jigTowerInnerSpanYCm,
    jigTopTieXStartCm,
    jigTopTieArmThicknessCm,
    frontTowerShelfTopHeightsCm,
    stepGaugeSpacerOffsetFromCenterCm,
    stepGaugeSpacerThicknessCm,
    spacerBridgeNotchGateTabThicknessCm,
  } = wire.formingJig;

  const round2 = (value: number): number => {
    const scaled = value * 100;
    const rounded =
      (value >= 0 ? Math.round(scaled + 1e-9) : -Math.round(-scaled + 1e-9)) / 100;
    return rounded === 0 ? 0 : rounded;
  };

  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const postMinYCm = helixCenterYCm - stand.dowelDiameterMmMax / 20; // 10.5
  const postRightFaceXCm = stand.postInsetFromEdgeCm + stand.dowelDiameterMmMax / 20; // 4.0

  const frontQuarterMaxYCm = helixCenterYCm - spacerBridgeLengthCm / 2 + spacerBridgeLeftQuarterLengthCm; // 5.7 + 4.6 = 10.3
  const leftQuarterToPostYGapCm = postMinYCm - frontQuarterMaxYCm; // 0.20 cm
  const leftQuarterMinXCm = helixCenterXCm - spacerBridgeLeftQuarterWidthCm; // 12.0 - 7.0 = 5.0
  const leftQuarterToPostXGapCm = leftQuarterMinXCm - postRightFaceXCm; // 1.00 cm

  const frontTowerInnerYCm = helixCenterYCm - jigTowerInnerSpanYCm / 2; // 4.8
  const backTowerInnerYCm = helixCenterYCm + jigTowerInnerSpanYCm / 2; // 17.2
  const collarMinYCm = helixCenterYCm - spacerBridgeLengthCm / 2; // 5.7
  const collarMaxYCm = helixCenterYCm + spacerBridgeLengthCm / 2; // 16.3
  const collarToTowerYGapCm = collarMinYCm - frontTowerInnerYCm; // 0.90 cm

  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07 cm
  const collarRimWireClearanceCm = alignmentCircleDiameterCm / 2 - (wireRadiusCm + wireOuterRadiusCm); // 4.40 - 4.32 = +0.08 cm

  const rung9CenterZCm = stand.bottomSpreaderClearHeightCm + wire.bottomRiserCm + rungSpacingCm; // 9.9 cm
  const collarBottomAtRung9ZCm = rung9CenterZCm - spacerBridgeThicknessCm; // 9.40 cm
  const lowestAlignedRungAboveGussetZGapCm = collarBottomAtRung9ZCm - stand.gussetHeightCm; // 1.40 cm

  // Worst-case Step 2 (Rung 9->8, Z_above = 13.3): collar Z=[12.8..13.3], tabs Z=[13.3..13.7] vs Front Shelf 1 slab Z=[13.9..14.4]
  const step2TopWithTabsZCm = bottomRungHeightStaticCm() + 2 * rungSpacingCm + spacerBridgeNotchGateTabThicknessCm; // 13.70 cm
  const frontShelf1BottomZCm = frontTowerShelfTopHeightsCm[0] - 0.5; // 13.90 cm
  const collarAboveFrontShelfZGapCm = frontShelf1BottomZCm - step2TopWithTabsZCm; // +0.20 cm
  const frontShelfInnerYCm = frontTowerInnerYCm + wire.formingJig.shelfLedgeHorizontalProjectionCm; // 5.60 cm
  const backShelfInnerYCm = backTowerInnerYCm - wire.formingJig.shelfLedgeHorizontalProjectionCm; // 16.40 cm
  const collarClearOfShelfYGapCm = Math.min(collarMinYCm - frontShelfInnerYCm, backShelfInnerYCm - collarMaxYCm); // +0.10 cm

  // Flush-clear Drop-In Cross-Key 180° Key-Plug geometry
  const rimRadiusCm = alignmentCircleDiameterCm / 2; // 4.40 cm
  const quarterCircleAtChannelY = helixCenterXCm - Math.sqrt(rimRadiusCm ** 2 - 0.7 ** 2); // 7.656 cm
  const pocketMinusXWallCm = spacerBridgeKeywayPocketXStartCm - leftQuarterMinXCm; // 5.70 - 5.00 = 0.70 cm
  const pocketPlusXWallCm = quarterCircleAtChannelY - spacerBridgeKeywayPocketXEndCm; // 7.656 - 6.40 = 1.256 cm
  const keyPlugSlotBackingCm = spacerBridgeKeyPlugXEndCm - spacerBridgeKeyPlugXStartCm; // 7.60 - 5.50 = 2.10 cm
  const wire180OuterLeftXCm = helixCenterXCm - wireRadiusCm - wireOuterRadiusCm; // 7.68 cm
  const keyPlugClearOfWireXGapCm = wire180OuterLeftXCm - spacerBridgeKeyPlugXEndCm; // 7.68 - 7.60 = +0.08 cm
  const keyPlugPocketWallBackingMinCm = Math.min(pocketMinusXWallCm, pocketPlusXWallCm); // 0.70 cm
  const keyPlugFlangeOverlapYCm = spacerBridgeKeywayPocketDepthYCm; // 1.00 cm overlap onto each quarter
  const keyPlugClearOfPostXGapCm = spacerBridgeKeyPlugFlangeXStartCm - postRightFaceXCm; // 5.20 - 4.00 = 1.20 cm

  // C-shaped +X Outrigger Top Tie Bridge vs complete 3D helix wire/bead/straw envelope
  const beadOuterRadiusCm = beads.beadDiameterMmMax / 20; // 0.40 cm
  const strawTipRadiusCm = totalRungWidthCm / 2; // 4.75 cm
  const maxWireXCm = helixCenterXCm + wireRadiusCm + wireOuterRadiusCm; // 16.32 cm
  const maxBeadXCm = helixCenterXCm + wireRadiusCm + beadOuterRadiusCm; // 16.65 cm
  const strawOuterRadiusCm = 0.32;
  const maxStrawXCm = helixCenterXCm + strawTipRadiusCm + strawOuterRadiusCm; // 17.07 cm
  const topTieToNearestWireXGapCm = jigTopTieXStartCm - maxWireXCm; // 1.78 cm
  const topTieToNearestBeadXGapCm = jigTopTieXStartCm - maxBeadXCm; // 1.45 cm
  const topTieToNearestStrawXGapCm = jigTopTieXStartCm - maxStrawXCm; // 1.03 cm
  const minBeadYCm = helixCenterYCm - wireRadiusCm - beadOuterRadiusCm; // 6.35 cm
  const topTieArmInnerYCm = frontTowerInnerYCm - 1.0; // rib-mounted outer arm Y=2.8..3.8 (clear of bead 6.35)
  void jigTopTieArmThicknessCm;
  const topTieArmToNearestBeadYGapCm = minBeadYCm - topTieArmInnerYCm; // 2.55 cm

  // 2-ply (1.0 cm thick) Carrier legs at r = ±1.40 cm along Rung_below
  const spacerThicknessHalfCm = stepGaugeSpacerThicknessCm / 2; // 0.50 cm
  const spacerInnerEdgeFromCenterCm = stepGaugeSpacerOffsetFromCenterCm - spacerThicknessHalfCm; // 0.90 cm
  const spacerOuterEdgeFromCenterCm = stepGaugeSpacerOffsetFromCenterCm + spacerThicknessHalfCm; // 1.90 cm
  const centerSleeveHalfCm = DNA_HELIX_SPEC.coupler.outerSeamTapeWidthCm / 2; // 0.60 cm
  const sugarBeadInnerEdgeFromCenterCm = wireRadiusCm - beadOuterRadiusCm; // 3.85 cm
  const spacerOffsetClearedFromCenterSleeveCm = spacerInnerEdgeFromCenterCm - centerSleeveHalfCm; // 0.30 cm
  const spacerOffsetClearedFromBeadCm = sugarBeadInnerEdgeFromCenterCm - spacerOuterEdgeFromCenterCm; // 1.95 cm

  const leftQuarterGap = round2(leftQuarterToPostYGapCm);
  const leftQuarterXGap = round2(leftQuarterToPostXGapCm);
  const collarTowerGap = round2(collarToTowerYGapCm);
  const rimWireClear = round2(collarRimWireClearanceCm);
  const lowestRungGap = round2(lowestAlignedRungAboveGussetZGapCm);
  const collarFrontShelfZGap = round2(collarAboveFrontShelfZGapCm);
  const collarShelfYGap = round2(collarClearOfShelfYGapCm);
  const keyPlugBacking = round2(keyPlugSlotBackingCm);
  const keyPlugWireGap = round2(keyPlugClearOfWireXGapCm);
  const keyPlugWallMin = round2(keyPlugPocketWallBackingMinCm);
  const keyPlugFlangeY = round2(keyPlugFlangeOverlapYCm);
  const keyPlugGap = round2(keyPlugClearOfPostXGapCm);
  const topTieWireGap = round2(topTieToNearestWireXGapCm);
  const topTieBeadGap = round2(topTieToNearestBeadXGapCm);
  const topTieStrawGap = round2(topTieToNearestStrawXGapCm);
  const topTieArmBeadYGap = round2(topTieArmToNearestBeadYGapCm);
  const sleeveGap = round2(spacerOffsetClearedFromCenterSleeveCm);
  const beadGap = round2(spacerOffsetClearedFromBeadCm);

  const allClear =
    leftQuarterGap >= 0.2 &&
    leftQuarterXGap >= 1.0 &&
    collarTowerGap >= 0.8 &&
    rimWireClear >= 0.08 &&
    lowestRungGap >= 1.2 &&
    collarFrontShelfZGap >= 0.2 &&
    collarShelfYGap >= 0.1 &&
    keyPlugBacking >= 2.0 &&
    keyPlugWireGap >= 0.08 &&
    keyPlugWallMin >= 0.7 &&
    keyPlugFlangeY >= 0.8 &&
    keyPlugGap >= 1.2 &&
    topTieWireGap >= 1.5 &&
    topTieBeadGap >= 1.2 &&
    topTieStrawGap >= 1.0 &&
    topTieArmBeadYGap >= 1.5 &&
    sleeveGap >= 0.3 &&
    beadGap >= 1.5;

  return {
    leftQuarterToPostYGapCm: leftQuarterGap,
    leftQuarterToPostXGapCm: leftQuarterXGap,
    collarToTowerYGapCm: collarTowerGap,
    collarRimWireClearanceCm: rimWireClear,
    lowestAlignedRungAboveGussetZGapCm: lowestRungGap,
    collarAboveFrontShelfZGapCm: collarFrontShelfZGap,
    collarClearOfShelfYGapCm: collarShelfYGap,
    keyPlugSlotBackingCm: keyPlugBacking,
    keyPlugClearOfWireXGapCm: keyPlugWireGap,
    keyPlugPocketWallBackingMinCm: keyPlugWallMin,
    keyPlugFlangeOverlapYCm: keyPlugFlangeY,
    keyPlugClearOfPostXGapCm: keyPlugGap,
    topTieToNearestWireXGapCm: topTieWireGap,
    topTieToNearestBeadXGapCm: topTieBeadGap,
    topTieToNearestStrawXGapCm: topTieStrawGap,
    topTieArmToNearestBeadYGapCm: topTieArmBeadYGap,
    spacerOffsetClearedFromCenterSleeveCm: sleeveGap,
    spacerOffsetClearedFromBeadCm: beadGap,
    allClear,
  };
}

function bottomRungHeightStaticCm(): number {
  return DNA_HELIX_SPEC.stand.bottomSpreaderClearHeightCm + DNA_HELIX_SPEC.wire.bottomRiserCm;
}

export interface DnaNotchGateRetractionReport {
  readonly angleDeg: number;
  readonly perpendicularWireDriftCm: number;
  readonly seatedRadialBackingCm: number;
  readonly retractedTipClearOfWireCm: number;
  readonly minRetractedToTowerYGapCm: number;
  readonly minRetractedToPostXGapCm: number;
  readonly minSweptToKeyPlugFlangeGapCm: number;
  readonly clearsAllTowersPostAndFlange: boolean;
}

export function computeNotchGateTabRetractionEnvelopeCm(
  angleDeg: number,
  options?: {
    readonly tabWidthCm?: number;
    readonly tabLengthCm?: number;
    readonly slotDepthCm?: number;
    readonly seatRadiusCm?: number;
    readonly retractCm?: number;
  },
): DnaNotchGateRetractionReport {
  const { formingJig } = DNA_HELIX_SPEC.wire;
  const { stand, wire, wireRadiusCm } = DNA_HELIX_SPEC;
  const tabWidthCm = options?.tabWidthCm ?? formingJig.spacerBridgeNotchGateTabWidthCm;
  const tabLengthCm = options?.tabLengthCm ?? formingJig.spacerBridgeNotchGateTabLengthCm;
  const slotDepthCm = options?.slotDepthCm ?? formingJig.spacerBridgeSlotDepthMm / 10;
  const seatRadiusCm = options?.seatRadiusCm ?? formingJig.spacerBridgeNotchGateSeatRadiusCm;
  const retractCm = options?.retractCm ?? formingJig.spacerBridgeNotchGateRetractCm;

  const round2 = (v: number): number => Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100;

  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const frontTowerInnerYCm = helixCenterYCm - formingJig.jigTowerInnerSpanYCm / 2; // 4.8
  const backTowerInnerYCm = helixCenterYCm + formingJig.jigTowerInnerSpanYCm / 2; // 17.2
  const postRightFaceXCm = stand.postInsetFromEdgeCm + stand.dowelDiameterMmMax / 20; // 4.0
  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07 cm

  const flangeMinX = formingJig.spacerBridgeKeyPlugFlangeXStartCm; // 5.20
  const flangeMaxX = formingJig.spacerBridgeKeyPlugFlangeXEndCm; // 6.00
  const flangeMinY = helixCenterYCm - formingJig.spacerBridgeKeyPlugFlangeWidthYCm / 2; // 9.30
  const flangeMaxY = helixCenterYCm + formingJig.spacerBridgeKeyPlugFlangeWidthYCm / 2; // 12.70

  const innerTipSeatedCm = seatRadiusCm - slotDepthCm; // 4.02 cm
  const outerEndSeatedCm = innerTipSeatedCm + tabLengthCm; // 5.37 cm
  const seatedRadialBackingCm = outerEndSeatedCm - seatRadiusCm; // 1.05 cm
  const innerTipRetractedCm = innerTipSeatedCm + retractCm; // 4.47 cm
  const retractedTipClearOfWireCm = innerTipRetractedCm - (wireRadiusCm + wireOuterRadiusCm); // +0.15 cm

  let minTowerYGap = Number.POSITIVE_INFINITY;
  let minPostXGap = Number.POSITIVE_INFINITY;
  let minFlangeGap = Number.POSITIVE_INFINITY;

  for (const dirAngleDeg of [angleDeg, angleDeg + 180]) {
    const rad = (dirAngleDeg * Math.PI) / 180;
    const ux = Math.cos(rad);
    const uy = Math.sin(rad);
    const tx = -uy;
    const ty = ux;

    // Sample full 0..retractCm withdrawal sweep in the shared Z_above..Z_above+0.40 plane
    for (let s = 0; s <= retractCm + 1e-6; s += 0.05) {
      const r0 = innerTipSeatedCm + s;
      const r1 = outerEndSeatedCm + s;
      for (const rr of [r0, (r0 + r1) / 2, r1]) {
        for (const tt of [-tabWidthCm / 2, 0, tabWidthCm / 2]) {
          const x = helixCenterXCm + rr * ux + tt * tx;
          const y = helixCenterYCm + rr * uy + tt * ty;
          minTowerYGap = Math.min(minTowerYGap, y - frontTowerInnerYCm, backTowerInnerYCm - y);
          if (y + 0.01 >= 10.5 && y - 0.01 <= 11.5) {
            minPostXGap = Math.min(minPostXGap, x - postRightFaceXCm);
          }
          const dx = Math.max(flangeMinX - x, 0, x - flangeMaxX);
          const dy = Math.max(flangeMinY - y, 0, y - flangeMaxY);
          const signedFlangeDist =
            dx > 0 || dy > 0
              ? Math.hypot(dx, dy)
              : -Math.min(x - flangeMinX, flangeMaxX - x, y - flangeMinY, flangeMaxY - y);
          minFlangeGap = Math.min(minFlangeGap, signedFlangeDist);
        }
      }
    }
  }

  return {
    angleDeg,
    perpendicularWireDriftCm: 0,
    seatedRadialBackingCm: round2(seatedRadialBackingCm),
    retractedTipClearOfWireCm: round2(retractedTipClearOfWireCm),
    minRetractedToTowerYGapCm: round2(minTowerYGap),
    minRetractedToPostXGapCm: round2(minPostXGap === Number.POSITIVE_INFINITY ? 5.0 : minPostXGap),
    minSweptToKeyPlugFlangeGapCm: round2(minFlangeGap),
    clearsAllTowersPostAndFlange:
      retractedTipClearOfWireCm >= 0.1 &&
      minTowerYGap >= 0.3 &&
      minPostXGap >= 2.0 &&
      minFlangeGap >= 0.1,
  };
}

export interface DnaCradleBridgeDropReport {
  readonly portToBridgeSidePlayXCm: number;
  readonly frontPortHeightClearanceZCm: number;
  readonly backPortHeightClearanceZCm: number;
  readonly frontGripUnobstructedCm: number;
  readonly channelWidthCm: number;
  readonly channelSidePlayXCm: number;
  readonly centerVGuideDropBelowStrawCm: number;
  readonly minBridgeBottomAboveNextRungCm: number;
  readonly continuousTwoPointSupportOnExit: boolean;
  readonly allClear: boolean;
}

export function computeCradleBridgeDropClearancesCm(): DnaCradleBridgeDropReport {
  const { rungSpacingCm, wireRadiusCm, stand, wire } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const round2 = (v: number): number => Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100;

  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const frontTowerInnerYCm = helixCenterYCm - formingJig.jigTowerInnerSpanYCm / 2; // 4.8
  const frontTowerOuterYCm = frontTowerInnerYCm - formingJig.jigTowerWallThicknessCm; // 4.3
  const frontShelfOuterEdgeYCm = frontTowerOuterYCm - formingJig.shelfLedgeOuterLandingCm; // 3.5
  const backTowerInnerYCm = helixCenterYCm + formingJig.jigTowerInnerSpanYCm / 2; // 17.2
  const backShelfFrontLipYCm = backTowerInnerYCm - formingJig.shelfLedgeHorizontalProjectionCm; // 16.4
  const frontShelfMidYCm = (frontShelfOuterEdgeYCm + frontTowerInnerYCm + formingJig.shelfLedgeHorizontalProjectionCm) / 2; // (3.5+5.6)/2 = 4.55

  const dropRatioAtY = (y: number): number =>
    Math.max(0, Math.min(1, (backShelfFrontLipYCm - y) / (backShelfFrontLipYCm - frontShelfMidYCm)));

  const strawOuterRadiusCm = 0.32;
  const vGuideHeightCm = formingJig.cradleBridgeVGuideHeightCm; // 0.40 cm
  const dropCm = formingJig.frontTowerShimHeightCm; // 1.40 cm

  // When Outer Front Spacer Clip is slid sideways out in open air and front drops 1.40 cm onto Front Shelf (3.5..5.6 cm):
  const centerDropCm = dropCm * dropRatioAtY(helixCenterYCm); // 1.40 * (5.4 / 11.85) = 0.638 cm
  const centerVGuideDropBelowStrawCm = round2(centerDropCm - vGuideHeightCm); // +0.24 cm

  // Worst-case next-rung-below clearance occurs at Rung 8 (80°) under Bridge 1
  const r8AngleRad = (80 * Math.PI) / 180;
  const r8FrontTipYCm = helixCenterYCm - wireRadiusCm * Math.sin(r8AngleRad);
  const minTipYCm = Math.min(r8FrontTipYCm, helixCenterYCm - (DNA_HELIX_SPEC.totalRungWidthCm / 2) * Math.sin(r8AngleRad));
  const dropAtTipCm = dropCm * dropRatioAtY(minTipYCm);
  // Seated bridge top = Z_rung - 0.40 cm (Z_rung 16.7 -> bridge top 16.3, bot 15.8), next rung top = Z_rung - 3.08 cm
  const bridgeBottomBelowSupportedRungCm = 0.4 + formingJig.cradleBridgeThicknessCm + dropAtTipCm;
  const nextRungTopBelowSupportedRungCm = rungSpacingCm - strawOuterRadiusCm;
  const minBridgeBottomAboveNextRungCm = round2(
    nextRungTopBelowSupportedRungCm - bridgeBottomBelowSupportedRungCm,
  );

  // 22.0 cm Bridge (Y = 2.0..24.0, CG at Y = 13.0) slides -7.60 cm until V-guide exits port (Y = 3.40 < 4.30) & CG = 5.40 over Front Shelf (3.5..5.6) while rear tip = 16.40 still supported on Back Shelf (16.4..17.2)
  const frontGripUnobstructedCm = round2(frontShelfOuterEdgeYCm - 2.0); // 1.50 cm unobstructed front grip (Y=2.0..3.5)
  const continuousTwoPointSupportOnExit = formingJig.cradleBridgeLengthCm >= 22.0 && frontGripUnobstructedCm >= 1.5;

  const portToBridgeSidePlayXCm = round2((formingJig.frontTowerPortWidthCm - formingJig.cradleBridgeWidthCm) / 2); // 0.35 cm
  const frontPortHeightClearanceZCm = round2(
    formingJig.frontTowerPortHeightCm - formingJig.frontTowerShimHeightCm - formingJig.cradleBridgeThicknessCm,
  ); // 0.90 cm
  const backPortHeightClearanceZCm = round2(
    formingJig.backTowerPortHeightCm - formingJig.cradleBridgeThicknessCm,
  ); // 1.80 cm
  const channelWidthCm = round2(formingJig.shelfChannelXEndCm - formingJig.shelfChannelXStartCm); // 1.80 cm
  const channelSidePlayXCm = round2((channelWidthCm - formingJig.cradleBridgeWidthCm) / 2); // 0.15 cm

  const allClear =
    portToBridgeSidePlayXCm >= 0.3 &&
    frontPortHeightClearanceZCm >= 0.8 &&
    backPortHeightClearanceZCm >= 1.5 &&
    frontGripUnobstructedCm >= 1.5 &&
    channelWidthCm >= 1.75 &&
    channelSidePlayXCm >= 0.1 &&
    centerVGuideDropBelowStrawCm >= 0.2 &&
    minBridgeBottomAboveNextRungCm >= 0.95 &&
    continuousTwoPointSupportOnExit;

  return {
    portToBridgeSidePlayXCm,
    frontPortHeightClearanceZCm,
    backPortHeightClearanceZCm,
    frontGripUnobstructedCm,
    channelWidthCm,
    channelSidePlayXCm,
    centerVGuideDropBelowStrawCm,
    minBridgeBottomAboveNextRungCm,
    continuousTwoPointSupportOnExit,
    allClear,
  };
}

export interface DnaFullAssemblySweepReport {
  readonly stepsChecked: 9;
  readonly rungsChecked: 10;
  readonly minCollarToExistingRungOrBeadGapCm: number;
  readonly minCollarToShelfOrTowerGapCm: number;
  readonly minNotchGateTabSweptGapCm: number;
  readonly minCarrierToWireGapCm: number;
  readonly minCarrierRemovalPathGapCm: number;
  readonly carrierFinishedNotchVsMinStrawGapMm: number;
  readonly minFlexTopStackHeadroomCm: number;
  readonly allPassed: boolean;
}

export function evaluateFullAssemblyEnvelopeAndPathsCm(overrides?: {
  readonly seatCollarAfterRungAdded?: boolean;
  readonly notchFinishedWidthMm?: number;
  readonly shelfHorizontalProjectionCm?: number;
  readonly topSaddleRoofSpacerThicknessCm?: number;
}): DnaFullAssemblySweepReport {
  const { rungCount, rungSpacingCm, wireRadiusCm, stand, wire, beads } = DNA_HELIX_SPEC;
  const { formingJig } = wire;
  const round2 = (v: number): number => Math.round((v + (v >= 0 ? 1e-9 : -1e-9)) * 100) / 100;

  const helixCenterXCm = stand.postInsetFromEdgeCm + stand.helixCenterFromPostCm; // 12.0
  const helixCenterYCm = stand.baseDepthCm / 2; // 11.0
  const bottomRungZCm = bottomRungHeightStaticCm(); // 6.5
  const wireOuterRadiusCm = wire.approxDiameterMmMax / 20; // 0.07 cm
  const beadOuterRadiusCm = beads.beadDiameterMmMax / 20; // 0.40 cm
  const strawOuterRadiusCm = 0.32;

  const shelfProjCm = overrides?.shelfHorizontalProjectionCm ?? formingJig.shelfLedgeHorizontalProjectionCm;
  const collarMinYCm = helixCenterYCm - formingJig.spacerBridgeLengthCm / 2; // 5.7
  const collarMaxYCm = helixCenterYCm + formingJig.spacerBridgeLengthCm / 2; // 16.3
  const frontTowerInnerYCm = helixCenterYCm - formingJig.jigTowerInnerSpanYCm / 2; // 4.8
  const backTowerInnerYCm = helixCenterYCm + formingJig.jigTowerInnerSpanYCm / 2; // 17.2
  const frontShelfInnerYCm = frontTowerInnerYCm + shelfProjCm; // 5.6
  const backShelfInnerYCm = backTowerInnerYCm - shelfProjCm; // 16.4

  let minCollarToExistingRungOrBeadGapCm = Number.POSITIVE_INFINITY;
  let minCollarToShelfOrTowerGapCm = Number.POSITIVE_INFINITY;
  let minNotchGateTabSweptGapCm = Number.POSITIVE_INFINITY;
  let minCarrierToWireGapCm = Number.POSITIVE_INFINITY;
  let minCarrierRemovalPathGapCm = Number.POSITIVE_INFINITY;

  const seatBeforeCollarRemoval = overrides?.seatCollarAfterRungAdded ?? false;

  for (let step = 1; step <= 9; step += 1) {
    const degBelow = (step - 1) * formingJig.stepAngleDeg;
    const degAbove = step * formingJig.stepAngleDeg;
    const zBelow = bottomRungZCm + (step - 1) * rungSpacingCm;
    const zAbove = bottomRungZCm + step * rungSpacingCm;

    // 1. Check Collar + Notch-Gate Tabs vs Rung_below, mid-gap Orange bead (Z_below+0.85..1.65), and (if bad order) Rung_above
    const collarZMin = zAbove - formingJig.spacerBridgeThicknessCm; // zAbove - 0.50
    const tabZMax = zAbove + formingJig.spacerBridgeNotchGateTabThicknessCm; // zAbove + 0.40
    const orangeBeadTopZ = zBelow + 1.65;
    minCollarToExistingRungOrBeadGapCm = Math.min(
      minCollarToExistingRungOrBeadGapCm,
      collarZMin - orangeBeadTopZ,
    );
    if (seatBeforeCollarRemoval) {
      // Bad sequence: Rung_above straw tips (R=4.25..4.75, Z=zAbove±0.32) intersect solid collar body during ±X withdrawal!
      minCollarToExistingRungOrBeadGapCm = Math.min(
        minCollarToExistingRungOrBeadGapCm,
        -(4.75 - formingJig.alignmentCircleDiameterCm / 2),
      );
    }

    // 2. Check Collar + Tabs vs all Front & Back shelves
    for (const fTop of formingJig.frontTowerShelfTopHeightsCm) {
      const zGap = Math.max(fTop - 0.5 - tabZMax, collarZMin - (fTop + formingJig.shelfLedgeVerticalFlangeCm));
      const yGap = collarMinYCm - frontShelfInnerYCm;
      minCollarToShelfOrTowerGapCm = Math.min(minCollarToShelfOrTowerGapCm, Math.max(zGap, yGap));
    }
    for (const bTop of formingJig.backTowerShelfTopHeightsCm) {
      const zGap = Math.max(bTop - 0.5 - tabZMax, collarZMin - (bTop + formingJig.shelfLedgeVerticalFlangeCm));
      const yGap = backShelfInnerYCm - collarMaxYCm;
      minCollarToShelfOrTowerGapCm = Math.min(minCollarToShelfOrTowerGapCm, Math.max(zGap, yGap));
    }
    minCollarToShelfOrTowerGapCm = Math.min(
      minCollarToShelfOrTowerGapCm,
      collarMinYCm - frontTowerInnerYCm,
      backTowerInnerYCm - collarMaxYCm,
    );

    // 3. Notch-Gate Tab swept retraction
    const tabReport = computeNotchGateTabRetractionEnvelopeCm(degAbove);
    minNotchGateTabSweptGapCm = Math.min(
      minNotchGateTabSweptGapCm,
      tabReport.retractedTipClearOfWireCm,
      tabReport.minRetractedToTowerYGapCm,
      tabReport.minRetractedToPostXGapCm,
      tabReport.minSweptToKeyPlugFlangeGapCm,
    );

    // 4. Clipped-Disc Carrier (R=5.15, |v|<=3.80 along degAbove) wire clearance at Z=[zAbove-1.00, zAbove-0.50]
    const vRad = (degAbove * Math.PI) / 180;
    const vx = Math.cos(vRad);
    const vy = Math.sin(vRad);
    const wx = -vy;
    const wy = vx;
    const vClip = formingJig.stepGaugeSpacerDeckClippedWidthCm / 2; // 3.80 cm
    const rOut = formingJig.stepGaugeSpacerDeckDiameterCm / 2; // 5.15 cm

    for (let t = 0; t <= 1.0001; t += 0.05) {
      const th = ((degBelow + t * formingJig.stepAngleDeg) * Math.PI) / 180;
      const wz = zBelow + t * rungSpacingCm;
      const dz = Math.max(zAbove - 1.0 - wz, 0, wz - (zAbove - 0.5));
      for (const sgn of [1, -1]) {
        const wux = sgn * wireRadiusCm * Math.cos(th);
        const wuy = sgn * wireRadiusCm * Math.sin(th);
        const wv = wux * vx + wuy * vy;
        const ww = wux * wx + wuy * wy;
        const dv = Math.max(-vClip - wv, 0, wv - vClip);
        const wireCenterToDiskEdge =
          Math.hypot(wv, ww) <= rOut ? dv : Math.hypot(dv, Math.max(0, Math.abs(ww) - Math.sqrt(Math.max(0, rOut ** 2 - Math.min(Math.abs(wv), vClip) ** 2))));
        minCarrierToWireGapCm = Math.min(minCarrierToWireGapCm, Math.hypot(wireCenterToDiskEdge, dz) - wireOuterRadiusCm);
      }
    }

    // 5. Carrier removal swept path clearance across all 9 steps
    const zLegBot = step === 9 ? 39.65 : zAbove + 0.05;
    const zDeckTop = zLegBot + formingJig.stepGaugeSpacerHeightCm + formingJig.stepGaugeSpacerDeckThicknessCm;
    const w1x = helixCenterXCm + wireRadiusCm * vx;
    const w1y = helixCenterYCm + wireRadiusCm * vy;
    const w2x = helixCenterXCm - wireRadiusCm * vx;
    const w2y = helixCenterYCm - wireRadiusCm * vy;

    let bestStepClear = Number.NEGATIVE_INFINITY;
    const dirList = step === 9 ? [270] : [330, 350, 10, 30];
    const rotList = step === 9 ? [0] : [-60, -40, -20, 0, 20, 40, 60];
    for (const dirDeg of dirList) {
      const dRad = (dirDeg * Math.PI) / 180;
      const dx = Math.cos(dRad);
      const dy = Math.sin(dRad);
      for (const rotOffset of rotList) {
        const phiRad = ((degAbove + rotOffset) * Math.PI) / 180;
        const pvx = Math.cos(phiRad);
        const pvy = Math.sin(phiRad);
        const pwx = -pvy;
        const pwy = pvx;
        let pathMin = Number.POSITIVE_INFINITY;
        for (let dist = 0; dist <= 12.0; dist += 0.5) {
          const scx = helixCenterXCm + (step === 9 && dist > 0 ? -0.2 : 0) + dist * dx;
          const scy = helixCenterYCm + dist * dy;
          for (let v = -vClip; v <= vClip + 1e-6; v += 0.95) {
            for (let w = -rOut; w <= rOut + 1e-6; w += 0.85) {
              if (Math.hypot(v, w) > rOut) continue;
              const x = scx + v * pvx + w * pwx;
              const y = scy + v * pvy + w * pwy;
              pathMin = Math.min(pathMin, Math.hypot(x - w1x, y - w1y) - wireOuterRadiusCm, Math.hypot(x - w2x, y - w2y) - wireOuterRadiusCm);
              if (zLegBot <= formingJig.jigTowerHeightCm) {
                pathMin = Math.min(
                  pathMin,
                  Math.hypot(Math.max(10.0 - x, 0, x - 14.0), Math.max(4.3 - y, 0, y - frontTowerInnerYCm)),
                  Math.hypot(Math.max(10.0 - x, 0, x - 14.0), Math.max(backTowerInnerYCm - y, 0, y - 17.7)),
                );
              }
              if (step === 9 && y >= 10.1 && y <= 11.9 && x >= 6.75 && x <= 17.25) {
                pathMin = Math.min(pathMin, 43.0 - zDeckTop);
              }
            }
          }
          if (step === 9) {
            // Check 2-ply Carrier legs (r = ±1.40 cm, width 1.0 cm, Y = scy ± 1.0, Z = [39.65, 42.43]) vs C-Bridge arms (X >= 14.0, Y = 2.8..3.8 & 18.2..19.2, Z = 39.5..40.5) & 39.5 cm towers
            const legRightMaxX = scx + formingJig.stepGaugeSpacerOffsetFromCenterCm + formingJig.stepGaugeSpacerThicknessCm / 2;
            if (scy + 1.0 >= 2.8 && scy - 1.0 <= 3.8) {
              pathMin = Math.min(pathMin, formingJig.jigTopTieArmXStartCm - legRightMaxX);
            }
            pathMin = Math.min(pathMin, zLegBot - formingJig.jigTowerHeightCm);
          }
        }
        bestStepClear = Math.max(bestStepClear, pathMin);
      }
    }
    minCarrierRemovalPathGapCm = Math.min(minCarrierRemovalPathGapCm, bestStepClear);
  }
  void rungCount;
  void beadOuterRadiusCm;
  void strawOuterRadiusCm;

  const finishedNotchMm = overrides?.notchFinishedWidthMm ?? formingJig.stepGaugeSpacerFinishedNotchWidthMm;
  const carrierFinishedNotchVsMinStrawGapMm = round2(finishedNotchMm - 6.4); // vs ~6.4 mm max straw OD

  const roofThicknessCm = overrides?.topSaddleRoofSpacerThicknessCm ?? stand.topSaddleRoofSpacerThicknessCm;
  const bearingCeilingCm = stand.topArmUndersideHeightCm - roofThicknessCm;
  const staticTopStackCm = stand.topSpreaderClearHeightCm + stand.spreaderThicknessCm + stand.topAnchorTailTapeAllowanceCm;
  const minFlexTopStackHeadroomCm = round2(bearingCeilingCm - staticTopStackCm);

  const roundedCollarToRungOrBead = round2(minCollarToExistingRungOrBeadGapCm);
  const roundedCollarToShelfOrTower = round2(minCollarToShelfOrTowerGapCm);
  const roundedTabSwept = round2(minNotchGateTabSweptGapCm);
  const roundedCarrierWire = round2(minCarrierToWireGapCm);
  const roundedCarrierRemoval = round2(minCarrierRemovalPathGapCm);

  const allPassed =
    roundedCollarToRungOrBead >= 1.0 &&
    roundedCollarToShelfOrTower >= 0.1 &&
    roundedTabSwept >= 0.15 &&
    roundedCarrierWire >= 0.18 &&
    roundedCarrierRemoval >= 0.05 &&
    carrierFinishedNotchVsMinStrawGapMm >= 0.25 &&
    minFlexTopStackHeadroomCm >= 0.45;

  return {
    stepsChecked: 9,
    rungsChecked: 10,
    minCollarToExistingRungOrBeadGapCm: roundedCollarToRungOrBead,
    minCollarToShelfOrTowerGapCm: roundedCollarToShelfOrTower,
    minNotchGateTabSweptGapCm: roundedTabSwept,
    minCarrierToWireGapCm: roundedCarrierWire,
    minCarrierRemovalPathGapCm: roundedCarrierRemoval,
    carrierFinishedNotchVsMinStrawGapMm,
    minFlexTopStackHeadroomCm,
    allPassed,
  };
}

// Proportional baseplate horizontal scale: 7.8 px/cm from x=0 cm at baseX=42 (22 cm -> 171.6 px -> right edge 213.6)
export const DNA_HELIX_DIAGRAM_COORDS = {
  scaleXpxPerCm: 7.8,
  stand: {
    baseX: 42,
    baseY: 256,
    baseWidth: 171.6,
    baseHeight: 9,
    postX: 65.4,
    postY: 74,
    postWidth: 7.8,
    postHeight: 182,
    armX: 65.4,
    armY: 74,
    armWidth: 128.7,
    armHeight: 7,
    // Compact 8 x 2.2 cm in-plane +X compression gusset (x = 4.0..6.2 cm -> 73.2..90.36 px, 4.3 px clear of spreader at 94.65 px)
    inPlaneGussetPoints: '73.2,256 73.2,224 90.4,256',
    // Perpendicular 8 x 6 cm front/back (+/-Y) gusset edge profile centered on post
    perpGussetEdgeX: 66.8,
    perpGussetEdgeY: 224,
    perpGussetEdgeWidth: 5.0,
    perpGussetEdgeHeight: 32,
    topSpreaderX: 94.65,
    topSpreaderY: 82,
    topSpreaderWidth: 81.9,
    topSpreaderHeight: 6,
    bottomSpreaderX: 94.65,
    bottomSpreaderY: 249,
    bottomSpreaderWidth: 81.9,
    bottomSpreaderHeight: 7,
    leftAnchorX: 102.45,
    rightAnchorX: 168.75,
  },
  helix: {
    centerX: 135.6,
    halfWidthPx: 33.15,
    topRungY: 100,
    bottomRungY: 235,
    stepYPx: 15,
    topSpreaderAnchorY: 88,
    bottomSpreaderAnchorY: 249,
  },
  legendX: 228,
} as const;

export interface DnaHelixRungDiagramPoint {
  readonly index: number;
  readonly rungNumber: number;
  readonly y: number;
  readonly thetaRad: number;
  readonly x1: number;
  readonly x2: number;
  readonly depth1: number;
  readonly depth2: number;
  readonly base1: DnaBaseCode;
  readonly base2: DnaBaseCode;
  readonly xSeam: number;
  readonly hydrogenBonds: 2 | 3;
}

export function computeDnaHelixRungDiagramPoints(): readonly DnaHelixRungDiagramPoint[] {
  const { centerX, halfWidthPx, topRungY, stepYPx } =
    DNA_HELIX_DIAGRAM_COORDS.helix;
  const totalRungs = DNA_SAMPLE_STRAND_1_SEQUENCE.length;

  return DNA_SAMPLE_STRAND_1_SEQUENCE.map((base1, index) => {
    const base2 = getComplementaryBase(base1);
    // t=1 at top (Rung 1, 360°), t=0 at bottom (Rung 10, 0°) -> right-handed twist
    const t = (totalRungs - 1 - index) / (totalRungs - 1);
    const thetaRad = 2 * Math.PI * t;
    const x1 = centerX + halfWidthPx * Math.cos(thetaRad);
    const x2 = centerX - halfWidthPx * Math.cos(thetaRad);
    // +sin = behind axis, -sin = in front of axis (front slopes up-right for right-handed B-DNA)
    const depth1 = Math.sin(thetaRad);
    const depth2 = -depth1;
    const fraction1 =
      DNA_BASE_SPECS[base1].lengthCm / DNA_HELIX_SPEC.totalRungWidthCm;
    const xSeam = x1 + (x2 - x1) * fraction1;

    return {
      index,
      rungNumber: index + 1,
      y: topRungY + index * stepYPx,
      thetaRad,
      x1,
      x2,
      depth1,
      depth2,
      base1,
      base2,
      xSeam,
      hydrogenBonds: getHydrogenBondCount(base1, base2),
    };
  });
}
