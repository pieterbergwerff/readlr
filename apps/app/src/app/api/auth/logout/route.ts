// import libs
import { NextResponse } from "next/server";

// import local
import { deleteSession } from "@/lib/auth/session";

export const POST = async (request: Request) => {
  await deleteSession();
  return NextResponse.redirect(new URL("/login", request.url), 303);
};
