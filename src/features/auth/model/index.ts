import * as z from "zod";

export const LoginSchema = z.object({
  email: z.email("Введите корректный email"),
  password: z.string().min(8, "Пароль должен быть не менее 8 символов"),
  remember: z.boolean().optional(),
});