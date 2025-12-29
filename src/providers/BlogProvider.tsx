import { useState, useEffect, type ReactNode } from "react";
import BlogContext from "../context/BlogContext";

import {
  getAllBlogs,
  createNewBlog,
  updateBlog as apiUpdateBlog,
  deleteBlog as apiDeleteBlog,
  getBlogById,
} from "../api/blogService";

import type {
  CreateBlogPayload,
  IBlog,
  UpdateBlogPayload,
} from "../types/blogTypes";

export const BlogProvider = ({ children }: { children: ReactNode }) => {
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await getAllBlogs();
      if (response.success) {
        setBlogs(response.data);
        setError(null);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  const createBlog = async (
    data: CreateBlogPayload
  ): Promise<IBlog | null> => {
    try {
      const response = await createNewBlog(data);
      if (response.success) {
        setBlogs((prev) => [response.data, ...prev]);
        return response.data;
      }
      return null;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const updateBlog = async (
    id: string,
    data: UpdateBlogPayload
  ): Promise<IBlog | null> => {
    try {
      const response = await apiUpdateBlog(id, data);
      if (response.success) {
        setBlogs((prev) =>
          prev.map((b) => (b._id === id ? response.data : b))
        );
        return response.data;
      }
      return null;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const deleteBlog = async (id: string): Promise<boolean> => {
    try {
      const response = await apiDeleteBlog(id);
      if (response.success) {
        setBlogs((prev) => prev.filter((b) => b._id !== id));
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const getBlog = async (id: string): Promise<IBlog | null> => {
    try {
      const response = await getBlogById(id);
      return response.data ?? null;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <BlogContext.Provider
      value={{
        blogs,
        loading,
        error,
        fetchBlogs,
        createBlog,
        updateBlog,
        deleteBlog,
        getBlogById: getBlog,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
