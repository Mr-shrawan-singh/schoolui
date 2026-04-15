import api from "./axios";
import { API } from "./endpoints";

export const getStudents = (page: number) =>
  api.get(`${API.STUDENTS}?page=${page}`);

export const getStudentById = (id: number) =>
  api.get(`${API.STUDENTS}/${id}`);

export const createStudent = (data: any) =>
  api.post(API.STUDENTS, data);

export const updateStudent = (id: number, data: any) =>
  api.put(`${API.STUDENTS}/${id}`, data);

export const deleteStudent = (id: number) =>
  api.delete(`${API.STUDENTS}/${id}`);