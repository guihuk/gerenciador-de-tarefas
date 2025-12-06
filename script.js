let listaTarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let tarefaSendoEditada = null;

let botaoNovaTarefa = document.getElementById("botao");
let modal = document.getElementById("modal");
let botaoSalvar = document.getElementById("salvar");
let botaoCancelar = document.getElementById("cancelar");

function abrirModal(tarefa = null) {
    modal.classList.remove("hidden");

    if (tarefa) {
        document.getElementById("modal-title").innerText = "Editar Tarefa";
        document.getElementById("titulo").value = tarefa.titulo;
        document.getElementById("descricao").value = tarefa.descricao;
        document.getElementById("prioridade").value = tarefa.prioridade;
        document.getElementById("data").value = tarefa.data;
        tarefaSendoEditada = tarefa.id;
    } else {
        document.getElementById("modal-title").innerText = "Criar Tarefa";
        document.getElementById("titulo").value = "";
        document.getElementById("descricao").value = "";
        document.getElementById("prioridade").value = "baixa";
        document.getElementById("data").value = "";
        tarefaSendoEditada = null;
    }
}

function fecharModal() {
    modal.classList.add("hidden");
}

botaoNovaTarefa.addEventListener("click", () => abrirModal());
botaoCancelar.addEventListener("click", fecharModal);

botaoSalvar.addEventListener("click", () => {
    let titulo = document.getElementById("titulo").value.trim();
    let descricao = document.getElementById("descricao").value;
    let prioridade = document.getElementById("prioridade").value;
    let data = document.getElementById("data").value;

    if (titulo === "") {
        alert("O título é obrigatório!");
        return;
    }

    if (tarefaSendoEditada !== null) {
        let tarefa = listaTarefas.find(t => t.id === tarefaSendoEditada);
        tarefa.titulo = titulo;
        tarefa.descricao = descricao;
        tarefa.prioridade = prioridade;
        tarefa.data = data;
    } else {
        listaTarefas.push({
            id: Date.now(),
            titulo,
            descricao,
            prioridade,
            data,
            status: "todo"
        });
    }

    salvarLocal();
    renderizar();
    fecharModal();
});

function salvarLocal() {
    localStorage.setItem("tarefas", JSON.stringify(listaTarefas));
}

function renderizar() {
    document.getElementById("todo").innerHTML = "";
    document.getElementById("doing").innerHTML = "";
    document.getElementById("done").innerHTML = "";

    listaTarefas.forEach(tarefa => {
        let card = document.createElement("div");
        card.classList.add("card", tarefa.prioridade);
        card.draggable = true;

        card.innerHTML = `
            <h3>${tarefa.titulo}</h3>
            <p>${tarefa.descricao}</p>
            <small>Vencimento: ${tarefa.data || "—"}</small>
            <br>
            <button onclick="editar(${tarefa.id})">Editar</button>
            <button onclick="excluir(${tarefa.id})"> Excluir</button>
        `;

        card.addEventListener("dragstart", evento => {
            evento.dataTransfer.setData("id", tarefa.id);
        });

        document.getElementById(tarefa.status).appendChild(card);
    });
}

function editar(id) {
    let tarefa = listaTarefas.find(t => t.id === id);
    abrirModal(tarefa);
}

function excluir(id) {
    listaTarefas = listaTarefas.filter(t => t.id !== id);
    salvarLocal();
    renderizar();
}

document.querySelectorAll(".coluna").forEach(coluna => {
    coluna.addEventListener("dragover", evento => evento.preventDefault());

    coluna.addEventListener("drop", evento => {
        let id = evento.dataTransfer.getData("id");
        let tarefa = listaTarefas.find(t => t.id == id);
        tarefa.status = coluna.dataset.status;
        salvarLocal();
        renderizar();
    });
});

renderizar();
