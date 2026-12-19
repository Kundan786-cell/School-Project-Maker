import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ExpandedProjectDiagram } from '../components/home/ExpandedProjectDiagrams';
import { WatershedChartDiagram } from '../components/home/ProjectVisualContent';
import { HYDRAULIC_LIFT_DIAGRAM_COORDS } from './hydraulicLiftMechanics';
import {
  SOLAR_OVEN_REFLECTION_GEOMETRY,
  computeSolarOvenReflection,
} from './solarOvenOptics';

function angleBetweenDeg(
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const magA = Math.hypot(ax, ay);
  const magB = Math.hypot(bx, by);
  const cos = Math.max(-1, Math.min(1, (ax * bx + ay * by) / (magA * magB)));
  return (Math.acos(cos) * 180) / Math.PI;
}

function pointToSegmentDistance(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function extractLineCoords(markup: string, attrSelector: string): {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
} {
  const tagMatch = markup.match(new RegExp(`<line[^>]*${attrSelector}[^>]*>`));
  assert.ok(tagMatch, `Expected <line> matching ${attrSelector}`);
  const tag = tagMatch[0];
  const getNum = (name: string): number => {
    const m = tag.match(new RegExp(`${name}="(-?\\d+(?:\\.\\d+)?)"`));
    assert.ok(m, `Expected ${name} on ${tag}`);
    return Number(m[1]);
  };
  return {
    x1: getNum('x1'),
    y1: getNum('y1'),
    x2: getNum('x2'),
    y2: getNum('y2'),
  };
}

function rectsOverlap(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

test('M-046: P8 solar oven reflection satisfies law of reflection (θi = θr) and renders matching SVG geometry', () => {
  const opt = SOLAR_OVEN_REFLECTION_GEOMETRY;

  // Analytical IEEE-754 double-precision check (no arbitrary physics tolerance).
  assert.ok(
    Math.abs(opt.thetaIncidentDeg - opt.thetaReflectedDeg) < 1e-9,
    `Expected exact θi === θr, got ${opt.thetaIncidentDeg} vs ${opt.thetaReflectedDeg}`,
  );
  // Incoming rays are strictly parallel.
  assert.ok(
    angleBetweenDeg(
      opt.incidentUnitDir.x,
      opt.incidentUnitDir.y,
      opt.directUnitDir.x,
      opt.directUnitDir.y,
    ) < 1e-9,
  );
  // Non-normal oblique incidence regression case (α = 20°, β = 15° → θi = θr = 55°).
  const oblique = computeSolarOvenReflection({
    hinge: { x: 124, y: 150 },
    mirrorLength: 74,
    mirrorTiltFromVerticalDeg: 15,
    bounceDistanceFromHinge: 42,
    solarAngleFromVerticalDeg: 20,
    incomingStartY: 72,
    glazingY: 166,
    absorberY: 228,
    directAbsorberX: 256,
    normalLength: 32,
  });
  assert.ok(Math.abs(oblique.thetaIncidentDeg - 55) < 1e-9);
  assert.ok(Math.abs(oblique.thetaReflectedDeg - 55) < 1e-9);
  // Outgoing reflected ray is NOT parallel to unreflected incoming ray.
  assert.ok(
    angleBetweenDeg(
      oblique.incidentUnitDir.x,
      oblique.incidentUnitDir.y,
      oblique.reflectedUnitDir.x,
      oblique.reflectedUnitDir.y,
    ) > 10,
  );

  // Verify rendered SVG agrees with underlying math.
  const svg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'solar-oven',
      ariaLabel: 'Solar oven ray diagram',
    }),
  );
  const mirror = extractLineCoords(svg, 'data-optical-mirror="reflector-face"');
  const normal = extractLineCoords(svg, 'data-optical-normal="surface-normal"');
  const incident = extractLineCoords(svg, 'data-optical-ray="incident"');
  const reflected = extractLineCoords(svg, 'data-optical-ray="reflected"');
  const direct = extractLineCoords(svg, 'data-optical-ray="direct"');

  // All 3 rays must carry directional arrowheads.
  assert.match(svg, /data-optical-ray="incident"[^>]*marker-end="url\(#solar-ray-arrow\)"/);
  assert.match(svg, /data-optical-ray="reflected"[^>]*marker-end="url\(#solar-ray-arrow\)"/);
  assert.match(svg, /data-optical-ray="direct"[^>]*marker-end="url\(#solar-ray-arrow\)"/);
  assert.match(svg, /θi=75°/);
  assert.match(svg, /θr=75°/);

  // Bounce point lies on mirror segment within 2-decimal SVG rounding (±0.005 px per axis → ≤ 0.01 px).
  const bounceDist = pointToSegmentDistance(
    incident.x2,
    incident.y2,
    mirror.x1,
    mirror.y1,
    mirror.x2,
    mirror.y2,
  );
  assert.ok(bounceDist <= 0.01, `Bounce point missed mirror by ${bounceDist} px`);
  assert.ok(Math.hypot(incident.x2 - reflected.x1, incident.y2 - reflected.y1) <= 0.01);

  // Measure θi and θr from the rendered SVG coordinates relative to the rendered normal.
  // Tolerance 0.05° is derived from 2-decimal rounding (±0.005 px) over ~32–37 px minimum segment length.
  const normalDx = normal.x2 - normal.x1;
  const normalDy = normal.y2 - normal.y1;
  const svgThetaI = angleBetweenDeg(
    incident.x1 - incident.x2,
    incident.y1 - incident.y2,
    normalDx,
    normalDy,
  );
  const svgThetaR = angleBetweenDeg(
    reflected.x2 - reflected.x1,
    reflected.y2 - reflected.y1,
    normalDx,
    normalDy,
  );
  assert.ok(
    Math.abs(svgThetaI - svgThetaR) <= 0.05,
    `Rendered SVG reflection mismatch: θi=${svgThetaI.toFixed(4)}°, θr=${svgThetaR.toFixed(4)}°`,
  );
  // Mirror normal must be perpendicular to rendered mirror face within rounding precision.
  const mirrorAngleToNormal = angleBetweenDeg(
    mirror.x2 - mirror.x1,
    mirror.y2 - mirror.y1,
    normalDx,
    normalDy,
  );
  assert.ok(Math.abs(mirrorAngleToNormal - 90) <= 0.05);

  // Direct and incident solar rays must be parallel in rendered SVG.
  assert.ok(
    angleBetweenDeg(
      incident.x2 - incident.x1,
      incident.y2 - incident.y1,
      direct.x2 - direct.x1,
      direct.y2 - direct.y1,
    ) <= 0.05,
  );

  // Reflected ray passes through glazing opening (x = 140..288, y = 166) and lands left of test cup (x < 196).
  assert.ok(opt.glazingPoint.x > 140 && opt.glazingPoint.x < 288);
  assert.ok(opt.absorberPoint.x > 140 && opt.absorberPoint.x < 196);
  // Direct ray lands inside absorber right of test cup (x > 228).
  assert.ok(opt.directGlazingPoint.x > 140 && opt.directGlazingPoint.x < 288);
  assert.ok(opt.directAbsorberPoint.x > 228 && opt.directAbsorberPoint.x < 288);
});

