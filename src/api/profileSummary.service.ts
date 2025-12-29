import apiFile from "./axiosFileInstance";
import type { IProfileSummary, CreateProfileSummaryPayload, UpdateProfileSummaryPayload } from "../types/profileSummaryTypes";

export const getAllProfileSummaries = async (): Promise<IProfileSummary[]> => {
  const res = await apiFile.get("/profile-summary");
  return res.data.data;
};

export const getProfileSummaryByRole = async (role: string): Promise<IProfileSummary> => {
  const res = await apiFile.get(`/profile-summary/role/${role}`);
  return res.data.data;
};

export const createProfileSummary = async (data: CreateProfileSummaryPayload): Promise<IProfileSummary> => {
  const res = await apiFile.post("/profile-summary", data);
  return res.data.data;
};

export const updateProfileSummaryById = async (
  id: string,
  data: UpdateProfileSummaryPayload
): Promise<IProfileSummary> => {
  const res = await apiFile.put(`/profile-summary/${id}`, data);
  return res.data.data;
};

export const deleteProfileSummaryById = async (id: string): Promise<{ message: string }> => {
  const res = await apiFile.delete(`/profile-summary/${id}`);
  return res.data;
};
