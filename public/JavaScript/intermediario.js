function iniciarIntermediario() {
  const imagem = document.getElementById("imagem-etapa");
  const balao = document.getElementById("balao-explicativo");
  const botaoChrome = document.getElementById("botao-chrome");
  const botaoPesquisa = document.getElementById("botao-pesquisa");
  const btnProxima = document.getElementById("btn-proxima-etapa");
  const btnPular = document.getElementById("btn-pular");
  const container = document.querySelector(".imagem-container");

  if (!imagem || !balao || !container) return;

  let etapa = 0;
  let inputPesquisa;

  const etapas = [
    { imagem: "/img/chrome_icone.png", texto: "Clique no ícone do Google Chrome para abri-lo." },
    { imagem: "/img/chrome_pesquisa.png", texto: "Clique e escreva Google para avançar." },
    { imagem: "/img/BarraPesquisa.png", texto: "Escreva no campo de pesquisa sobre o Google." },
    { imagem: "/img/chrome_imagens.png", texto: "Aqui na área de imagens você pode baixá-las e usá-las para trabalhos. Clique na imagem para continuar." },
    { imagem: "/img/chrome_download.png", texto: "Ao clicar com o botão direito nas imagens, você pode ver opções para baixar. Clique no botão de download." },
    { imagem: "/img/chrome_point.png", texto: "Clique nos três pontos verticais no canto superior direito." },
    { imagem: "/img/chrome_extensoes.png", texto: "Aqui você abrirá um menu com várias opções. Clique em 'Histórico' para continuar." },
    { imagem: "/img/chrome_historico.png", texto: "No histórico, você pode abrir qualquer janela que tenha fechado." },
    { imagem: "/img/chrome_icone.png", texto: "Parabéns! Você aprendeu o básico do Google Chrome!" }
  ];

  imagem.src = etapas[0].imagem;
  balao.textContent = etapas[0].texto;
  botaoPesquisa.style.display = "none";
  btnProxima.style.display = "none";

  botaoChrome?.addEventListener("click", () => {
    if (etapa !== 0) return;
    etapa = 1;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
    botaoPesquisa.style.display = "block";
  });

  botaoPesquisa?.addEventListener("click", () => {
    if (etapa !== 1) return;

    etapa = 2;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
    botaoPesquisa.style.display = "none";

    inputPesquisa = document.createElement("input");
    inputPesquisa.type = "text";
    inputPesquisa.placeholder = "Digite aqui...";
    inputPesquisa.className = "campo-imagem";
    container.appendChild(inputPesquisa);
    inputPesquisa.focus();

    inputPesquisa.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const texto = inputPesquisa.value.trim().toLowerCase();
        if (texto === "google") {
          etapa = 3;
          imagem.src = etapas[etapa].imagem;
          balao.textContent = etapas[etapa].texto;
          inputPesquisa.remove();
          criarBotaoImagem();
        } else {
          balao.textContent = "Ops! Digite exatamente: 'google'.";
        }
      }
    });
  });

  function criarBotaoImagem() {
    const botao = document.createElement("button");
    botao.className = "botao-imagem";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 4;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      criarBotaoBaixar();
    });
  }

  function criarBotaoBaixar() {
    const botao = document.createElement("button");
    botao.className = "botao-baixar";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 5;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      criarBotaoPoint();
    });
  }

  function criarBotaoPoint() {
    const botao = document.createElement("button");
    botao.className = "botao-point";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 6;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      criarBotaoHistorico();
    });
  }

  function criarBotaoHistorico() {
    const botao = document.createElement("button");
    botao.className = "botao-historico";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 7;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      finalizarAtividade();
    });
  }

  function finalizarAtividade() {
    etapa = 8;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
    btnProxima.style.display = "block";
  }

  btnProxima.addEventListener("click", () => {
    balao.textContent = "Atividade concluída! Você conheceu as funções básicas do Google Chrome!";
    btnProxima.style.display = "none";
    btnPular.style.display = "none";
  });

  btnPular.addEventListener("click", () => {
    etapa++;
    if (etapa >= etapas.length) etapa = etapas.length - 1;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
  });
}

if (document.readyState !== "loading") {
  iniciarIntermediario();
} else {
  document.addEventListener("DOMContentLoaded", iniciarIntermediario);
}
