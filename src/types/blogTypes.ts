
export interface IBlogType {
    _id: string;
    name: string;
  }
  
  export interface IHashtag {
    _id: string;
    name: string;
    description:string;
  }
  

  export interface IBlog {
    _id?: string;
    thumbnail?: string | null;
    type: IBlogType;              
    hashtags: IHashtag[];       
    title: string;
    content: string;
    code?: string | null;
    createdAt?: string;
    updatedAt?: string;
  }
  

  export interface CreateBlogPayload {
    title: string;
    content: string;
    type: string;                 
    hashtags: string[];           
    code?: string | null;
    thumbnail?: File | null;     
  }
  

  export type UpdateBlogPayload = Partial<CreateBlogPayload>;
  