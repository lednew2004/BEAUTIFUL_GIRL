import { knex } from "../database";

declare module "knex/types/tables" {
    export interface Tables {
        agendaOnline: {
            id: string;
            clienteNome: string;
            contato: string;
            servico_id: string; // chave estrangeira para 'servicos'
            horario_id: string; // chave estrangeira para 'horarios'
        };

        servicos: {
            id: string;
            nameService: string;
            duration: string;
            valor: number;
        };

        horarios: {
            id: string;
            data: string; // ou Date se estiver usando date real
            dia: string;
            hora: string; // ou Date se estiver usando time real
        };
    }
}
