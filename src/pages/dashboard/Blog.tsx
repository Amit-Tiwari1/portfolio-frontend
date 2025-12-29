import { useEffect, useState } from "react";
import PageWrapper from "../../components/PageWrapper";
import InputBox from "../../components/ui/Input";
import SelectBox from "../../components/ui/SelectBox";
import Editor from "@monaco-editor/react";
import {
  getAllBlogType,
  getAllHashTags,
} from "../../api/master.service";
import {
  getAllBlogs,
  createNewBlog,
  updateBlog,
  deleteBlog,
} from "../../api/blogService";
import { toast } from "react-toastify";
import { useForm, Controller } from "react-hook-form";
import type { CreateBlogPayload } from "../../types/blogTypes";
import type { SelectOption } from "../../types/selectTypes";

type BlogItem = {
  _id: string;
  title: string;
  content: string;
  type: string;
  hashtags: string[];
  code?: string;
  thumbnail?: string;
};

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [blogTypes, setBlogTypes] = useState<SelectOption[]>([]);
  const [hashTags, setHashTags] = useState<SelectOption[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CreateBlogPayload>({
    defaultValues: {
      title: "",
      content: "",
      type: "",
      hashtags: [],
      code: "",
      thumbnail: null,
    },
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [typesRes, tagsRes, blogsRes] = await Promise.all([
        getAllBlogType(),
        getAllHashTags(),
        getAllBlogs(),
      ]);

      setBlogTypes(
        typesRes.data.map((t: any) => ({
          label: t.name,
          value: t._id,
        }))
      );

      setHashTags(
        tagsRes.data.map((h: any) => ({
          label: h.name,
          value: h._id,
        }))
      );

      setBlogs(blogsRes.data);
    } catch {
      toast.error("Failed to load data");
    }
  };

  const onSubmit = async (data: CreateBlogPayload) => {
    try {
      setIsSubmitting(true);

      if (editId) {
        await updateBlog(editId, data);
        toast.success("Blog updated ✅");
      } else {
        await createNewBlog(data);
        toast.success("Blog created ✅");
      }

      reset();
      setEditId(null);
      loadInitialData();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Action failed ❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (blog: BlogItem) => {
    reset({
      title: blog.title,
      content: blog.content,
      type: blog.type,
      hashtags: blog.hashtags,
      code: blog.code || "",
      thumbnail: null, // never preload file
    });
    setEditId(blog._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      await deleteBlog(id);
      toast.success("Blog deleted 🗑️");
      loadInitialData();
    } catch {
      toast.error("Delete failed ❌");
    }
  };

  return (
    <PageWrapper title="Blog Management">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10"
      >
        <Controller
          name="title"
          control={control}
          rules={{ required: "Title is required" }}
          render={({ field }) => (
            <InputBox {...field} label="Title" error={errors.title?.message} />
          )}
        />

        <Controller
          name="content"
          control={control}
          rules={{ required: "Content is required" }}
          render={({ field }) => (
            <InputBox {...field} label="Content" error={errors.content?.message} />
          )}
        />

        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <SelectBox {...field} label="Type" options={blogTypes} />
          )}
        />

        <Controller
          name="hashtags"
          control={control}
          render={({ field }) => (
            <SelectBox {...field} label="Hashtags" options={hashTags} isMulti />
          )}
        />

        <Controller
          name="thumbnail"
          control={control}
          render={({ field }) => (
            <InputBox {...field} type="file" label="Thumbnail" />
          )}
        />

        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <div className="col-span-2">
              <label className="text-sm font-semibold">Code</label>
              <Editor
                height="200px"
                theme="vs-dark"
                value={field.value || ""}
                onChange={(v) => field.onChange(v ?? "")}
              />
            </div>
          )}
        />

        <div className="col-span-2">
          <button
            disabled={isSubmitting}
            className={`px-6 py-2 rounded text-white ${
              isSubmitting ? "bg-gray-400" : "bg-blue-600"
            }`}
          >
            {editId ? "Update Blog" : "Create Blog"}
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">All Blogs</h2>

        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="border rounded-lg p-4 flex justify-between items-start"
          >
            <div>
              <h3 className="font-semibold">{blog.title}</h3>
              <p className="text-sm text-gray-600">{blog.content}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(blog)}
                className="px-3 py-1 bg-yellow-500 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(blog._id)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
