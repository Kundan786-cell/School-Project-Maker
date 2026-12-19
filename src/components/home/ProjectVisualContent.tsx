import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { ProjectVisualKey } from '../../types/project';
import {
  DEFAULT_CHEMISTRY_ALT,
  DEFAULT_WATERSHED_ALT,
  isExpandedDiagramKey,
  resolveVisualAlt,
} from '../../utils/projectDetail';
import { ExpandedProjectDiagram } from './ExpandedProjectDiagrams';

export function ChemistryDiagram({ ariaLabel }: { ariaLabel: string }) {
  const tubes = [
    { label: '~pH 2', substance: 'Lemon', color: '#dc2626', x: 56 },
    { label: '~pH 3', substance: 'Vinegar', color: '#ea580c', x: 116 },
    { label: 'pH 7', substance: 'Water', color: '#7c3aed', x: 176 },
    { label: '~pH 8.5', substance: 'Baking Soda', color: '#0284c7', x: 236 },
    { label: '~pH 10', substance: 'Mild Soap', color: '#059669', x: 296 },
  ];

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full bg-surface-subtle"
    >
      <rect x="0" y="0" width="400" height="300" fill="#f8fafc" />
      <text
        x="44"
        y="54"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Anthocyanin pH Indicator Scale
      </text>
      <text
        x="44"
        y="72"
        fontSize="11"
        fill="#55657a"
        fontFamily="DM Sans, sans-serif"
      >
        Illustrative Household pH Ranges · Red Cabbage Extract
      </text>

      {tubes.map((tube) => (
        <g key={tube.label}>
          <rect
            x={tube.x}
            y="98"
            width="36"
            height="110"
            rx="18"
            fill="#f1f5f9"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <rect
            x={tube.x + 3}
            y="140"
            width="30"
            height="65"
            rx="14"
            fill={tube.color}
            opacity="0.88"
          />
          <text
            x={tube.x + 18}
            y="228"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#0f172a"
            fontFamily="IBM Plex Mono, monospace"
          >
            {tube.label}
          </text>
          <text
            x={tube.x + 18}
            y="245"
            textAnchor="middle"
            fontSize="10"
            fill="#475569"
            fontFamily="DM Sans, sans-serif"
          >
            {tube.substance}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function WatershedChartDiagram({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full bg-surface-subtle"
    >
      <defs>
        <marker
          id="watershed-flow-arrow"
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="4.5"
          markerHeight="4.5"
          orient="auto"
        >
          <path d="M 0 1 L 7 4 L 0 7 z" fill="#0369a1" />
        </marker>
      </defs>

      <rect x="0" y="0" width="400" height="300" fill="#f8fafc" />
      <text
        x="32"
        y="40"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Watershed &amp; Rainwater Recharge Map
      </text>
      <text
        x="32"
        y="56"
        fontSize="10.5"
        fill="#55657a"
        fontFamily="DM Sans, sans-serif"
      >
        Catchment Runoff · Filtration Pit · Aquifer Table
      </text>

      {/* Building & Catchment Roof */}
      <polygon
        points="42,126 102,86 162,126"
        fill="#e0f2fe"
        stroke="#0369a1"
        strokeWidth="1.5"
      />
      <rect
        x="52"
        y="126"
        width="100"
        height="72"
        fill="#f1f5f9"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      {/* Roof gutter */}
      <rect
        x="154"
        y="124"
        width="16"
        height="6"
        rx="2"
        fill="#bae6fd"
        stroke="#0369a1"
        strokeWidth="1.1"
      />
      <text
        x="102"
        y="165"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="DM Sans, sans-serif"
      >
        Roof Catchment
      </text>
      <text
        x="166"
        y="140"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="600"
        fill="#0369a1"
        fontFamily="DM Sans, sans-serif"
      >
        Gutter
      </text>

      <text
        x="228"
        y="94"
        textAnchor="middle"
        fontSize="7.6"
        fontWeight="600"
        fill="#0369a1"
        fontFamily="DM Sans, sans-serif"
      >
        Top-Fed Inlet
      </text>
      {/* Roof runoff directional arrows */}
      <line
        x1="126"
        y1="100"
        x2="152"
        y2="117"
        stroke="#0369a1"
        strokeWidth="1.4"
        markerEnd="url(#watershed-flow-arrow)"
      />

      {/* Filtration Pit — vertical top-to-bottom percolation with open top mouth (x=250..274) */}
      <g data-component="filter-pit">
        <rect
          x="212"
          y="130"
          width="100"
          height="78"
          rx="4"
          fill="#f0fdfa"
        />
        {/* Open top water entry pool */}
        <rect
          data-component="water-entry-pool"
          x="214"
          y="132"
          width="96"
          height="10"
          fill="#bae6fd"
          fillOpacity="0.85"
        />
        {/* Open-top perimeter wall leaving mouth x=250..274 clear for top-fed inlet */}
        <path
          data-component="filter-pit-wall"
          d="M250 130 L216 130 A4 4 0 0 0 212 134 L212 204 A4 4 0 0 0 216 208 L308 208 A4 4 0 0 0 312 204 L312 134 A4 4 0 0 0 308 130 L274 130"
          fill="none"
          stroke="#0f766e"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Layer 1 (Top): Coarse Sand */}
        <rect data-filter-layer="coarse-sand" x="216" y="144" width="92" height="18" fill="#fde68a" stroke="#d97706" strokeWidth="0.7" />
        <text x="262" y="156" textAnchor="middle" fontSize="8" fontWeight="600" fill="#78350f" fontFamily="DM Sans, sans-serif">
          Coarse Sand
        </text>
        {/* Layer 2 (Middle): Gravel */}
        <rect data-filter-layer="gravel" x="216" y="164" width="92" height="18" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.7" />
        <text x="262" y="176" textAnchor="middle" fontSize="8" fontWeight="600" fill="#1e293b" fontFamily="DM Sans, sans-serif">
          Gravel
        </text>
        {/* Layer 3 (Bottom): Boulders */}
        <rect data-filter-layer="boulders" x="216" y="184" width="92" height="20" fill="#94a3b8" stroke="#475569" strokeWidth="0.7" />
        <text x="262" y="197" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0f172a" fontFamily="DM Sans, sans-serif">
          Boulders
        </text>
        <text
          x="320"
          y="142"
          fontSize="8.5"
          fontWeight="600"
          fill="#0f766e"
          fontFamily="DM Sans, sans-serif"
        >
          Filter Pit
        </text>
        <text
          x="320"
          y="153"
          fontSize="7"
          fill="#475569"
          fontFamily="DM Sans, sans-serif"
        >
          (Top-Down Flow)
        </text>

        {/* Downward percolation flow arrow strictly through all 3 filter layers */}
        <line
          data-flow-path="vertical-percolation"
          x1="224"
          y1="137"
          x2="224"
          y2="200"
          stroke="#0369a1"
          strokeWidth="1.6"
          strokeDasharray="3 2"
          markerEnd="url(#watershed-flow-arrow)"
        />
        <line
          x1="300"
          y1="137"
          x2="300"
          y2="200"
          stroke="#0369a1"
          strokeWidth="1.6"
          strokeDasharray="3 2"
          markerEnd="url(#watershed-flow-arrow)"
        />
      </g>

      {/* Top-fed conveyance pipe from gutter into TOP water entry pool (rendered above pit fill, no side-feed bypass) */}
      <path
        data-flow-path="top-fed-inlet"
        d="M170 127 L194 127 L194 102 L262 102 L262 135"
        fill="none"
        stroke="#0284c7"
        strokeWidth="3"
        strokeLinejoin="round"
        markerEnd="url(#watershed-flow-arrow)"
      />

      {/* Porous Soil band below pit leading into aquifer */}
      <rect
        data-component="porous-soil"
        x="32"
        y="208"
        width="336"
        height="18"
        fill="#fef3c7"
        stroke="#d97706"
        strokeWidth="0.8"
      />
      <text
        x="110"
        y="220"
        textAnchor="middle"
        fontSize="8"
        fontWeight="600"
        fill="#92400e"
        fontFamily="DM Sans, sans-serif"
      >
        Porous Soil Layer
      </text>

      {/* Bottom filtered discharge arrows descending from boulders through porous soil into aquifer */}
      <path
        data-flow-path="bottom-discharge"
        d="M262 204 L262 230"
        fill="none"
        stroke="#0284c7"
        strokeWidth="2.6"
        markerEnd="url(#watershed-flow-arrow)"
      />
      <path
        d="M240 204 L240 229"
        fill="none"
        stroke="#0284c7"
        strokeWidth="1.6"
        strokeDasharray="3 2"
        markerEnd="url(#watershed-flow-arrow)"
      />
      <path
        d="M284 204 L284 229"
        fill="none"
        stroke="#0284c7"
        strokeWidth="1.6"
        strokeDasharray="3 2"
        markerEnd="url(#watershed-flow-arrow)"
      />

      {/* Groundwater Recharge Aquifer */}
      <rect
        x="32"
        y="230"
        width="336"
        height="30"
        rx="5"
        fill="#e0f2fe"
        stroke="#38bdf8"
        strokeWidth="1"
      />
      <text
        x="200"
        y="249"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="600"
        fill="#0c4a6e"
        fontFamily="DM Sans, sans-serif"
      >
        Groundwater Recharge Aquifer
      </text>

      {/* Compact legend bar */}
      <g data-component="flow-legend">
        <line x1="36" y1="278" x2="60" y2="278" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#watershed-flow-arrow)" />
        <text x="66" y="281" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
          Water Flow Direction
        </text>
        <line x1="168" y1="278" x2="192" y2="278" stroke="#0369a1" strokeWidth="1.6" strokeDasharray="3 2" markerEnd="url(#watershed-flow-arrow)" />
        <text x="198" y="281" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
          Filtered Percolation Path
        </text>
        <rect x="308" y="273" width="12" height="9" fill="#fef3c7" stroke="#d97706" strokeWidth="0.7" />
        <text x="325" y="281" fontSize="8" fill="#334155" fontFamily="DM Sans, sans-serif">
          Porous Soil
        </text>
      </g>
    </svg>
  );
}

export interface ProjectVisualContentProps {
  visualKey?: ProjectVisualKey;
  photoSrc?: string;
  alt?: string;
  title: string;
  showBottomBorder?: boolean;
}

export function ProjectVisualContent({
  visualKey,
  photoSrc,
  alt,
  title,
  showBottomBorder = true,
}: ProjectVisualContentProps) {
  const [imageError, setImageError] = useState(false);
  const borderClass = showBottomBorder ? 'border-b border-border' : '';

  if (visualKey === 'chemistry-diagram') {
    return (
      <div
        className={`aspect-[4/3] w-full overflow-hidden ${borderClass} bg-surface-muted`}
      >
        <ChemistryDiagram
          ariaLabel={resolveVisualAlt(alt, DEFAULT_CHEMISTRY_ALT)}
        />
      </div>
    );
  }

  if (visualKey === 'watershed-chart') {
    return (
      <div
        className={`aspect-[4/3] w-full overflow-hidden ${borderClass} bg-surface-muted`}
      >
        <WatershedChartDiagram
          ariaLabel={resolveVisualAlt(alt, DEFAULT_WATERSHED_ALT)}
        />
      </div>
    );
  }

  if (isExpandedDiagramKey(visualKey)) {
    return (
      <div
        className={`aspect-[4/3] w-full overflow-hidden ${borderClass} bg-surface-muted`}
      >
        <ExpandedProjectDiagram
          visualKey={visualKey}
          ariaLabel={resolveVisualAlt(alt, title)}
        />
      </div>
    );
  }

  if (!photoSrc || imageError) {
    return (
      <div
        className={`flex aspect-[4/3] w-full flex-col items-center justify-center ${borderClass} bg-surface-muted px-4 text-center`}
      >
        <Layers className="h-7 w-7 text-ink-subtle" aria-hidden="true" />
        <p className="mt-2 text-xs font-medium text-ink-muted">{title}</p>
      </div>
    );
  }

  return (
    <div
      className={`aspect-[4/3] w-full overflow-hidden ${borderClass} bg-surface-muted`}
    >
      <img
        src={photoSrc}
        alt={resolveVisualAlt(alt, title)}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
