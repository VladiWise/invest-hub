"use server";

import { auth } from "@/auth";

type User = {
  id: string;
  name: string;
  email: string;
};

export async function getCurrentUser(): Promise<User | undefined> {
  const session = await auth();

  return session?.user as User;
}