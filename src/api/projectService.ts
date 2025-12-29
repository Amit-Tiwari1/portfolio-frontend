import apiFile from "./axiosFileInstance";
import type { CreateProjectPayload, UpdateProjectPayload } from "../types/projectTypes";

export const getAllProjects = async () => {
  const response = await apiFile.get("/projects");
  return response.data;
};

const convertToFormData = (data: any) => {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (key === "technologiesused" || key === "tags") {
      formData.append(key, JSON.stringify(value));
    } else if (key === "projectthumbnail" && value instanceof File) {
      formData.append("projectthumbnail", value);
    } else if (value !== null && value !== undefined) {
      formData.append(key, value as string);
    }
  });

  return formData;
};

export const createNewProject = async (data: CreateProjectPayload) => {
  const formData = convertToFormData(data);
  const response = await apiFile.post("/projects", formData);
  return response.data;
};

export const updateProject = async (id: string, data: UpdateProjectPayload) => {
  const formData = convertToFormData(data);
  const response = await apiFile.put(`/projects/${id}`, formData);
  return response.data;
};

export const deleteProject = async (id: string) => {
  const response = await apiFile.delete(`/projects/${id}`);
  return response.data;
};

export const getProjectById = async (id: string) => {
  const response = await apiFile.get(`/projects/${id}`);
  return response.data;
};
