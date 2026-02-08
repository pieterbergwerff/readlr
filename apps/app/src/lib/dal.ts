import "server-only";

// import libs
import { cache } from "react";
import { redirect } from "next/navigation";

// import validators
import type { User } from "@readlr/validators/dto/userSchema";

// import local
import { getSession, type SessionPayload } from "@/lib/auth/session";

export const verifySession = cache(async (): Promise<SessionPayload> => {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return session;
});

export const getCurrentUser = async (): Promise<Pick<User, "id" | "userName">> => {
  const session = await verifySession();
  return {
    id: session.userId,
    userName: session.userName,
  };
};
