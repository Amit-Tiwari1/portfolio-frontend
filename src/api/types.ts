export interface ISubSkill {
    subskillname: string;
    percentage:string;
    subskillcategories?: { subskillcategoryname: string }[];
}

export interface ISkills {
    _id?: string;
    mainskillname: string;
    rating: number;
    workingtimeinyear?: string;
    subskills?: ISubSkill[];
}
