let tamanhoFonte = 16;

function alterarFonte(delta) {
  tamanhoFonte = Math.min(24, Math.max(12, tamanhoFonte + delta));
  document.body.style.fontSize = `${tamanhoFonte}px`;
}

function alternarContraste() {
  document.body.classList.toggle("contraste");
}

function setErroLogin(msg = "") {
  const span = document.getElementById("erroLogin");
  if (span) span.textContent = msg;
}

document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("formLogin");

  document.querySelectorAll("#loginUsuario, #senhaUsuario").forEach(el => {
    el.addEventListener("input", () => setErroLogin(""));
  });

  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();

      const loginUsuario = document.getElementById("loginUsuario").value.trim();
      const senhaUsuario = document.getElementById("senhaUsuario").value.trim();

      if (!loginUsuario || !senhaUsuario) {
        setErroLogin("Preencha login e senha.");
        return;
      }

      const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));

      if (usuarioSalvo && usuarioSalvo.login === loginUsuario && usuarioSalvo.senha === senhaUsuario) {
        localStorage.setItem("usuarioLogado", usuarioSalvo.nome);
        window.location.href = "../principal/principal.html";
      } else {
        setErroLogin("Usuário não cadastrado ou senha incorreta");
      }
    });
  }
});
