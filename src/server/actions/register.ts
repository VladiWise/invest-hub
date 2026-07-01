"use server";

import * as z from "zod";
import bcrypt from "bcryptjs";
import { RegisterSchema } from "@/features/auth";
import { getUserByEmail, createUser } from "@/server/services/user-service/UserService";


export async function register(values: z.infer<typeof RegisterSchema>) {

  const validated = RegisterSchema.safeParse(values);
  if (!validated.success) {
    return { success: false, message: "Ошибка валидации" };
  }

  const { fullName, email, password, confirmPassword } = validated.data;

  if (password !== confirmPassword) {
    return { success: false, message: "Пароли не совпадают" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const existingUser = await getUserByEmail(email);

  if (existingUser.user) {
    return { success: false, message: "Пользователь с таким email уже существует" };
  }

  const newUser = {
    name: fullName,
    email,
    password: hashedPassword,
  };

  return createUser(newUser);

}  