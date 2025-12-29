import apiFile from "./axiosFileInstance";
import type { HeaderPayload, IHeader } from "../types/headerTypes";


export const createHeader = async (data: HeaderPayload) => {
  const response = await apiFile.post<{ success: boolean; data: IHeader }>(
    "/header",
    data
  );
  return response.data;
};


export const getHeader = async () => {
  const response = await apiFile.get<{ success: boolean; data: IHeader | null }>(
    "/header"
  );
  return response.data;
};

/**
 * Update Header (Protected)
 */
export const updateHeader = async (data: Partial<HeaderPayload>) => {
  const response = await apiFile.put<{ success: boolean; data: IHeader }>(
    "/header",
    data
  );
  return response.data;
};

/**
 * Delete Header (Protected)
 */
export const deleteHeader = async () => {
  const response = await apiFile.delete<{ success: boolean }>(
    "/header"
  );
  return response.data;
};
