import fastify from "fastify";
import { env } from "./env";
import { agendaRoutes } from "./routes/agendaRoutes";
import fastifyCors from "@fastify/cors";

const app = fastify();

app.register(fastifyCors, { origin: "*" });

app.register(agendaRoutes, { prefix: "agenda" });

app.listen({
    host: ("RENDER " in process.env) ? "0.0.0.0" : "localhost",
    port: env.PORT
}).then(() => { console.log(`Server running in PORT ${env.PORT}`) })