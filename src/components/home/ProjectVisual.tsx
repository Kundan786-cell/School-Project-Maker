import type { ProjectVisualKey } from '../../types/project';
import solarPurifierImg from '../../assets/images/project_solar_purifier_1794837849287.jpg';
import electromagneticCraneImg from '../../assets/images/project_electromagnetic_crane_1794714154856.jpg';
import plantCellImg from '../../assets/images/project_plant_cell_model_1794837888248.jpg';
import { ProjectVisualContent } from './ProjectVisualContent';

interface ProjectVisualProps {
  visualKey?: ProjectVisualKey;
  alt?: string;
  title: string;
  showBottomBorder?: boolean;
}

const PHOTO_MAP: Partial<Record<ProjectVisualKey, string>> = {
  'solar-purifier': solarPurifierImg,
  'electromagnetic-crane': electromagneticCraneImg,
  'plant-cell': plantCellImg,
};

export function ProjectVisual({
  visualKey,
  alt,
  title,
  showBottomBorder = true,
}: ProjectVisualProps) {
  const photoSrc = visualKey ? PHOTO_MAP[visualKey] : undefined;

  return (
    <ProjectVisualContent
      visualKey={visualKey}
      photoSrc={photoSrc}
      alt={alt}
      title={title}
      showBottomBorder={showBottomBorder}
    />
  );
}
