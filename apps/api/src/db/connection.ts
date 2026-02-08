// import libs
import knex from "knex";

// import local
import knexConfig from "../../knexfile.js";

export const db = knex(knexConfig);
