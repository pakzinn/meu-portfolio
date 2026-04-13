// BOTÃO DE TEMA
const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btnTema.textContent = "Claro";
    } else {
        btnTema.textContent = "Escuro";
    }
});


// VALIDAÇÃO DO FORMULÁRIO
const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const msg = document.getElementById("msg").value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    alert("Mensagem enviada com sucesso!");
    formulario.reset();
});


// PROJETOS DINÂMICOS
const projetos = [
    {
        titulo: "Projeto 01 - Meu Portfólio",
        descricao: "Site pessoal responsivo feito com HTML, CSS e JS.",
        link: "#"
    },
    {
        titulo: "Projeto 02 - Meu Portfólio React",
        descricao: "Site pessoal responsivo feito com HTML, CSS e JS, integrado ao React",
        link: "#"
    },
    {
        titulo: "Projeto 03 - E-commerce",
        descricao: "Uma Loja virtual feita com HTML, CSS e JS.",
        link: "#"
    }
];

const container = document.querySelector(".projetos-container");

// Limpa os projetos fixos do HTML
container.innerHTML = "";

projetos.forEach(projeto => {
    const card = document.createElement("article");
    card.classList.add("card-projeto");

    card.innerHTML = `
        <h3>${projeto.titulo}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
    `;

    container.appendChild(card);
});