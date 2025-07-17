import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("agendaOnline", (table) => {
        table.uuid("id").primary();
        table.string("horario");
        table.string("clienteNome").notNullable();
        table.string("contato", 20).notNullable();
        table.string("servico").notNullable();
        table.decimal("valor", 10, 2).notNullable();
    });
};


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable("agendaOnline");
};
