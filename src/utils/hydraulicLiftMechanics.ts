export interface HydraulicLiftMechanismSpec {
  readonly stages: 2;
  readonly sides: 2;
  readonly armLengthCm: number;
  readonly startingAngleDeg: number;
  readonly startingSpacerHeightCm: number;
  readonly startingSpacerOffsetFromRightCm: number;
  readonly schematicPoseAngleDeg: number;
  readonly masterCapacityMl: number;
  readonly slaveCapacityMl: number;
  readonly masterBoreMm: number;
  readonly slaveBoreMm: number;
  readonly assumedSlaveBarrelOdMm: number;
  readonly nominalDisplacementMl: number;
  readonly axleCenterlineHeightMm: number;
  readonly axleDiameterMm: number;
  readonly guideSlotHeightMm: number;
  readonly slotTotalClearanceMm: number;
  readonly slotPerSideClearanceMm: number;
  readonly guideSlotTravelCm: number;
  readonly usableAxleTravelCm: number;
  readonly guideStickTrimLengthMinCm: number;
  readonly guideStickTrimLengthMaxCm: number;
  readonly craftSticks: {
    readonly armSticks: number;
    readonly bottomGuideChannelSticks: number;
    readonly topGuideChannelSticks: number;
    readonly startingSpacerSticks: number;
    readonly activeTotal: number;
    readonly spareTotal: number;
    readonly packQuantity: number;
  };
  readonly skewers: {
    readonly shortPivotPinsActive: number;
    readonly shortPivotPinsSpare: number;
    readonly shortPinLengthCm: number;
    readonly crossAxles: number;
    readonly crossAxleLengthCm: number;
    readonly fullSkewersQuantity: number;
  };
  readonly pivots: {
    readonly bottomFixed: 'bottom-right';
    readonly bottomSliding: 'bottom-left';
    readonly topFixed: 'top-right';
    readonly topSliding: 'top-left';
  };
  readonly conservativeTestLoadGrams: number;
}

export const HYDRAULIC_LIFT_SPEC: HydraulicLiftMechanismSpec = {
  stages: 2,
  sides: 2,
  armLengthCm: 10.0,
  startingAngleDeg: 20,
  startingSpacerHeightCm: 1.5,
  startingSpacerOffsetFromRightCm: 2.4,
  schematicPoseAngleDeg: 30.8,
  masterCapacityMl: 10,
  slaveCapacityMl: 20,
  masterBoreMm: 14.7,
  slaveBoreMm: 19.9,
  assumedSlaveBarrelOdMm: 22,
  nominalDisplacementMl: 9.6,
  axleCenterlineHeightMm: 12,
  axleDiameterMm: 3,
  guideSlotHeightMm: 4,
  slotTotalClearanceMm: 1,
  slotPerSideClearanceMm: 0.5,
  guideSlotTravelCm: 4.5,
  usableAxleTravelCm: 4.2,
  guideStickTrimLengthMinCm: 6.5,
  guideStickTrimLengthMaxCm: 7.0,
  craftSticks: {
    armSticks: 8,
    bottomGuideChannelSticks: 4,
    topGuideChannelSticks: 4,
    startingSpacerSticks: 2,
    activeTotal: 18,
    spareTotal: 7,
    packQuantity: 25,
  },
  skewers: {
    shortPivotPinsActive: 8,
    shortPivotPinsSpare: 4,
    shortPinLengthCm: 2.5,
    crossAxles: 4,
    crossAxleLengthCm: 10.0,
    fullSkewersQuantity: 6,
  },
  pivots: {
    bottomFixed: 'bottom-right',
    bottomSliding: 'bottom-left',
    topFixed: 'top-right',
    topSliding: 'top-left',
  },
  conservativeTestLoadGrams: 100,
};

/**
 * Canonical SVG coordinates (400x300 viewBox) representing an active ~30.8° mid-lift
 * schematic pose while enforcing strict collinearity between the horizontal 20 ml syringe
 * barrel axis, piston, plunger rod, push-collar, and bottom sliding/fixed cross-axles.
 */
