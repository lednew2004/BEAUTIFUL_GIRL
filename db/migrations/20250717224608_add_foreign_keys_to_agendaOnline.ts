import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable("agendaOnline", (table) => {
        table.uuid("servico_id").notNullable()
            .references("id").inTable("servicos")
            .onDelete("CASCADE");

        table.uuid("horario_id").notNullable()
            .references("id").inTable("horarios")
            .onDelete("CASCADE");
    });
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.alterTable("agendaOnline", (table) => {
        table.dropColumn("servico_id");
        table.dropColumn("horario_id");
    });
}
