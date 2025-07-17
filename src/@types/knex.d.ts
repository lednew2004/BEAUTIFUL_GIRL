// src/types/knex.d.ts ou onde estiver seu arquivo de tipos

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
            data: string;  // data real
            dia: string;
            hora: string;  // hora real
        };
    }
}
