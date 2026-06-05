function alternarModo() {
  document.getElementById("cardLogin").classList.toggle("virado");
}

// Exibe erros vindos da URL (?erro=credenciais&lado=admin)
(function () {
  const params = new URLSearchParams(window.location.search);
  const erro = params.get("erro");
  if (!erro) return;

  const msgs = {
    campos:      "Preencha todos os campos.",
    credenciais: "Usuário ou senha incorretos.",
  };

  const msg  = msgs[erro] || "Ocorreu um erro. Tente novamente.";
  const lado = params.get("lado");

  if (lado === "admin") {
    alternarModo();
    const el = document.getElementById("avisoAdmin");
    el.textContent = msg;
    el.classList.add("visivel");
  } else {
    const el = document.getElementById("avisoCliente");
    el.textContent = msg;
    el.classList.add("visivel");
  }

  window.history.replaceState({}, "", window.location.pathname);
})();