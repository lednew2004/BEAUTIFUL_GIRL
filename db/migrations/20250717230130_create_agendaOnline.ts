import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("agendaOnline", (table) => {
        table.uuid("id").primary();
        table.string("clienteNome").notNullable();
        table.string("contato", 20).notNullable();

        table.uuid("servico_id").notNullable()
            .references("id").inTable("servicos")
            .onDelete("CASCADE");

        table.uuid("horario_id").notNullable()
            .references("id").inTable("horarios")
            .onDelete("CASCADE");
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable("agendaOnline");
}
