import api from "./axios";
import { API } from "./endpoints";

export const createFeeStructure = (data: any) =>
  api.post(API.FEE_STRUCTURES, data);

export const updateFeeStructure = (id: number, data: any) =>
  api.put(`${API.FEE_STRUCTURES}/${id}`, data);

export const getFeeStructures = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: string
) =>
  api.get(
    `${API.FEE_STRUCTURES}?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&order=${order}`
  );

export const getFeeStructureById = (id: number) =>
  api.get(`${API.FEE_STRUCTURES}/${id}`);

export const deleteFeeStructure = (id: number) =>
  api.delete(`${API.FEE_STRUCTURES}/${id}`);