"use client";

import React from "react";
import { useTheme } from "../../context/ThemeContext";

interface DividerItem {
  icon?: React.ReactNode;
  text?: string;
}

interface SectionDividerProps {
  items: DividerItem[];
  speed?: number;
}

const SectionDivider: React.FC<SectionDividerProps> = ({
  items,
  speed = 50,
}) => {
  const { theme } = useTheme();

  const bgClass =
    theme === "light"
      ? "bg-white text-black"
      : "bg-[#14071a] text-white";

  return (
    <div
      className={`relative overflow-hidden w-full h-16 flex items-center ${bgClass}`}
    >
      {/* Marquee container */}
      <div
        className="flex gap-12 whitespace-nowrap animate-marquee"
        style={{
          animationDuration: `${items.length * (200 / speed)}s`,
        }}
      >
        {/* Original items */}
        {items.map((item, i) => (
          <div
            key={i}
            className="flex flex-row items-center justify-center min-w-[120px] gap-2 opacity-90 hover:opacity-100 transition"
          >
            {item.icon && (
              <div className="flex-shrink-0">{item.icon}</div>
            )}
            {item.text && (
              <span className="text-sm font-semibold">{item.text}</span>
            )}
          </div>
        ))}

        {/* Duplicate items for infinite scroll */}
        {items.map((item, i) => (
          <div
            key={`dup-${i}`}
            className="flex flex-row items-center justify-center min-w-[120px] gap-2 opacity-90 hover:opacity-100 transition"
          >
            {item.icon && (
              <div className="flex-shrink-0">{item.icon}</div>
            )}
            {item.text && (
              <span className="text-sm font-semibold">{item.text}</span>
            )}
          </div>
        ))}
      </div>

      {/* Marquee animation styles */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          display: flex;
          animation: marquee linear infinite;
        }
      `}</style>
    </div>
  );
};

export default SectionDivider;
