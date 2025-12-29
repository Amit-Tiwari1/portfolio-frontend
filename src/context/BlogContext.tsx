import { createContext } from "react";
import type {
  IBlog,
  CreateBlogPayload,
  UpdateBlogPayload,
} from "../types/blogTypes";

export interface BlogContextType {
  blogs: IBlog[];
  loading: boolean;
  error: string | null;
  fetchBlogs: () => Promise<void>;
  createBlog: (data: CreateBlogPayload) => Promise<IBlog | null>;
  updateBlog: (id: string, data: UpdateBlogPayload) => Promise<IBlog | null>;
  deleteBlog: (id: string) => Promise<boolean>;
  getBlogById: (id: string) => Promise<IBlog | null>;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export default BlogContext;
