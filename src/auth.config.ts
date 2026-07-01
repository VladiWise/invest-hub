import bcrypt from "bcryptjs"
import type { NextAuthConfig } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { LoginSchema } from "@/features/auth"
import { getUserByEmail } from "@/server/services/user-service/UserService"
import Google from "next-auth/providers/google"
import Yandex from "next-auth/providers/yandex"

export default {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Yandex({
      clientId: process.env.YANDEX_CLIENT_ID,
      clientSecret: process.env.YANDEX_CLIENT_SECRET,
      authorization: {
        url: "https://oauth.yandex.ru/authorize",
        params: {
          scope: "login:email login:info login:avatar",
        },
      },
    }),

    Credentials({
      credentials: {
        username: { label: "Username" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials);

        if (validatedFields.success) {
          const { email, password } = validatedFields.data;

          const result = await getUserByEmail(email);

          if (!result.user || !result.user.password) return null;

          const passwordsMatch = await bcrypt.compare(password, result.user.password);

          if (passwordsMatch) return result.user;
        }
        return null;
      }
    })
  ]
} satisfies NextAuthConfig