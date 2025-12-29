import { createContext } from "react";
import type { ISkills } from "../api/types";

export type SkillContextValue = {
  skills: ISkills[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addSkill: (data: Omit<ISkills, "_id">) => Promise<void>;
  editSkill: (id: string, data: Partial<ISkills>) => Promise<void>;
  removeSkill: (id: string) => Promise<void>;
};

export const SkillContext = createContext<SkillContextValue | undefined>(
  undefined
);
