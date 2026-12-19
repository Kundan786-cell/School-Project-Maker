export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface Vector2D {
  readonly x: number;
  readonly y: number;
}

export interface SolarReflectionResult {
  readonly mirrorStart: Point2D;
  readonly mirrorEnd: Point2D;
  readonly mirrorUnitTangent: Vector2D;
  readonly mirrorUnitNormal: Vector2D;
  readonly bouncePoint: Point2D;
  readonly incidentStart: Point2D;
  readonly incidentUnitDir: Vector2D;
  readonly reflectedUnitDir: Vector2D;
  readonly glazingPoint: Point2D;
  readonly absorberPoint: Point2D;
  readonly normalTip: Point2D;
  readonly thetaIncidentDeg: number;
  readonly thetaReflectedDeg: number;
  readonly directStart: Point2D;
  readonly directGlazingPoint: Point2D;
  readonly directAbsorberPoint: Point2D;
  readonly directUnitDir: Vector2D;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function clampUnit(value: number): number {
  return Math.max(-1, Math.min(1, value));
}

function dot2(a: Vector2D, b: Vector2D): number {
  return a.x * b.x + a.y * b.y;
}

/**
 * Computes reflected unit direction using the vector law of reflection:
 * d_out = d_in - 2 * (d_in · n) * n
 * where n is the outward unit surface normal pointing toward the incoming ray source.
 */
export function reflectUnitVector(
  incidentDir: Vector2D,
  unitNormal: Vector2D,
): Vector2D {
  const proj = dot2(incidentDir, unitNormal);
  const rx = incidentDir.x - 2 * proj * unitNormal.x;
  const ry = incidentDir.y - 2 * proj * unitNormal.y;
  const len = Math.hypot(rx, ry);
  return { x: rx / len, y: ry / len };
}

/**
 * Computes exact parallel solar-ray reflection geometry in SVG coordinates (+x right, +y down).
 *
 * Angles:
 * - solarAngleFromVerticalDeg: incoming sun rays tilted left/right from straight down (+y).
 *   0° = vertical midday rays travelling straight down (0, +1).
 *   Positive = rays travelling down-left (-sin(α), +cos(α)) from upper-right sun.
 * - mirrorTiltFromVerticalDeg: reflector flap leans left (-x) from hinge up toward top tip.
 *   Positive = tangent (-sin(β), -cos(β)), outward right-up normal (+cos(β), -sin(β)).
 */
export function computeSolarOvenReflection(params: {
  hinge: Point2D;
  mirrorLength: number;
  mirrorTiltFromVerticalDeg: number;
  bounceDistanceFromHinge: number;
  solarAngleFromVerticalDeg: number;
  incomingStartY: number;
  glazingY: number;
  absorberY: number;
  directAbsorberX: number;
  normalLength: number;
}): SolarReflectionResult {
  const beta = degToRad(params.mirrorTiltFromVerticalDeg);
  const alpha = degToRad(params.solarAngleFromVerticalDeg);

  const mirrorUnitTangent: Vector2D = {
    x: -Math.sin(beta),
    y: -Math.cos(beta),
  };
  const mirrorUnitNormal: Vector2D = {
    x: Math.cos(beta),
    y: -Math.sin(beta),
  };

  const mirrorStart: Point2D = params.hinge;
  const mirrorEnd: Point2D = {
    x: mirrorStart.x + params.mirrorLength * mirrorUnitTangent.x,
    y: mirrorStart.y + params.mirrorLength * mirrorUnitTangent.y,
  };

  const bouncePoint: Point2D = {
    x: mirrorStart.x + params.bounceDistanceFromHinge * mirrorUnitTangent.x,
    y: mirrorStart.y + params.bounceDistanceFromHinge * mirrorUnitTangent.y,
  };

  const incidentUnitDir: Vector2D = {
    x: -Math.sin(alpha),
    y: Math.cos(alpha),
  };
  const directUnitDir: Vector2D = { ...incidentUnitDir };

  const reflectedUnitDir = reflectUnitVector(incidentUnitDir, mirrorUnitNormal);

  // Measure incidence and reflection angles strictly relative to the outward surface normal.
  const toSourceUnit: Vector2D = { x: -incidentUnitDir.x, y: -incidentUnitDir.y };
  const thetaIncidentDeg = radToDeg(Math.acos(clampUnit(dot2(toSourceUnit, mirrorUnitNormal))));
  const thetaReflectedDeg = radToDeg(Math.acos(clampUnit(dot2(reflectedUnitDir, mirrorUnitNormal))));

  const tIncident = (bouncePoint.y - params.incomingStartY) / incidentUnitDir.y;
  const incidentStart: Point2D = {
    x: bouncePoint.x - tIncident * incidentUnitDir.x,
    y: params.incomingStartY,
  };

  const tGlazing = (params.glazingY - bouncePoint.y) / reflectedUnitDir.y;
  const glazingPoint: Point2D = {
    x: bouncePoint.x + tGlazing * reflectedUnitDir.x,
    y: params.glazingY,
  };

  const tAbsorber = (params.absorberY - bouncePoint.y) / reflectedUnitDir.y;
  const absorberPoint: Point2D = {
    x: bouncePoint.x + tAbsorber * reflectedUnitDir.x,
    y: params.absorberY,
  };

  const normalTip: Point2D = {
    x: bouncePoint.x + params.normalLength * mirrorUnitNormal.x,
    y: bouncePoint.y + params.normalLength * mirrorUnitNormal.y,
  };

  const tDirectStart = (params.absorberY - params.incomingStartY) / directUnitDir.y;
  const directStart: Point2D = {
    x: params.directAbsorberX - tDirectStart * directUnitDir.x,
    y: params.incomingStartY,
  };

  const tDirectGlazing = (params.absorberY - params.glazingY) / directUnitDir.y;
  const directGlazingPoint: Point2D = {
    x: params.directAbsorberX - tDirectGlazing * directUnitDir.x,
    y: params.glazingY,
  };

  return {
    mirrorStart,
    mirrorEnd,
    mirrorUnitTangent,
    mirrorUnitNormal,
    bouncePoint,
    incidentStart,
    incidentUnitDir,
    reflectedUnitDir,
    glazingPoint,
    absorberPoint,
    normalTip,
    thetaIncidentDeg,
    thetaReflectedDeg,
    directStart,
    directGlazingPoint,
    directAbsorberPoint: { x: params.directAbsorberX, y: params.absorberY },
    directUnitDir,
  };
}

/**
 * Canonical geometry for the P8 Solar Oven diagram (400×300 SVG viewBox).
 * Parallel vertical midday sunlight (0°) strikes a 15° tilted flat reflector (θi = θr = 75°
 * relative to surface normal), reflects cleanly through the glazing (x = 140..288, y = 166)
 * onto the matte-black absorber left of the covered test cup (x = 196..228).
 */
export const SOLAR_OVEN_REFLECTION_GEOMETRY: SolarReflectionResult =
  computeSolarOvenReflection({
    hinge: { x: 124, y: 150 },
    mirrorLength: 74,
    mirrorTiltFromVerticalDeg: 15,
    bounceDistanceFromHinge: 42,
    solarAngleFromVerticalDeg: 0,
    incomingStartY: 72,
    glazingY: 166,
    absorberY: 228,
    directAbsorberX: 268,
    normalLength: 32,
  });

export function formatSvgCoord(value: number): string {
  return value.toFixed(2);
}
