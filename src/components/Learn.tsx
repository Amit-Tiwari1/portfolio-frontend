import { useTheme } from "../context/ThemeContext";
import SectionDivider from "./ui/SectionDivider";
import { IoCopyOutline } from "react-icons/io5";
import TitleSection from "./ui/TitleSection";

export default function Learn() {
  const { theme } = useTheme();

  const bgMain = theme === "light" ? "bg-gray-100 text-black" : "bg-[#14071a] text-white";
  const bgInput = theme === "light" ? "bg-white text-black font-bold" : "bg-[#14071a text-white] font-bold"

  return (
    <div className={`min-h-screen transition-colors duration-500 ${bgMain}`}>
      <SectionDivider
        items={[
          {
            icon: (
              <IoCopyOutline
                size={30}
                color={theme === "light" ? "black" : "white"}
              />
            ),
            text: "Learning search and filter",
          },
        ]}
      />
      <TitleSection
        heading="Learning Filters"
        paragraph="We will learn how to build search filters, copy-to-clipboard, and more cool things."
        
      />
      {/* filter section */}
      <div className="flex justify-center items-center gap-5">
        <input type="text" placeholder="Search..." className={`border py-2 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${bgInput}`}/>
        <select name="" id="" className={`border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${bgInput} `}>
        <option value="">hello</option>
        <option value="">hello2</option>
        </select>
        <select className={`border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f7ba2b] ${bgInput} `}>
          <option value="">hello</option>
          <option value="">hello2</option>

        </select>

      </div>

      <div className="grid md:grid-cols-2 gap-6 px-6 max-w-6xl mx-auto">
        <div className={`${bgMain} h-24 border rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform`}>
          <img src="" alt="" className="w-full h-48 border border-pink-700 object-cover"/>

        </div>
      </div>

    </div>
  );
}
