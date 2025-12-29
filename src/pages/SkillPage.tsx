import Skill from '../components/Skill';
import SectionDivider from "../components/ui/SectionDivider";
import { SiFrontendmentor } from "react-icons/si";
import { MdDeveloperBoard } from "react-icons/md";
import { GiDatabase } from "react-icons/gi";
import { TbTransformPoint } from "react-icons/tb";
import { FaServer } from "react-icons/fa";
function SkillPage() {
    const items = [
        {
          icon: <SiFrontendmentor size={30} />,
          text: "Frontend:- HTML | CSS | Javascript | React | Typescript | Next ",
        },
        {
          icon: <MdDeveloperBoard size={30} />,
          text: "Backend:- Node | Express | Typescript | RestAPI | Next ",
        },
        {
          icon: <GiDatabase size={30} />,
          text: "Database:- MongoDB | Mysql | SQL | Postgray ",
        },
        {
          icon: <TbTransformPoint size={30} />,
          text: "ORM:- Prisma | Mongoose | Sequlize ",
        },
        {
          icon: <FaServer size={30} />,
          text: "Server:- Kubarnet | AWS | Azur ",
        },
      ];
   
      
  return (
    <>
    <SectionDivider items={items}/>
    <Skill />
    </>
  )
}

export default SkillPage;
