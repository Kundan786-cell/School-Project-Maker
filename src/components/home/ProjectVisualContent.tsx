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
      <rect x="0" y="0" width="400" height="300" fill="#f8fafc" />
      <text
        x="44"
        y="54"
        fontSize="13"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Watershed & Rainwater Recharge Map
      </text>
      <text
        x="44"
        y="72"
        fontSize="11"
        fill="#55657a"
        fontFamily="DM Sans, sans-serif"
      >
        Catchment Runoff · Filtration Pit · Aquifer Table
      </text>

      {/* Building & Catchment Roof */}
      <polygon
        points="48,136 108,96 168,136"
        fill="#e0f2fe"
        stroke="#0369a1"
        strokeWidth="1.5"
      />
      <rect
        x="58"
        y="136"
        width="100"
        height="72"
        fill="#f1f5f9"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      <text
        x="108"
        y="176"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="#0f172a"
        fontFamily="DM Sans, sans-serif"
      >
        Roof Catchment
      </text>

      {/* Downspout pipe */}
      <path
        d="M168 136 L192 136 L192 184 L224 184"
        fill="none"
        stroke="#0284c7"
        strokeWidth="3"
      />

      {/* Filtration Tank */}
      <rect
        x="224"
        y="148"
        width="64"
        height="60"
        rx="6"
        fill="#f0fdfa"
        stroke="#0f766e"
        strokeWidth="1.5"
      />
      <rect x="228" y="164" width="56" height="12" fill="#cbd5e1" />
      <rect x="228" y="178" width="56" height="12" fill="#94a3b8" />
      <rect x="228" y="192" width="56" height="12" fill="#475569" />
      <text
        x="256"
        y="140"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="#0f766e"
        fontFamily="DM Sans, sans-serif"
      >
        Filter Pit
      </text>

      {/* Recharge Well */}
      <path
        d="M288 184 L318 184 L318 228"
        fill="none"
        stroke="#0284c7"
        strokeWidth="3"
      />
      <rect
        x="44"
        y="222"
        width="312"
        height="34"
        rx="6"
        fill="#e0f2fe"
        stroke="#bae6fd"
      />
      <text
        x="200"
        y="243"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#0c4a6e"
        fontFamily="DM Sans, sans-serif"
      >
        Groundwater Recharge Aquifer
      </text>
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
