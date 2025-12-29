import  { useEffect, useRef, useState, useMemo } from "react";
import gsap from "gsap";
import TitleSection from "./ui/TitleSection";
import { useTheme } from "../context/ThemeContext";
import { useSkills } from "../hooks/useSkills";

export default function Skill() {
  const { theme } = useTheme();
  const { loading, skills } = useSkills();

  const [search, setSearch] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const dynamicSkills = useMemo(() => {
    if (!skills || skills.length === 0) return [];

    return skills.map((skill) => ({
      main: skill.mainskillname,
      subSkills:
        skill.subskills?.map((sub) => ({
          name: sub.subskillname,
          percentage: sub.percentage ?? 0,
          categories:
            sub.subskillcategories?.map((c) => c.subskillcategoryname) ?? [],
        })) ?? [],
    }));
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (!search.trim()) return dynamicSkills;

    return dynamicSkills.filter((skill) => {
      const mainMatch = skill.main.toLowerCase().includes(search.toLowerCase());

      const subMatch = skill.subSkills.some(
        (s) =>
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.categories.some((cat) =>
            cat.toLowerCase().includes(search.toLowerCase())
          )
      );

      return mainMatch || subMatch;
    });
  }, [search, dynamicSkills]);

  const skill =
    filteredSkills.length > 0
      ? filteredSkills[currentIndex % filteredSkills.length]
      : null;

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [currentIndex]);

  const bgMain =
    theme === "light"
      ? "bg-gray-100 text-black"
      : "bg-[#14071a] text-white";
  const cardBg = theme === "light" ? "bg-white" : "bg-[#1f0b27]";

  const handleNext = () => {
    if (filteredSkills.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % filteredSkills.length);
    }
  };

  if (loading)
    return (
      <div className="text-center py-20 text-xl font-semibold">
        Loading skills...
      </div>
    );

  if (dynamicSkills.length === 0)
    return (
      <div className="text-center py-20 text-xl font-semibold">
        No skills found.
      </div>
    );

  return (
    <div id="skills" className={`${bgMain} transition-colors duration-500`}>
      <TitleSection
        heading="Skills"
        paragraph="A showcase of my knowledge and technical expertise"
      />

      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search skills, subskills or categories..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentIndex(0);
          }}
          className={`px-4 py-2 w-72 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${
            theme === "light"
              ? "bg-white text-black"
              : "bg-[#1f0b27] text-white"
          }`}
        />
      </div>

      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div
          ref={cardRef}
          className={`w-full max-w-3xl ${cardBg} rounded-2xl shadow-lg p-8 border border-gray-300 dark:border-gray-700`}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-yellow-400 dark:bg-yellow-500 flex items-center justify-center text-black dark:text-white font-bold">
              {currentIndex + 1}
            </div>
            <h2 className="text-xl font-semibold">{skill?.main}</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {skill?.subSkills.map((sub, j) => (
              <div
                key={j}
                className="bg-yellow-400/10 dark:bg-yellow-500/10 border border-yellow-500/20 px-4 py-3 rounded-lg"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-yellow-400">
                    {sub.name}
                  </span>
                  <span className="text-xs text-gray-400">
                    {sub.percentage}%
                  </span>
                </div>

                <div className="w-full bg-gray-700/30 h-2 rounded-full overflow-hidden mb-1">
                  <div
                    className="h-full bg-yellow-400 dark:bg-yellow-500 transition-all duration-700"
                    style={{ width: `${sub.percentage}%` }}
                  ></div>
                </div>

                {sub.categories.length > 0 && (
                  <p className="text-xs text-gray-400 mt-1">
                    {sub.categories.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleNext}
          className="mt-8 px-6 py-2 bg-yellow-400 dark:bg-yellow-500 text-black dark:text-white font-semibold rounded-lg shadow hover:scale-105 transition-transform duration-300"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
