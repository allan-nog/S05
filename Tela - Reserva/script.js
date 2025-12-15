// ==============================
// CLASSES DO SISTEMA
// ==============================

let salaParaConfirmar = null;
document.getElementById("data").value = new Date().toISOString().split("T")[0];

// Classe Usuario
class Usuario {
    constructor(nome, matricula, pendencia, acessibilidade) {
        this.nome = nome;
        this.matricula = matricula;
        this.pendencia = pendencia;
        this.acessibilidade = acessibilidade;
    }

    reservarSala() {
        this.pendencia = true;
    }
}

// Classe Sala
class Sala {
    constructor(id, formato, status, acessivel) {
        this.id = id;
        this.formato = formato;
        this.status = status;
        this.acessivel = acessivel;
        this.dataReserva = null;
        this.dataEntrega = null;
    }

    marcarReservado() {
        this.status = false;
    }

    definirDatas() {
        let agora = new Date();
        this.dataReserva = agora.toLocaleDateString("pt-BR"); // ← só a data do dia

        let entrega = new Date(agora.getTime() + 24 * 60 * 60 * 1000);
        this.dataEntrega = entrega.toLocaleDateString("pt-BR"); // ← amanhã
    }
}

// Classe SistemaReserva
class SistemaReserva {
    constructor(usuario, salas) {
        this.usuario = usuario;
        this.salas = salas;
    }

    filtrarDisponiveis(tipoSelecionado) {
        return this.salas.filter(s => 
            s.formato === tipoSelecionado &&
            s.status === true &&
            (this.usuario.acessibilidade ? s.acessivel === true : true)
        );
    }

    confirmarReserva(sala) {
        if (this.usuario.pendencia) {
            return { erro: "Você possui uma pendência! Devolva sua sala anterior antes de reservar outra." };
        }

        sala.marcarReservado();
        sala.definirDatas();
        this.usuario.reservarSala();

        return { sucesso: sala };
    }
}

// =====================================
// INSTÂNCIAS INICIAIS DO SISTEMA
// =====================================

const usuario = new Usuario("Allan", "1234", false, true);

const salas = [
    new Sala(1, "individual", true, false),
    new Sala(2, "individual", true, true),
    new Sala(3, "individual", true, true),
    new Sala(4, "grupo", true, true),
    new Sala(5, "grupo", false, true),
    new Sala(6, "grupo", true, false)
];

const sistema = new SistemaReserva(usuario, salas);

// ==============================
// FUNÇÃO DE EXIBIR SALAS NA TELA
// ==============================

function renderizarSalas(lista) {
    const grid = document.querySelector(".salas-grid");
    grid.innerHTML = "";

    if (lista.length === 0) {
        grid.innerHTML = `<p style="padding: 10px;">Nenhuma sala disponível.</p>`;
        return;
    }

    lista.forEach(sala => {
        let div = document.createElement("div");
        div.classList.add("sala");

        div.innerHTML = `
            <h3>Sala ${sala.id}</h3>
            <p>${sala.formato} • ${sala.acessivel ? "Acessível" : "Não acessível"}</p>
            <button class="btn-small" data-id="${sala.id}">Reservar</button>
        `;

        grid.appendChild(div);
    });

    document.querySelectorAll(".btn-small").forEach(btn => {
        btn.addEventListener("click", () => reservar(btn.dataset.id));
    });
}

// ==============================
// EVENTOS DO SISTEMA
// ==============================

// Botão "Buscar Salas Disponíveis"
document.querySelector(".btn").addEventListener("click", () => {
    const tipo = document.getElementById("tipo").value;
    const feedback = document.getElementById("feedback");

    if (!tipo) {
        feedback.innerHTML = "Por favor, selecione um tipo de sala.";
        feedback.className = "feedback error";
        renderizarSalas([]);
        return;
    }

    feedback.innerHTML = "";
    const filtradas = sistema.filtrarDisponiveis(tipo);
    renderizarSalas(filtradas);

    if (filtradas.length === 0) {
        feedback.innerText = "Nenhuma sala disponível para esse tipo.";
        feedback.className = "feedback error";
    }
});

// Quando o usuário clica em "Reservar"
function reservar(id) {
    const tipo = document.getElementById("tipo").value;
    const feedback = document.getElementById("feedback");

    if (!tipo) {
        feedback.innerHTML = "Selecione o tipo de sala antes de reservar.";
        feedback.className = "feedback error";
        return;
    }

    const filtradas = sistema.filtrarDisponiveis(tipo);
    const salaSelecionada = filtradas.find(s => s.id == id);

    if (!salaSelecionada) {
        feedback.innerHTML = "Sala não encontrada ou indisponível.";
        feedback.className = "feedback error";
        return;
    }

    salaParaConfirmar = salaSelecionada;

    document.getElementById("modalTexto").innerText =
        `Deseja confirmar a reserva da sala ${salaSelecionada.id}?`;

    document.getElementById("modalErro").innerHTML = "";
    document.getElementById("modalReserva").style.display = "flex";
}

// Botão cancelar
document.getElementById("cancelarReserva").addEventListener("click", () => {
    salaParaConfirmar = null;
    document.getElementById("modalReserva").style.display = "none";
});

// Botão confirmar
document.getElementById("confirmarReserva").addEventListener("click", () => {
    const feedback = document.getElementById("feedbackReserva");
    const modalErro = document.getElementById("modalErro");
    const card = document.getElementById("cardFeedback");

    modalErro.innerHTML = "";
    feedback.innerHTML = "";
    card.style.display = "block";

    if (!salaParaConfirmar) {
        modalErro.innerHTML = "Erro interno: nenhuma sala selecionada.";
        modalErro.className = "feedback error";
        return;
    }

    const resultado = sistema.confirmarReserva(salaParaConfirmar);

    if (resultado.erro) {
        modalErro.innerHTML = resultado.erro;
        modalErro.className = "feedback error";
        return;
    }

    const sala = resultado.sucesso;

    feedback.innerHTML =
        `✔ Sala ${sala.id} reservada com sucesso! <br>
         📅 Reserva: ${sala.dataReserva} <br>
         📆 Entrega: ${sala.dataEntrega}`;
    feedback.className = "feedback success";

    document.getElementById("modalReserva").style.display = "none";

    const tipo = document.getElementById("tipo").value;
    const filtradas = sistema.filtrarDisponiveis(tipo);
    renderizarSalas(filtradas);

    salaParaConfirmar = null;
});
