import React, { useEffect, useState, type ReactNode } from "react";
import type {
  IProject,
  CreateProjectPayload,
  UpdateProjectPayload,
} from "../types/projectTypes";
import {
  getAllProjects,
  createNewProject,
  updateProject,
  deleteProject,
  getProjectById,
} from "../api/projectService";
import ProjectContext from "../context/ProjectContext";

interface ProjectProviderProps {
  children: ReactNode;
}

export const ProjectProvider: React.FC<ProjectProviderProps> = ({
  children,
}) => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await getAllProjects();
      if (response.success) {
        setProjects(response.data);
        setError(null);
      } else {
        setError("Failed to fetch projects");
      }
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to fetch projects");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (
    projectData: CreateProjectPayload
  ): Promise<IProject | null> => {
    try {
      const response = await createNewProject(projectData);
      if (response.success) {
        const newProject: IProject = response.data;
        setProjects((prev) => [newProject, ...prev]);
        return newProject;
      }
      return null;
    } catch (err) {
      console.error("Error creating project:", err);
      return null;
    }
  };

  const editProject = async (
    id: string,
    projectData: UpdateProjectPayload
  ): Promise<IProject | null> => {
    try {
      const response = await updateProject(id, projectData);
      if (response.success) {
        const updatedProject: IProject = response.data;
        setProjects((prev) =>
          prev.map((p) => (p._id === id ? updatedProject : p))
        );
        return updatedProject;
      }
      return null;
    } catch (err) {
      console.error("Error updating project:", err);
      return null;
    }
  };

  const removeProject = async (id: string): Promise<boolean> => {
    try {
      const response = await deleteProject(id);
      if (response.success) {
        setProjects((prev) => prev.filter((p) => p._id !== id));
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error deleting project:", err);
      return false;
    }
  };

  const getProject = async (id: string): Promise<IProject | null> => {
    try {
      const response = await getProjectById(id);
      if (response.success) return response.data;
      return null;
    } catch (err) {
      console.error("Error fetching project:", err);
      return null;
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        loading,
        error,
        fetchProjects,
        addProject,
        editProject,
        removeProject,
        getProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};
