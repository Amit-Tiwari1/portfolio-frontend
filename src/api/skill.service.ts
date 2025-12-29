import api from "./axiosFileInstance";
import type {CreateSkillPayload, UpdateSkillPayload } from "../types/skillTypes";

export const getAllSkills = async () => {
  const response = await api.get("/skills");
  return response.data;
};

export const createNewSkill = async (data: CreateSkillPayload) => {
  const response = await api.post("/skills", data);
  return response.data;
};

export const getSkillById = async (id: string) => {
  const response = await api.get(`/skills/${id}`);
  return response.data;
};

export const updateSkill = async (id: string, data: UpdateSkillPayload) => {
  const response = await api.put(`/skills/${id}`, data);
  return response.data;
};

export const deleteSkill = async (id: string) => {
  const response = await api.delete(`/skills/${id}`);
  return response.data;
};
