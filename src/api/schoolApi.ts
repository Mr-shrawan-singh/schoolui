import api from "./axios";
import { API } from "./endpoints";

export const getSchools = (page: number) =>
  api.get(`${API.SCHOOLS}?page=${page}`);

export const getSchoolById = (id: number) =>
  api.get(`${API.SCHOOLS}/${id}`);

export const createSchool = (data: FormData) =>
  api.post(API.SCHOOLS, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateSchool = (id: number, data: FormData) =>
  api.put(`${API.SCHOOLS}/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteSchool = (id: number) =>
  api.delete(`${API.SCHOOLS}/${id}`);