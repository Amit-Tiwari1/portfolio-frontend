import { SiFrontendmentor, SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3, SiExpress, SiMongodb, SiMysql, SiPostgresql, SiKubernetes, } from "react-icons/si";
import { MdDeveloperBoard } from "react-icons/md";
import { GiDatabase } from "react-icons/gi";
import { TbTransformPoint } from "react-icons/tb";
import { FaServer, FaNodeJs } from "react-icons/fa";

export const skills = [
  {
    main: "Frontend",
    icon: SiFrontendmentor,
    subSkills: [
      { name: "React", icon: SiReact, categories: ["Hooks", "Virtual DOM", "State Management", "Content API", "Redux Toolkit"] },
      { name: "HTML", icon: SiHtml5, categories: [] },
      { name: "CSS", icon: SiCss3, categories: [] },
      { name: "Javascript", icon: SiJavascript, categories: [] },
      { name: "Next.js", icon: SiNextdotjs, categories: ["Server-side Rendering", "Static Generation"] },
      { name: "TypeScript", icon: SiTypescript, categories: [] }
    ]
  },
  {
    main: "Backend",
    icon: MdDeveloperBoard,
    subSkills: [
      { name: "Node.js", icon: FaNodeJs, categories: [] },
      { name: "Express", icon: SiExpress, categories: [] },
      { name: "TypeScript", icon: SiTypescript, categories: [] },
      { name: "REST API", icon: MdDeveloperBoard, categories: [] }
    ]
  },
  {
    main: "Database",
    icon: GiDatabase,
    subSkills: [
      { name: "MongoDB", icon: SiMongodb, categories: [] },
      { name: "MySQL", icon: SiMysql, categories: [] },
      { name: "PostgreSQL", icon: SiPostgresql, categories: [] }
    ]
  },
  {
    main: "DevOps",
    icon: FaServer,
    subSkills: [
      { name: "Kubernetes", icon: SiKubernetes, categories: [] },
      { name: "AWS", icon: SiFrontendmentor, categories: [] },
      { name: "Azure", icon: SiFrontendmentor, categories: [] }
    ]
  },
  {
    main: "WebDev",
    icon: TbTransformPoint,
    subSkills: [
      { name: "Responsive Design", icon: TbTransformPoint, categories: [] },
      { name: "Performance Optimization", icon: TbTransformPoint, categories: [] }
    ]
  }
];
