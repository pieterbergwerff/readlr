// import libs
import type { Knex } from "knex";

export const up = async (knex: Knex): Promise<void> => {
  await knex.schema.createTable("users", (table) => {
    table.text("id").primary();
    table.text("userName").unique().notNullable();
    table.text("passwordHash").notNullable();
    table.text("createdAt").notNullable();
    table.text("updatedAt").notNullable();
  });
};

export const down = async (knex: Knex): Promise<void> => {
  await knex.schema.dropTableIfExists("users");
};
