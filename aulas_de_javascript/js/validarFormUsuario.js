//Selecionar o formulário e o parágrafo de mensagens
const form         = document.getElementById("formUsuario");
const mensagemForm = document.getElementById("mensagemForm");

//Adiciona evento de "submit"
form.addEventListener("submit", (erroPreenchimento) =>{
    erroPreenchimento.preventDefault(); //Impede o envio automático (recarregamento da página)

    //Captura os valores digitados e remover espaços extras
    const nomeUsuario  = document.getElementById("nomeUsuario").value.trim();
    const emailUsuario = document.getElementById("emailUsuario").value.trim();
    const senhaUsuario = document.getElementById("senhaUsuario").value.trim();

    //Verificar se todos os campos foram preenchidos
    if(nomeUsuario === "" || emailUsuario === "" || senhaUsuario === "") {
        mensagemForm.textContent = "Atenção! Todos os campos são obrigatórios!";
        mensagemForm.style.color = "red";
    }

    //Verificar o tamanho mínimo da senha
    else if(senhaUsuario.length < 6){
        mensagemForm.textContent = "A senha deve possuir pelo menos 6 caracteres!";
        mensagemForm.style.color = "orange";
    }

    //Verificar se o email possui "@"
    else if(!emailUsuario.includes("@")){
        mensagemForm.textContent = "Digite um email válido!";
        mensagemForm.style.color = "red";
    }

    //Caso o preenchimento estiver correto
    else{
        mensagemForm.textContent = "Usuário cadastrado com sucesso!";
        mensagemForm.style.color = "green";
        form.reset(); //Limpa o Formulário
    }
});