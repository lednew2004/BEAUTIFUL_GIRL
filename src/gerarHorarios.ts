// scripts/gerarHorarios.ts
import { knex } from './database'; // ajuste o caminho conforme sua instância Knex
import { v4 as uuidv4 } from 'uuid';

async function gerarHorariosFinaisDeSemana() {
    const hoje = new Date();

    // 🧼 Remover horários antigos (antes de hoje)
    await knex('horarios').where('data', '<', hoje.toISOString().split('T')[0]).del();

    const horariosPorDia = ['09:00', '10:30', '13:00', '14:30', '16:00'];
    const novosHorarios = [];
    let diasCriados = 0;
    let data = new Date(hoje);

    while (diasCriados < 6) { // 3 finais de semana
        const diaSemana = data.getDay(); // 0 = domingo, 6 = sábado

        if (diaSemana === 0 || diaSemana === 6) {
            const diaStr = data.toLocaleDateString('pt-BR', { weekday: 'long' });
            const dataSQL = data.toISOString().split('T')[0];

            for (const hora of horariosPorDia) {
                novosHorarios.push({
                    id: uuidv4(),
                    data: dataSQL,
                    dia: diaStr,
                    hora
                });
            }

            diasCriados++;
        }

        data.setDate(data.getDate() + 1);
    }

    await knex('horarios').insert(novosHorarios);
    console.log(`✅ Inseridos ${novosHorarios.length} horários.`);
}

// Executa o script se rodar via terminal
if (require.main === module) {
    gerarHorariosFinaisDeSemana()
        .then(() => process.exit(0))
        .catch(err => {
            console.error('Erro ao gerar horários:', err);
            process.exit(1);
        });
}
