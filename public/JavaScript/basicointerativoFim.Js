function iniciarBasicoFim() {
  const imagem = document.getElementById("imagem-etapa");
  const balao = document.getElementById("balao-explicativo");
  const botaoEdge = document.getElementById("botao-edge");
  const botaoBarra = document.getElementById("botao-barra");
  const btnProxima = document.getElementById("btn-proxima-etapa");
  const btnPular = document.getElementById("btn-pular");
  const container = document.querySelector(".imagem-container");

  if (!imagem || !balao || !container) return;

  let etapa = 0;
  let inputPesquisa;
  let botaoInstalar, botaoPasta, botaoSetup;

  const etapas = [
    { imagem: "/img/TelaInicial.png", texto: "Clique no ícone do Microsoft Edge para abrir o navegador." },
    { imagem: "/img/explorePG.png", texto: "Muito bem! Agora clique na barra de pesquisa para começar a digitar." },
    { imagem: "/img/BarraPesquisa.png", texto: "Digite 'google chrome baixar' e pressione Enter para continuar." },
    { imagem: "/img/PGdownload.png", texto: "Clique no botão de 'Baixar Chrome' para iniciar o download." },
    { imagem: "/img/seguirpasta.png", texto: "Agora abra a pasta de downloads para encontrar o instalador." },
    { imagem: "/img/Setup.png", texto: "Clique no arquivo 'ChromeSetup.exe' para iniciar a instalação." },
    { imagem: "/img/instalando.png", texto: "Aguarde a instalação ser concluída..." },
    { imagem: "/img/instalado.png", texto: "Parabéns! O Google Chrome foi instalado com sucesso!" }
  ];

  imagem.src = etapas[0].imagem;
  balao.textContent = etapas[0].texto;
  botaoBarra.style.display = "none";
  btnProxima.style.display = "none";

  botaoEdge?.addEventListener("click", () => {
    if (etapa !== 0) return;
    etapa = 1;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
    botaoBarra.style.display = "block";
  });

  botaoBarra?.addEventListener("click", () => {
    if (etapa !== 1) return;

    etapa = 2;
    imagem.src = etapas[etapa].imagem;
    balao.textContent = etapas[etapa].texto;
    botaoBarra.style.display = "none";

    inputPesquisa = document.createElement("input");
    inputPesquisa.type = "text";
    inputPesquisa.placeholder = "Digite aqui...";
    inputPesquisa.className = "campo-pesquisa";
    container.appendChild(inputPesquisa);
    inputPesquisa.focus();

    inputPesquisa.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const texto = inputPesquisa.value.trim().toLowerCase();
        if (texto === "google chrome baixar") {
          etapa = 3;
          imagem.src = etapas[etapa].imagem;
          balao.textContent = etapas[etapa].texto;
          inputPesquisa.remove();
          criarBotaoInstalar();
        } else {
          balao.textContent = "Ops! Digite exatamente: 'google chrome baixar'.";
        }
      }
    });
  });

  function criarBotaoInstalar() {
    const botao = document.createElement("button");
    botao.className = "botao-instalar";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 4;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      criarBotaoPasta();
    });
  }

  function criarBotaoPasta() {
    const botao = document.createElement("button");
    botao.className = "botao-pasta";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 5;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      criarBotaoSetup();
    });
  }

  function criarBotaoSetup() {
    const botao = document.createElement("button");
    botao.className = "botao-setup";
    container.appendChild(botao);
    botao.addEventListener("click", () => {
      etapa = 6;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      botao.remove();
      setTimeout(() => {
        etapa = 7;
        imagem.src = etapas[etapa].imagem;
        balao.textContent = etapas[etapa].texto;
        btnProxima.style.display = "inline-block";
      }, 3000);
    });
  }

  btnProxima.addEventListener("click", () => {
    balao.textContent = "Atividade concluída! Você instalou o Google Chrome com sucesso!";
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
  iniciarBasicoFim();
} else {
  document.addEventListener("DOMContentLoaded", iniciarBasicoFim);
}
