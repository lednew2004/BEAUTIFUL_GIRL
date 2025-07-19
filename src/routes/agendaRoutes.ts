import { FastifyInstance } from "fastify";
import { knex } from "../database";
import z from "zod";
import { randomUUID } from "node:crypto";

export async function agendaRoutes(app: FastifyInstance) {

    app.get("/agendaOnline", async () => {
        const agenda = await knex("agendaOnline").select();
        return agenda;
    });

    // Rota para pegar histórico do cliente pelo contato (ex: 86994410695)
    app.get("/agenda/historico/:contato", async (request, reply) => {
        const { contato } = request.params as { contato: string };

        const historico = await knex("agendaOnline")
            .where("contato", contato)
            .join("servicos", "agendaOnline.servico_id", "servicos.id")
            .join("horarios", "agendaOnline.horario_id", "horarios.id")
            .select(
                "agendaOnline.clienteNome",
                "agendaOnline.contato",
                "servicos.nameService",
                "servicos.valor",
                "horarios.data",
                "horarios.dia",
                "horarios.hora"
            );

        return historico;
    });

    app.post('/agendaOnline', async (request, reply) => {
        const bodySchema = z.object({
            clienteNome: z.string(),
            contato: z.string(),
            servico_id: z.string().uuid(),
            horario_id: z.string().uuid()
        });

        const { clienteNome, contato, servico_id, horario_id } = bodySchema.parse(request.body);

        await knex('agendaOnline').insert({
            id: randomUUID(),
            clienteNome,
            contato,
            servico_id,
            horario_id
        });

        reply.status(201).send({ message: 'Agendamento realizado!' });
    });

    app.get("/servicos", async () => {
        const servicos = await knex("servicos").select();
        return servicos;
    });

    app.post("/servicos", async (request, reply) => {
        const bodySchema = z.object({
            nameService: z.string(),
            duration: z.string(),
            valor: z.number()
        });

        const { nameService, duration, valor } = bodySchema.parse(request.body);

        await knex("servicos").insert({
            id: randomUUID(),
            nameService,
            duration,
            valor
        });

        return reply.status(201).send();
    });

    app.get("/horarios/disponiveis", async () => {
        const horariosLivres = await knex("horarios")
            .leftJoin("agendaOnline", "horarios.id", "agendaOnline.horario_id")
            .whereNull("agendaOnline.horario_id")
            .select("horarios.*");

        return horariosLivres;
    });

    app.post("/horarios", async (request, reply) => {
        const bodySchema = z.object({
            data: z.string(), // validador para string datetime ISO
            dia: z.string(),
            hora: z.string() // Se quiser, pode usar z.string().regex(...) para validar formato de hora
        });

        const { data, dia, hora } = bodySchema.parse(request.body);

        await knex("horarios").insert({
            id: randomUUID(),
            data,
            dia,
            hora
        });

        return reply.status(201).send();
    });

    app.delete("/agendaOnline/limpar", async (request, reply) => {
        await knex("agendaOnline").del(); // Apaga todos os registros da tabela
        return reply.status(200).send({ message: "Todos os agendamentos foram apagados." });
    });


    app.delete("/:id", async (request, reply) => {
        const paramsSchema = z.object({
            id: z.string()
        });

        const { id } = paramsSchema.parse(request.params);
        await knex("agendaOnline").where("id", id).del(); // Apaga todos os registros da tabela
        return reply.status(200).send({ message: "agendamento apagado." });
    });
}
