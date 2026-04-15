import api from "./axios";
import { API } from "./endpoints";

export const getUsers = (page: number) =>
  api.get(`${API.USERS}?page=${page}`);

export const getUserById = (id: number) =>
  api.get(`${API.USERS}/${id}`);

export const createUser = (data: FormData) =>
  api.post(API.USERS, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateUser = (id: number, data: FormData) =>
  api.put(`${API.USERS}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const deleteUser = (id: number) =>
  api.delete(`${API.USERS}/${id}`);