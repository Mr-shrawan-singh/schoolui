import api from "./axios";
import { API } from "./endpoints";

export const createFeeStructureDetail = (data: any) =>
  api.post(API.FEE_STRUCTURE_DETAILS, data);

export const updateFeeStructureDetail = (id: number, data: any) =>
  api.put(`${API.FEE_STRUCTURE_DETAILS}/${id}`, data);

export const getFeeStructureDetails = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: string
) =>
  api.get(
    `${API.FEE_STRUCTURE_DETAILS}?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&order=${order}`
  );

export const getFeeStructureDetailById = (id: number) =>
  api.get(`${API.FEE_STRUCTURE_DETAILS}/${id}`);

export const deleteFeeStructureDetail = (id: number) =>
  api.delete(`${API.FEE_STRUCTURE_DETAILS}/${id}`);