import { useTheme } from "../context/ThemeContext";
import { Github, Linkedin, X, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/code-aur-error" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/amit-tiwari-1928a11b4/" },
  { icon: X, href: "https://x.com/aktsln28" },
  { icon: Mail, href: "mailto:aktsln28@gmail.com" },
];

export default function Footer() {
  const { theme } = useTheme();

  const bgMain = theme === "light" ? "bg-gray-100 text-black" : "bg-[#14071a] text-white";

  return (
    <footer className={`py-8 transition-colors duration-500 ${bgMain}`}>
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Amit Kumar Tiwari. All rights reserved.
        </p>

        <div className="flex gap-6">
          {socialLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
