import { z } from "zod";

export const classSchema = z.object({
  name: z.string().min(1, "Name required"),
  section: z.string().optional(),
  subjectIds: z.array(z.number()).optional(),
});

export type ClassFormData = z.infer<typeof classSchema>;