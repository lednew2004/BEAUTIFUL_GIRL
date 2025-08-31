import { showLoader, hideLoader } from "./loader.js";
import { confirmAgendamento } from "./agendamento.js";

let servicoSelecionado = null;

export function setServicoSelecionado(servico) {
    servicoSelecionado = servico;
}

export function getServicoSelecionado() {
    return servicoSelecionado;
}

export async function loadHorarios() {
    showLoader();
    try {
        const res = await fetch("http://localhost:2020/agenda/horarios/disponiveis");
        const horarios = await res.json();
        const container = document.getElementById("horariosCards");
        container.innerHTML = "";

        if (!horarios.length) {
            container.innerHTML = "<p>Nenhum horário disponível.</p>";
            return;
        }

        horarios.forEach(h => {
            const card = document.createElement("div");
            card.className = "horario-card";

            const dataObj = new Date(h.data);
            const dataFormatada = `${dataObj.getDate().toString().padStart(2, "0")}/${(dataObj.getMonth() + 1).toString().padStart(2, "0")}/${dataObj.getFullYear()}`;
            const horaFormatada = h.hora.slice(0, 5);

            card.textContent = `${dataFormatada} (${h.dia}) — ${horaFormatada}`;
            card.dataset.id = h.id;

            card.addEventListener("click", () => {
                confirmAgendamento(h.id, servicoSelecionado);
            });

            container.appendChild(card);
        });
    } catch (err) {
        document.getElementById("horariosCards").innerHTML = "<p>Erro ao carregar horários.</p>";
        console.error(err);
    } finally {
        hideLoader();
    }
}
