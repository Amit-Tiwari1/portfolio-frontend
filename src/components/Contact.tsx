import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Github, Linkedin, X, Mail } from "lucide-react";
import TitleSection from "./ui/TitleSection";

const socialLinks = [
  { icon: Github, href: "https://github.com/code-aur-error" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/amit-tiwari-1928a11b4/" },
  { icon: X, href: "https://x.com/aktsln28" },
  { icon: Mail, href: "mailto:aktsln28@gmail.com" },
];

export default function Contact() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({ name: "", email: "", message: "" });
  };

  const bgMain = theme === "light" ? "bg-gray-100 text-black" : "bg-[#14071a] text-white";
  const inputBg = theme === "light" ? "bg-white text-black" : "bg-[#1f0b27] text-white";
  const btnBg = theme === "light" ? "bg-yellow-400 text-black" : "bg-yellow-500 text-black";

  return (
    <div id="contact-me" className={`min-h-screen py-16 transition-colors duration-500 ${bgMain}`}>
      <TitleSection heading="Contact Me" paragraph="Feel free to reach out through the form below or via social links." />

      <div className="max-w-3xl mx-auto px-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${inputBg}`}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${inputBg}`}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${inputBg}`}
          />
          <button
            type="submit"
            className={`mt-2 px-6 py-3 rounded-lg font-semibold shadow ${btnBg} hover:scale-105 transition-transform`}
          >
            Send Message
          </button>
        </form>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-10">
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
                <Icon size={30} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
