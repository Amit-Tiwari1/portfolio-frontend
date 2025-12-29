import api from "./axiosInstance";
export const getAllHashTags = async () => {
  try {
    const response = await api.get("/master/hashtags");
    return response.data;
  } catch (error:any) {
    throw error.response?.data || error;
  }
};

export const getAllBlogType = async () => {
  try {
    const response = await api.get("/master/blogTypes");
    return response.data;
  } catch (error:any) {
    throw error.response?.data || error;
  }
};
