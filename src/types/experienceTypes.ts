export type JobType = "Remote" | "WFH" | "Client Location" | "WFO";

export interface IExperience {
  _id?: string;
  jobtitle: string;
  companyname: string;
  startdate: string;
  enddate: string;
  location: string;
  jobtype: JobType;
  responsibilities: string;
  achievements?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateExperiencePayload {
  jobtitle: string;
  companyname: string;
  startdate: string;
  enddate: string;
  location: string;
  jobtype: JobType;
  responsibilities: string;
  achievements?: string;
}

export type UpdateExperiencePayload = Partial<CreateExperiencePayload>;
