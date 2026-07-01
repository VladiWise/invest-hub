import NextAuth from "next-auth"
import authConfig from "@/auth.config"
// import User from "@/models/user";
import { getUserByEmail } from "@/server/services/user-service/UserService";
// import { getUserById } from "./services/UserService";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut
} = NextAuth({

  pages: {
    signIn: "/login",
    error: "/auth/error",
  },

  callbacks: {

    async session({ session, token }) {
      const resp = await getUserByEmail(session.user.email);
      if (!resp.user) {
        if (token.sub) {
          session.user.id = token.sub;
        }
        return session;
      }
      session.user.id = resp.user.id;
      return session;
    },
  },


  session: { strategy: "jwt" },
  ...authConfig
})

