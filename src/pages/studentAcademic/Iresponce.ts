
 
export interface ISubject {
  id: number;
  name: string;
}

export interface IClass {
  id: number;
  name: string;
  section: string;
}

export interface IStudent {
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
    aadhar: string;
}

export interface IAcademic {
    id: number;
    schoolId: number;
    studentId: number;
    classId: number;
    academicYear: string;
    status: string;
    startDate: string | null;
    endDate: string | null;
    createdAt: string;
    updatedAt: string;
    Student: IStudent;
    Class: IClass;
    Subjects: ISubject[];
}

