import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";
import loginCredentialsSchema from "@readlr/validators/loginCredentialsSchema";
import { db } from "../db/connection.js";

interface UserRow {
  id: string;
  userName: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export async function authRoutes(app: FastifyInstance) {
  app.post("/auth/validate", async (request, reply) => {
    const parseResult = loginCredentialsSchema.safeParse(request.body);
    if (!parseResult.success) {
      return reply.status(400).send({ error: "Invalid request body" });
    }

    const { userName, password } = parseResult.data;

    const user = await db<UserRow>("users").where({ userName }).first();
    if (!user) {
      return reply.status(401).send({ error: "Invalid credentials" });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.status(401).send({ error: "Invalid credentials" });
    }

    return reply.send({ id: user.id, userName: user.userName });
  });
}
