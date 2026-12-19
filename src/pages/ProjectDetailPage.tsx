import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ProjectVisual } from '../components/home/ProjectVisual';
import { ProjectDetailView } from '../components/projects/ProjectDetailView';
import { ProjectNotFoundState } from '../components/projects/ProjectNotFoundState';
import {
  buildProjectDetailDocumentTitle,
  findPublishedProjectBySlug,
  getPrimaryProjectImage,
} from '../utils/projectDetail';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = findPublishedProjectBySlug(id);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = buildProjectDetailDocumentTitle(project);

    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) {
    return <ProjectNotFoundState requestedSlug={id} />;
  }

  const primaryImage = getPrimaryProjectImage(project);

  return (
    <ProjectDetailView
      project={project}
      visual={
        <ProjectVisual
          visualKey={primaryImage?.visualKey}
          alt={primaryImage?.alt ?? project.title}
          title={project.title}
          showBottomBorder={Boolean(primaryImage?.caption)}
        />
      }
    />
  );
}
