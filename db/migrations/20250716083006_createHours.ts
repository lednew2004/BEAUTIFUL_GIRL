import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("horarios", (table) => {
        table.uuid("id").primary();
        table.date("data").notNullable();
        table.string("dia").notNullable();
        table.time("hora").notNullable();
    });
};


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable("horarios");
};

