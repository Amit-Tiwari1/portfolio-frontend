import { ImCross } from "react-icons/im";
import { RiListCheck } from "react-icons/ri";
import {
  MdSpaceDashboard,
  MdCastForEducation,
  MdExplicit,
} from "react-icons/md";
import { SiBloglovin } from "react-icons/si";
import { GrCertificate } from "react-icons/gr";
import { GiFilmProjector, GiSkills } from "react-icons/gi";
import { PiReadCvLogoDuotone } from "react-icons/pi";
import { IoSettingsSharp, IoLogOutOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const menuItems = [
  { icon: <MdSpaceDashboard />, label: "Dashboard", path: "" },
  { icon: <SiBloglovin />, label: "Blog", path: "blog" },
  { icon: <GrCertificate />, label: "Certificate", path: "certificate" },
  { icon: <GiFilmProjector />, label: "Projects", path: "projects" },
  { icon: <GiSkills />, label: "Skills", path: "skills" },
  { icon: <MdCastForEducation />, label: "Education", path: "education" },
  { icon: <MdExplicit />, label: "Experience", path: "experience" },
  { icon: <PiReadCvLogoDuotone />, label: "CV", path: "cv" },
  { icon: <IoSettingsSharp />, label: "Settings", path: "settings" },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const auth = useContext(AuthContext);

  return (
    <aside
      className={`relative bg-slate-700 text-white h-dvh
      transition-all duration-300 ease-in-out
      ${isOpen ? "w-60" : "w-16"}`}
    >
      <div className="flex items-center justify-between p-4">
        <span
          className={`font-bold text-sm transition-all duration-300
          ${isOpen ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}
        >
          Dashboard-Info
        </span>

        <button onClick={() => setIsOpen(!isOpen)} className="text-xl">
          {isOpen ? <ImCross /> : <RiListCheck />}
        </button>
      </div>

      <ul className="px-2 space-y-2">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md transition-all
              ${isOpen ? "justify-start" : "justify-center"}
              ${isActive ? "bg-slate-600" : "hover:bg-slate-600"}`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span
              className={`transition-all duration-300 whitespace-nowrap
              ${isOpen ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}
            >
              {item.label}
            </span>
          </NavLink>
        ))}
      </ul>

     
      <div className="absolute bottom-4 left-0 right-0 px-2">
        <button
          onClick={auth?.logout}
          className={`flex items-center gap-3 p-3 rounded-md
          bg-red-600 hover:bg-red-700 transition-all
          ${isOpen ? "justify-start" : "justify-center"}`}
        >
          <IoLogOutOutline className="text-lg" />
          <span
            className={`transition-all duration-300 whitespace-nowrap
            ${isOpen ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}
          >
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}
