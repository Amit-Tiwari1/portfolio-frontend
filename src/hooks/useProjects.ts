import { useContext } from "react";
import type { ProjectContextType } from "../context/ProjectContext";
import ProjectContext from "../context/ProjectContext";

export const useProjects = (): ProjectContextType => {
    const context = useContext(ProjectContext);
    if (!context) {
      throw new Error("useProjects must be used within a ProjectProvider");
    }
    return context;
  };