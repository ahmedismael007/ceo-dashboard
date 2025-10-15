import { z } from "zod";

export const orderSchema = z.object({});

export type OrderSchema = z.infer<typeof orderSchema>;
