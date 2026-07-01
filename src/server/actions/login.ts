"use server";

import * as z from "zod";
import { LoginSchema } from "@/features/auth";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/paths";
export async function login(values: z.infer<typeof LoginSchema>) {

  const validated = LoginSchema.safeParse(values);
  if (!validated.success) {
    return { success: false, message: "Ошибка валидации" };
  }


  try {
    await signIn("credentials", {
      email: validated.data.email,
      password: validated.data.password,
      redirectTo: DEFAULT_LOGIN_REDIRECT
    });

  } catch (error: unknown) {

    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { success: false, message: "Неправильный логин или пароль" };

        default:
          return { success: false, message: "Ошибка при входе в систему" };
      }
    }

    throw error;
  }


  return { success: true, message: "Вход в систему выполнен успешно" };
}  