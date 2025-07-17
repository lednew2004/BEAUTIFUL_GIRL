import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("servicos", (table) => {
        table.uuid("id").primary();
        table.string("nameService").notNullable();
        table.string("duration").notNullable();
        table.decimal("valor", 10, 2).notNullable();
    });
};


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable("servicos")
}

