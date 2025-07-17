import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("agendaOnline", (table) => {
        table.uuid("id").primary();
        table.string("clienteNome").notNullable();
        table.string("contato", 20).notNullable();
        // Não inclua relacionamentos ainda, só os campos simples
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable("agendaOnline");
}
