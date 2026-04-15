import api from "./axios";

export const loginUser = (data: {
  email: string;
  password: string;
}) => api.post("/auth/login", data);