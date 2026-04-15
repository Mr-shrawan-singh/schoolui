import api from "./axios";
import { API } from "./endpoints";

export const getTeachers = (page: number) =>
  api.get(`${API.TEACHERS}?page=${page}`);

export const getTeacherById = (id: number) =>
  api.get(`${API.TEACHERS}/${id}`);

export const createTeacher = (data: any) =>
  api.post(API.TEACHERS, data);

export const updateTeacher = (id: number, data: any) =>
  api.put(`${API.TEACHERS}/${id}`, data);

export const deleteTeacher = (id: number) =>
  api.delete(`${API.TEACHERS}/${id}`);