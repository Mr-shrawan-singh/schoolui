import api from "./axios";
import { API } from "./endpoints";

export const createAcademic = (data: any) =>
  api.post(API.STUDENT_ACADEMIC, data);

export const getAcademic = (page: number) =>
  api.get(`${API.STUDENT_ACADEMIC}?page=${page}`);

export const promoteStudent = (data: any) =>
  api.post(`${API.STUDENT_ACADEMIC}/promote`, data);

export const deleteAcademic = (id: number) =>
  api.delete(`${API.STUDENT_ACADEMIC}/${id}`);

export const getAcademicById = (id: number) =>
  api.get(`${API.STUDENT_ACADEMIC}/${id}`);

export const updateAcademic = (id: number, data: any) =>
  api.put(`${API.STUDENT_ACADEMIC}/${id}`, data);