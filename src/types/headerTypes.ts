export interface ILocation {
  city?: string;
  country?: string;
  pin?: number;
}

export interface ISocialMedia {
  name?: string;
  url?: string;
}

export interface IHeader {
  _id?: string;
  fullname: string;
  phone: string;
  email: string;
  jobtitle: string;
  location?: ILocation;
  socialmediadetails?: ISocialMedia[];
  createdAt?: string;
  updatedAt?: string;
}


export interface HeaderPayload {
  fullname: string;
  phone: string;
  email: string;
  jobtitle: string;
  location?: ILocation;
  socialmediadetails?: ISocialMedia[];
}
