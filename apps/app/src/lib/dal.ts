import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession, type SessionPayload } from "@/lib/auth/session";

export interface UserDTO {
  userId: string;
  userName: string;
}

export const verifySession = cache(async (): Promise<SessionPayload> => {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return session;
});

export async function getCurrentUser(): Promise<UserDTO> {
  const session = await verifySession();
  return {
    userId: session.userId,
    userName: session.userName,
  };
}
