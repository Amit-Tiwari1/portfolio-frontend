// =====================
// Sub-skill categories
// =====================
export interface ISubSkillCategory {
  subskillcategoryname: string;
}

// =====================
// Sub-skill
// =====================
export interface ISubSkill {
  subskillname: string;
  /**
   * Stored as string because:
   * - inputs give string
   * - backend expects string
   */
  percentage: string;
  subskillcategories?: ISubSkillCategory[];
}

// =====================
// Skill (DB / API response)
// =====================
export interface ISkill {
  _id: string;
  mainskillname: string;
  rating: number;
  workingtimeinyear?: string;
  subskills?: ISubSkill[];
  createdAt?: string;
  updatedAt?: string;
}

// =====================
// Payload used when CREATING a skill
// ❌ NO _id here
// =====================
export interface CreateSkillPayload {
  mainskillname: string;
  rating: number;
  workingtimeinyear?: string;
  subskills?: ISubSkill[];
}

// =====================
// Payload used when UPDATING a skill
// _id goes in URL, not body
// =====================
export type UpdateSkillPayload = Partial<CreateSkillPayload>;
