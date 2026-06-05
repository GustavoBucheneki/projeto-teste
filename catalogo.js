let dadosOriginais = [];

carregarDados();

async function carregarDados() {
  try {
    const resposta = await fetch("back/listar.php");
    const data = await resposta.json();
    dadosOriginais = Array.isArray(data) ? data : data.dados || [];
    montarCards(dadosOriginais);
  } catch (error) {
    console.error("Erro ao carregar dados do servidor:", error);
    const container = document.getElementById("containerCards");
    if (container) {
      container.innerHTML =
        "<p style='color:#ef4444; text-align:center; font-weight:500;'>Erro ao conectar com o servidor.</p>";
    }
  }
}

function montarCards(listaDeDados) {
  const container = document.getElementById("containerCards");
  if (!container) return;
  container.innerHTML = "";

  if (!listaDeDados || listaDeDados.length === 0) {
    container.innerHTML = "<p class='nenhum-produto'>Nenhum produto encontrado.</p>";
    return;
  }

  listaDeDados.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card-produto";

    // Visual (imagem)
    const produtoVisual = document.createElement("div");
    produtoVisual.className = "produto-visual";

    const imagemPlaceholder = document.createElement("div");
    imagemPlaceholder.className = "imagem-placeholder-card";

    const imagem = document.createElement("img");
    imagem.src = item.imagem && item.imagem.length > 3
      ? item.imagem
      : "https://placehold.co/160x160?text=Sem+Imagem";
    imagem.alt = item.nome;

    imagemPlaceholder.appendChild(imagem); // ← imagem DENTRO do placeholder
    produtoVisual.appendChild(imagemPlaceholder);

    // Info
    const produtoInfo = document.createElement("div");
    produtoInfo.className = "produto-info";

    const categoria = document.createElement("small");
    categoria.textContent = "PRODUTO";

    const titulo = document.createElement("h2");
    titulo.textContent = item.nome;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    // Tags
    const divTags = document.createElement("div");
    divTags.className = "tags";

    const tagPreco = document.createElement("span");
    const valor = parseFloat(item.preco);
    tagPreco.innerHTML = `<strong>R$ ${isNaN(valor) ? "0,00" : valor.toFixed(2).replace(".", ",")}</strong>`;
    tagPreco.className = "tag-preco";

    const tagEstoque = document.createElement("span");
    tagEstoque.textContent = "Em Estoque";
    tagEstoque.className = "tag-estoque";

    divTags.appendChild(tagPreco);
    divTags.appendChild(tagEstoque);

    // Botões
    const divBotoes = document.createElement("div");
    divBotoes.className = "btn-acoes";

    const btnAtualizar = document.createElement("button");
    btnAtualizar.className = "btn-atualizar";
    btnAtualizar.textContent = "Atualizar";
    btnAtualizar.onclick = function () {
      const url = `front/atualizar.html?id=${item.id}`
        + `&nome=${encodeURIComponent(item.nome)}`
        + `&descricao=${encodeURIComponent(item.descricao)}`
        + `&preco=${encodeURIComponent(item.preco)}`
        + `&imagem=${encodeURIComponent(item.imagem)}`;
      window.location.href = url;
    };

    const btnDeletar = document.createElement("button");
    btnDeletar.className = "btn-deletar";
    btnDeletar.textContent = "Deletar";
    btnDeletar.onclick = async function () {
      if (confirm(`Deseja deletar "${item.nome}"?`)) {
        await fetch(`back/deletar.php?id=${item.id}`);
        carregarDados();
      }
    };

    divBotoes.appendChild(btnAtualizar);
    divBotoes.appendChild(btnDeletar);

    produtoInfo.appendChild(categoria);
    produtoInfo.appendChild(titulo);
    produtoInfo.appendChild(descricao);
    produtoInfo.appendChild(divTags);
    produtoInfo.appendChild(divBotoes);

    card.appendChild(produtoVisual);
    card.appendChild(produtoInfo);
    container.appendChild(card);
  });
}

// Filtro de busca
const campoFiltro = document.getElementById("campoFiltro");
if (campoFiltro) {
  campoFiltro.addEventListener("input", function () {
    const termo = this.value.toLowerCase().trim();
    const filtrados = dadosOriginais.filter(
      (item) =>
        item.nome.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo)
    );
    montarCards(filtrados);
  });
}