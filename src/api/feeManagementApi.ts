import api from "./axios";
import { API } from "./endpoints";

// Student Fee
export const createStudentFee = (data: any) =>
  api.post(API.FEE_MANAGEMENT, data);

export const getStudentFees = (
  page: number,
  limit: number,
  search = "",
  sortBy = "createdAt",
  order = "DESC"
) =>
  api.get(
    `${API.FEE_MANAGEMENT}?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&order=${order}`
  );

export const getStudentFeeById = (id: number) =>
  api.get(`${API.FEE_MANAGEMENT}/${id}`);

export const deleteStudentFee = (id: number) =>
  api.delete(`${API.FEE_MANAGEMENT}/${id}`);

// Payment
export const makePayment = (data: any) =>
  api.post(`${API.FEE_MANAGEMENT}${API.FEE_PAYMENT}`, data);

export const getPayments = (studentFeeId: number) =>
  api.get(`${API.FEE_MANAGEMENT}/${API.FEE_PAYMENT}/${studentFeeId}`);