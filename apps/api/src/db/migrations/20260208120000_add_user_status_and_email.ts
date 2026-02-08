// import libs
import type { Knex } from "knex";

export const up = async (knex: Knex): Promise<void> => {
  await knex.schema.alterTable("users", (table) => {
    table.text("userStatus").notNullable().defaultTo("enabled");
    table.text("userEmail").notNullable().defaultTo("");
  });
};

export const down = async (knex: Knex): Promise<void> => {
  await knex.schema.alterTable("users", (table) => {
    table.dropColumn("userStatus");
    table.dropColumn("userEmail");
  });
};
