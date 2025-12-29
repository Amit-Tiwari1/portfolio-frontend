import apiFile from "./axiosFileInstance";
import type { GenerateCVPayload } from "../types/cvTypes";

/** Create CV */
export const generateCV = async (data: GenerateCVPayload) => {
  const response = await apiFile.post("/cv/generate", data);
  return response.data;
};

/** Download Main CV */
export const downloadCV = async () => {
  const response = await apiFile.get("/cv/download", {
    responseType: "blob",
  });
  return response.data;
};

/** Get all CVs */
export const getAllCVs = async () => {
  const response = await apiFile.get("/cv");
  return response.data;
};

/** Delete CV */
export const deleteCVById = async (id: string) => {
  const response = await apiFile.delete(`/cv/${id}`);
  return response.data;
};

/** Update CV */
export const updateCVById = async (
  id: string,
  data: GenerateCVPayload
) => {
  const response = await apiFile.put(`/cv/${id}`, data);
  return response.data;
};

/** Download CV by role */
export const downloadCVByRole = async (role: string) => {
  const response = await apiFile.get(
    `/cv/download/${role}`,
    { responseType: "blob" }
  );
  return response.data;
};
