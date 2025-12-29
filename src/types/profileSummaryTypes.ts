export interface IProfileSummary {
  _id?: string;
  role: string;
  summary: string;
}

export interface CreateProfileSummaryPayload {
  role: string;
  summary: string;
}

export interface UpdateProfileSummaryPayload {
  summary: string;
}
