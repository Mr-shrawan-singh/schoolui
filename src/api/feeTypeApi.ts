import api from "./axios";
import { API } from "./endpoints";
export const createFeeType = (data: any) =>
    api.post(API.FEE_TYPES, data);

export const updateFeeType = (id: number, data: any) =>
    api.put(`${API.FEE_TYPES}/${id}`, data);

export const getFeeTypes = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: string
) =>
  api.get(
    `${API.FEE_TYPES}?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&order=${order}`
  );


export const getFeeTypeById = (id: number) =>
  api.get(`${API.FEE_TYPES}/${id}`);

export const deleteFeeType = (id: number) =>
  api.delete(`${API.FEE_TYPES}/${id}`); 
