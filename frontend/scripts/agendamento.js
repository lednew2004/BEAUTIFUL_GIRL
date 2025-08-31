import { getCliente } from "./auth.js";
import { closeModal } from "./modal.js";
import { activateSection } from "./sections.js";

export async function confirmAgendamento(horarioId, servico) {
    const { nome, contato } = getCliente();

    if (!nome || !contato) {
        alert("Você precisa fazer login antes de agendar.");
        closeModal();
        return;
    }

    if (!servico) {
        alert("Selecione um serviço antes.");
        closeModal();
        return;
    }

    const body = {
        clienteNome: nome,
        contato,
        servico_id: servico.id,
        horario_id: horarioId,
    };

    try {
        const res = await fetch("http://localhost:2020/agenda/agendaOnline", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (res.ok) {
            alert(`Agendamento confirmado para ${nome}!`);
            closeModal();
            activateSection("historico");
        } else {
            throw new Error("Falha ao agendar");
        }
    } catch (err) {
        console.error(err);
        alert("Erro ao confirmar agendamento.");
    }
}
