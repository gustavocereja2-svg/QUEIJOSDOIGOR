class Auth {
  constructor() {
    // Use caminho absoluto a partir da raiz do site
    this.apiBase = "/Queijaria_Ofc/PHP/BANCO/METODOS/";
  }

  async login(usuario, senha) {
    try {
      console.log("Tentando login com:", { usuario, senha });
      const url = this.apiBase + "api_login.php";
      console.log("URL da API:", url);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          txtLogin: usuario,
          txtSenha: senha,
        }),
      });

      console.log("Status da resposta:", response.status);

      const textoResposta = await response.text();
      console.log("Resposta bruta:", textoResposta);

      let resultado;
      try {
        resultado = JSON.parse(textoResposta);
      } catch (e) {
        console.error("Erro ao parsear JSON:", e);
        return { success: false, error: "Resposta inválida do servidor" };
      }

      console.log("Resultado parseado:", resultado);
      return resultado;
    } catch (error) {
      console.error("Erro no login:", error);
      return { success: false, error: "Erro de conexão" };
    }
  }

  getUsuarioLogado() {
    const usuario = localStorage.getItem("usuarioLogado");
    return usuario ? JSON.parse(usuario) : null;
  }

  logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
  }
}
