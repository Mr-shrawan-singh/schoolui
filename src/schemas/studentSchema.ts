import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email().optional(),
  phone: z.string().min(10),
  address: z.string().min(1),
  aadhar: z.string().length(12),
});

export type StudentFormData = z.infer<typeof studentSchema>;