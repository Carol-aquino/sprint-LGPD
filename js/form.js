
//class contato

class contato {
    
}

function Post(form) {

    const termos = document.getElementById("termos");
        if(!termos.checked) {
    alert("Você precisa aceitar os Termos e Condições!");
    return false;

}

  let contato = {
            nome: form.elements.namedItem("nome").value,
           email: form.elements.namedItem("email").value,
           cpf: form.elements.namedItem("CPF").value,
           sobrenome: form.elements.namedItem("sobrenome").value,
           telefone: form.elements.namedItem("telefone").value, 
            contato: form.elements.namedItem("contato").value
  };

  console.log(contato);

         Enviar(contato.nome);
            let lista = JSON.parse(localStorage.getItem("contatos")) || [];
            lista.push(contato);
            localStorage.setItem("contatos", JSON.stringify(lista));
        
            form.reset();
            return false;
  }


function Enviar(nome) {

    if (nome != "") {
        alert('Obrigado sr(a) ' + nome + ' os seus dados foram encaminhados com sucesso');
    }

}