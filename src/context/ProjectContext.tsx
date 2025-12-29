import { createContext } from "react";
import type {
  IProject,
  CreateProjectPayload,
  UpdateProjectPayload,
} from "../types/projectTypes";

export interface ProjectContextType {
  projects: IProject[];
  loading: boolean;
  error: string | null;
  fetchProjects: () => Promise<void>;
  addProject: (data: CreateProjectPayload) => Promise<IProject | null>;
  editProject: (
    id: string,
    data: UpdateProjectPayload
  ) => Promise<IProject | null>;
  removeProject: (id: string) => Promise<boolean>;
  getProject: (id: string) => Promise<IProject | null>;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export default ProjectContext;
