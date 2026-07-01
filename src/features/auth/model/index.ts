import * as z from "zod";

export const LoginSchema = z.object({
  email: z.email("Введите корректный email"),
  password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
  remember: z.boolean().optional(),
});

export const RegisterSchema = z.object({
  fullName: z.string().min(2, "Имя должно быть не менее 2 символов"),
  email: z.email("Введите корректный email"),
  password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
  confirmPassword: z.string().min(8, "Пароль должен быть не менее 8 символов"),
});