import apiFile from "./axiosFileInstance";
import type { CreateExperiencePayload, UpdateExperiencePayload } from "../types/experienceTypes";

export const getAllExperiences = async () => {
  const response = await apiFile.get("/experiences");
  return response.data;
};

export const createNewExperience = async (data: CreateExperiencePayload) => {
  const response = await apiFile.post("/experiences", data);
  return response.data;
};

export const updateExperience = async (id: string, data: UpdateExperiencePayload) => {
  const response = await apiFile.put(`/experiences/${id}`, data);
  return response.data;
};

export const deleteExperience = async (id: string) => {
  const response = await apiFile.delete(`/experiences/${id}`);
  return response.data;
};

export const getExperienceById = async (id: string) => {
  const response = await apiFile.get(`/experiences/${id}`);
  return response.data;
};
