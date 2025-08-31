import { getCliente } from "./auth.js";
import { showLoader, hideLoader } from "./loader.js";
import { openModal } from "./modal.js";
import { loadHorarios, setServicoSelecionado } from "./horarios.js";

export async function loadServicos(mainContent) {
    showLoader();
    try {
        const res = await fetch("http://localhost:2020/agenda/servicos");
        const servicos = await res.json();
        mainContent.innerHTML = "";

        servicos.forEach(servico => {
            const card = document.createElement("div");
            card.className = "servico-card";
            card.dataset.id = servico.id;

            card.innerHTML = `
                <div class="servico-title">${servico.nameService}</div>
                <div class="servico-info">Valor: R$ ${Number(servico.valor).toFixed(2).replace(".", ",")}</div>
                <div class="servico-info">Duração: ${servico.duration}</div>
            `;

            card.addEventListener("click", () => {
                const { nome, contato } = getCliente();
                if (!nome || !contato) {
                    showLoginRequired();
                    return;
                }

                setServicoSelecionado(servico);
                document.querySelectorAll(".servico-card").forEach(c => c.classList.remove("selected"));
                card.classList.add("selected");
                openModal();
                loadHorarios();
            });

            mainContent.appendChild(card);
        });
    } catch (err) {
        mainContent.innerHTML = "<p>Erro ao carregar serviços.</p>";
        console.error(err);
    } finally {
        hideLoader();
    }
}

function showLoginRequired() {
    const container = document.getElementById("horariosCards");
    container.innerHTML = `
        <p style="margin-bottom: 1rem;">Você precisa fazer login antes de agendar.</p>
        <button class="login-btn-modal" onclick="window.location.href='login.html'">Ir para login</button>
    `;
    openModal();
}
