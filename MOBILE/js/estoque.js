class Estoque {
  constructor() {
    this.apiBase = "../PHP/BANCO/METODOS/";
  }

  async carregarProdutos() {
    try {
      const response = await fetch(this.apiBase + "api_produtos.php");
      if (!response.ok) throw new Error("Erro ao carregar produtos");
      return await response.json();
    } catch (error) {
      console.error("Erro:", error);
      throw error;
    }
  }

  async registrarMovimentacao(produtoId, quantidade, usuario = "mobile") {
    try {
      const response = await fetch(this.apiBase + "api_estoque.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          produtoId: produtoId,
          quantidade: quantidade,
          usuario: usuario,
        }),
      });

      return await response.json();
    } catch (error) {
      console.error("Erro:", error);
      return { success: false, error: "Erro de conexão" };
    }
  }
}
