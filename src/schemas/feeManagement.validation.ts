import { z } from "zod";

export const studentFeeSchema = z.object({
  studentAcademicId: z.object({
    label: z.string(),
    value: z.number(),
  }),
  feeStructureId: z.object({
    label: z.string(),
    value: z.number(),
  }),
});

export const paymentSchema = z.object({
  amount: z.number().positive("Amount must be positive"),
  paymentMode: z.string().min(1, "Payment mode required"),
});