import { useContext } from "react";
import { SkillContext, type SkillContextValue } from "../context/SkillContext";

export const useSkills = (): SkillContextValue => {
  const ctx = useContext(SkillContext);
  if (!ctx) throw new Error("useSkills must be used inside SkillProvider");
  return ctx;
};
