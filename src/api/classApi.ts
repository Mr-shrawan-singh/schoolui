import api from "./axios";
import { API } from "./endpoints";

export const getClasses = (page: number) =>
  api.get(`${API.CLASSES}?page=${page}`);

export const getClassById = (id: number) =>
  api.get(`${API.CLASSES}/${id}`);

export const createClass = (data: any) =>
  api.post(API.CLASSES, data);

export const updateClass = (id: number, data: any) =>
  api.put(`${API.CLASSES}/${id}`, data);

export const deleteClass = (id: number) =>
  api.delete(`${API.CLASSES}/${id}`);