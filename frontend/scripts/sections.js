import { loadServicos } from "./servicos.js";
import { loadHistorico } from "./historico.js";

export function activateSection(type) {
    const sections = document.querySelectorAll(".section-box");
    const mainContent = document.getElementById("main-content");

    sections.forEach(s =>
        s.classList.toggle("active", s.dataset.section === type)
    );

    mainContent.innerHTML = "";

    if (type === "marcar") {
        loadServicos(mainContent);
    } else if (type === "historico") {
        loadHistorico(mainContent);
    } else {
        mainContent.innerHTML = "<p>Feedbacks das clientes em breve...</p>";
    }
}
