import { getCliente } from "./auth.js";

export async function loadHistorico(mainContent) {
    const { nome, contato } = getCliente();

    if (!nome || !contato) {
        mainContent.innerHTML = "<p>Faça login para ver seu histórico.</p>";
        return;
    }

    try {
        const res = await fetch(`http://localhost:2020/agenda/agenda/historico/${contato}`);
        const historico = await res.json();

        if (!historico.length) {
            mainContent.innerHTML = "<p>Você ainda não tem agendamentos.</p>";
            return;
        }

        const container = document.createElement("div");
        container.id = "historico-container";

        historico.forEach(agendamento => {
            const dataObj = new Date(agendamento.data);
            const dataFormatada = `${String(dataObj.getDate()).padStart(2, "0")}/${String(dataObj.getMonth() + 1).padStart(2, "0")}/${dataObj.getFullYear()}`;
            const horaFormatada = agendamento.hora.slice(0, 5);

            const card = document.createElement("div");
            card.className = "historico-card";

            card.innerHTML = `
                <p><strong>Nome:</strong> ${agendamento.clienteNome}</p>
                <p><strong>Data:</strong> ${dataFormatada} (${agendamento.dia})</p>
                <p><strong>Hora:</strong> ${horaFormatada}</p>
                <p><strong>Serviço:</strong> ${agendamento.nameService}</p>
                <p><strong>Valor:</strong> R$ ${Number(agendamento.valor).toFixed(2).replace(".", ",")}</p>
            `;

            container.appendChild(card);
        });

        mainContent.innerHTML = "";
        mainContent.appendChild(container);
    } catch (err) {
        mainContent.innerHTML = "<p>Erro ao carregar histórico.</p>";
        console.error(err);
    }
}
