import { useParams,useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import { getBlogById } from "../api/blogService";

type Blog = {
  _id: string;
  title: string;
  content: string;
  thumbnail?: string;
  code?: string;
};

const getImageUrl = (src?: string): string => {
  if (!src) return "/fallback.jpg";
  if (src.startsWith("http")) return src;
  return `${import.meta.env.VITE_API_BASE_URL}${src}`;
};

export default function RenderBlog() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await getBlogById(id);
        setBlog(response.data);
      } catch (err) {
        console.error(err);
        setError("Blog not found");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    alert("Code copied!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading notes...
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error || "Notes not found"}
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-100 dark:bg-[#14071a] px-4 py-10 relative">

     
      <button
        onClick={() => navigate(-1)}
        className="fixed top-6 left-6 z-50 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-full shadow-lg font-semibold"
      >
        ← Back
      </button>

      <article className="max-w-3xl mx-auto bg-white dark:bg-[#1f0b27] rounded-xl shadow-lg overflow-hidden">
        <img
          src={getImageUrl(blog.thumbnail)}
          alt={blog.title}
          className="w-full h-64 object-cover"
        />
        <div className="p-8">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-yellow-500 font-semibold hover:underline"
          >
            ← Back to previous page
          </button>

    
          <header className="mt-4 mb-8">
            <h1 className="text-3xl font-extrabold text-[#f7ba2b] leading-tight">
              {blog.title}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Learning Notes • Personal Knowledge Base
            </p>
          </header>


          <hr className="border-gray-200 dark:border-gray-700 mb-8" />

 
          <section>
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4">
              📝 Notes
            </h2>

            <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {blog.content}
            </div>
          </section>

          {/* Code Section */}
          {blog.code && blog.code.trim() !== "" && (
            <section className="mt-10">
              <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-3">
                💻 Code Snippet
              </h2>

              <div className="relative bg-black text-green-400 p-4 rounded-lg font-mono text-sm">
                <button
                  onClick={() => copyCode(blog.code!)}
                  className="absolute top-2 right-2 text-gray-300 hover:text-white"
                >
                  <IoCopyOutline />
                </button>

                <pre className="overflow-x-auto">
                  {blog.code}
                </pre>
              </div>
            </section>
          )}

   
          <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500">
            📌 Saved as learning notes — revisit anytime.
          </footer>

        </div>
      </article>
    </div>
  );
}
