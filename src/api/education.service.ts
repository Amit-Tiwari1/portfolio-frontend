import apiFile from "./axiosFileInstance";
import type { CreateEducationPayload, UpdateEducationPayload } from "../types/educationTypes";

export const getAllEducations = async () => {
  const response = await apiFile.get("/educations");
  return response.data;
};

export const createNewEducation = async (data: CreateEducationPayload) => {
  const response = await apiFile.post("/educations", data);
  return response.data;
};

export const updateEducation = async (id: string, data: UpdateEducationPayload) => {
  const response = await apiFile.put(`/educations/${id}`, data);
  return response.data;
};

export const deleteEducation = async (id: string) => {
  const response = await apiFile.delete(`/educations/${id}`);
  return response.data;
};

export const getEducationById = async (id: string) => {
  const response = await apiFile.get(`/educations/${id}`);
  return response.data;
};
