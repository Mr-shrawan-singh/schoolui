import { z } from "zod";

export const teacherAssignmentSchema = z.object({
  teacherId: z.number(),

  classIds: z.array(z.number()).min(1, "Select at least one class"),

  subjectIds: z.array(z.number()).min(1, "Select at least one subject"),
});

export type TeacherAssignmentFormData = z.infer<
  typeof teacherAssignmentSchema
>;