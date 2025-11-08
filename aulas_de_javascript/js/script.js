/*

1. TRÊS FORMAS DE EXIBIR CONTEÚDO:

console.log("JavaScript Conectado!");
alert("Adoro Tecnologias Web! bla bla bla bla");
document.write("Este texto está sendo inserido via JavaScript");


2. DECLARAÇÃO DE VARIÁVEIS E CONCATENAÇÃO:

let nomeUsuario = "Paulinho";
let marcaVeiculo = "Chevrolet";
let valorProduto = 1.99;

alert(nomeUsuario + " possui um veículo " + marcaVeiculo + ". Ele colocou R$ " + valorProduto + " de combustível!");


3. INTERAÇÃO COM USUÁRIO POR MEIO DO COMANDO prompt, FUNÇÃO typeof e FUNÇÃO Number

let nomeUsuario = prompt("Qual o seu nome?");
alert("Seja bem-vindo, " + nomeUsuario + "! =D");

let anoNascimentoUsuario = Number(prompt("Em que ano você nasceu?"));
alert("Se você já fez aniversário neste ano, você possui " + (2025 - anoNascimentoUsuario) + " anos de idade!");

//alert("O ano informado é do tipo: " + (typeof anoNascimentoUsuario));


4. ESTRUTURA DE SELEÇÃO

if ((2025 - anoNascimentoUsuario) < 18){
    alert("Você ainda não pode acessar este conteúdo!");
}
else{
    alert("Você está liberado para acessar este conteúdo!");
}


5. ESTRUTURAS DE REPETIÇÃO

let indice = 1;

while(indice <= 10){ //LOOP PRÉ-TESTE
    alert("O índice vale " + indice);
    indice++;
}

let indice = 100;

do { //LOOP PÓS-TESTE
    alert("O índice vale " + indice);
    indice++;
} while(indice <= 10);

for(let indice=1; indice <= 10; indice++){
    alert("O índice vale " + indice);
}


6. ARRAYS E MÉTODOS DE MANIPULAÇÃO

let frutas = ["Banana", "Maçã", "Goiaba"];

frutas.push("Morango"); //Adiciona elemento no final do array

frutas.unshift("Laranja"); //Adiciona elemento no início do array

frutas.pop(); //Remove elemento do final do array

frutas.shift(); //Remove elemento do início do array

let indice = frutas.indexOf("Goiaba"); //Retorna a posição de um elemento no array
console.log("A goiaba está na posição " + indice + " do array!");

frutas.sort(); //Ordena em ordem alfabética

frutas.reverse(); //Inverte a ordem atual


for(let fruta of frutas){ //Listar elementos de um ARRAY
    console.log(fruta);
}

*/