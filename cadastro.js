document.addEventListener("DOMContentLoaded", function () {
  const formCadastro = document.getElementById("formCadastro");

  // ... (todas as validações que você já tinha) ...

  // Submissão do formulário (direciona para o login após cadastro)
  formCadastro.addEventListener("submit", function (e) {
    e.preventDefault();

    if (formCadastro.checkValidity()) {
      // pega dados principais do usuário
      const usuario = {
        login: document.getElementById("loginUsuario").value.trim(),
        senha: document.getElementById("senha").value.trim(),
        nome: document.getElementById("nomeCompleto").value.trim(),
        email: document.getElementById("email").value.trim()
      };

      // salva no localStorage
      localStorage.setItem("usuario", JSON.stringify(usuario));

      alert("Cadastro realizado com sucesso!");
      window.location.href = "../login/login.html"; 
    } else {
      alert("Por favor, preencha todos os campos corretamente.");
    }
  });
});

// (resto das funções: alternarContraste, alterarFonte, somenteNumeros, buscarEndereco, etc. continuam iguais)
function buscarEndereco() {
  const cep = document.getElementById("cep").value.replace(/\D/g, '');

  if (cep.length === 8) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    fetch(url)
      .then(response => response.json())
      .then(data => {
        if (!data.erro) {
          document.getElementById("endereco").value = data.logradouro;
          document.getElementById("bairro").value = data.bairro;
          document.getElementById("estado").value = data.uf;
        } else {
          alert("CEP não encontrado.");
        }
      })
      .catch(error => {
        console.error("Erro ao consultar o CEP:", error);
        alert("Ocorreu um erro ao buscar o endereço.");
      });
  } else {
    document.getElementById("endereco").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("estado").value = "";
  }
}
