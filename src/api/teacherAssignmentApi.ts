import api from "./axios";

export const assignTeacherApi = (data: any) =>
  api.post("/teacher_assignments", data);

export const getTeacherReportApi = (
  teacherId: number,
  from: string,
  to: string
) =>
  api.get(`/teacher_assignments/report/${teacherId}?from=${from}&to=${to}`);