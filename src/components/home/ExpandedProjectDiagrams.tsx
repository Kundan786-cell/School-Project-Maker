import type { ExpandedDiagramKey } from '../../utils/projectDetail';
import { HYDRAULIC_LIFT_DIAGRAM_COORDS } from '../../utils/hydraulicLiftMechanics';
import {
  SOLAR_OVEN_REFLECTION_GEOMETRY,
  formatSvgCoord,
} from '../../utils/solarOvenOptics';
import {
  DNA_BASE_SPECS,
  DNA_HELIX_DIAGRAM_COORDS,
  DNA_HELIX_SPEC,
  computeDnaHelixRungDiagramPoints,
} from '../../utils/dnaHelixMechanics';

interface DiagramFrameProps {
  ariaLabel: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

function DiagramFrame({
  ariaLabel,
  title,
  subtitle,
  children,
}: DiagramFrameProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full bg-surface-subtle"
    >
      <rect x="0" y="0" width="400" height="300" fill="#f8fafc" />
      <text
        x="32"
        y="42"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {title}
      </text>
      <text
        x="32"
        y="60"
        fontSize="11"
        fill="#55657a"
        fontFamily="DM Sans, sans-serif"
      >
        {subtitle}
      </text>
      {children}
    </svg>
  );
}

export function ExpandedProjectDiagram({
  visualKey,
  ariaLabel,
}: {
  visualKey: ExpandedDiagramKey;
  ariaLabel: string;
}) {
  switch (visualKey) {
    case 'clinometer': {
      // Semicircular 0°–180° clinometer tilted at 30° angle of elevation (center vertex at 118, 128; R = 66)
      const cx = 118;
      const cy = 128;
      const rArc = 66;
      const degTicks = [0, 30, 60, 90, 120, 150, 180];
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Trigonometry Height Clinometer"
          subtitle="0°–180° Scale · 90° Vertical Ref · Center Split-Pin Plumb Line"
        >
          {/* Cardboard semicircle body tilted +30° up-right (straight edge from 0° left to 180° right) */}
          <path
            d="M 60.8 161.0 A 66 66 0 0 0 175.2 95.0 L 60.8 161.0 Z"
            fill="#fef3c7"
            stroke="#92400e"
            strokeWidth="1.5"
          />
          {/* Sighting drinking straw mounted along flat top diameter edge */}
          <line
            x1="48"
            y1="168.4"
            x2="188"
            y2="87.6"
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="48"
            y1="168.4"
            x2="188"
            y2="87.6"
            stroke="#f8fafc"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Monotonic protractor graduations 0° to 180° centered on 90° */}
          {degTicks.map((deg) => {
            const phi = ((150 - deg) * Math.PI) / 180;
            const xOuter = cx + rArc * Math.cos(phi);
            const yOuter = cy + rArc * Math.sin(phi);
            const xInner = cx + (rArc - 7) * Math.cos(phi);
            const yInner = cy + (rArc - 7) * Math.sin(phi);
            let xLabel = cx + (rArc - 16) * Math.cos(phi);
            let yLabel = cy + (rArc - 16) * Math.sin(phi) + 3;
            if (deg === 0) {
              xLabel += 4;
              yLabel += 4;
            } else if (deg === 60) {
              xLabel -= 9;
            } else if (deg === 150) {
              xLabel -= 2;
              yLabel += 6;
            } else if (deg === 180) {
              xLabel -= 6;
              yLabel += 9;
            }
            return (
              <g key={deg}>
                <line
                  x1={xInner.toFixed(1)}
                  y1={yInner.toFixed(1)}
                  x2={xOuter.toFixed(1)}
                  y2={yOuter.toFixed(1)}
                  stroke="#78350f"
                  strokeWidth={deg === 90 ? '1.8' : '1.1'}
                />
                <text
                  x={xLabel.toFixed(1)}
                  y={yLabel.toFixed(1)}
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight={deg === 90 ? '700' : '500'}
                  fill="#451a03"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {deg}°
                </text>
              </g>
            );
          })}
          {/* 90° perpendicular reference line on semicircle card */}
          <line x1={cx} y1={cy} x2="151" y2="185.2" stroke="#b45309" strokeWidth="1.2" strokeDasharray="3 2" />
          {/* Horizontal reference line and upward sighting ray showing θ = 30° elevation */}
          <line x1={cx} y1={cy} x2="228" y2={cy} stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="36" y1="175.3" x2="216" y2="71.4" stroke="#d97706" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d="M 196 128 A 78 78 0 0 0 185.5 89" fill="none" stroke="#d97706" strokeWidth="1.6" />
          <text x="199" y="114" fontSize="8.5" fontWeight="600" fill="#b45309" fontFamily="IBM Plex Mono, monospace">
            θ=30°
          </text>
          {/* Vertical gravity plumb line hanging from center vertex split pin to metal washer */}
          <line x1={cx} y1={cy} x2={cx} y2="232" stroke="#0284c7" strokeWidth="1.8" />
          <path d="M 118 162 A 34 34 0 0 0 135 157.4" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="4" fill="#d97706" stroke="#78350f" strokeWidth="1.2" />
          <circle cx={cx} cy="236" r="7" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
          <circle cx={cx} cy="236" r="2.2" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
          <text x="28" y="133" fontSize="8.5" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Sighting Straw
          </text>
          <text x="28" y="106" fontSize="8.5" fill="#78350f" fontFamily="DM Sans, sans-serif">
            Split-Pin Vertex
          </text>
          <line x1="94" y1="104" x2="113" y2="124" stroke="#94a3b8" strokeWidth="1" />
          <text x="104" y="218" textAnchor="end" fontSize="8.5" fill="#0369a1" fontFamily="DM Sans, sans-serif">
            Plumb Line
          </text>
          <text x="130" y="240" fontSize="8.5" fill="#334155" fontFamily="DM Sans, sans-serif">
            Washer
          </text>
          {/* Right panel: Indirect Height Right-Triangle Formula Reference */}
          <rect x="246" y="92" width="134" height="148" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <polygon points="262,192 338,192 338,132" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.5" />
          <rect x="330" y="184" width="8" height="8" fill="none" stroke="#0369a1" strokeWidth="1" />
          <line x1="262" y1="212" x2="338" y2="212" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="338" y1="192" x2="338" y2="212" stroke="#475569" strokeWidth="1.5" />
          <text x="278" y="187" fontSize="8.5" fontWeight="600" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
            θ
          </text>
          <text x="300" y="204" textAnchor="middle" fontSize="8.5" fill="#334155" fontFamily="IBM Plex Mono, monospace">
            d
          </text>
          <text x="346" y="164" fontSize="8.5" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
            x
          </text>
          <text x="344" y="206" fontSize="7.5" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            h_eye
          </text>
          <text x="313" y="114" textAnchor="middle" fontSize="9" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Height Formula
          </text>
          <text x="313" y="229" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            H = d·tan(θ) + h_eye
          </text>
          <text x="200" y="274" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="DM Sans, sans-serif">
            Reads 60° on Protractor → θ = |90° − 60°| = 30° Elevation
          </text>
        </DiagramFrame>
      );
    }
    case 'periscope-optics':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Dual-Mirror 45° Optical Periscope"
          subtitle="Law of Reflection (θi = θr) · 0.8 cm Window Lips, End Caps & Bridges"
        >
          {/* Interior shaft fill */}
          <rect x="172" y="82" width="56" height="184" fill="#f1f5f9" />
          {/* Double-ply 45° corner wedges tucked behind mirrors */}
          <polygon points="172,82 215,82 172,125" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <polygon points="228,266 228,223 185,266" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          {/* Separate continuous 5.0 x 6.8 cm cardboard backing bridges along wedge hypotenuses */}
          <polygon points="172,125 215,82 218,85 175,128" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
          <polygon points="185,266 228,223 225,220 182,263" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
          {/* Parallel 45° mirrors flush on backing bridges (perpendicular to incoming horizontal & downward rays) */}
          <line x1="179" y1="132" x2="221" y2="90" stroke="#0284c7" strokeWidth="4" />
          <line x1="179" y1="258" x2="221" y2="216" stroke="#0284c7" strokeWidth="4" />
          {/* Vertical shaft walls showing physical 0.8 cm top-front & bottom-back window border lips */}
          <line x1="172" y1="82" x2="172" y2="216" stroke="#64748b" strokeWidth="2.5" />
          <line x1="172" y1="258" x2="172" y2="266" stroke="#64748b" strokeWidth="2.5" />
          <line x1="228" y1="82" x2="228" y2="90" stroke="#64748b" strokeWidth="2.5" />
          <line x1="228" y1="132" x2="228" y2="266" stroke="#64748b" strokeWidth="2.5" />
          {/* Distinct viewing aperture frames */}
          <line x1="228" y1="90" x2="228" y2="132" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="172" y1="216" x2="172" y2="258" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Separate closed light-blocking top and bottom end caps */}
          <rect x="170" y="78" width="60" height="4" rx="1" fill="#334155" />
          <rect x="170" y="266" width="60" height="4" rx="1" fill="#334155" />
          {/* Z-shaped reflected optical ray */}
          <polyline
            points="304,111 200,111 200,237 96,237"
            fill="none"
            stroke="#d97706"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <text x="148" y="106" fontSize="10" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
            45°
          </text>
          <text x="234" y="246" fontSize="10" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
            45°
          </text>
          <text x="240" y="88" fontSize="8.5" fill="#475569" fontFamily="DM Sans, sans-serif">
            End Cap &amp; 0.8 cm Lip
          </text>
          <text x="242" y="106" fontSize="10" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Incident Light
          </text>
          <text x="58" y="232" fontSize="10" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Viewer Eye
          </text>
          <text x="58" y="264" fontSize="8.5" fill="#475569" fontFamily="DM Sans, sans-serif">
            0.8 cm Lip &amp; End Cap
          </text>
          <text x="200" y="288" textAnchor="middle" fontSize="9.5" fill="#475569" fontFamily="DM Sans, sans-serif">
            Corner Wedge + Separate Backing Bridge + 4.4 cm Opposite Apertures
          </text>
        </DiagramFrame>
      );

    case 'solar-oven': {
      const opt = SOLAR_OVEN_REFLECTION_GEOMETRY;
      const backOffsetX = -3 * opt.mirrorUnitNormal.x;
      const backOffsetY = -3 * opt.mirrorUnitNormal.y;
      const pocketDist = 48;
      const pocketX = opt.mirrorStart.x + pocketDist * opt.mirrorUnitTangent.x + backOffsetX;
      const pocketY = opt.mirrorStart.y + pocketDist * opt.mirrorUnitTangent.y + backOffsetY;
      const angleLabel = `${Math.round(opt.thetaIncidentDeg)}°`;
      const normalMidX = opt.bouncePoint.x + 15 * opt.mirrorUnitNormal.x;
      const normalMidY = opt.bouncePoint.y + 15 * opt.mirrorUnitNormal.y;
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Greenhouse Box Solar Thermal Model"
          subtitle="Upper Rear-Wall Bracket · 1 Cup (100 ml) · External LCD"
        >
          <defs>
            <marker
              id="solar-ray-arrow"
              viewBox="0 0 8 8"
              refX="6"
              refY="4"
              markerWidth="4.5"
              markerHeight="4.5"
              orient="auto"
            >
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#d97706" />
            </marker>
          </defs>

          {/* Outer insulated cardboard box (~36 × 32 × 22–25 cm) & newspaper insulation layer */}
          <rect x="122" y="152" width="184" height="96" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          {/* Inner dark chamber + matte black absorber floor */}
          <rect x="140" y="166" width="148" height="68" rx="2" fill="#1e293b" />
          <text x="157" y="216" textAnchor="middle" fontSize="7.4" fill="#cbd5e1" fontFamily="DM Sans, sans-serif">
            Black
          </text>
          <text x="157" y="225" textAnchor="middle" fontSize="7.4" fill="#cbd5e1" fontFamily="DM Sans, sans-serif">
            Absorber
          </text>
          {/* Transparent glazing film across inner box frame */}
          <line x1="140" y1="166" x2="288" y2="166" stroke="#38bdf8" strokeWidth="3" />
          <text x="214" y="159" textAnchor="middle" fontSize="8.4" fontWeight="600" fill="#0369a1" fontFamily="DM Sans, sans-serif">
            Clear Glazing
          </text>

          {/* Hinged foil reflector flap aligned strictly to optical mirror plane (15° left of vertical) */}
          <line
            x1={formatSvgCoord(opt.mirrorStart.x + backOffsetX)}
            y1={formatSvgCoord(opt.mirrorStart.y + backOffsetY)}
            x2={formatSvgCoord(opt.mirrorEnd.x + backOffsetX)}
            y2={formatSvgCoord(opt.mirrorEnd.y + backOffsetY)}
            stroke="#475569"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            data-optical-mirror="reflector-face"
            x1={formatSvgCoord(opt.mirrorStart.x)}
            y1={formatSvgCoord(opt.mirrorStart.y)}
            x2={formatSvgCoord(opt.mirrorEnd.x)}
            y2={formatSvgCoord(opt.mirrorEnd.y)}
            stroke="#e2e8f0"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect
            x={formatSvgCoord(pocketX - 5)}
            y={formatSvgCoord(pocketY - 3.5)}
            width="10"
            height="7"
            rx="1"
            fill="#f59e0b"
            stroke="#92400e"
            strokeWidth="1"
          />
          <rect
            x="111"
            y="164"
            width="11"
            height="12"
            rx="1.5"
            fill="#f59e0b"
            stroke="#92400e"
            strokeWidth="1.2"
            data-prop-anchor="upper-rear-wall"
          />
          {/* Stable prop stick bracing flap rear pocket to upper outer rear-wall bracket */}
          <g aria-label="Reflector prop stick" data-prop="reflector-prop">
            <line
              x1="115"
              y1="168"
              x2={formatSvgCoord(pocketX)}
              y2={formatSvgCoord(pocketY)}
              stroke="#92400e"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <text x="90" y="88" textAnchor="end" fontSize="8.3" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Hinged Foil
          </text>
          <text x="90" y="98" textAnchor="end" fontSize="8.3" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Reflector
          </text>
          <text x="94" y="114" textAnchor="end" fontSize="7.4" fill="#475569" fontFamily="DM Sans, sans-serif">
            Rear Pocket
          </text>
          <text x="101" y="140" textAnchor="end" fontSize="8.2" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
            Prop Stick
          </text>
          <text x="103" y="168" textAnchor="end" fontSize="7.5" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
            Upper Rear-Wall
          </text>
          <text x="103" y="177" textAnchor="end" fontSize="7.2" fill="#475569" fontFamily="DM Sans, sans-serif">
            Bracket (Rear Adj.)
          </text>

          {/* Outward surface normal at bounce point */}
          <line
            data-optical-normal="surface-normal"
            x1={formatSvgCoord(opt.bouncePoint.x)}
            y1={formatSvgCoord(opt.bouncePoint.y)}
            x2={formatSvgCoord(opt.normalTip.x)}
            y2={formatSvgCoord(opt.normalTip.y)}
            stroke="#64748b"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text
            x={formatSvgCoord(opt.normalTip.x + 3)}
            y={formatSvgCoord(opt.normalTip.y + 3)}
            fontSize="7"
            fontWeight="600"
            fill="#475569"
            fontFamily="IBM Plex Mono, monospace"
          >
            n (Normal)
          </text>

          {/* Parallel incoming solar rays & law-of-reflection bounce (θi = θr = 75° to normal) */}
          <line
            data-optical-ray="incident"
            x1={formatSvgCoord(opt.incidentStart.x)}
            y1={formatSvgCoord(opt.incidentStart.y)}
            x2={formatSvgCoord(opt.bouncePoint.x)}
            y2={formatSvgCoord(opt.bouncePoint.y)}
            stroke="#d97706"
            strokeWidth="2.1"
            strokeDasharray="5 3"
            markerEnd="url(#solar-ray-arrow)"
          />
          <line
            data-optical-ray="reflected"
            x1={formatSvgCoord(opt.bouncePoint.x)}
            y1={formatSvgCoord(opt.bouncePoint.y)}
            x2={formatSvgCoord(opt.absorberPoint.x)}
            y2={formatSvgCoord(opt.absorberPoint.y)}
            stroke="#f59e0b"
            strokeWidth="2.1"
            strokeDasharray="5 3"
            markerEnd="url(#solar-ray-arrow)"
          />
          <circle
            cx={formatSvgCoord(opt.bouncePoint.x)}
            cy={formatSvgCoord(opt.bouncePoint.y)}
            r="2.2"
            fill="#b45309"
          />
          {/* Angle-to-normal annotations */}
          <text
            x={formatSvgCoord(normalMidX - 1)}
            y={formatSvgCoord(normalMidY - 8)}
            fontSize="6.7"
            fontWeight="600"
            fill="#b45309"
            fontFamily="IBM Plex Mono, monospace"
          >
            θi={angleLabel}
          </text>
          <text
            x={formatSvgCoord(normalMidX + 4)}
            y={formatSvgCoord(normalMidY + 12)}
            fontSize="6.7"
            fontWeight="600"
            fill="#b45309"
            fontFamily="IBM Plex Mono, monospace"
          >
            θr={angleLabel}
          </text>
          {/* Parallel direct solar ray */}
          <line
            data-optical-ray="direct"
            x1={formatSvgCoord(opt.directStart.x)}
            y1={formatSvgCoord(opt.directStart.y)}
            x2={formatSvgCoord(opt.directAbsorberPoint.x)}
            y2={formatSvgCoord(opt.directAbsorberPoint.y)}
            stroke="#d97706"
            strokeWidth="2.1"
            strokeDasharray="5 3"
            markerEnd="url(#solar-ray-arrow)"
          />
          <text
            x={formatSvgCoord(opt.directStart.x + 6)}
            y="96"
            textAnchor="start"
            fontSize="7"
            fontWeight="600"
            fill="#b45309"
            fontFamily="DM Sans, sans-serif"
          >
            Parallel
          </text>
          <text
            x={formatSvgCoord(opt.directStart.x + 6)}
            y="105"
            textAnchor="start"
            fontSize="7"
            fontWeight="600"
            fill="#b45309"
            fontFamily="DM Sans, sans-serif"
          >
            Sun Rays (∥)
          </text>

          {/* Single covered 150 ml test cup with 100 ml water */}
          <g aria-label="Single covered 150 ml test cup with 100 ml water" data-test-cups="1">
            <rect x="196" y="192" width="32" height="36" rx="2" fill="#475569" stroke="#f8fafc" strokeWidth="1.4" />
            <rect x="198" y="204" width="28" height="22" fill="#0284c7" fillOpacity="0.52" />
            <line x1="194" y1="192" x2="230" y2="192" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
            <text x="212" y="184" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#e2e8f0" fontFamily="DM Sans, sans-serif">
              1 Cup (100 ml)
            </text>
          </g>

          {/* Tape-cushioned probe exit notch & suspended probe cable routed to external shaded LCD */}
          <rect
            x="291"
            y="168"
            width="14"
            height="8"
            rx="1.5"
            fill="#fef3c7"
            stroke="#d97706"
            strokeWidth="1.2"
            data-probe-exit="cushioned-notch"
          />
          <text x="328" y="158" textAnchor="middle" fontSize="7.9" fontWeight="600" fill="#b45309" fontFamily="DM Sans, sans-serif">
            Tape-Lined Notch
          </text>
          <line x1="212" y1="188" x2="212" y2="215" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" />
          <circle cx="212" cy="215" r="2.2" fill="#ef4444" />
          <path
            d="M 212 188 Q 252 172 298 172 L 352 172 L 352 194"
            fill="none"
            stroke="#dc2626"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text x="249" y="190" textAnchor="middle" fontSize="6.8" fill="#fca5a5" fontFamily="DM Sans, sans-serif">
            Suspended
          </text>
          <text x="249" y="198" textAnchor="middle" fontSize="6.8" fill="#fca5a5" fontFamily="DM Sans, sans-serif">
            Cable
          </text>

          {/* External shaded digital probe LCD readout */}
          <g aria-label="External shaded digital probe LCD readout" data-thermometer="external-lcd">
            <rect x="325" y="194" width="54" height="34" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
            <rect x="331" y="200" width="42" height="16" rx="2" fill="#dcfce7" stroke="#86efac" strokeWidth="1" />
            <text x="352" y="211" textAnchor="middle" fontSize="8" fontWeight="700" fill="#166534" fontFamily="DM Sans, sans-serif">
              LCD °C
            </text>
            <text x="352" y="224" textAnchor="middle" fontSize="6.8" fill="#475569" fontFamily="DM Sans, sans-serif">
              0–110 °C
            </text>
          </g>
          <text x="352" y="240" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            External LCD
          </text>
          <text x="352" y="250" textAnchor="middle" fontSize="7.4" fill="#475569" fontFamily="DM Sans, sans-serif">
            (Read in Shade)
          </text>

          <text x="200" y="276" textAnchor="middle" fontSize="9.1" fill="#475569" fontFamily="DM Sans, sans-serif">
            ~22–25 cm Carton · 1 Covered Cup (100 ml) · Rated Suspended Cable
          </text>
        </DiagramFrame>
      );
    }

    case 'hydraulic-lift': {
      const {
        masterSyringe,
        slaveSyringe,
        shimPad,
        flange,
        flangeStop,
        saddleStraps,
        pushCollar,
        bottomGuideSlot,
        topGuideSlot,
        linkage,
        base,
        topPlatform,
      } = HYDRAULIC_LIFT_DIAGRAM_COORDS;
      const rearPivotPoints = [
        [linkage.leftX + linkage.rearOffsetX, linkage.bottomY + linkage.rearOffsetY],
        [linkage.rightX + linkage.rearOffsetX, linkage.bottomY + linkage.rearOffsetY],
        [linkage.midX + linkage.rearOffsetX, linkage.stage1CenterY + linkage.rearOffsetY],
        [linkage.leftX + linkage.rearOffsetX, linkage.middleY + linkage.rearOffsetY],
        [linkage.rightX + linkage.rearOffsetX, linkage.middleY + linkage.rearOffsetY],
        [linkage.midX + linkage.rearOffsetX, linkage.stage2CenterY + linkage.rearOffsetY],
        [linkage.leftX + linkage.rearOffsetX, linkage.topY + linkage.rearOffsetY],
        [linkage.rightX + linkage.rearOffsetX, linkage.topY + linkage.rearOffsetY],
      ];
      const frontPivotPoints = [
        [linkage.leftX, linkage.bottomY],
        [linkage.rightX, linkage.bottomY],
        [linkage.midX, linkage.stage1CenterY],
        [linkage.leftX, linkage.middleY],
        [linkage.rightX, linkage.middleY],
        [linkage.midX, linkage.stage2CenterY],
        [linkage.leftX, linkage.topY],
        [linkage.rightX, linkage.topY],
      ];

      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Hydraulic Scissor Lift (Mid-Lift Schematic)"
          subtitle="Active ~31° Lift Pose · 10 ml → 20 ml Collinear Actuator"
        >
          {/* Base board */}
          <rect
            x={base.x}
            y={base.y}
            width={base.width}
            height={base.height}
            rx="2"
            fill="#94a3b8"
            stroke="#334155"
            strokeWidth="1.2"
          />

          {/* Bottom-Left enclosed 4 mm captured sliding guide channel (behind front arm plane) */}
          <rect
            x={bottomGuideSlot.x}
            y={bottomGuideSlot.runnerY}
            width={bottomGuideSlot.width}
            height={bottomGuideSlot.runnerHeight}
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="0.9"
          />
          {/* Outboard Z-plane left guide spacer (drawn dashed — sits beside center plunger path) */}
          <rect
            data-guide-spacer="bottom-left"
            x={bottomGuideSlot.leftSpacerX}
            y={bottomGuideSlot.slotTopY}
            width={bottomGuideSlot.spacerWidth}
            height={bottomGuideSlot.slotHeight}
            fill="#64748b"
            fillOpacity="0.6"
            stroke="#334155"
            strokeWidth="0.7"
            strokeDasharray="2 1"
          />
          <rect
            data-guide-spacer="bottom-right"
            x={bottomGuideSlot.rightSpacerX}
            y={bottomGuideSlot.slotTopY}
            width={bottomGuideSlot.spacerWidth}
            height={bottomGuideSlot.slotHeight}
            fill="#64748b"
          />
          <rect
            x={bottomGuideSlot.x}
            y={bottomGuideSlot.bridgeY}
            width={bottomGuideSlot.width}
            height={bottomGuideSlot.bridgeHeight}
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="0.9"
          />

          {/* Bottom-Right fixed pivot anchor block */}
          <rect
            x={linkage.rightX - 8}
            y={linkage.bottomY - 7}
            width="16"
            height={base.y - (linkage.bottomY - 7)}
            rx="2"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="1"
          />

          {/* 10 ml master syringe on left */}
          <rect
            x={masterSyringe.x}
            y={masterSyringe.y}
            width={masterSyringe.width}
            height={masterSyringe.height}
            rx="3"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <rect x={masterSyringe.x + 6} y={masterSyringe.y - 16} width="16" height="42" fill="#0369a1" />
          <rect x={masterSyringe.x - 2} y={masterSyringe.y - 22} width="32" height="6" rx="1.5" fill="#0f172a" />

          {/* Downward input force arrow */}
          <line x1={masterSyringe.nozzleX} y1="88" x2={masterSyringe.nozzleX} y2="109" stroke="#dc2626" strokeWidth="2.2" />
          <polygon
            points={`${masterSyringe.nozzleX - 5},105 ${masterSyringe.nozzleX + 5},105 ${masterSyringe.nozzleX},113`}
            fill="#dc2626"
          />
          <text
            x={masterSyringe.nozzleX}
            y="82"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill="#0f172a"
            fontFamily="IBM Plex Mono, monospace"
          >
            10 ml (F₁)
          </text>

          {/* Hydraulic tubing with secured zip-tie/tape collars at both nozzles */}
          <path
            d={`M ${masterSyringe.nozzleX} ${masterSyringe.nozzleY} L ${masterSyringe.nozzleX} 250 L 116 250 L 116 ${slaveSyringe.axisY} L ${slaveSyringe.barrelX} ${slaveSyringe.axisY}`}
            fill="none"
            stroke="#0284c7"
            strokeWidth="4.5"
          />
          <rect x={masterSyringe.nozzleX - 5} y={masterSyringe.nozzleY} width="10" height="5" rx="1" fill="#0f172a" />
          <rect x={slaveSyringe.barrelX - 5} y={slaveSyringe.axisY - 5} width="5" height="10" rx="1" fill="#0f172a" />

          {/* Cardboard centering shim pad seated flush on base.y (232) */}
          <rect
            data-component="shim-pad"
            x={shimPad.x}
            y={shimPad.y}
            width={shimPad.width}
            height={shimPad.height}
            fill="#cbd5e1"
            stroke="#64748b"
            strokeWidth="0.6"
          />
          {/* Horizontal 20 ml slave actuator strictly collinear at axisY = 220 */}
          <rect
            data-component="slave-barrel"
            x={slaveSyringe.barrelX}
            y={slaveSyringe.axisY - slaveSyringe.barrelHeight / 2}
            width={slaveSyringe.barrelWidth}
            height={slaveSyringe.barrelHeight}
            rx="2.5"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <rect
            x={slaveSyringe.pistonX}
            y={slaveSyringe.axisY - 8}
            width={slaveSyringe.pistonWidth}
            height="16"
            fill="#0f766e"
          />
          {/* Strictly horizontal plunger rod collinear with Bottom-Left sliding axle */}
          <line
            x1={slaveSyringe.pistonX + slaveSyringe.pistonWidth}
            y1={slaveSyringe.axisY}
            x2={slaveSyringe.plungerEndX}
            y2={slaveSyringe.axisY}
            stroke="#0f766e"
            strokeWidth="4"
          />
          {/* Syringe finger flange seated flush on base.y (232), protruding above barrel */}
          <rect
            data-component="finger-flange"
            x={flange.x}
            y={flange.y}
            width={flange.width}
            height={flange.height}
            rx="1"
            fill="#64748b"
            stroke="#334155"
            strokeWidth="0.9"
          />
          {/* U-slotted flange thrust stop bracing the LEFT (reaction) face of the finger flange, flush on base.y (232) */}
          <g data-component="flange-stop" data-brace-side="left-reaction">
            <rect
              x={flangeStop.x}
              y={flangeStop.y}
              width={flangeStop.width}
              height={flangeStop.upperEarHeight}
              rx="0.8"
              fill="#0284c7"
              stroke="#0369a1"
              strokeWidth="0.8"
            />
            <rect
              x={flangeStop.x}
              y={flangeStop.lowerFootY}
              width={flangeStop.width}
              height={flangeStop.lowerFootHeight}
              fill="#0284c7"
              stroke="#0369a1"
              strokeWidth="0.7"
            />
            <line
              x1={flangeStop.x + flangeStop.width - 0.8}
              y1={flangeStop.y + flangeStop.upperEarHeight}
              x2={flangeStop.x + flangeStop.width - 0.8}
              y2={flangeStop.lowerFootY}
              stroke="#0284c7"
              strokeWidth="1.4"
              strokeDasharray="2 1.5"
            />
          </g>
          {/* Leftward barrel reaction arrow vs rightward piston force arrow */}
          <line x1="176" y1="204" x2="152" y2="204" stroke="#b91c1c" strokeWidth="1.5" />
          <polygon points="154,201 148,204 154,207" fill="#b91c1c" />
          <text x="163" y="199" textAnchor="middle" fontSize="6.3" fontWeight="600" fill="#b91c1c" fontFamily="DM Sans, sans-serif">
            Reaction ←
          </text>
          <line x1="214" y1="206" x2="236" y2="206" stroke="#0f766e" strokeWidth="1.5" />
          <polygon points="234,203 240,206 234,209" fill="#0f766e" />
          <text x="225" y="201" textAnchor="middle" fontSize="6.3" fontWeight="600" fill="#0f766e" fontFamily="DM Sans, sans-serif">
            F₂ →
          </text>
          {/* Two base saddle straps securing 20 ml barrel, seated flush on base.y (232) */}
          {saddleStraps.map((strap, idx) => (
            <rect
              key={`strap-${idx}`}
              data-component="saddle-strap"
              x={strap.x}
              y={strap.y}
              width={strap.width}
              height={strap.height}
              rx="1"
              fill="#334155"
            />
          ))}
          <text
            x={slaveSyringe.barrelX + slaveSyringe.barrelWidth / 2 - 4}
            y="189"
            textAnchor="middle"
            fontSize="9"
            fontWeight="600"
            fill="#0f766e"
            fontFamily="IBM Plex Mono, monospace"
          >
            20 ml Slave
          </text>

          {/* Rigid U-slotted push-collar coupling plunger thumb-pad to Bottom-Left axle (zero overlap with leftSpacer) */}
          <rect
            data-component="push-collar"
            x={pushCollar.x}
            y={pushCollar.y}
            width={pushCollar.width}
            height={pushCollar.height}
            rx="1.5"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.9"
          />

          {/* Rear-side 2-stage craft-stick X-link scissor frame (offset for depth clarity) */}
          <g opacity="0.72">
            <line
              x1={linkage.leftX + linkage.rearOffsetX}
              y1={linkage.bottomY + linkage.rearOffsetY}
              x2={linkage.rightX + linkage.rearOffsetX}
              y2={linkage.middleY + linkage.rearOffsetY}
              stroke="#92400e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={linkage.leftX + linkage.rearOffsetX}
              y1={linkage.bottomY + linkage.rearOffsetY}
              x2={linkage.rightX + linkage.rearOffsetX}
              y2={linkage.middleY + linkage.rearOffsetY}
              stroke="#fef3c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1={linkage.rightX + linkage.rearOffsetX}
              y1={linkage.bottomY + linkage.rearOffsetY}
              x2={linkage.leftX + linkage.rearOffsetX}
              y2={linkage.middleY + linkage.rearOffsetY}
              stroke="#92400e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={linkage.rightX + linkage.rearOffsetX}
              y1={linkage.bottomY + linkage.rearOffsetY}
              x2={linkage.leftX + linkage.rearOffsetX}
              y2={linkage.middleY + linkage.rearOffsetY}
              stroke="#fef3c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1={linkage.leftX + linkage.rearOffsetX}
              y1={linkage.middleY + linkage.rearOffsetY}
              x2={linkage.rightX + linkage.rearOffsetX}
              y2={linkage.topY + linkage.rearOffsetY}
              stroke="#92400e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={linkage.leftX + linkage.rearOffsetX}
              y1={linkage.middleY + linkage.rearOffsetY}
              x2={linkage.rightX + linkage.rearOffsetX}
              y2={linkage.topY + linkage.rearOffsetY}
              stroke="#fef3c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <line
              x1={linkage.rightX + linkage.rearOffsetX}
              y1={linkage.middleY + linkage.rearOffsetY}
              x2={linkage.leftX + linkage.rearOffsetX}
              y2={linkage.topY + linkage.rearOffsetY}
              stroke="#92400e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={linkage.rightX + linkage.rearOffsetX}
              y1={linkage.middleY + linkage.rearOffsetY}
              x2={linkage.leftX + linkage.rearOffsetX}
              y2={linkage.topY + linkage.rearOffsetY}
              stroke="#fef3c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {rearPivotPoints.map(([px, py], idx) => (
              <circle key={`rear-${idx}`} cx={px} cy={py} r="2.6" fill="#cbd5e1" stroke="#475569" strokeWidth="0.9" />
            ))}
          </g>

          {/* Foreground 2-stage craft-stick X-link scissor frame */}
          <line x1={linkage.leftX} y1={linkage.bottomY} x2={linkage.rightX} y2={linkage.middleY} stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
          <line x1={linkage.leftX} y1={linkage.bottomY} x2={linkage.rightX} y2={linkage.middleY} stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
          <line x1={linkage.rightX} y1={linkage.bottomY} x2={linkage.leftX} y2={linkage.middleY} stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
          <line x1={linkage.rightX} y1={linkage.bottomY} x2={linkage.leftX} y2={linkage.middleY} stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
          <line x1={linkage.leftX} y1={linkage.middleY} x2={linkage.rightX} y2={linkage.topY} stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
          <line x1={linkage.leftX} y1={linkage.middleY} x2={linkage.rightX} y2={linkage.topY} stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
          <line x1={linkage.rightX} y1={linkage.middleY} x2={linkage.leftX} y2={linkage.topY} stroke="#b45309" strokeWidth="6.5" strokeLinecap="round" />
          <line x1={linkage.rightX} y1={linkage.middleY} x2={linkage.leftX} y2={linkage.topY} stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />

          {/* Top-Left inverted captured sliding guide under platform */}
          <rect
            x={topGuideSlot.x}
            y={topGuideSlot.runnerY}
            width={topGuideSlot.width}
            height={topGuideSlot.runnerHeight}
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="0.9"
          />
          <rect
            x={topGuideSlot.leftSpacerX}
            y={topGuideSlot.slotTopY}
            width={topGuideSlot.spacerWidth}
            height={topGuideSlot.slotHeight}
            fill="#64748b"
          />
          <rect
            x={topGuideSlot.rightSpacerX}
            y={topGuideSlot.slotTopY}
            width={topGuideSlot.spacerWidth}
            height={topGuideSlot.slotHeight}
            fill="#64748b"
          />
          <rect
            x={topGuideSlot.x}
            y={topGuideSlot.bridgeY}
            width={topGuideSlot.width}
            height={topGuideSlot.bridgeHeight}
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="0.9"
          />

          {/* Top-Right fixed pivot anchor block under platform */}
          <rect
            x={linkage.rightX - 8}
            y={topPlatform.y + topPlatform.height}
            width="16"
            height={linkage.topY + 7 - (topPlatform.y + topPlatform.height)}
            rx="2"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="1"
          />

          {/* Retained pivot pins + card washer end-stops */}
          {frontPivotPoints.map(([px, py], idx) => (
            <g key={`front-${idx}`}>
              <circle cx={px} cy={py} r="4.2" fill="#f8fafc" stroke="#334155" strokeWidth="1.2" />
              <circle cx={px} cy={py} r="1.8" fill="#0f172a" />
            </g>
          ))}

          {/* Moving top lift platform & conservative ~100 g test load */}
          <rect
            x={topPlatform.x}
            y={topPlatform.y}
            width={topPlatform.width}
            height={topPlatform.height}
            rx="2"
            fill="#0f172a"
          />
          <rect x="274" y="78" width="48" height="22" rx="3" fill="#fef3c7" stroke="#b45309" strokeWidth="1.2" />
          <text
            x="298"
            y="93"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            fill="#78350f"
            fontFamily="IBM Plex Mono, monospace"
          >
            ~100 g
          </text>

          {/* Top & bottom guide/pivot callouts */}
          <text x="234" y="122" textAnchor="end" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
            Top Slide Slot
          </text>
          <line x1="236" y1="120" x2="246" y2="120" stroke="#64748b" strokeWidth="0.9" />
          <text x="353" y="122" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
            Top Fixed
          </text>

          <text x="184" y="257" textAnchor="end" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
            Flange Stop
          </text>
          <line x1="186" y1="254" x2="202" y2="233" stroke="#64748b" strokeWidth="0.9" />

          <text x="262" y="257" textAnchor="middle" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
            Bottom Slide Slot
          </text>
          <line x1="262" y1="247" x2="262" y2="233" stroke="#64748b" strokeWidth="0.9" />

          <text x="344" y="257" textAnchor="middle" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
            Bottom Fixed
          </text>
          <line x1="340" y1="247" x2="340" y2="233" stroke="#64748b" strokeWidth="0.9" />

          <text x="200" y="276" textAnchor="middle" fontSize="8.5" fill="#475569" fontFamily="DM Sans, sans-serif">
            Collinear 12 mm Axis · Captured Top &amp; Bottom Guides · Fixed Right Pivots
          </text>
          <text x="200" y="290" textAnchor="middle" fontSize="8" fill="#55657a" fontFamily="DM Sans, sans-serif">
            Schematic (~31° mid-lift pose); 1.5 cm 20° rest spacer omitted when lifted
          </text>
        </DiagramFrame>
      );
    }

    case 'ohms-circuit-board':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Series vs Parallel 3V DC Circuit Board"
          subtitle="Qualitative Brightness & Open-Circuit Fault Comparison"
        >
          {/* Central 3V DC Battery Pack Symbol (+ top, - bottom) */}
          <g aria-label="3V DC Battery (2 × 1.5V Alkaline AA)">
            <text x="172" y="100" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              3V AA (Alk.)
            </text>
            <line x1="186" y1="88" x2="214" y2="88" stroke="#0f172a" strokeWidth="2" />
            <line x1="193" y1="93" x2="207" y2="93" stroke="#0f172a" strokeWidth="3.5" />
            <line x1="186" y1="98" x2="214" y2="98" stroke="#0f172a" strokeWidth="2" />
            <line x1="193" y1="103" x2="207" y2="103" stroke="#0f172a" strokeWidth="3.5" />
            <text x="220" y="91" fontSize="10" fontWeight="700" fill="#dc2626" fontFamily="DM Sans, sans-serif">
              +
            </text>
            <text x="220" y="106" fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              −
            </text>
          </g>

          {/* Positive (+3V) Red Supply Rails feeding Left and Right Halves */}
          <polyline points="186,88 50,88 50,140" fill="none" stroke="#dc2626" strokeWidth="2" />
          <polyline points="214,88 238,88 238,140" fill="none" stroke="#dc2626" strokeWidth="2" />

          {/* Negative (-) Common Return Spine */}
          <line x1="200" y1="103" x2="200" y2="214" stroke="#0f172a" strokeWidth="2" />

          {/* Left Panel: Series Circuit with Closed Switch 1 (SW1) and Dimmer Bulbs A1, A2 */}
          <rect x="24" y="114" width="158" height="136" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Closed Switch 1 symbol (SW1) */}
          <g aria-label="SW1 closed" data-switch="SW1" data-state="closed">
            <line x1="50" y1="140" x2="72" y2="140" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="61" y1="133" x2="61" y2="140" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="57" y1="133" x2="65" y2="133" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="50" cy="140" r="2.8" fill="#dc2626" stroke="#dc2626" strokeWidth="1.4" />
            <circle cx="72" cy="140" r="2.8" fill="#0f172a" stroke="#0f172a" strokeWidth="1.4" />
            <text x="61" y="125" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              SW1 (Closed)
            </text>
          </g>
          {/* Series wiring path */}
          <line x1="74.8" y1="140" x2="90.5" y2="140" stroke="#0f172a" strokeWidth="2" />
          <line x1="109.5" y1="140" x2="132.5" y2="140" stroke="#0f172a" strokeWidth="2" />
          <polyline points="151.5,140 168,140 168,214 200,214" fill="none" stroke="#0f172a" strokeWidth="2" />
          {/* Bulb A1 (Dimmer) */}
          <g aria-label="Bulb A1 dim lit" data-bulb="A1" data-lit="dim">
            <circle cx="100" cy="140" r="9.5" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.6" />
            <line x1="95" y1="135" x2="105" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <line x1="105" y1="135" x2="95" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <text x="100" y="161" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              A1
            </text>
          </g>
          {/* Bulb A2 (Dimmer) */}
          <g aria-label="Bulb A2 dim lit" data-bulb="A2" data-lit="dim">
            <circle cx="142" cy="140" r="9.5" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.6" />
            <line x1="137" y1="135" x2="147" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <line x1="147" y1="135" x2="137" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <text x="142" y="161" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              A2
            </text>
          </g>
          <text x="103" y="198" textAnchor="middle" fontSize="8.5" fill="#55657a" fontFamily="DM Sans, sans-serif">
            Single Path · Dimmer Bulbs
          </text>
          <text x="103" y="238" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
            Series Circuit (SW1)
          </text>

          {/* Right Panel: Parallel Branches with Closed Switch 2 (SW2) and Brighter Bulbs B1, B2 */}
          <rect x="218" y="114" width="158" height="136" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Closed Switch 2 symbol (SW2) */}
          <g aria-label="SW2 closed" data-switch="SW2" data-state="closed">
            <line x1="238" y1="140" x2="260" y2="140" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="249" y1="133" x2="249" y2="140" stroke="#0f172a" strokeWidth="1.6" />
            <line x1="245" y1="133" x2="253" y2="133" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="238" cy="140" r="2.8" fill="#dc2626" stroke="#dc2626" strokeWidth="1.4" />
            <circle cx="260" cy="140" r="2.8" fill="#0f172a" stroke="#0f172a" strokeWidth="1.4" />
            <text x="249" y="125" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              SW2 (Closed)
            </text>
          </g>
          {/* Split junction and parallel rungs */}
          <line x1="262.8" y1="140" x2="276" y2="140" stroke="#0f172a" strokeWidth="2" />
          <circle cx="276" cy="140" r="2.5" fill="#0f172a" />
          {/* Top Rung: Bulb B1 (Brighter) */}
          <line x1="276" y1="140" x2="306.5" y2="140" stroke="#0f172a" strokeWidth="2" />
          <polyline points="325.5,140 356,140 356,214 200,214" fill="none" stroke="#0f172a" strokeWidth="2" />
          <g aria-label="Bulb B1 bright lit" data-bulb="B1" data-lit="bright">
            <circle cx="316" cy="140" r="9.5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
            <line x1="316" y1="125" x2="316" y2="128" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="326" y1="130" x2="324" y2="132" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="306" y1="130" x2="308" y2="132" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="311" y1="135" x2="321" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <line x1="321" y1="135" x2="311" y2="145" stroke="#a16207" strokeWidth="1.2" />
            <text x="316" y="160" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              B1
            </text>
          </g>
          {/* Bottom Rung: Bulb B2 (Brighter) */}
          <polyline points="276,140 276,184 306.5,184" fill="none" stroke="#0f172a" strokeWidth="2" />
          <line x1="325.5" y1="184" x2="356" y2="184" stroke="#0f172a" strokeWidth="2" />
          <circle cx="356" cy="184" r="2.5" fill="#0f172a" />
          <g aria-label="Bulb B2 bright lit" data-bulb="B2" data-lit="bright">
            <circle cx="316" cy="184" r="9.5" fill="#fde047" stroke="#ca8a04" strokeWidth="1.6" />
            <line x1="316" y1="169" x2="316" y2="172" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="326" y1="174" x2="324" y2="176" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="306" y1="174" x2="308" y2="176" stroke="#ca8a04" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="311" y1="179" x2="321" y2="189" stroke="#a16207" strokeWidth="1.2" />
            <line x1="321" y1="179" x2="311" y2="189" stroke="#a16207" strokeWidth="1.2" />
            <text x="316" y="204" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              B2
            </text>
          </g>
          <text x="297" y="238" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f766e" fontFamily="DM Sans, sans-serif">
            Parallel Branches (SW2)
          </text>

          <text x="200" y="274" textAnchor="middle" fontSize="9.2" fill="#475569" fontFamily="DM Sans, sans-serif">
            Brightness &amp; Unscrew-One-Bulb Fault Test (Qualitative Demo)
          </text>
        </DiagramFrame>
      );

    case 'faraday-induction':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Faraday’s & Lenz’s Law Induction Coil"
          subtitle="100/200-Turn Tapped Coil & 40-Turn Compass"
        >
          {/* Folded towel mat supporting horizontal coil tube */}
          <rect x="74" y="191" width="128" height="8" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <rect x="82" y="128" width="110" height="58" rx="6" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line
              key={i}
              x1={98 + i * 13}
              y1="126"
              x2={98 + i * 13}
              y2="188"
              stroke="#b45309"
              strokeWidth="4"
            />
          ))}
          {/* Accessible Turn 100 tap loop on pickup coil */}
          <line x1="137" y1="126" x2="137" y2="112" stroke="#b45309" strokeWidth="2.2" />
          <circle cx="137" cy="110" r="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1" />
          <text x="137" y="102" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#78350f" fontFamily="IBM Plex Mono, monospace">
            T100 Tap
          </text>
          <rect x="28" y="144" width="34" height="26" rx="2" fill="#2563eb" />
          <rect x="62" y="144" width="34" height="26" rx="2" fill="#dc2626" />
          <text x="45" y="161" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">
            S
          </text>
          <text x="79" y="161" textAnchor="middle" fontSize="10" fill="#ffffff" fontWeight="600">
            N
          </text>
          <polyline points="192,138 256,138 256,118 344,118 344,198 256,198 256,176 192,176" fill="none" stroke="#b45309" strokeWidth="2.5" />
          <circle cx="300" cy="158" r="36" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          {/* Vertical coil turns wrapped across compass housing */}
          <line x1="296" y1="118" x2="296" y2="198" stroke="#b45309" strokeWidth="3" opacity="0.7" />
          <line x1="304" y1="118" x2="304" y2="198" stroke="#b45309" strokeWidth="3" opacity="0.7" />
          <line x1="278" y1="180" x2="322" y2="136" stroke="#dc2626" strokeWidth="3" />
          <text x="300" y="220" textAnchor="middle" fontSize="9.5" fill="#475569" fontFamily="DM Sans, sans-serif">
            40-Turn Compass (85 cm Away)
          </text>
          <text x="200" y="264" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="DM Sans, sans-serif">
            Horizontal Tube on Towel · 95 cm Twisted Compass Leads Reach T200 or T100
          </text>
        </DiagramFrame>
      );

    case 'chromatography-strips':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Paper Chromatography Separation"
          subtitle="Rf = Distance Traveled by Dye / Solvent Front"
        >
          <rect x="86" y="102" width="228" height="156" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="92" y="216" width="216" height="36" fill="#e0f2fe" />
          <line x1="76" y1="108" x2="324" y2="108" stroke="#ca8a04" strokeWidth="5" strokeLinecap="round" />
          {[
            { x: 126, dots: ['#2563eb', '#f59e0b', '#dc2626'], label: 'Black' },
            { x: 190, dots: ['#2563eb', '#eab308'], label: 'Green' },
            { x: 254, dots: ['#dc2626', '#78350f'], label: 'Brown' },
          ].map((strip) => (
            <g key={strip.label}>
              <rect x={strip.x} y="108" width="24" height="132" fill="#f8fafc" stroke="#cbd5e1" />
              <line x1={strip.x} y1="210" x2={strip.x + 24} y2="210" stroke="#94a3b8" strokeDasharray="2 2" />
              {strip.dots.map((c, idx) => (
                <circle key={c} cx={strip.x + 12} cy={136 + idx * 24} r="5" fill={c} />
              ))}
              <text x={strip.x + 12} y="274" textAnchor="middle" fontSize="10" fill="#475569">
                {strip.label}
              </text>
            </g>
          ))}
        </DiagramFrame>
      );

    case 'conductivity-tester':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="3V Electrolyte Conductivity Tester"
          subtitle="Graphite Probes · 100 Ω Resistor · Complete Series Loop"
        >
          {/* Aqueous test cup */}
          <rect x="148" y="156" width="136" height="94" rx="6" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          {/* Inert graphite pencil probes */}
          <rect x="176" y="122" width="10" height="106" fill="#334155" />
          <rect x="246" y="122" width="10" height="106" fill="#334155" />
          {/* 3V AA battery block with aligned + (left) and - (right) terminals */}
          <rect x="44" y="114" width="54" height="32" rx="4" fill="#0f172a" />
          <text x="54" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#fca5a5" fontFamily="IBM Plex Mono, monospace">
            +
          </text>
          <text x="71" y="134" textAnchor="middle" fontSize="10" fill="#ffffff" fontFamily="IBM Plex Mono, monospace">
            3V
          </text>
          <text x="88" y="134" textAnchor="middle" fontSize="10" fontWeight="600" fill="#99f6e4" fontFamily="IBM Plex Mono, monospace">
            −
          </text>
          {/* Closed return wire from battery negative (−) terminal to probe 2 */}
          <polyline points="88,114 88,94 251,94 251,122" fill="none" stroke="#0f766e" strokeWidth="2.2" />
          {/* Series loop from battery positive (+) -> 100 ohm resistor -> Red LED -> probe 1 */}
          <polyline points="54,146 54,220 114,220" fill="none" stroke="#dc2626" strokeWidth="2.2" />
          {/* 100 ohm resistor symbol box */}
          <rect x="47" y="168" width="14" height="32" rx="2" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
          <text x="41" y="188" textAnchor="end" fontSize="9" fill="#92400e" fontFamily="IBM Plex Mono, monospace">
            100Ω
          </text>
          {/* Red LED indicator and wire to probe 1 */}
          <polyline points="114,220 114,102 181,102 181,122" fill="none" stroke="#dc2626" strokeWidth="2.2" />
          <circle cx="114" cy="138" r="8" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
          <text x="126" y="141" fontSize="9" fontWeight="600" fill="#7f1d1d" fontFamily="DM Sans, sans-serif">
            LED
          </text>
          <text x="200" y="272" textAnchor="middle" fontSize="10" fill="#475569">
            Strong Ionic = Bright LED · Weak Acid = Dim · Sugar = Unlit
          </text>
        </DiagramFrame>
      );

    case 'potato-osmosis':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Potato Osmometer & Tonicity Setup (4 Dishes)"
          subtitle="4 Jars (~8 cm Ø × ≥5 cm H) · 250 ml 15% Salt Batch · 90–120 min"
        >
          {/* Dish 1: Cup A (Endosmosis — 50% w/v Sugar inside cavity, 0% Tap Water ~2 cm outside) */}
          <g aria-label="Dish 1 Cup A endosmosis setup" data-dish="dish-1">
            <text x="118" y="81" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Dish 1 · Cup A (~8 cm Ø)
            </text>
            <path d="M72 90 L72 152 L164 152 L164 90" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x="73" y="131" width="90" height="20" fill="#e0f2fe" />
            <path
              d="M94 88 L94 149 Q118 153 142 149 L142 88 L132 88 L132 136 L104 136 L104 88 Z"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="1.4"
            />
            <rect x="104.8" y="113" width="26.4" height="22.5" fill="#bae6fd" />
            <line x1="99" y1="123" x2="137" y2="123" stroke="#92400e" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="118" y1="121" x2="118" y2="105" stroke="#0369a1" strokeWidth="2" />
            <polygon points="114,108 122,108 118,100" fill="#0369a1" />
            <text x="66" y="104" textAnchor="end" fontSize="6.8" fontWeight="600" fill="#0369a1" fontFamily="DM Sans, sans-serif">
              In: 50% Sugar
            </text>
            <line x1="68" y1="102" x2="104" y2="116" stroke="#94a3b8" strokeWidth="0.9" />
            <text x="66" y="124" textAnchor="end" fontSize="6.7" fill="#92400e" fontFamily="DM Sans, sans-serif">
              Start Pin
            </text>
            <text x="66" y="143" textAnchor="end" fontSize="6.6" fill="#475569" fontFamily="DM Sans, sans-serif">
              Out: 0% (~2 cm)
            </text>
          </g>

          {/* Dish 2: Cup B (Exosmosis — 0% Tap Water inside cavity, 15% w/v Salt ~2 cm outside) */}
          <g aria-label="Dish 2 Cup B exosmosis setup" data-dish="dish-2">
            <text x="290" y="81" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Dish 2 · Cup B (~8 cm Ø)
            </text>
            <path d="M244 90 L244 152 L336 152 L336 90" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x="245" y="131" width="90" height="20" fill="#fef3c7" />
            <path
              d="M266 88 L266 149 Q290 153 314 149 L314 88 L304 88 L304 136 L276 136 L276 88 Z"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="1.4"
            />
            <rect x="276.8" y="115" width="26.4" height="20.5" fill="#e0f2fe" />
            <line x1="271" y1="117" x2="309" y2="117" stroke="#92400e" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="290" y1="117" x2="290" y2="130" stroke="#b91c1c" strokeWidth="2" />
            <polygon points="286,128 294,128 290,135" fill="#b91c1c" />
            <text x="238" y="104" textAnchor="end" fontSize="6.8" fontWeight="600" fill="#0284c7" fontFamily="DM Sans, sans-serif">
              In: 0% Water
            </text>
            <line x1="240" y1="102" x2="276" y2="117" stroke="#94a3b8" strokeWidth="0.9" />
            <text x="238" y="124" textAnchor="end" fontSize="6.7" fill="#92400e" fontFamily="DM Sans, sans-serif">
              Start Pin
            </text>
            <text x="238" y="143" textAnchor="end" fontSize="6.6" fontWeight="600" fill="#b45309" fontFamily="DM Sans, sans-serif">
              Out: 15% (~2 cm)
            </text>
            <text x="342" y="115" textAnchor="start" fontSize="6.7" fontWeight="600" fill="#b91c1c" fontFamily="DM Sans, sans-serif">
              Meniscus
            </text>
            <text x="342" y="124" textAnchor="start" fontSize="6.7" fontWeight="600" fill="#b91c1c" fontFamily="DM Sans, sans-serif">
              Drops ↓
            </text>
          </g>

          {/* Dish 3: Strip 1 (6.0×1.0×1.0 cm) in 0% Plain Tap Water (2.5–3.0 cm depth) */}
          <g aria-label="Dish 3 Strip 1 in 0% plain tap water" data-dish="dish-3">
            <text x="73" y="179" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Dish 3 · Strip 1 (0% Water)
            </text>
            <path d="M22 187 L22 244 L124 244 L124 187" fill="none" stroke="#64748b" strokeWidth="1.4" />
            <rect x="23" y="197" width="100" height="46" fill="#e0f2fe" />
            <rect x="42" y="225" width="62" height="12" rx="1.5" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
            <text x="73" y="209" textAnchor="middle" fontSize="6.4" fill="#0369a1" fontFamily="DM Sans, sans-serif">
              1.5–2 cm margin (2.5–3 cm)
            </text>
            <text x="73" y="233.5" textAnchor="middle" fontSize="6.1" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
              6×1×1 cm
            </text>
            <text x="73" y="257" textAnchor="middle" fontSize="6.7" fontWeight="600" fill="#0369a1" fontFamily="DM Sans, sans-serif">
              + Mass % · Firm (Hypotonic)
            </text>
          </g>

          {/* Dish 4: Strip 2 (6.0×1.0×1.0 cm) in 15% w/v Salt Solution (2.5–3.0 cm depth) */}
          <g aria-label="Dish 4 Strip 2 in 15% w/v salt solution" data-dish="dish-4">
            <text x="195" y="179" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Dish 4 · Strip 2 (15% Salt)
            </text>
            <path d="M144 187 L144 244 L246 244 L246 187" fill="none" stroke="#64748b" strokeWidth="1.4" />
            <rect x="145" y="197" width="100" height="46" fill="#fef3c7" />
            <rect x="165" y="226" width="60" height="11" rx="2" fill="#fcd34d" stroke="#b45309" strokeWidth="1.2" />
            <text x="195" y="209" textAnchor="middle" fontSize="6.4" fill="#92400e" fontFamily="DM Sans, sans-serif">
              1.5–2 cm margin (2.5–3 cm)
            </text>
            <text x="195" y="233.5" textAnchor="middle" fontSize="6.1" fontWeight="600" fill="#78350f" fontFamily="DM Sans, sans-serif">
              6×1×1 cm
            </text>
            <text x="195" y="257" textAnchor="middle" fontSize="6.7" fontWeight="600" fill="#b91c1c" fontFamily="DM Sans, sans-serif">
              − Mass % · Limp (Hypertonic)
            </text>
          </g>

          {/* Measurement & Mixing Equipment: 500 ml Graduated Jug + 0.1 g Digital Scale + Metric Ruler */}
          <g aria-label="500 ml graduated jug, 0.1 g digital scale, and metric ruler" data-equipment="scale-and-ruler">
            <text x="325" y="179" textAnchor="middle" fontSize="7.4" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              500 ml Jug · 0.1 g Scale
            </text>
            {/* 500 ml graduated jug showing 250 ml 15% w/v salt batch */}
            <path d="M268 190 L268 242 L304 242 L304 190" fill="#ffffff" stroke="#475569" strokeWidth="1.3" />
            <rect x="269" y="214" width="34" height="27" fill="#fef3c7" />
            <line x1="296" y1="200" x2="304" y2="200" stroke="#64748b" strokeWidth="0.9" />
            <line x1="293" y1="214" x2="304" y2="214" stroke="#b45309" strokeWidth="1.1" />
            <text x="286" y="210" textAnchor="middle" fontSize="5.9" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
              250 ml
            </text>
            <text x="286" y="226" textAnchor="middle" fontSize="5.8" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
              37.5 g
            </text>
            <text x="286" y="236" textAnchor="middle" fontSize="5.6" fill="#78350f" fontFamily="DM Sans, sans-serif">
              15% w/v
            </text>

            {/* 0.1 g balance & ruler */}
            <rect x="319" y="189" width="54" height="4" rx="1" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
            <rect x="312" y="193" width="68" height="30" rx="4" fill="#ffffff" stroke="#334155" strokeWidth="1.3" />
            <rect x="320" y="198" width="52" height="15" rx="2" fill="#dcfce7" stroke="#86efac" strokeWidth="1" />
            <text x="346" y="209" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="#166534" fontFamily="IBM Plex Mono, monospace">
              0.0 g
            </text>
            <rect x="312" y="229" width="68" height="13" rx="1.5" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.1" />
            <text x="346" y="238" textAnchor="middle" fontSize="6.4" fontWeight="600" fill="#334155" fontFamily="DM Sans, sans-serif">
              Ruler (mm)
            </text>
            <text x="325" y="257" textAnchor="middle" fontSize="6.6" fontWeight="600" fill="#334155" fontFamily="DM Sans, sans-serif">
              ((Final−Init)/Init)×100
            </text>
          </g>

          <text x="200" y="282" textAnchor="middle" fontSize="8.3" fill="#475569" fontFamily="DM Sans, sans-serif">
            4 × ~8 cm Ø (≥5 cm H) Jars · 37.5 g Salt → 250 ml (15% w/v) · 20 ml 50% Sugar
          </text>
        </DiagramFrame>
      );

    case 'dna-double-helix': {
      const rungs = computeDnaHelixRungDiagramPoints();
      const { stand, helix, legendX } = DNA_HELIX_DIAGRAM_COORDS;
      const totalRungs = rungs.length;

      interface WireSegment {
        readonly key: string;
        readonly xA: number;
        readonly yA: number;
        readonly xB: number;
        readonly yB: number;
        readonly midX: number;
        readonly midY: number;
        readonly isFront: boolean;
        readonly strand: 1 | 2;
      }

      const backSegments: WireSegment[] = [];
      const frontSegments: WireSegment[] = [];
      const backPhosphates: Array<{ key: string; x: number; y: number }> = [];
      const frontPhosphates: Array<{ key: string; x: number; y: number }> = [];

      for (let i = 0; i < totalRungs - 1; i += 1) {
        const a = rungs[i];
        const b = rungs[i + 1];
        const tMid = (totalRungs - 1 - (i + 0.5)) / (totalRungs - 1);
        const thetaMid = 2 * Math.PI * tMid;
        const x1Mid = helix.centerX + helix.halfWidthPx * Math.cos(thetaMid);
        const x2Mid = helix.centerX - helix.halfWidthPx * Math.cos(thetaMid);
        const yMid = (a.y + b.y) / 2;
        const depth1Mid = Math.sin(thetaMid);
        const depth2Mid = -depth1Mid;

        const seg1: WireSegment = {
          key: `s1-${i}`,
          xA: a.x1,
          yA: a.y,
          xB: b.x1,
          yB: b.y,
          midX: x1Mid,
          midY: yMid,
          isFront: depth1Mid <= 0,
          strand: 1,
        };
        const seg2: WireSegment = {
          key: `s2-${i}`,
          xA: a.x2,
          yA: a.y,
          xB: b.x2,
          yB: b.y,
          midX: x2Mid,
          midY: yMid,
          isFront: depth2Mid <= 0,
          strand: 2,
        };

        if (seg1.isFront) {
          frontSegments.push(seg1);
          frontPhosphates.push({ key: `p1-${i}`, x: x1Mid, y: yMid });
        } else {
          backSegments.push(seg1);
          backPhosphates.push({ key: `p1-${i}`, x: x1Mid, y: yMid });
        }

        if (seg2.isFront) {
          frontSegments.push(seg2);
          frontPhosphates.push({ key: `p2-${i}`, x: x2Mid, y: yMid });
        } else {
          backSegments.push(seg2);
          backPhosphates.push({ key: `p2-${i}`, x: x2Mid, y: yMid });
        }
      }

      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="DNA Double Helix & External L-Frame Stand"
          subtitle="10 Base Pairs · 20 Nucleotides · 8.5 cm Rail Span · 360° Twist"
        >
          {/* Baseplate (22×22 cm double corrugated cardboard), vertical dowel socket, non-colliding ±Y 8×6 cm & compact +X 8×2.2 cm gussets */}
          <g data-stand="l-frame">
            <rect
              x={stand.baseX}
              y={stand.baseY}
              width={stand.baseWidth}
              height={stand.baseHeight}
              rx="2"
              fill="#cbd5e1"
              stroke="#475569"
              strokeWidth="1.2"
            />
            <rect
              x={stand.postX - 2}
              y={stand.baseY - 1}
              width={stand.postWidth + 4}
              height="6"
              rx="1"
              fill="#475569"
            />
            <rect
              x={stand.postX}
              y={stand.postY}
              width={stand.postWidth}
              height={stand.postHeight}
              rx="1.5"
              fill="#b45309"
            />
            {/* Two 8×6 cm front/back (±Y) gussets perpendicular to the top arm (side edge profile on post) */}
            <rect
              data-gusset="cardboard-8x6-perp"
              x={stand.perpGussetEdgeX}
              y={stand.perpGussetEdgeY}
              width={stand.perpGussetEdgeWidth}
              height={stand.perpGussetEdgeHeight}
              rx="1"
              fill="#e2e8f0"
              stroke="#334155"
              strokeWidth="0.9"
            />
            {/* Compact 8×2.2 cm in-plane (+X) compression gusset stopping 0.55 cm (4.25 px) clear of bottom spreader */}
            <polygon
              data-gusset="cardboard-inplane-8x2.2"
              points={stand.inPlaneGussetPoints}
              fill="#e2e8f0"
              stroke="#64748b"
              strokeWidth="1"
            />
            <rect
              x={stand.armX}
              y={stand.armY}
              width={stand.armWidth}
              height={stand.armHeight}
              rx="1.5"
              fill="#b45309"
            />
            {/* Sealed household ballast pouches (250-300 g total) taped flat on off-center baseplate quadrants clear of spreader */}
            <g data-ballast="250-300g">
              <rect
                x="45"
                y={stand.baseY - 6}
                width="15"
                height="6"
                rx="1.5"
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth="0.9"
              />
              <rect
                x="184"
                y={stand.baseY - 6}
                width="18"
                height="6"
                rx="1.5"
                fill="#94a3b8"
                stroke="#334155"
                strokeWidth="0.9"
              />
            </g>
            {/* Notched & wire-lashed 90° L-joint */}
            <g data-l-joint="notched-wire-lashed">
              <rect
                x={stand.postX - 1}
                y={stand.armY - 1}
                width={stand.postWidth + 3}
                height={stand.armHeight + 3}
                fill="none"
                stroke="#1e293b"
                strokeWidth="1"
                strokeDasharray="2 1"
              />
              <line
                x1={stand.postX}
                y1={stand.armY}
                x2={stand.postX + stand.postWidth}
                y2={stand.armY + stand.armHeight + 1}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
              <line
                x1={stand.postX + stand.postWidth}
                y1={stand.armY}
                x2={stand.postX}
                y2={stand.armY + stand.armHeight + 1}
                stroke="#0f172a"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* Top U-saddle locking spreader bar & bottom spreader bar (8.5 cm separation) */}
          <g data-top-spreader="locked-u-saddle">
            <rect
              x={stand.topSpreaderX - 2}
              y={stand.topSpreaderY - 1}
              width={stand.topSpreaderWidth + 4}
              height={stand.topSpreaderHeight + 2}
              rx="1.5"
              fill="none"
              stroke="#334155"
              strokeWidth="1.1"
            />
            <rect
              x={stand.topSpreaderX}
              y={stand.topSpreaderY}
              width={stand.topSpreaderWidth}
              height={stand.topSpreaderHeight}
              rx="1"
              fill="#fef3c7"
              stroke="#78350f"
              strokeWidth="0.9"
            />
            <circle cx={stand.leftAnchorX} cy={stand.topSpreaderY + 3} r="2" fill="#0f172a" />
            <circle cx={stand.rightAnchorX} cy={stand.topSpreaderY + 3} r="2" fill="#0f172a" />
          </g>

          <g data-bottom-spreader="base-anchored">
            <rect
              x={stand.bottomSpreaderX}
              y={stand.bottomSpreaderY}
              width={stand.bottomSpreaderWidth}
              height={stand.bottomSpreaderHeight}
              rx="1"
              fill="#fef3c7"
              stroke="#78350f"
              strokeWidth="0.9"
            />
            <circle cx={stand.leftAnchorX} cy={stand.bottomSpreaderY + 3.5} r="2" fill="#0f172a" />
            <circle cx={stand.rightAnchorX} cy={stand.bottomSpreaderY + 3.5} r="2" fill="#0f172a" />
          </g>

          {/* Top & bottom straight wire risers connecting directly into separated 8.5 cm anchors */}
          <line
            x1={stand.leftAnchorX}
            y1={helix.topSpreaderAnchorY}
            x2={rungs[0].x2}
            y2={rungs[0].y}
            stroke="#334155"
            strokeWidth="2.2"
          />
          <line
            x1={stand.rightAnchorX}
            y1={helix.topSpreaderAnchorY}
            x2={rungs[0].x1}
            y2={rungs[0].y}
            stroke="#0f172a"
            strokeWidth="2.2"
          />
          {/* Explicit 8.5 cm rail separation span indicator between top risers */}
          <g data-rail-span="8.5cm">
            <line x1={stand.leftAnchorX + 3} y1="92" x2={stand.rightAnchorX - 3} y2="92" stroke="#0284c7" strokeWidth="0.8" />
            <line x1={stand.leftAnchorX + 3} y1="89.5" x2={stand.leftAnchorX + 3} y2="94.5" stroke="#0284c7" strokeWidth="0.8" />
            <line x1={stand.rightAnchorX - 3} y1="89.5" x2={stand.rightAnchorX - 3} y2="94.5" stroke="#0284c7" strokeWidth="0.8" />
            <rect x="119" y="87.5" width="33" height="8" rx="1.5" fill="#f8fafc" />
            <text x={helix.centerX} y="93.8" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
              8.5 cm
            </text>
          </g>
          <line
            x1={rungs[totalRungs - 1].x2}
            y1={rungs[totalRungs - 1].y}
            x2={stand.leftAnchorX}
            y2={helix.bottomSpreaderAnchorY}
            stroke="#334155"
            strokeWidth="2.2"
          />
          <line
            x1={rungs[totalRungs - 1].x1}
            y1={rungs[totalRungs - 1].y}
            x2={stand.rightAnchorX}
            y2={helix.bottomSpreaderAnchorY}
            stroke="#0f172a"
            strokeWidth="2.2"
          />

          {/* 1. Back backbone wire segments (depth > 0) */}
          {backSegments.map((seg) => (
            <path
              key={seg.key}
              data-strand-segment="back"
              d={`M ${seg.xA.toFixed(1)} ${seg.yA} Q ${seg.midX.toFixed(1)} ${seg.midY.toFixed(1)} ${seg.xB.toFixed(1)} ${seg.yB}`}
              fill="none"
              stroke="#64748b"
              strokeWidth="2.0"
              strokeLinecap="round"
            />
          ))}
          {backPhosphates.map((bead) => (
            <circle
              key={bead.key}
              data-bead-phosphate="internal"
              cx={bead.x.toFixed(1)}
              cy={bead.y.toFixed(1)}
              r="2.2"
              fill="#fb923c"
              stroke="#9a3412"
              strokeWidth="0.7"
            />
          ))}

          {/* 2. Ten complementary base-pair rungs with unequal 5.5 cm purine / 4.0 cm pyrimidine halves & H-bond dots */}
          {rungs.map((r) => {
            const spec1 = DNA_BASE_SPECS[r.base1];
            const spec2 = DNA_BASE_SPECS[r.base2];
            const sleeveHalfW = 5.5;
            const dotOffsets = r.hydrogenBonds === 2 ? [-2.1, 2.1] : [-2.8, 0, 2.8];
            return (
              <g
                key={r.rungNumber}
                data-rung={r.rungNumber}
                data-pair={`${r.base1}-${r.base2}`}
                data-hbonds={r.hydrogenBonds}
              >
                <line
                  x1={r.x1.toFixed(1)}
                  y1={r.y}
                  x2={r.xSeam.toFixed(1)}
                  y2={r.y}
                  stroke={spec1.fillHex}
                  strokeWidth="3.8"
                />
                <line
                  x1={r.xSeam.toFixed(1)}
                  y1={r.y}
                  x2={r.x2.toFixed(1)}
                  y2={r.y}
                  stroke={spec2.fillHex}
                  strokeWidth="3.8"
                />
                {Math.abs(r.x1 - r.x2) > 10 ? (
                  <>
                    <rect
                      x={(r.xSeam - sleeveHalfW).toFixed(1)}
                      y={r.y - 2.8}
                      width={sleeveHalfW * 2}
                      height="5.6"
                      rx="1"
                      fill="#fef3c7"
                      stroke="#92400e"
                      strokeWidth="0.6"
                    />
                    {dotOffsets.map((dx, dotIdx) => (
                      <circle
                        key={dotIdx}
                        cx={(r.xSeam + dx).toFixed(1)}
                        cy={r.y}
                        r="0.85"
                        fill="#0f172a"
                      />
                    ))}
                  </>
                ) : null}
              </g>
            );
          })}

          {/* 3. Front backbone wire segments (depth <= 0) with crossing halo for over/under 3D depth */}
          {frontSegments.map((seg) => (
            <g key={seg.key} data-strand-segment="front">
              <path
                d={`M ${seg.xA.toFixed(1)} ${seg.yA} Q ${seg.midX.toFixed(1)} ${seg.midY.toFixed(1)} ${seg.xB.toFixed(1)} ${seg.yB}`}
                fill="none"
                stroke="#f8fafc"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <path
                d={`M ${seg.xA.toFixed(1)} ${seg.yA} Q ${seg.midX.toFixed(1)} ${seg.midY.toFixed(1)} ${seg.xB.toFixed(1)} ${seg.yB}`}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          ))}
          {frontPhosphates.map((bead) => (
            <circle
              key={bead.key}
              data-bead-phosphate="internal"
              cx={bead.x.toFixed(1)}
              cy={bead.y.toFixed(1)}
              r="2.2"
              fill="#f97316"
              stroke="#9a3412"
              strokeWidth="0.7"
            />
          ))}

          {/* 4. Twenty White deoxyribose sugar beads (1 at each base rung junction) + 2 terminal 5' Orange phosphate beads */}
          {rungs.map((r) => (
            <g key={`sugars-${r.rungNumber}`}>
              <circle
                data-bead-sugar="strand-1"
                cx={r.x1.toFixed(1)}
                cy={r.y}
                r="2.6"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="1"
              />
              <circle
                data-bead-sugar="strand-2"
                cx={r.x2.toFixed(1)}
                cy={r.y}
                r="2.6"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="1"
              />
            </g>
          ))}
          {/* Terminal 5' Orange phosphates: Strand 1 top (above Rung 1) and Strand 2 bottom (below Rung 10) */}
          <circle
            data-bead-phosphate="terminal-5prime-s1"
            cx={stand.rightAnchorX}
            cy={rungs[0].y - 7}
            r="2.2"
            fill="#f97316"
            stroke="#9a3412"
            strokeWidth="0.8"
          />
          <circle
            data-bead-phosphate="terminal-5prime-s2"
            cx={stand.leftAnchorX}
            cy={rungs[totalRungs - 1].y + 7}
            r="2.2"
            fill="#f97316"
            stroke="#9a3412"
            strokeWidth="0.8"
          />

          {/* Strand-specific 5' / 3' polarity callouts with non-overlapping leader pointers */}
          <g data-polarity="antiparallel-flags" fontFamily="IBM Plex Mono, monospace" fontSize="6.7" fontWeight="600">
            <line x1={stand.rightAnchorX + 3} y1={rungs[0].y - 7} x2={stand.rightAnchorX + 10} y2={rungs[0].y - 7} stroke="#0f172a" strokeWidth="0.9" />
            <text x={stand.rightAnchorX + 12} y={rungs[0].y - 4.7} fill="#0f172a">
              5′ S1
            </text>
            <line x1={stand.rightAnchorX + 3} y1={rungs[totalRungs - 1].y} x2={stand.rightAnchorX + 10} y2={rungs[totalRungs - 1].y} stroke="#0f172a" strokeWidth="0.9" />
            <text x={stand.rightAnchorX + 12} y={rungs[totalRungs - 1].y + 2.3} fill="#0f172a">
              3′ S1
            </text>
            <line x1={stand.leftAnchorX - 3} y1={rungs[0].y} x2={stand.leftAnchorX - 7.5} y2={rungs[0].y} stroke="#334155" strokeWidth="0.9" />
            <text x={stand.leftAnchorX - 9.5} y={rungs[0].y + 2.3} textAnchor="end" fill="#334155">
              3′ S2
            </text>
            <line x1={stand.leftAnchorX + 3} y1={rungs[totalRungs - 1].y + 7} x2={stand.leftAnchorX + 9} y2={rungs[totalRungs - 1].y + 7} stroke="#334155" strokeWidth="0.9" />
            <text x={stand.leftAnchorX + 11} y={rungs[totalRungs - 1].y + 9.3} textAnchor="start" fill="#334155">
              5′ S2
            </text>
          </g>

          {/* Stand & helix dimension callouts */}
          <g fontFamily="DM Sans, sans-serif" fontSize="7.5" fill="#475569">
            <line x1="32" y1={stand.postY} x2="32" y2={stand.baseY} stroke="#64748b" strokeWidth="0.8" />
            <line x1="29" y1={stand.postY} x2="35" y2={stand.postY} stroke="#64748b" strokeWidth="0.8" />
            <line x1="29" y1={stand.baseY} x2="35" y2={stand.baseY} stroke="#64748b" strokeWidth="0.8" />
            <text x="28" y="168" textAnchor="end" fontWeight="600" fill="#78350f">
              46 cm
            </text>
            <text x="130" y="70.5" textAnchor="middle" fontSize="5.9" fontWeight="600" fill="#78350f">
              16 cm Arm · Open-Front U-Saddle Lock (0°/360°)
            </text>
            <text x="63" y="88" textAnchor="end" fontSize="5.5" fill="#1e293b">
              Notched +
            </text>
            <text x="63" y="94.5" textAnchor="end" fontSize="5.5" fill="#1e293b">
              Lashed 90°
            </text>
            <text x="75" y="211" fontSize="6.0" fontWeight="600" fill="#334155">
              8×6 ±Y
            </text>
            <text x="75" y="219" fontSize="5.9" fill="#475569">
              8×2.2 +X
            </text>
            <text x="193" y="247" textAnchor="middle" fontSize="5.9" fontWeight="600" fill="#334155">
              Ballast
            </text>
            <text x="129" y="275" textAnchor="middle" fontSize="7.2" fontWeight="600" fill="#334155">
              22×22 cm Base + 250–300 g Ballast
            </text>
          </g>

          {/* Right Legend, Bottom-Up Helix Geometry & Coupler Cutaway Box */}
          <g data-legend="dna-key">
            <rect
              x={legendX}
              y="68"
              width="162"
              height="200"
              rx="6"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
            <text x={legendX + 9} y="82" fontSize="8.0" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
              Base-Pair Key (9.5 cm Width)
            </text>
            {/* A=T row */}
            <rect x={legendX + 9} y="89" width="15" height="4" fill={DNA_BASE_SPECS.A.fillHex} rx="1" />
            <rect x={legendX + 25} y="89" width="11" height="4" fill={DNA_BASE_SPECS.T.fillHex} rx="1" />
            <text x={legendX + 41} y="93" fontSize="7.0" fill="#1e293b" fontFamily="DM Sans, sans-serif">
              A (5.5) = T (4.0) · 2 H-bonds
            </text>
            {/* G≡C row */}
            <rect x={legendX + 9} y="102" width="15" height="4" fill={DNA_BASE_SPECS.G.fillHex} rx="1" />
            <rect x={legendX + 25} y="102" width="11" height="4" fill={DNA_BASE_SPECS.C.fillHex} rx="1" />
            <text x={legendX + 41} y="106" fontSize="7.0" fill="#1e293b" fontFamily="DM Sans, sans-serif">
              G (5.5) ≡ C (4.0) · 3 H-bonds
            </text>
            {/* Sleeve dot symbol */}
            <rect x={legendX + 9} y="113" width="14" height="6" rx="1" fill="#fef3c7" stroke="#92400e" strokeWidth="0.6" />
            <circle cx={legendX + 13} cy="116" r="0.85" fill="#0f172a" />
            <circle cx={legendX + 16} cy="116" r="0.85" fill="#0f172a" />
            <circle cx={legendX + 19} cy="116" r="0.85" fill="#0f172a" />
            <text x={legendX + 28} y="118.5" fontSize="6.9" fill="#475569" fontFamily="DM Sans, sans-serif">
              Tape sleeve + 2 or 3 dots
            </text>

            <line x1={legendX + 9} y1="126" x2={legendX + 153} y2="126" stroke="#e2e8f0" strokeWidth="1" />
            <text x={legendX + 9} y="138" fontSize="8.0" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
              Backbone Beads (40 Total)
            </text>
            <circle cx={legendX + 13} cy="148" r="2.8" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
            <text x={legendX + 21} y="150.5" fontSize="6.9" fill="#1e293b" fontFamily="DM Sans, sans-serif">
              White Sugar (20 · at rungs / 3′)
            </text>
            <circle cx={legendX + 13} cy="161" r="2.6" fill="#f97316" stroke="#9a3412" strokeWidth="0.8" />
            <text x={legendX + 21} y="163.5" fontSize="6.9" fill="#1e293b" fontFamily="DM Sans, sans-serif">
              Orange Phosphate (20 · gaps + 5′)
            </text>

            <line x1={legendX + 9} y1="171" x2={legendX + 153} y2="171" stroke="#e2e8f0" strokeWidth="1" />
            <text x={legendX + 9} y="183" fontSize="7.9" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
              Bottom-Up Helix Geometry
            </text>
            <text x={legendX + 9} y="194" fontSize="6.6" fill="#334155" fontFamily="IBM Plex Mono, monospace">
              9×3.4=30.6 cm · {DNA_HELIX_SPEC.wire.perStepArcCm} cm arc/gap
            </text>
            <text x={legendX + 9} y="205" fontSize="6.6" fill="#334155" fontFamily="IBM Plex Mono, monospace">
              40°/step=360° (8.5 cm rails)
            </text>
            <text x={legendX + 9} y="216" fontSize="6.6" fill="#334155" fontFamily="IBM Plex Mono, monospace">
              Arc={DNA_HELIX_SPEC.wire.helicalArcLengthCm} cm · Rail=65 cm
            </text>

            <line x1={legendX + 9} y1="223" x2={legendX + 153} y2="223" stroke="#e2e8f0" strokeWidth="1" />
            <g data-coupler="paper-shimmed-toothpick">
              <text x={legendX + 9} y="234" fontSize="7.8" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
                Coupler (Bore-Fitted Shim)
              </text>
              {/* Cutaway straw joint: left & right straws, paper shim collar, central toothpick core, outer tape band */}
              <rect x={legendX + 9} y="241" width="23" height="8" rx="1" fill="#bae6fd" stroke="#0284c7" strokeWidth="0.7" />
              <rect x={legendX + 33} y="241" width="23" height="8" rx="1" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.7" />
              <rect x={legendX + 17} y="242.4" width="31" height="5.2" rx="0.8" fill="#cbd5e1" stroke="#475569" strokeWidth="0.6" />
              <rect x={legendX + 14} y="244.1" width="37" height="1.8" rx="0.6" fill="#b45309" />
              <rect x={legendX + 26} y="240" width="13" height="10" rx="0.8" fill="#fef3c7" fillOpacity="0.85" stroke="#92400e" strokeWidth="0.7" />
              <text x={legendX + 61} y="244" fontSize="6.4" fontWeight="600" fill="#1e293b" fontFamily="DM Sans, sans-serif">
                3.0 cm toothpick +
              </text>
              <text x={legendX + 61} y="252" fontSize="6.4" fill="#334155" fontFamily="DM Sans, sans-serif">
                rolled paper shim
              </text>
              <text x={legendX + 9} y="262" fontSize="6.2" fill="#475569" fontFamily="DM Sans, sans-serif">
                1.5 cm/side · wood-anchored strip · 1.2 cm tape
              </text>
            </g>
          </g>

          <text x="309" y="277" textAnchor="middle" fontSize="6.8" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            5′→3′ S1: A-T-G-C-A-C-G-T-C-A
          </text>
          <text x="200" y="291" textAnchor="middle" fontSize="6.9" fill="#475569">
            Twin-Tower Jig (Removed) · Spacer-Bridge 8.5 cm Rails · Open-Front U-Saddle · 40 Beads
          </text>
        </DiagramFrame>
      );
    }

    case 'pythagoras-tiles':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="3–4–5 Pythagoras Area-Tile Proof"
          subtitle="a² + b² = c² (16 + 9 = 25 Square Units)"
        >
          {/* Exact 3-4-5 right triangle scaled by 16px/unit: 48 x 64 x 80 */}
          <polygon points="148,134 148,198 196,198" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
          {/* Exact 64 x 64 square on leg a = 4 units */}
          <rect x="84" y="134" width="64" height="64" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          {/* Exact 48 x 48 square on leg b = 3 units */}
          <rect x="148" y="198" width="48" height="48" fill="#bbf7d0" stroke="#059669" strokeWidth="1.5" />
          {/* Exact 80 x 80 rotated square on hypotenuse c = 5 units */}
          <polygon points="148,134 196,198 260,150 212,86" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" opacity="0.92" />
          <text x="116" y="170" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369a1" fontFamily="IBM Plex Mono, monospace">
            4²=16
          </text>
          <text x="172" y="226" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857" fontFamily="IBM Plex Mono, monospace">
            3²=9
          </text>
          <text x="204" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400e" fontFamily="IBM Plex Mono, monospace">
            5²=25
          </text>
        </DiagramFrame>
      );

    case 'galton-binomial-board': {
      // 30 × 42 cm × 5 mm foam-board base, funnel, 7 mm notched side guiding rails (1.2 cm × 7 mm stop notches),
      // 7 staggered peg rows (28 pegs), 8 bins / 7 dividers, continuous 4 mm rigid lower stiffening strip,
      // flush bottom-edge reset gate, and ≥ 19 mm jaw-opening / ≥ 15 mm throat-depth bottom-edge binder clips
      const binHeights = [5, 14, 34, 54, 54, 34, 14, 5];
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="Pascal’s Triangle Galton Board (n = 7)"
          subtitle="7 Peg Rows (28 Pegs) → 8 Binomial Bins C(7, k)"
        >
          {/* 30 × 42 cm × 5 mm Rigid Foam-Board Base (clear below subtitle, bottom edge flush at y = 254) */}
          <rect
            x="78"
            y="67"
            width="244"
            height="187"
            rx="3"
            fill="#f8fafc"
            stroke="#94a3b8"
            strokeWidth="1.5"
            data-board-base="foam-30x42"
          />
          <text x="327" y="79" textAnchor="start" fontSize="7.1" fontWeight="600" fill="#64748b" fontFamily="DM Sans, sans-serif">
            30 × 42 cm
          </text>
          <text x="327" y="88" textAnchor="start" fontSize="7.1" fontWeight="600" fill="#64748b" fontFamily="DM Sans, sans-serif">
            × 5 mm Base
          </text>

          {/* Top Bead-Entry Funnel above Row 1 Peg 1 */}
          <g aria-label="Top bead entry funnel" data-funnel="entry-funnel">
            <line x1="156" y1="76" x2="192" y2="96" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="244" y1="76" x2="208" y2="96" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="200" cy="81" r="2.6" fill="#0284c7" />
            <text x="148" y="86" textAnchor="end" fontSize="8.2" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              Entry Funnel
            </text>
          </g>

          {/* Left & Right 7 mm Side Guiding Rails with 1.2 cm × 7 mm Bottom Stop Notches */}
          <g aria-label="7 mm side guiding rails with stop notches" data-rails="guiding-rails">
            <polyline
              points="184,98 104,175 104,243"
              fill="none"
              stroke="#475569"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="216,98 296,175 296,243"
              fill="none"
              stroke="#475569"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g data-stop-notches="side-rail-notches">
              <path d="M 104 243 L 98 243 L 98 254" fill="none" stroke="#475569" strokeWidth="2" />
              <path d="M 296 243 L 302 243 L 302 254" fill="none" stroke="#475569" strokeWidth="2" />
            </g>
            <text x="72" y="138" textAnchor="end" fontSize="7.7" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              7 mm Side
            </text>
            <text x="72" y="148" textAnchor="end" fontSize="7.7" fontWeight="600" fill="#475569" fontFamily="DM Sans, sans-serif">
              Guide Rails
            </text>
            <text x="72" y="158" textAnchor="end" fontSize="6.9" fill="#64748b" fontFamily="DM Sans, sans-serif">
              (1.2 cm×7 mm)
            </text>
          </g>

          {/* 7 Staggered Rows (28 Blunt Wooden Pegs, 6.0–6.5 mm height) */}
          {[0, 1, 2, 3, 4, 5, 6].map((row) =>
            Array.from({ length: row + 1 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={200 + (col - row / 2) * 24}
                cy={104 + row * 11.2}
                r="2.8"
                fill="#0f172a"
              />
            )),
          )}

          {/* 8 Collection Bins & 7 Vertical Cardboard Dividers (stopping cleanly above flush gate) */}
          <g aria-label="8 collection bins and 7 dividers" data-bins="collector-bins">
            {binHeights.map((h, idx) => (
              <rect
                key={idx}
                x={108 + idx * 24}
                y={243 - h}
                width="16"
                height={h}
                rx="1.5"
                fill="#0284c7"
                opacity="0.88"
              />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <line
                key={`div-${idx}`}
                x1={128 + idx * 24}
                y1="183"
                x2={128 + idx * 24}
                y2="243"
                stroke="#475569"
                strokeWidth="1.6"
              />
            ))}
            <text x="328" y="204" textAnchor="start" fontSize="8" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              8 Bins &amp;
            </text>
            <text x="328" y="214" textAnchor="start" fontSize="8" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
              7 Dividers
            </text>
          </g>

          {/* Flush Bottom Reset Gate + Continuous 4 mm Rigid Stiffening Strip + ≥ 19 mm Jaw Bottom-Edge Clips */}
          <g aria-label="Flush bottom reset gate with 4 mm rigid stiffening strip and bottom-edge binder clips" data-reset-gate="bottom">
            <rect x="99" y="243" width="202" height="11" rx="1" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
            <rect
              x="91"
              y="247"
              width="218"
              height="7"
              rx="1"
              fill="#cbd5e1"
              fillOpacity="0.85"
              stroke="#334155"
              strokeWidth="1.2"
              strokeDasharray="3 2"
              data-stiffener="bottom-strip"
            />
            <g data-clips="bottom-edge-clips">
              {/* Left binder clip (≥ 19 mm jaw, ≥ 15 mm throat) clamped upward over ~16.2 mm bottom shoulder */}
              <rect x="94" y="245" width="11" height="11" rx="1.5" fill="#334155" />
              <path d="M 97 256 L 96 262 L 103 262 L 102 256" fill="none" stroke="#475569" strokeWidth="1.2" />
              {/* Right binder clip (≥ 19 mm jaw, ≥ 15 mm throat) clamped upward over ~16.2 mm bottom shoulder */}
              <rect x="295" y="245" width="11" height="11" rx="1.5" fill="#334155" />
              <path d="M 298 256 L 297 262 L 304 262 L 303 256" fill="none" stroke="#475569" strokeWidth="1.2" />
            </g>
            <text x="86" y="261" textAnchor="end" fontSize="7.3" fontWeight="600" fill="#334155" fontFamily="DM Sans, sans-serif">
              Bottom-Edge Clip
            </text>
            <text x="314" y="261" textAnchor="start" fontSize="7.3" fontWeight="600" fill="#334155" fontFamily="DM Sans, sans-serif">
              Bottom-Edge Clip
            </text>
            <text x="200" y="273" textAnchor="middle" fontSize="8" fontWeight="600" fill="#92400e" fontFamily="DM Sans, sans-serif">
              Flush Bottom Gate + 4 mm Stiffening Strip (~16.2 mm Stack)
            </text>
          </g>

          <text x="200" y="287" textAnchor="middle" fontSize="8.1" fill="#475569" fontFamily="DM Sans, sans-serif">
            5 mm Base · 7 mm Notched Rails · ≥ 19 mm Jaw / ≥ 15 mm Throat Clips
          </text>
        </DiagramFrame>
      );
    }

    case 'conic-sections':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="3D Conic Sections Cross-Sections"
          subtitle="Closed (Circle, Ellipse) vs Open Curves (Parabola, Hyperbola)"
        >
          {/* 1. Circle: horizontal cut perpendicular to axis */}
          <g>
            <polygon points="74,98 44,218 104,218" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            <ellipse cx="74" cy="162" rx="16" ry="5" fill="#0284c7" fillOpacity="0.28" stroke="#0284c7" strokeWidth="2.2" />
            <text x="74" y="238" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
              Circle
            </text>
            <text x="74" y="252" textAnchor="middle" fontSize="8.5" fill="#475569">
              β = 90°
            </text>
          </g>
          {/* 2. Ellipse: tilted closed cut across both slant sides */}
          <g>
            <polygon points="158,98 128,218 188,218" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            <g transform="translate(158, 164) rotate(-22)">
              <ellipse cx="0" cy="0" rx="19" ry="7" fill="#059669" fillOpacity="0.28" stroke="#059669" strokeWidth="2.2" />
            </g>
            <text x="158" y="238" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
              Ellipse
            </text>
            <text x="158" y="252" textAnchor="middle" fontSize="8.5" fill="#475569">
              α &lt; β &lt; 90°
            </text>
          </g>
          {/* 3. Parabola: open arc parallel to opposite slant generator hitting base */}
          <g>
            <polygon points="242,98 212,218 272,218" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            <path
              d="M225,218 Q230,146 258,160 Q256,190 254,218"
              fill="#d97706"
              fillOpacity="0.25"
              stroke="#d97706"
              strokeWidth="2.2"
            />
            <text x="242" y="238" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
              Parabola
            </text>
            <text x="242" y="252" textAnchor="middle" fontSize="8.5" fill="#475569">
              β = α
            </text>
          </g>
          {/* 4. Hyperbola: steep vertical cut intersecting base (single-cone branch) */}
          <g>
            <polygon points="326,98 296,218 356,218" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.5" />
            <path
              d="M313,218 Q326,140 339,218"
              fill="#dc2626"
              fillOpacity="0.25"
              stroke="#dc2626"
              strokeWidth="2.2"
            />
            <text x="326" y="238" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
              Hyperbola
            </text>
            <text x="326" y="252" textAnchor="middle" fontSize="8.5" fill="#475569">
              β = 0° (1 branch)
            </text>
          </g>
          <text x="200" y="276" textAnchor="middle" fontSize="9.2" fill="#475569">
            Hand-Cut Solid Foam/Clay Cones · Single-Cone Hyperbola Nappe
          </text>
        </DiagramFrame>
      );

    case 'seasons-tilt-globe':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="23.5° Axial Tilt & Earth Seasons Model"
          subtitle="Solstices & Equinoxes Around Central 3V LED Sun"
        >
          <ellipse cx="200" cy="172" rx="136" ry="62" fill="none" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="1.5" />
          <circle cx="200" cy="172" r="22" fill="#f59e0b" />
          <g transform="translate(80, 172)">
            <circle cx="0" cy="0" r="18" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
            <line x1="-10" y1="24" x2="10" y2="-24" stroke="#0f172a" strokeWidth="2" />
          </g>
          <g transform="translate(320, 172)">
            <circle cx="0" cy="0" r="18" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
            <line x1="-10" y1="24" x2="10" y2="-24" stroke="#0f172a" strokeWidth="2" />
          </g>
          <text x="80" y="216" textAnchor="middle" fontSize="10" fill="#0f172a">
            June Solstice
          </text>
          <text x="320" y="216" textAnchor="middle" fontSize="10" fill="#0f172a">
            Dec Solstice
          </text>
          <text x="200" y="264" textAnchor="middle" fontSize="10" fill="#475569">
            Parallel 23.5° Tilt Drives Seasonal Sunlight Angle
          </text>
        </DiagramFrame>
      );

    case 'aqi-particulate-chart':
      return (
        <DiagramFrame
          ariaLabel={ariaLabel}
          title="AQI Bands & Particulate Diameter Ratio"
          subtitle="NAQI Tiers · Proportional PM10 (10 µm) & PM2.5 (2.5 µm) vs Hair"
        >
          {[
            { label: 'Good', color: '#16a34a', x: 44 },
            { label: 'Satisfactory', color: '#84cc16', x: 100 },
            { label: 'Moderate', color: '#eab308', x: 156 },
            { label: 'Poor', color: '#f97316', x: 212 },
            { label: 'Very Poor', color: '#dc2626', x: 268 },
            { label: 'Severe', color: '#991b1b', x: 324 },
          ].map((band) => (
            <g key={band.label}>
              <rect x={band.x} y="92" width="46" height="34" rx="4" fill={band.color} />
              <text x={band.x + 23} y="142" textAnchor="middle" fontSize="9" fill="#334155">
                {band.label}
              </text>
            </g>
          ))}
          {/* Proportional diameters scaled to Hair (70 µm = r 28px -> PM10 = r 4px, PM2.5 = r 1.5px) */}
          <circle cx="116" cy="204" r="28" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <circle cx="222" cy="204" r="4" fill="#64748b" stroke="#334155" />
          <circle cx="304" cy="204" r="10" fill="none" stroke="#94a3b8" strokeDasharray="2 2" />
          <circle cx="304" cy="204" r="1.5" fill="#0f172a" />
          <text x="116" y="248" textAnchor="middle" fontSize="9" fill="#334155">
            Hair (70 µm)
          </text>
          <text x="222" y="248" textAnchor="middle" fontSize="9" fill="#334155">
            PM10 (10 µm)
          </text>
          <text x="304" y="248" textAnchor="middle" fontSize="9" fill="#334155">
            PM2.5 (2.5 µm)
          </text>
          <text x="200" y="274" textAnchor="middle" fontSize="9" fill="#55657a">
            PM10 ≈ 1/7 &amp; PM2.5 ≈ 1/28 Hair Width · Sticky Cards Audit Coarse Dust
          </text>
        </DiagramFrame>
      );
  }
}