export const HYDRAULIC_LIFT_DIAGRAM_COORDS = {
  masterSyringe: {
    x: 38,
    y: 136,
    width: 28,
    height: 70,
    nozzleX: 52,
    nozzleY: 206,
  },
  slaveSyringe: {
    barrelX: 142,
    barrelWidth: 64,
    barrelHeight: 20,
    axisY: 220,
    pistonX: 176,
    pistonWidth: 20,
    plungerEndX: 246,
    flangeX: 206,
  },
  shimPad: {
    x: 142,
    y: 230,
    width: 64,
    height: 2,
  },
  flange: {
    x: 206,
    y: 203,
    width: 5,
    height: 29,
  },
  flangeStop: {
    x: 201,
    y: 203,
    width: 5,
    height: 29,
    upperEarHeight: 7,
    lowerFootY: 230,
    lowerFootHeight: 2,
  },
  saddleStraps: [
    { x: 154, y: 208, width: 5, height: 24 },
    { x: 186, y: 208, width: 5, height: 24 },
  ],
  pushCollar: {
    x: 246,
    width: 10,
    y: 215,
    height: 10,
    centerY: 220,
  },
  bottomGuideSlot: {
    x: 242,
    width: 66,
    bridgeY: 210,
    bridgeHeight: 4,
    slotTopY: 214,
    slotHeight: 12,
    runnerY: 226,
    runnerHeight: 6,
    spacerWidth: 4,
    leftSpacerX: 242,
    rightSpacerX: 304,
  },
  topGuideSlot: {
    x: 246,
    width: 58,
    runnerY: 108,
    runnerHeight: 5,
    slotTopY: 113,
    slotHeight: 13,
    bridgeY: 126,
    bridgeHeight: 4,
    spacerWidth: 4,
    leftSpacerX: 246,
    rightSpacerX: 300,
  },
  linkage: {
    leftX: 256,
    rightX: 340,
    midX: 298,
    bottomY: 220,
    stage1CenterY: 195,
    middleY: 170,
    stage2CenterY: 145,
    topY: 120,
    rearOffsetX: 5,
    rearOffsetY: -3,
  },
  base: {
    x: 122,
    y: 232,
    width: 246,
    height: 10,
  },
  topPlatform: {
    x: 234,
    y: 100,
    width: 124,
    height: 8,
  },
} as const;

export function computePistonAreaCm2(boreMm: number): number {
  const radiusCm = boreMm / 20;
  return Math.PI * radiusCm * radiusCm;
}

export function computeHydraulicStrokeCm(
  displacementMl: number,
  slaveBoreMm: number,
): number {
  const slaveAreaCm2 = computePistonAreaCm2(slaveBoreMm);
  return displacementMl / slaveAreaCm2;
}

export function computeScissorStateAtAngle(
  angleDeg: number,
  linkLengthCm: number = HYDRAULIC_LIFT_SPEC.armLengthCm,
  stages: number = HYDRAULIC_LIFT_SPEC.stages,
): { spanCm: number; heightCm: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    spanCm: linkLengthCm * Math.cos(rad),
    heightCm: stages * linkLengthCm * Math.sin(rad),
  };
}

export function computeScissorKinematicsFromStroke(
  initialAngleDeg: number = HYDRAULIC_LIFT_SPEC.startingAngleDeg,
  strokeCm: number = computeHydraulicStrokeCm(
    HYDRAULIC_LIFT_SPEC.nominalDisplacementMl,
    HYDRAULIC_LIFT_SPEC.slaveBoreMm,
  ),
  linkLengthCm: number = HYDRAULIC_LIFT_SPEC.armLengthCm,
  stages: number = HYDRAULIC_LIFT_SPEC.stages,
): {
  initialSpanCm: number;
  finalSpanCm: number;
  initialHeightCm: number;
  finalHeightCm: number;
  verticalLiftCm: number;
  finalAngleDeg: number;
} {
  const initial = computeScissorStateAtAngle(initialAngleDeg, linkLengthCm, stages);
  const finalSpanCm = initial.spanCm - strokeCm;
  const clampedCos = Math.max(-1, Math.min(1, finalSpanCm / linkLengthCm));
  const finalAngleDeg = (Math.acos(clampedCos) * 180) / Math.PI;
  const final = computeScissorStateAtAngle(finalAngleDeg, linkLengthCm, stages);

  return {
    initialSpanCm: initial.spanCm,
    finalSpanCm,
    initialHeightCm: initial.heightCm,
    finalHeightCm: final.heightCm,
    verticalLiftCm: final.heightCm - initial.heightCm,
    finalAngleDeg,
  };
}

export function computeIdealVerticalLiftCapacityGrams(
  masterForceN: number,
  angleDeg: number,
  areaRatio: number = computePistonAreaCm2(HYDRAULIC_LIFT_SPEC.slaveBoreMm) /
    computePistonAreaCm2(HYDRAULIC_LIFT_SPEC.masterBoreMm),
  stages: number = HYDRAULIC_LIFT_SPEC.stages,
): number {
  const rad = (angleDeg * Math.PI) / 180;
  const idealSlaveForceN = masterForceN * areaRatio;
  const idealVerticalForceN = idealSlaveForceN * (Math.tan(rad) / stages);
  return (idealVerticalForceN / 9.80665) * 1000;
}
