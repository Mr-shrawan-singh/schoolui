import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(1, "Name is required"),

  email: z.string().email("Invalid email"),

  password: z.string().min(6, "Minimum 6 characters"),

  phone: z
    .string()
    .min(10, "Phone must be 10 digits")
    .max(10, "Phone must be 10 digits"),

  address: z.string().min(1, "Address is required"),

  aadhar: z
    .string()
    .min(12, "Aadhar must be 12 digits")
    .max(12, "Aadhar must be 12 digits"),

  image: z.any().optional(), // file
});

export type UserFormData = z.infer<typeof userSchema>;