test('M-051: P9 hydraulic thrust stop braces left reaction face with zero base/strap/collar/spacer overlap', () => {
  const {
    slaveSyringe,
    shimPad,
    flange,
    flangeStop,
    saddleStraps,
    pushCollar,
    bottomGuideSlot,
    base,
    linkage,
  } = HYDRAULIC_LIFT_DIAGRAM_COORDS;

  // 1. Reaction thrust stop braces the LEFT (nozzle-facing) side of the finger flange.
  assert.ok(flangeStop.x < flange.x, 'Thrust stop must sit left of finger flange to resist leftward reaction');
  assert.equal(flangeStop.x + flangeStop.width, flange.x);
  assert.equal(flange.x, slaveSyringe.barrelX + slaveSyringe.barrelWidth);

  // 2. Zero penetration into base board (base.y = 232).
  assert.equal(shimPad.y + shimPad.height, base.y);
  assert.equal(flange.y + flange.height, base.y);
  assert.equal(flangeStop.y + flangeStop.height, base.y);
  assert.equal(flangeStop.lowerFootY + flangeStop.lowerFootHeight, base.y);
  assert.equal(bottomGuideSlot.runnerY + bottomGuideSlot.runnerHeight, base.y);
  for (const strap of saddleStraps) {
    assert.equal(strap.y + strap.height, base.y);
    assert.ok(!rectsOverlap(strap, flangeStop), 'Saddle strap must not overlap thrust stop');
  }

  // 3. Zero push-collar / bottomGuideSlot spacer overlap and vertical clearance to bridge/runner.
  const leftSpacerRect = {
    x: bottomGuideSlot.leftSpacerX,
    y: bottomGuideSlot.slotTopY,
    width: bottomGuideSlot.spacerWidth,
    height: bottomGuideSlot.slotHeight,
  };
  const rightSpacerRect = {
    x: bottomGuideSlot.rightSpacerX,
    y: bottomGuideSlot.slotTopY,
    width: bottomGuideSlot.spacerWidth,
    height: bottomGuideSlot.slotHeight,
  };
  assert.ok(!rectsOverlap(pushCollar, leftSpacerRect), 'pushCollar must not overlap bottom-left spacer');
  assert.ok(!rectsOverlap(pushCollar, rightSpacerRect), 'pushCollar must not overlap bottom-right spacer');
  assert.ok(pushCollar.y >= bottomGuideSlot.bridgeY + bottomGuideSlot.bridgeHeight);
  assert.ok(pushCollar.y + pushCollar.height <= bottomGuideSlot.runnerY);
  assert.equal(pushCollar.x + pushCollar.width, linkage.leftX);
  assert.equal(slaveSyringe.plungerEndX, pushCollar.x);

  // 4. Rendered SVG agrees with updated components & has no legacy penetrating strap rects.
  const svg = renderToStaticMarkup(
    createElement(ExpandedProjectDiagram, {
      visualKey: 'hydraulic-lift',
      ariaLabel: 'Hydraulic syringe lift schematic',
    }),
  );
  assert.match(svg, /data-component="flange-stop"[^>]*data-brace-side="left-reaction"/);
  assert.match(svg, /data-component="finger-flange"/);
  assert.match(svg, /data-component="shim-pad"/);
  assert.match(svg, /data-component="push-collar"/);
  assert.match(svg, /Reaction ←/);
  assert.match(svg, /F₂ →/);
  assert.doesNotMatch(svg, /y="205" width="5" height="32"/);
  assert.doesNotMatch(svg, /y="204" width="4" height="32"/);
});

