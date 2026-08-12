import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  department: z.string().optional(),
});

export const pinSchema = z
  .object({
    password: z.string().min(1, "Enter your password"),
    newPin: z.string().regex(/^\d{4}$/, "PIN must be exactly 4 digits"),
    confirmPin: z.string().regex(/^\d{4}$/, "PIN must be exactly 4 digits"),
  })
  .refine((data) => data.newPin === data.confirmPin, {
    message: "PINs do not match",
    path: ["confirmPin"],
  });

export type ProfileInput = z.infer<typeof profileSchema>;
export type PinInput = z.infer<typeof pinSchema>;
