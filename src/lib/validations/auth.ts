import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  matricNumber: z
    .string()
    .min(4, "Enter a valid matric number")
    .regex(/^[A-Za-z0-9]+$/, "Matric number should not contain spaces or symbols"),
  email: z.string().email("Enter a valid email"),
  department: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Enter your password"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;