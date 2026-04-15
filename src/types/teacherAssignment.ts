export type DayOfWeek = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";

export interface AssignmentSlot {
  classId: number;
  subjectId: number;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
}

export interface AssignmentPayload {
  teacherId: number;
  startDate: string;
  assignments: AssignmentSlot[];
}

export interface Teacher {
  id: number;
  name: string;
}

export interface Subject {
  id: number;
  name: string;
}

export interface ClassType {
  id: number;
  name: string;
  Subjects: Subject[];
}