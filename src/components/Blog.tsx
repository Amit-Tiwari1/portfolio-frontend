import { useState, useMemo, useEffect } from "react";
import type { ReactElement } from "react";
import {
  IoLogoJavascript,
  IoDocumentTextOutline,
} from "react-icons/io5";
import { FaPython, FaReact } from "react-icons/fa";
import { Link } from "react-router-dom";

import SectionDivider from "./ui/SectionDivider";
import TitleSection from "./ui/TitleSection";
import { useTheme } from "../context/ThemeContext";
import { useBlogs } from "../hooks/useBlogs";


const icons: Record<string, ReactElement> = {
  JavaScript: <IoLogoJavascript size={20} color="#f7df1e" />,
  React: <FaReact size={20} color="#61dafb" />,
  Python: <FaPython size={20} color="#3776ab" />,
  "Web Basics": <IoLogoJavascript size={20} color="#f7df1e" />,
};


const getImageUrl = (src?: string | null): string => {
  if (!src) return "/fallback.jpg";
  if (src.startsWith("http")) return src;
  return `${import.meta.env.VITE_API_BASE_URL}${src}`;
};


export default function Blog() {
  const { theme } = useTheme();
  const { blogs } = useBlogs();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [hashtagFilter, setHashtagFilter] = useState("All");
  const [page, setPage] = useState(1);

  const perPage = 6;


  const allTypes = useMemo(() => {
    return Array.from(
      new Set(
        blogs
          .map((b) => b.type?.name)
          .filter((t): t is string => Boolean(t))
      )
    );
  }, [blogs]);


  const allHashtags = useMemo(() => {
    return Array.from(
      new Set(blogs.flatMap((b) => b.hashtags.map((h) => h.name)))
    );
  }, [blogs]);


  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchesSearch =
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.content.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" || b.type?.name === typeFilter;

      const matchesHashtag =
        hashtagFilter === "All" ||
        b.hashtags.some((h) => h.name === hashtagFilter);

      return matchesSearch && matchesType && matchesHashtag;
    });
  }, [blogs, search, typeFilter, hashtagFilter]);


  useEffect(() => {
    setPage(1);
  }, [search, typeFilter, hashtagFilter]);


  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / perPage));

  const displayedBlogs = filteredBlogs.slice(
    (page - 1) * perPage,
    page * perPage
  );


  const bgMain =
    theme === "light"
      ? "bg-gray-100 text-black"
      : "bg-[#14071a] text-white";

  const bgCard =
    theme === "light"
      ? "bg-white border-gray-300"
      : "bg-[#1f0b27] border-gray-700";

  const inputBg =
    theme === "light"
      ? "bg-white text-black"
      : "bg-[#1f0b27] text-white";


  return (
    <div className={`min-h-screen transition-colors duration-500 ${bgMain}`}>
      <SectionDivider
        items={[
          {
            icon: <IoLogoJavascript size={30} />,
            text:
              "Learning never stops — capturing daily coding chaos, tiny wins, silly bugs, random epiphanies 🚀",
          },
        ]}
        speed={10}
      />

      <TitleSection
        heading="Learning Snippets | My Learning Log"
        paragraph="Short notes, quick ideas & Ctrl + S moments."
      />


      <div className="text-center mb-6 text-sm text-gray-400">
        Showing{" "}
        <span className="font-bold text-[#ea5358]">
          {filteredBlogs.length}
        </span>{" "}
        of{" "}
        <span className="font-bold text-[#f7ba2b]">
          {blogs.length}
        </span>{" "}
        notes
      </div>


      <div className="flex flex-wrap justify-center gap-4 mb-8 px-4">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`px-4 py-2 w-64 rounded-lg border font-semibold ${inputBg}`}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className={`px-4 py-2 rounded-lg border font-semibold ${inputBg}`}
        >
          <option value="All">All Types</option>
          {allTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        <select
          value={hashtagFilter}
          onChange={(e) => setHashtagFilter(e.target.value)}
          className={`px-4 py-2 rounded-lg border font-semibold ${inputBg}`}
        >
          <option value="All">All Hashtags</option>
          {allHashtags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>


      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-4 px-4 max-w-7xl mx-auto">
        {displayedBlogs.length === 0 ? (
          <p className="col-span-full text-center text-gray-400">
            No notes found.
          </p>
        ) : (
          displayedBlogs.map((blog) => (
            <div
              key={blog._id}
              className={`${bgCard} border rounded-xl overflow-hidden shadow-md`}
            >
              <img
                src={getImageUrl(blog.thumbnail)}
                alt={blog.title}
                className="w-full h-36 object-cover"
              />

              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  {icons[blog.type?.name ?? ""] ?? (
                    <IoDocumentTextOutline size={18} />
                  )}
                  <span className="text-sm font-semibold">
                    {blog.type?.name ?? "General"}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#f7ba2b]">
                  {blog.title}
                </h3>

                <p className="text-sm text-gray-400 line-clamp-2">
                  {blog.content}
                </p>

                <Link
                  to={`/blog/${blog._id}`}
                  className="inline-block mt-3 px-3 py-1 rounded bg-gradient-to-r from-[#f7ba2b] to-[#ea5358] text-black font-semibold"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))
        )}
      </div>


      <div className="flex justify-center items-center gap-4 mt-10 pb-10">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-1 rounded-lg bg-yellow-500 disabled:opacity-40"
        >
          ← Prev
        </button>

        <span className="text-sm text-gray-400">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="px-4 py-1 rounded-lg bg-yellow-500 disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
