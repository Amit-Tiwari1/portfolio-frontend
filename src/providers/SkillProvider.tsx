import { useEffect, useState, type ReactNode } from "react";
import type { ISkills } from "../api/types";
import {
  createNewSkill,
  deleteSkill,
  getAllSkills,
  updateSkill,
} from "../api/skill.service";
import { SkillContext } from "../context/SkillContext";
import type { CreateSkillPayload } from "../types/skillTypes";

export const SkillProvider = ({ children }: { children: ReactNode }) => {
  const [skills, setSkills] = useState<ISkills[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const data = await getAllSkills();
      if (data.success) {
        setSkills(data.data);
        setError(null);
      }
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to fetch skills");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const addSkill = async (skill: Omit<ISkills, "_id">) => {
    const sanitizedSkill: CreateSkillPayload = {
      mainskillname: skill.mainskillname,
      rating: skill.rating,
      workingtimeinyear: skill.workingtimeinyear,
      subskills: skill.subskills?.map((sub) => ({
        ...sub,
        percentage: String(sub.percentage),
      })),
    };

    await createNewSkill(sanitizedSkill);
    await fetchSkills();
  };

  const editSkill = async (id: string, skill: Partial<ISkills>) => {
    const sanitizedSkill: Partial<CreateSkillPayload> = {
      ...skill,
      subskills: skill.subskills?.map((sub) => ({
        ...sub,
        percentage: String(sub.percentage),
      })),
    };

    await updateSkill(id, sanitizedSkill);
    await fetchSkills();
  };

  const removeSkill = async (id: string) => {
    await deleteSkill(id);
    await fetchSkills();
  };

  return (
    <SkillContext.Provider
      value={{
        skills,
        loading,
        error,
        refresh: fetchSkills,
        addSkill,
        editSkill,
        removeSkill,
      }}
    >
      {children}
    </SkillContext.Provider>
  );
};
