import { useState, useMemo } from "react";
import { FaReact, FaNodeJs, FaPython, FaJs } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import { IoDocumentTextOutline } from "react-icons/io5";
import SectionDivider from "./ui/SectionDivider";
import TitleSection from "./ui/TitleSection";
import { useTheme } from "../context/ThemeContext";
import type { ReactElement } from "react";
import { useProjects } from "../hooks/useProjects";

const icons: Record<string, ReactElement> = {
  React: <FaReact size={25} color="#61dafb" />,
  "Next.js": <SiNextdotjs size={25} color="white" />,
  "Node.js": <FaNodeJs size={25} color="#3C873A" />,
  Python: <FaPython size={25} color="#3776ab" />,
  JavaScript: <FaJs size={25} color="#f7df1e" />,
};

export default function Project() {
  const { projects } = useProjects();
  const { theme } = useTheme();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 2;

  const mappedProjects = useMemo(() => {
    return projects.map((p) => ({
      id: p._id,
      name: p.projectname,
      description: p.description,
      type: p.technologiesused![0]?.techname || "Other",
      hashtags: p.tags ?? [],
      image:
        p.projectthumbnail?.trim() !== ""
          ? p.projectthumbnail
          : "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=80",
    }));
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return mappedProjects.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.hashtags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

      const matchesType = typeFilter === "All" || p.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [search, typeFilter, mappedProjects]);

  const totalPages = Math.ceil(filteredProjects.length / perPage);
  const displayedProjects = filteredProjects.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const bgMain =
    theme === "light" ? "bg-gray-100 text-black" : "bg-[#14071a] text-white";
  const bgCard =
    theme === "light"
      ? "bg-white border-gray-300"
      : "bg-[#1f0b27] border-gray-700";
  const inputBg =
    theme === "light" ? "bg-white text-black" : "bg-[#1f0b27] text-white";

  return (
    <div
      id="projects"
      className={`min-h-screen transition-colors duration-500 ${bgMain}`}
    >
      <SectionDivider
        items={[
          { icon: <FaReact size={30} />, text: "Projects built with passion" },
        ]}
        speed={12}
      />
      <TitleSection
        heading="Projects"
        paragraph="Explore my projects and technologies used"
      />

      <div className="flex flex-wrap justify-center gap-4 mb-8 px-4">
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`px-4 py-2 w-64 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${inputBg}`}
        />

        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
          className={`px-4 py-2 rounded-lg border ${inputBg}`}
        >
          <option value="All">All Types</option>
          {[...new Set(mappedProjects.map((p) => p.type))].map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6 px-6 max-w-6xl mx-auto">
        {displayedProjects.map((project) => (
          <div
            key={project.id}
            className={`${bgCard} border rounded-2xl shadow-lg hover:scale-[1.02] transition-all duration-300`}
          >
            <img
              src={
                project.image ??
                "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=80"
              }
              alt={project.name}
              className="w-full h-48 object-cover rounded-t-2xl"
            />

            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                {icons[project.type] || (
                  <IoDocumentTextOutline
                    size={25}
                    color={theme === "light" ? "black" : "white"}
                  />
                )}
                <span className="font-semibold">{project.type}</span>
              </div>

              <h3 className="text-xl font-bold mb-2 text-[#f7ba2b]">
                {project.name}
              </h3>

              <p className="text-gray-400 text-sm mb-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-[#f7ba2b]/10 text-[#f7ba2b] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mt-10 pb-10">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className={`px-5 py-2 rounded-lg font-semibold ${
            page === 1
              ? "opacity-40 cursor-not-allowed bg-gray-600"
              : "bg-yellow-500 text-black hover:scale-105"
          }`}
        >
          ← Previous
        </button>

        <span className="text-gray-400 text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className={`px-5 py-2 rounded-lg font-semibold ${
            page === totalPages
              ? "opacity-40 cursor-not-allowed bg-gray-600"
              : "bg-yellow-500 text-black hover:scale-105"
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
