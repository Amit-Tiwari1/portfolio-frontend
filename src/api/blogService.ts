import apiFile from "./axiosFileInstance";
import type { CreateBlogPayload, UpdateBlogPayload } from "../types/blogTypes";

export const getAllBlogs = async () => {
  const response = await apiFile.get("/blogs");
  return response.data;
};

export const getBlogById = async (id: string) => {
  const response = await apiFile.get(`/blogs/${id}`);
  return response.data;
};

export const createNewBlog = async (data: CreateBlogPayload) => {
  const formData = new FormData();

  if (data.thumbnail) formData.append("thumbnail", data.thumbnail);

  formData.append("title", data.title);
  formData.append("content", data.content);
  formData.append("type", data.type);


  formData.append("hashtags", JSON.stringify(data.hashtags));

  if (data.code) formData.append("code", data.code);

  const response = await apiFile.post("/blogs", formData);
  return response.data;
};


export const updateBlog = async (id: string, data: UpdateBlogPayload) => {
  const formData = new FormData();

  if (data.title) formData.append("title", data.title);
  if (data.content) formData.append("content", data.content);
  if (data.type) formData.append("type", data.type);

  if (data.hashtags) {
    formData.append("hashtags", JSON.stringify(data.hashtags));
  }

  if (data.code) formData.append("code", data.code);
  if (data.thumbnail) formData.append("thumbnail", data.thumbnail);

  const response = await apiFile.put(`/blogs/${id}`, formData);
  return response.data;
};


export const deleteBlog = async (id: string) => {
  const response = await apiFile.delete(`/blogs/${id}`);
  return response.data;
};
