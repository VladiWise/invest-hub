"use server";

import * as z from "zod";
import { LoginSchema } from "@/features/auth";


export async function login(values: z.infer<typeof LoginSchema>) {

  await new Promise((resolve) => setTimeout(resolve, 3000));

  const validated = LoginSchema.safeParse(values);
  if (!validated.success) {
    return { success: false, message: "Ошибка валидации" };
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { success: true, message: "Вход в систему выполнен успешно" };
}  