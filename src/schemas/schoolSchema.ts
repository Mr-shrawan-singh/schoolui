import { z } from "zod";

export const schoolSchema = z.object({
  name: z.string().min(1, "Name is required"),

  email: z.string().email("Invalid email"),

  phone: z.string().min(10).max(10),

  address: z.string().min(1, "Address required"),

  principalName: z.string().optional(),

  establishedYear: z.string().optional(),

  board: z.string().optional(),

  website: z.string().optional(),

  image: z.any().optional(),
});

export type SchoolFormData = z.infer<typeof schoolSchema>;