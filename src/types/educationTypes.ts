export interface IEducation {
  _id?: string;
  degreename: string;
  institution: string;
  duration: string;
  percentageorCGPA?: string;
  relevantcoursework?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateEducationPayload {
  degreename: string;
  institution: string;
  duration: string;
  percentageorCGPA?: string;
  relevantcoursework?: string;
}

export type UpdateEducationPayload = Partial<CreateEducationPayload>;
