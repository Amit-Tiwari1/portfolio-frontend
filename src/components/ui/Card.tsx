import React from "react";
import { useTheme } from "../../context/ThemeContext";
import type { Project } from "../../utils/projects";

interface CardProps {
  project: Project;
  fullWidth?: boolean;
}

const Card: React.FC<CardProps> = ({ project, fullWidth = false }) => {
  const { theme } = useTheme();

  const innerBg =
    theme === "light"
      ? "bg-white text-black group-hover:text-[#ea5358]"
      : "bg-[#181818] text-white group-hover:text-[#f7ba2b]";

  const widthClass = fullWidth
    ? "w-full sm:w-4/5 md:w-2/3 lg:w-1/2"
    : "w-full sm:w-1/2 md:w-1/3 lg:w-1/4";

  const buttonBg =
    theme === "light"
      ? "bg-white border-black text-black"
      : "bg-[#181818] border-white text-white";
  const buttonHover =
    theme === "light"
      ? "hover:bg-black hover:text-white"
      : "hover:bg-white hover:text-black";

  return (
    <div
      className={`relative ${widthClass} min-h-[400px] rounded-xl p-[5px] bg-gradient-to-l from-[#f7ba2b] to-[#ea5358] overflow-visible z-10 transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.03] group`}
    >
      <div className="absolute inset-0 top-[30px] scale-95 blur-2xl bg-gradient-to-l from-[#f7ba2b] to-[#ea5358] opacity-100 group-hover:opacity-0 transition-opacity duration-500 -z-10"></div>

      <div
        className={`flex flex-col text-center w-full h-full rounded-lg transition-colors duration-500 ${innerBg}`}
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-40 object-cover rounded-t-lg"
        />

       
        <div className="flex flex-col flex-1 p-4 justify-between">
          <div>
            <h2 className="font-bold tracking-wider text-lg sm:text-xl mb-2">
              {project.title}
            </h2>
            <p className="text-sm opacity-80">{project.description}</p>

            <div className="mt-3 text-xs text-left">
              <p>
                <strong>Frontend:</strong> {project.frontend.join(", ")}
              </p>
              <p>
                <strong>Backend:</strong> {project.backend.join(", ")}
              </p>
              <p>
                <strong>Database:</strong> {project.database}
              </p>
              {project.orm && (
                <p>
                  <strong>ORM:</strong> {project.orm}
                </p>
              )}
            </div>

            <ul className="mt-2 text-xs text-left list-disc list-inside">
              {project.challenges.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Button at bottom */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-block px-4 py-2 rounded-lg border transition ${buttonBg} ${buttonHover}`}
          >
            Visit
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
