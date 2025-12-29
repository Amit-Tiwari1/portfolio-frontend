import Project from '../components/Project';
import { ProjectProvider } from '../providers/ProjectProvider';

function ProjectPage() {
  return (
    <ProjectProvider>
    <div>
      <Project />
    </div>
    </ProjectProvider>
  )
}

export default ProjectPage;
