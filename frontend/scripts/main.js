import { activateSection } from "./sections.js";
import { showLoader, hideLoader } from "./loader.js";

document.addEventListener("DOMContentLoaded", async () => {
    const sections = document.querySelectorAll(".section-box");
    const modal = document.getElementById("modalHorarios");
    const closeModalBtn = document.getElementById("closeModal");

    const nome = localStorage.getItem("cliente_nome");
    const contato = localStorage.getItem("cliente_telefone");

    if (nome && contato) {
        try {
            showLoader();
            const res = await fetch(`http://localhost:2020/agenda/agenda/historico/${contato}`);
            const agendamentos = await res.json();
            if (Array.isArray(agendamentos) && agendamentos.length > 0) {
                activateSection("historico");
            } else {
                activateSection("marcar");
            }
        } catch (err) {
            console.error("Erro ao verificar histórico:", err);
            activateSection("marcar");
        } finally {
            hideLoader();
        }
    } else {
        activateSection("marcar");
    }

    // Botões de troca de seção
    sections.forEach((section) => {
        section.addEventListener("click", () => {
            activateSection(section.dataset.section);
        });
    });

    // Fechamento do modal
    closeModalBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
        }
    });
});
