export interface ICV {
  _id?: string;
  headers?: string;
  professional_summary: string;
  skills?: string[];
  experience?: string[];
  projects?: string[];
  education?: string[];
  certifications_achievements?: string[];
  languages?: string[];
  interests?: string[];
  role?: string;
  mainCV?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface GenerateCVPayload {
  headerId?:string;
  professional_summary: string;
  role?: string;
  mainCV?: boolean;
  skillIds?: string[];
  experienceIds?: string[];
  projectIds?: string[];
  educationIds?: string[];
  certificationIds?: string[];
  interests?:string[];
  languages?:string[];
}
