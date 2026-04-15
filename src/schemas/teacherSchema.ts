import { z } from "zod";

export const teacherSchema = z.object({
  name: z.string().min(1, "Name required"),

  email: z.string().email("Invalid email"),

  phone: z.string().min(10, "Phone must be 10 digits"),

  qualification: z.string().optional(),

  experience: z.string().optional(),
});

export type TeacherFormData = z.infer<typeof teacherSchema>;