// import libs
import { NextResponse } from "next/server";

// import validators
import loginCredentialsSchema from "@readlr/validators/dto/loginCredentialsSchema";
import type { User } from "@readlr/validators/dto/userSchema";

// import local
import { createSession } from "@/lib/auth/session";

export const POST = async (request: Request) => {
  const body: unknown = await request.json();

  const parseResult = loginCredentialsSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const { userName, password } = parseResult.data;
  const apiUrl = process.env["API_URL"] ?? "http://localhost:4000";

  const response = await fetch(`${apiUrl}/auth/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userName, password }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const user = (await response.json()) as User;
  await createSession(user.id, user.userName);

  return NextResponse.json({ success: true });
};
