function iniciarBasicoMeio() {
  const imagem = document.getElementById("imagem-etapa");
  const balao = document.getElementById("balao-explicativo");
  const btnProxima = document.getElementById("btn-proxima-etapa");
  const btnPular = document.getElementById("btn-pular");

  if (!imagem || !balao || !btnProxima || !btnPular) return; // impede erro se o HTML não estiver carregado

  let etapa = 0;

  const etapas = [
    {
      imagem: "/img/TelaInicial.png",
      texto: "Esta é a área de trabalho do Windows. Aqui ficam os atalhos para seus programas e pastas."
    },
    {
      imagem: "/img/Explorer.jpg",
      texto: "Este é o Explorador de Arquivos. Ele permite acessar documentos, imagens, downloads e muito mais."
    },
    {
      imagem: "/img/Lixeira.webp",
      texto: "Aqui está a Lixeira. É onde os arquivos excluídos temporariamente são armazenados antes da exclusão definitiva."
    },
    {
      imagem: "/img/MenuIniciar.png",
      texto: "Este é o Menu Iniciar — o ponto de partida para abrir programas, pesquisar e desligar o computador."
    },
    {
      imagem: "/img/Config.png",
      texto: "Aqui estão as Configurações do Windows. É onde você altera aparência, rede, som e outras opções."
    }
  ];

  function proximaEtapa() {
    etapa++;
    if (etapa < etapas.length) {
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
      btnProxima.style.display = "none";
    } else {
      balao.textContent = "Parabéns! Você conheceu os principais elementos do Windows.";
      imagem.src = "/img/TelaInicial.png";
      btnProxima.style.display = "none";
      btnPular.style.display = "none";
    }
  }

  function pularEtapa() {
    if (etapa < etapas.length - 1) {
      etapa++;
      imagem.src = etapas[etapa].imagem;
      balao.textContent = etapas[etapa].texto;
    } else {
      balao.textContent = "Você chegou ao fim da atividade. Ótimo trabalho!";
      btnPular.style.display = "none";
    }
  }

  // Mostra botão de próxima etapa automaticamente
  setInterval(() => {
    btnProxima.style.display = "inline-block";
  }, 1000);

  btnProxima.addEventListener("click", proximaEtapa);
  btnPular.addEventListener("click", pularEtapa);
}

// Executa automaticamente se a página for carregada diretamente
if (document.readyState !== "loading") {
  iniciarBasicoMeio();
} else {
  document.addEventListener("DOMContentLoaded", iniciarBasicoMeio);
}