test('M-038: P6 watershed filter pit uses connected top-fed inlet entering open mouth and water pool with ordered layers', () => {
  const svg = renderToStaticMarkup(
    createElement(WatershedChartDiagram, {
      ariaLabel: 'Rainwater harvesting filter pit diagram',
    }),
  );

  // Helper to read numeric attributes from an SVG tag matched by a unique pattern.
  const extractTag = (tagName: string, attrSelector: string): string => {
    const m = svg.match(new RegExp(`<${tagName}[^>]*${attrSelector}[^>]*>`));
    assert.ok(m, `Expected <${tagName}> matching ${attrSelector}`);
    return m[0];
  };
  const getNumAttr = (tag: string, name: string): number => {
    const m = tag.match(new RegExp(`\\s${name}="(-?\\d+(?:\\.\\d+)?)"`));
    assert.ok(m, `Expected ${name} on ${tag}`);
    return Number(m[1]);
  };
  const getStrAttr = (tag: string, name: string): string => {
    const m = tag.match(new RegExp(`\\s${name}="([^"]+)"`));
    assert.ok(m, `Expected ${name} on ${tag}`);
    return m[1];
  };
  const extractRect = (attrSelector: string) => {
    const tag = extractTag('rect', attrSelector);
    return {
      tag,
      x: getNumAttr(tag, 'x'),
      y: getNumAttr(tag, 'y'),
      width: getNumAttr(tag, 'width'),
      height: getNumAttr(tag, 'height'),
    };
  };

  // Parse actual arrowhead marker geometry (accounting for default markerUnits="strokeWidth").
  const markerMatch = svg.match(
    /<marker[^>]*id="watershed-flow-arrow"[^>]*>([\s\S]*?)<\/marker>/,
  );
  assert.ok(markerMatch, 'Expected arrowhead marker #watershed-flow-arrow');
  const markerOpenTag = markerMatch[0].slice(0, markerMatch[0].indexOf('>') + 1);
  const markerViewBox = getStrAttr(markerOpenTag, 'viewBox').split(/\s+/).map(Number);
  assert.equal(markerViewBox.length, 4);
  const markerRefX = getNumAttr(markerOpenTag, 'refX');
  const markerRefY = getNumAttr(markerOpenTag, 'refY');
  const markerWidth = getNumAttr(markerOpenTag, 'markerWidth');
  const markerUnitsMatch = markerOpenTag.match(/\smarkerUnits="([^"]+)"/);
  const markerUnits = markerUnitsMatch ? markerUnitsMatch[1] : 'strokeWidth';
  const markerPathMatch = markerMatch[1].match(/<path[^>]*\sd="([^"]+)"/);
  assert.ok(markerPathMatch, 'Expected marker triangle <path>');
  const markerPts = [...markerPathMatch[1].matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map(
    (m) => ({ x: Number(m[1]), y: Number(m[2]) }),
  );
  const markerTipX = Math.max(...markerPts.map((p) => p.x));
  const markerHalfSpanY = Math.max(...markerPts.map((p) => Math.abs(p.y - markerRefY)));
  const markerScale = (strokeWidth: number): number =>
    markerUnits === 'userSpaceOnUse'
      ? markerWidth / markerViewBox[2]
      : (markerWidth * strokeWidth) / markerViewBox[2];

  // Legacy side-feed bypass paths must be gone.
  assert.doesNotMatch(svg, /M168 136 L192 136 L192 184 L224 184/);
  assert.doesNotMatch(svg, /M288 184 L318 184 L318 228/);

  // Inspect gutter, filter pit interior, open-top wall, water pool, and layers.
  const gutter = extractRect('x="154"\\s+y="124"');
  const pitFill = extractRect('x="212"\\s+y="130"');
  assert.doesNotMatch(
    pitFill.tag,
    /\sstroke="/,
    'Outer filter-pit rect must not draw a closed 4-sided top wall stroke',
  );
  const pool = extractRect('data-component="water-entry-pool"');
  const sand = extractRect('data-filter-layer="coarse-sand"');
  const gravel = extractRect('data-filter-layer="gravel"');
  const boulders = extractRect('data-filter-layer="boulders"');
  const soil = extractRect('data-component="porous-soil"');
  const aquifer = extractRect('x="32"\\s+y="230"');

  // Parse top-fed inlet path vertices and stroke width.
  const inletTag = extractTag('path', 'data-flow-path="top-fed-inlet"');
  const inletD = getStrAttr(inletTag, 'd');
  const inletStrokeWidth = getNumAttr(inletTag, 'stroke-width');
  const inletPts = [...inletD.matchAll(/[ML](-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
  }));
  assert.ok(inletPts.length >= 2, 'Expected polyline vertices on top-fed inlet path');

  // Upstream inlet start connects flush to the roof gutter right edge & centerline.
  const inletStart = inletPts[0];
  assert.equal(inletStart.x, gutter.x + gutter.width);
  assert.equal(inletStart.y, gutter.y + gutter.height / 2);

  // No inlet segment enters from the left/right side walls below the pit rim.
  for (let i = 1; i < inletPts.length; i++) {
    const a = inletPts[i - 1];
    const b = inletPts[i];
    if (a.y > pitFill.y || b.y > pitFill.y) {
      assert.ok(
        a.x > pitFill.x && a.x < pitFill.x + pitFill.width && b.x > pitFill.x && b.x < pitFill.x + pitFill.width,
        `Inlet segment (${a.x},${a.y})->(${b.x},${b.y}) must not enter from filter-pit side walls`,
      );
    }
  }

  // Final segment must descend vertically from above the pit rim into the water-entry pool.
  const inletPrev = inletPts[inletPts.length - 2];
  const inletEnd = inletPts[inletPts.length - 1];
  assert.equal(inletPrev.x, inletEnd.x, 'Final inlet segment must drop vertically into pit top');
  assert.ok(inletPrev.y < pitFill.y, 'Final inlet segment must approach from above pit rim');

  const inletScale = markerScale(inletStrokeWidth);
  const inletTipY = inletEnd.y + (markerTipX - markerRefX) * inletScale;
  const inletHalfWidth = markerHalfSpanY * inletScale;

  // Rendered pipe and arrowhead visibly cross the pit rim and enter the water-entry pool above Coarse Sand.
  assert.ok(
    inletEnd.y > pitFill.y,
    `Inlet pipe endpoint y=${inletEnd.y} must cross pit rim y=${pitFill.y}`,
  );
  assert.ok(
    inletTipY > pool.y && inletTipY < pool.y + pool.height,
    `Inlet arrowhead tip y=${inletTipY.toFixed(4)} must enter water pool [${pool.y}, ${pool.y + pool.height}]`,
  );
  assert.ok(
    inletTipY < sand.y,
    `Inlet arrowhead tip y=${inletTipY.toFixed(4)} must clear Coarse Sand top y=${sand.y}`,
  );

  // DOM paint order: inlet path must render AFTER pit fill and water pool so it is not occluded.
  assert.ok(
    svg.indexOf('data-flow-path="top-fed-inlet"') > svg.indexOf('data-component="water-entry-pool"'),
    'top-fed-inlet must render after water-entry-pool so the entering arrow is not hidden',
  );

  // Parse actual horizontal wall segments along rim y = 130 from filter-pit-wall path.
  const wallTag = extractTag('path', 'data-component="filter-pit-wall"');
  const wallD = getStrAttr(wallTag, 'd');
  const wallTokens = wallD.match(/[MLA]|-?\d+(?:\.\d+)?/g) ?? [];
  const rimSegments: Array<{ x1: number; x2: number }> = [];
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < wallTokens.length; ) {
    const cmd = wallTokens[i++];
    if (cmd === 'M') {
      cx = Number(wallTokens[i++]);
      cy = Number(wallTokens[i++]);
    } else if (cmd === 'L') {
      const nx = Number(wallTokens[i++]);
      const ny = Number(wallTokens[i++]);
      if (cy === pitFill.y && ny === pitFill.y) {
        rimSegments.push({ x1: Math.min(cx, nx), x2: Math.max(cx, nx) });
      }
      cx = nx;
      cy = ny;
    } else if (cmd === 'A') {
      // Skip rx, ry, x-axis-rotation, large-arc-flag, sweep-flag; update current point.
      i += 5;
      cx = Number(wallTokens[i++]);
      cy = Number(wallTokens[i++]);
    }
  }
  assert.equal(rimSegments.length, 2, 'Expected left and right top-rim shoulders with an open mouth');
  rimSegments.sort((a, b) => a.x1 - b.x1);
  const openingLeftX = rimSegments[0].x2;
  const openingRightX = rimSegments[1].x1;
  assert.ok(
    openingLeftX < inletEnd.x - inletHalfWidth && inletEnd.x + inletHalfWidth < openingRightX,
    `Inlet arrowhead [${(inletEnd.x - inletHalfWidth).toFixed(2)}, ${(inletEnd.x + inletHalfWidth).toFixed(2)}] must fit inside open mouth (${openingLeftX}, ${openingRightX})`,
  );
  // Confirm zero wall segments block the inlet footprint at y = rim.
  for (const seg of rimSegments) {
    assert.ok(
      seg.x2 <= inletEnd.x - inletHalfWidth || seg.x1 >= inletEnd.x + inletHalfWidth,
      `Wall segment [${seg.x1}, ${seg.x2}] blocks inlet at y=${pitFill.y}`,
    );
  }

  // Verify filter layers appear strictly top-to-bottom: Water Pool -> Coarse Sand -> Gravel -> Boulders -> Porous Soil -> Aquifer.
  assert.ok(
    pool.y < sand.y &&
      sand.y < gravel.y &&
      gravel.y < boulders.y &&
      boulders.y < soil.y &&
      soil.y < aquifer.y,
  );

  // Downward percolation arrows start in water pool and terminate inside Boulders after passing all 3 layers.
  const pitGroupMatch = svg.match(/<g[^>]*data-component="filter-pit"[^>]*>([\s\S]*?)<\/g>/);
  assert.ok(pitGroupMatch, 'Expected filter-pit group');
  const percLines = [...pitGroupMatch[1].matchAll(/<line[^>]*>/g)].map((m) => m[0]);
  assert.equal(percLines.length, 2, 'Expected left and right downward percolation arrows');
  for (const lineTag of percLines) {
    const x1 = getNumAttr(lineTag, 'x1');
    const y1 = getNumAttr(lineTag, 'y1');
    const x2 = getNumAttr(lineTag, 'x2');
    const y2 = getNumAttr(lineTag, 'y2');
    const sw = getNumAttr(lineTag, 'stroke-width');
    const tipY = y2 + (markerTipX - markerRefX) * markerScale(sw);
    assert.equal(x1, x2);
    assert.ok(x1 > pitFill.x && x1 < pitFill.x + pitFill.width);
    assert.ok(y1 >= pool.y && y1 <= pool.y + pool.height, 'Percolation arrow must start in water pool');
    assert.ok(y1 < sand.y && tipY > gravel.y + gravel.height && tipY >= boulders.y && tipY <= boulders.y + boulders.height);
    assert.match(lineTag, /marker-end="url\(#watershed-flow-arrow\)"/);
  }

  // Bottom discharge center path descends from Boulders through Porous Soil into Aquifer.
  const dischargeTag = extractTag('path', 'data-flow-path="bottom-discharge"');
  const dischargeD = getStrAttr(dischargeTag, 'd');
  const dischargeSw = getNumAttr(dischargeTag, 'stroke-width');
  const dischargePts = [...dischargeD.matchAll(/[ML](-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
  }));
  const dischargeTipY = dischargePts[1].y + (markerTipX - markerRefX) * markerScale(dischargeSw);
  assert.equal(dischargePts[0].y, boulders.y + boulders.height);
  assert.ok(dischargeTipY > aquifer.y && dischargeTipY < aquifer.y + aquifer.height);

  // Labels, directional flow arrowheads, legend, and verbatim title/subtitle preserved.
  assert.match(svg, /Top-Fed Inlet/);
  assert.match(svg, /Coarse Sand/);
  assert.match(svg, /Gravel/);
  assert.match(svg, /Boulders/);
  assert.match(svg, /Porous Soil Layer/);
  assert.match(svg, /Groundwater Recharge Aquifer/);
  assert.match(svg, /data-flow-path="vertical-percolation"/);
  assert.match(svg, /data-flow-path="bottom-discharge"/);
  assert.match(svg, /data-component="flow-legend"/);
  assert.match(svg, /marker-end="url\(#watershed-flow-arrow\)"/);
  assert.match(svg, /Watershed &amp; Rainwater Recharge Map/);
  assert.match(svg, /Catchment Runoff · Filtration Pit · Aquifer Table/);
});
