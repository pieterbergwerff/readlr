// import libs
import type { Knex } from "knex";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

export const seed = async (knex: Knex): Promise<void> => {
  const userName = process.env["ROOT_USERNAME"] ?? "root";
  const password = process.env["ROOT_PASSWORD"] ?? "12345";

  const existing = await knex("users").where({ userName }).first();
  if (existing) {
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const now = new Date().toISOString();

  await knex("users").insert({
    id: randomUUID(),
    userName,
    passwordHash,
    userStatus: "enabled",
    userEmail: "",
    createdAt: now,
    updatedAt: now,
  });
};
