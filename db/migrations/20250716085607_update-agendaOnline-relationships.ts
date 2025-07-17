import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.alterTable("agendaOnline", (table) => {
        // Remove os campos antigos
        table.dropColumn("horario");
        table.dropColumn("servico");
        table.dropColumn("valor");

        // Adiciona os relacionamentos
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

        table.string("horario").notNullable();
        table.string("servico").notNullable();
        table.decimal("valor", 10, 2).notNullable();
    });
}

