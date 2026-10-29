import { z } from "zod";

export const registerSchema = z.object({
  firstname: z
    .string()
    .min(2, "Firstname must be at least 2 characters"),

  lastname: z
    .string()
    .min(2, "Lastname must be at least 2 characters"),

  email: z
    .string()
    .min(2, "Email is required").email("Enter a valid email address"),
  

  password: z
    .string()
    .min(6, "Password must be at least 8 characters"),

  confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export type RegisterFormData = z.infer<typeof registerSchema>;



export const loginSchema = z.object({

  email: z
    .string()
    .min(2, "Email is required").email("Enter a valid email address"),
  

  password: z
    .string()
    .min(6, "Password must be at least 8 characters"),

})

export type LoginFormData = z.infer<typeof loginSchema>;







