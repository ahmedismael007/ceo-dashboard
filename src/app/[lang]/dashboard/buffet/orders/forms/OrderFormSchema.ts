import { z } from "zod";

export const orderSchema = z.object({
  user_id: z.coerce.number(),
  notes: z.string(),
  total: z.number().min(0),
  status: z.enum(["pending", "completed", "canceled"]).default("pending"),
});

export type OrderSchema = z.infer<typeof orderSchema>;
