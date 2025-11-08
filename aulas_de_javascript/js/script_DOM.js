// 1. SELECIONANDO ELEMENTOS
//Seleciona o elemento <h1> pelo seu ID
const titulo = document.getElementById("titulo");

//Seleciona o elemento <p> pelo seu ID
const descricao = document.getElementById("descricao");

//Seleciona o elemento <button> pelo seu ID
const btn = document.getElementById("btn");

//Seleciona o elemento <div> pelo seu ID
const area = document.getElementById("area");

//Exibe elementos selecionados no console
console.log(titulo, descricao, btn, area);

// 2. ALTERANDO CONTEÚDO E ESTILO
//Altera o texto do elemento <h1>
titulo.textContent = "Aprendendo a alterar o texto do elemento com DOM!";

//Muda a cor e o tamanho da fonte do parágrafo
descricao.style.color = "blue";
descricao.style.fontSize = "20pt";

//Altera o fundo da página
document.body.style.backgroundColor = "lightgray";

// 3. Eventos: Reagindo a ações do usuário
// Exibir frase quando o usuário clicar no botão (evento)
btn.addEventListener("click", () => {
    //Altera o texto do título
    titulo.textContent = "Isso aí! Clicou!";

    //Altera a cor do parágrafo
    descricao.style.color = "red";

    //Exibir prompt para solicitar nome do Usuário
    let nomeUsuario = prompt("Qual o seu nome?");

    //Exibir saudações para o usuário em um alerta!
    alert("Seja bem-vindo(a), " + nomeUsuario + "!");
});

// 4. Inputs e respostas dinâmicas
// Selecionar os elementos da seção de saudação
const nomeUsuario = document.getElementById("nomeUsuario");
const saudar      = document.getElementById("saudar");
const mensagem    = document.getElementById("mensagem");

//Quando o botão for clicado, dispara o evento
saudar.addEventListener("click", () => {
    //Alterar o texto do parágrafo <p> o valor informado no input
    mensagem.textContent = "Seja bem-vindo(a), " + nomeUsuario.value + "!";

    //Limpa o campo após o clique
    nomeUsuario.value = "";
});

// 5. Criando e removendo elementos dinamicamente
// Seleciona a área onde os elementos serão adicionados
// Cria um novo parágrafo
const novoParagrafo = document.createElement("p");
//Adiciona o parágrafo dentro da div #area
novoParagrafo.textContent = "Sou um novo parágrafo criado com JavaScript!";
area.appendChild(novoParagrafo);

// Remover o parágrafo
novoParagrafo.remove();

// 6. Classes e estilos dinâmicos
// Selecionar o texto e o botão
const texto     = document.getElementById("texto");
const btnClasse = document.getElementById("btnClasse");

btnClasse.addEventListener("click", () => {
    //Adiciona ou remove a classe CSS "destaque" (se a classe existir, remove. Se não existir, adiciona)
    texto.classList.toggle("destaque");
});

// 7. Mini Projeto: Alterador de Cor
// Seleciona o input de cor, o botão e o parágrafo que mostrará a cor atual
const inputCor = document.getElementById("corEscolhida");
const botaoCor = document.getElementById("mudarCor");
const atual    = document.getElementById("atual");

//Criar evento
botaoCor.addEventListener("click", () => {
    //Aplica a cor escolhida ao fundo da página
    document.body.style.backgroundColor = inputCor.value;

    //Exibir a cor atual no texto
    atual.textContent = "Cor atual: " + inputCor.value;
});