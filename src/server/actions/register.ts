"use server";

import * as z from "zod";
import bcrypt from "bcryptjs";
import { RegisterSchema } from "@/features/auth";


export async function register(values: z.infer<typeof RegisterSchema>) {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const validated = RegisterSchema.safeParse(values);
  if (!validated.success) {
    return { success: false, message: "Ошибка валидации" };
  }

  const { fullName, email, password, confirmPassword } = validated.data;

  if (password !== confirmPassword) {
    return { success: false, message: "Пароли не совпадают" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const existingUser = null

  if (existingUser) {
    return { success: false, message: "Пользователь с таким email уже существует" };
  }



  return { success: true, message: "Регистрация выполнена успешно" };
}  