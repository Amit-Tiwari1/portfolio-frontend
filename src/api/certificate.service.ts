import apiFile from "./axiosFileInstance";
import type {
  CreateCertificatePayload,
  UpdateCertificatePayload,
} from "../types/certificateTypes";


export const getAllCertificates = async () => {
  const response = await apiFile.get("/certifications");
  return response.data;
};


export const getCertificateById = async (id: string) => {
  const response = await apiFile.get(`/certifications/${id}`);
  return response.data;
};


export const createNewCertificate = async (
  data: CreateCertificatePayload
) => {
  const formData = new FormData();


  if (data.certificateimg) {
    formData.append("certificateimg", data.certificateimg);
  }

  formData.append("certificatename", data.certificatename);
  formData.append("startdate", data.startdate);
  formData.append("institutionname", data.institutionname);
  formData.append("description", data.description);

  const response = await apiFile.post("/certifications", formData);
  return response.data;
};


export const updateCertificate = async (
  id: string,
  data: UpdateCertificatePayload
) => {
  const formData = new FormData();

  if (data.certificatename)
    formData.append("certificatename", data.certificatename);

  if (data.startdate)
    formData.append("startdate", data.startdate);

  if (data.institutionname)
    formData.append("institutionname", data.institutionname);

  if (data.description)
    formData.append("description", data.description);


  if (data.certificateimg)
    formData.append("certificateimg", data.certificateimg);

  const response = await apiFile.put(`/certifications/${id}`, formData);
  return response.data;
};


export const deleteCertificate = async (id: string) => {
  const response = await apiFile.delete(`/certifications/${id}`);
  return response.data;
};
