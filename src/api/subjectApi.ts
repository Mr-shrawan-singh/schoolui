import api from "./axios";
import { API } from "./endpoints";

export  const getSubjectsByClassIds =(classIds: number[]) =>
  api.get(`${API.SUBJECTS}?classId=${classIds.join(",")}`);

export const getSubjects = (page: number) =>
  api.get(`${API.SUBJECTS}?page=${page}`);

export const getSubjectById = (id: number) =>
  api.get(`${API.SUBJECTS}/${id}`);

export const createSubject = (data: any) =>
  api.post(API.SUBJECTS, data);

export const updateSubject = (id: number, data: any) =>
  api.put(`${API.SUBJECTS}/${id}`, data);

export const deleteSubject = (id: number) =>
  api.delete(`${API.SUBJECTS}/${id}`);