export type FeeType = {
  id: number;
  name: string;
  description?: string;
};

 export interface IFeeTypes{
    id: number;
    schoolId: number;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export type FeeStructure = {
  id: number;
  classId: number;
  className?: string;
  academicYear: string;
};