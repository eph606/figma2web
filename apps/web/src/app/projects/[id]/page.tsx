import { ProjectView } from '@/components/ProjectView';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return <ProjectView projectId={params.id} />;
}