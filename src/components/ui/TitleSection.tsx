import React from "react";
import { useTheme } from "../../context/ThemeContext";

interface ITitleSectionProps {
  heading?: string;
  paragraph?: string;
  icon?: React.ReactNode;
  align?: "center" | "left" | "right";
  className?: string;
}

export default function TitleSection({
  heading = "Default Heading",
  paragraph = "Default paragraph text.",
  icon = "🚀",
  align = "center",
  className = "",
}: ITitleSectionProps) {
  const { theme } = useTheme();

  const gradientText =
    theme === "light"
      ? "bg-gradient-to-r from-[#f7ba2b] via-[#ea5358] to-[#f7ba2b] bg-clip-text text-transparent"
      : "bg-gradient-to-r from-[#f7ba2b] via-[#ea5358] to-[#f7ba2b] bg-clip-text text-transparent";

  return (
    <div className={`py-12 text-${align} ${className}`}>
      <h2
        className={`text-3xl md:text-4xl font-extrabold animate-pulse flex items-center gap-2 justify-${align}`}
      >
        <span className={gradientText}>{icon}</span>
        <span className={gradientText}>{heading}</span>
      </h2>

      <p className="mt-3 text-gray-400 text-base md:text-lg">{paragraph}</p>

      <div
        className={`mt-4 w-24 h-1 bg-gradient-to-r from-[#f7ba2b] to-[#ea5358] ${
          align === "center"
            ? "mx-auto"
            : align === "right"
            ? "ml-auto"
            : "mr-auto"
        } rounded-full`}
      ></div>
    </div>
  );
}
