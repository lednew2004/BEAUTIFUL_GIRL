function showLoader() {
    document.getElementById("loader").classList.remove("hidden");
}

function hideLoader() {
    document.getElementById("loader").classList.add("hidden");
}


document.addEventListener("DOMContentLoaded", async () => {
    const sections = document.querySelectorAll(".section-box");
    const mainContent = document.getElementById("main-content");
    const modal = document.getElementById("modalHorarios");
    const closeModalBtn = document.getElementById("closeModal");
    const horariosCardsContainer = document.getElementById("horariosCards");

    let selectedService = null;

    const nome = localStorage.getItem("cliente_nome");
    const contato = localStorage.getItem("cliente_telefone");

    // 🔄 Verifica se já agendou e direciona automaticamente
    if (nome && contato) {
        try {
            const res = await fetch(`https://agenda-api-j8ue.onrender.com/agenda/agenda/historico/${contato}`);
            const agendamentos = await res.json();
            if (Array.isArray(agendamentos) && agendamentos.length > 0) {
                activateSection("historico");
            } else {
                activateSection("marcar");
            }
        } catch (err) {
            console.error("Erro ao verificar histórico:", err);
            activateSection("marcar");
        }
    } else {
        activateSection("marcar");
    }

    sections.forEach((section) => {
        section.addEventListener("click", () => {
            activateSection(section.dataset.section);
        });
    });

    closeModalBtn.addEventListener("click", () => {
        closeModal();
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    function activateSection(type) {
        sections.forEach((s) =>
            s.classList.toggle("active", s.dataset.section === type)
        );
        mainContent.innerHTML = "";
        if (type === "marcar") loadServicos();
        else if (type === "historico") loadHistorico();
        else mainContent.innerHTML = "<p>Feedbacks das clientes em breve...</p>";
    }

    async function loadServicos() {
        showLoader()
        try {
            const res = await fetch("https://agenda-api-j8ue.onrender.com/agenda/servicos");
            const servicos = await res.json();
            mainContent.innerHTML = "";

            servicos.forEach((servico) => {
                const card = document.createElement("div");
                card.className = "servico-card";
                card.dataset.id = servico.id;

                card.innerHTML = `
                    <div class="servico-title">${servico.nameService}</div>
                    <div class="servico-info">Valor: R$ ${Number(servico.valor).toFixed(2).replace(".", ",")}</div>
                    <div class="servico-info">Duração: ${servico.duration}</div>
                `;

                card.addEventListener("click", () => {
                    const nome = localStorage.getItem("cliente_nome");
                    const contato = localStorage.getItem("cliente_telefone");

                    if (!nome || !contato) {
                        showLoginRequired();
                        return;
                    }

                    selectedService = servico;
                    document.querySelectorAll(".servico-card").forEach((c) =>
                        c.classList.remove("selected")
                    );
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
            hideLoader()
        }
    }

    async function loadHorarios() {
        showLoader()
        try {
            const res = await fetch("https://agenda-api-j8ue.onrender.com/agenda/horarios/disponiveis");
            const horarios = await res.json();

            horariosCardsContainer.innerHTML = "";

            if (!horarios.length) {
                horariosCardsContainer.innerHTML = "<p>Nenhum horário disponível.</p>";
                return;
            }

            horarios.forEach((h) => {
                const card = document.createElement("div");
                card.className = "horario-card";

                const dataObj = new Date(h.data);
                const dia = String(dataObj.getDate()).padStart(2, "0");
                const mes = String(dataObj.getMonth() + 1).padStart(2, "0");
                const ano = dataObj.getFullYear();
                const dataFormatada = `${dia}/${mes}/${ano}`;
                const horaFormatada = h.hora.slice(0, 5);

                card.textContent = `${dataFormatada} (${h.dia}) — ${horaFormatada}`;
                card.dataset.id = h.id;

                card.addEventListener("click", () => {
                    confirmAgendamento(h.id);
                });

                horariosCardsContainer.appendChild(card);
            });
        } catch (err) {
            horariosCardsContainer.innerHTML = "<p>Erro ao carregar os horários.</p>";
            console.error(err);
        } finally {
            hideLoader()
        }
    }

    function openModal() {
        modal.classList.remove("hidden");
    }

    function closeModal() {
        modal.classList.add("hidden");
    }

    function showLoginRequired() {
        horariosCardsContainer.innerHTML = `
            <p style="margin-bottom: 1rem;">Você precisa fazer login antes de agendar.</p>
            <button class="login-btn-modal" onclick="window.location.href='login.html'">Ir para login</button>
        `;
        openModal();
    }

    async function confirmAgendamento(horarioId) {
        const nome = localStorage.getItem("cliente_nome");
        const contato = localStorage.getItem("cliente_telefone");

        if (!nome || !contato) {
            alert("Você precisa fazer login antes de agendar.");
            closeModal();
            return;
        }

        if (!selectedService) {
            alert("Selecione um serviço antes.");
            closeModal();
            return;
        }

        const body = {
            clienteNome: nome,
            contato: contato,
            servico_id: selectedService.id,
            horario_id: horarioId,
        };

        try {
            const res = await fetch("https://agenda-api-j8ue.onrender.com/agenda/agendaOnline", {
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

    async function loadHistorico() {
        const nome = localStorage.getItem("cliente_nome");
        const contato = localStorage.getItem("cliente_telefone");

        if (!nome || !contato) {
            mainContent.innerHTML = "<p>Faça login para ver seu histórico.</p>";
            return;
        }

        try {
            const res = await fetch(`https://agenda-api-j8ue.onrender.com/agenda/agenda/historico/${contato}`);
            const historico = await res.json();

            if (!historico.length) {
                mainContent.innerHTML = "<p>Você ainda não tem agendamentos.</p>";
                return;
            }

            const container = document.createElement("div");
            container.id = "historico-container";

            historico.forEach((agendamento) => {
                const dataObj = new Date(agendamento.data);
                const dia = String(dataObj.getDate()).padStart(2, "0");
                const mes = String(dataObj.getMonth() + 1).padStart(2, "0");
                const ano = dataObj.getFullYear();
                const dataFormatada = `${dia}/${mes}/${ano}`;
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
});
