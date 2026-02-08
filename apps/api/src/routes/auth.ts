// import libs
import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";

// import validators
import loginCredentialsSchema from "@readlr/validators/dto/loginCredentialsSchema";
import type { User } from "@readlr/validators/dto/userSchema";

// import local
import { db } from "../db/connection.js";

type UserRow = User & { passwordHash: string };

export const authRoutes = async (app: FastifyInstance) => {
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

    const userDto: User = {
      id: user.id,
      userName: user.userName,
      userStatus: user.userStatus,
      userEmail: user.userEmail,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
    return reply.send(userDto);
  });
};
