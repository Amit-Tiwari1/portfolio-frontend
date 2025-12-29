
export interface ICertificate {
  _id: string;
  certificatename: string;
  startdate: string;
  institutionname: string;
  description: string;
  certificateimg?: string;
  createdAt?: string;
  updatedAt?: string;
}


export interface CreateCertificatePayload {
  certificatename: string;
  startdate: string;
  institutionname: string;
  description: string;
  certificateimg?: File;
}


export interface UpdateCertificatePayload {
  certificatename?: string;
  startdate?: string;
  institutionname?: string;
  description?: string;
  certificateimg?: File;
}
