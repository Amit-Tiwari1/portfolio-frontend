import { useState, useEffect } from "react";
import logo from "../assets/Final-logo.png";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, Github, Linkedin, X, Mail } from "lucide-react";

const navItems = ["Projects","Skills" ,"Blogs", "Contact Me"];

function Top() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("skills");
  const { theme, toggleTheme } = useTheme();

  const socialLinks = [
    { icon: Github, href: "https://github.com/code-aur-error" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/amit-tiwari-1928a11b4/" },
    { icon: X, href: "https://x.com/aktsln28" },
    { icon: Mail, href: "aktsln28@gmail.com" },
  ];

  useEffect(() => {
    const handleScroll = () => {

      const offset = 150;
      navItems.forEach((item) => {
        console.log("item ", item);
        const sectionId = item.toLowerCase().replace(" ", "-");
        const section = document.getElementById(sectionId);
        if (section) {
          if (
            window.scrollY + offset >= section.offsetTop &&
            window.scrollY + offset < section.offsetTop + section.offsetHeight
          ) {
            setActive(sectionId);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownloadCV = () => {
    const apiUrl = import.meta.env.VITE_API_URL;
    window.open(`${apiUrl}/cv/download`, "_blank");
  };
  
  return (
    <div className="absolute top-0 left-0 w-full h-[90vh] flex justify-center">
      <div className="relative w-[90%] h-screen max-w-[1920px]">
        <div className="flex items-center justify-between py-5" id="nav">
          <div className="flex-1 flex justify-center md:justify-start">
            <img src={logo} alt="logo" className="h-20" />
          </div>

          <div className="hidden md:flex gap-4 items-center menu">
            {navItems.map((item) => {
              const sectionId = item.toLowerCase().replace(" ", "-");
              return (
                <a
                  key={item}
                  href={`#${sectionId}`}
                  className={`uppercase text-sm font-semibold transition-colors duration-300 ${
                    active === sectionId
                      ? "text-[#f7ba2b]"
                      : "text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    const section = document.getElementById(sectionId);
                    section?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {item}
                </a>
              );
            })}

            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white transition"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>

          <div
            className="flex-1 flex justify-end md:hidden text-3xl text-black dark:text-white cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden absolute top-[70px] left-0 w-full bg-gray-100 dark:bg-gray-900 flex flex-col items-center gap-4 py-6 z-50 transition-colors duration-300">
            {navItems?.map((item) => {
              const sectionId = item.toLowerCase().replace(" ", "-");
              return (
                <a
                  key={item}
                  href={`#${sectionId}`}
                  className={`uppercase text-sm font-semibold transition-colors duration-300 ${
                    active === sectionId
                      ? "text-[#f7ba2b]"
                      : "text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    const section = document.getElementById(sectionId);
                    section?.scrollIntoView({ behavior: "smooth" });
                    setIsOpen(false);
                  }}
                >
                  {item}
                </a>
              );
            })}

            <button
              onClick={toggleTheme}
              className="mt-2 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white transition"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        )}

        <div className="absolute top-1/2 left-0 -translate-y-1/2 flex flex-col md:flex-row justify-between items-center gap-8 w-full">
          <div id="heroleft" className="text-center md:text-left">
            <h1 className="leading-[0.9] font-[Kajiro] font-thin text-[12vw] sm:text-8xl md:text-[8vw] text-black dark:text-white">
              WebDev
            </h1>

            <button
              className="mt-6 px-6 py-3 border rounded-lg border-black text-black dark:border-white dark:text-white
                 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition duration-300"
            onClick={handleDownloadCV}
            >
              Download CV
            </button>

            <div className="flex gap-2 mt-4 justify-center md:justify-start">
              {socialLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:scale-110 transform transition duration-200"
                  >
                    <Icon className="text-black dark:text-white" size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-col items-center md:items-end w-full md:w-[30%] text-black dark:text-white"
            id="heroright"
          >
            <p className="font-medium text-base mb-2">Related Skills</p>
            <ul className="list-none">
              <li className="text-sm mb-1 opacity-80">React JS</li>
              <li className="text-sm mb-1 opacity-80">Next JS</li>
              <li className="text-sm mb-1 opacity-80">Node.js</li>
              <li className="text-sm mb-1 opacity-80">MongoDB</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Top;
