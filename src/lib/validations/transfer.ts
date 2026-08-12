import { z } from "zod";

export const transferSchema = z.object({
  accountNumber: z.string().min(5, "Enter a valid account number"),
  amount: z.coerce.number().positive("Amount must be greater than ₦0"),
  description: z.string().optional(),
});

export type TransferInput = z.infer<typeof transferSchema>;
