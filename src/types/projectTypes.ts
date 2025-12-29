export interface ITechnology {
  techname: string;
  usedfor: string;
}

export interface IProject {
  _id: string;
  projectname: string;
  description: string;
  technologiesused?: ITechnology[];
  gitHuborliveurl: string;
  projectthumbnail?: string | null;
  projectType?: string | null; 
  tags?: string[];             
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectPayload {
  projectname: string;
  description: string;
  technologiesused?: ITechnology[];
  gitHuborliveurl: string;
  projectType?: string | null;
  tags?: string[];         
  projectthumbnail?: File | null;
}


export type UpdateProjectPayload = Partial<CreateProjectPayload>;

