// basicointerativo.js (versão adaptada)
function initBasicointerativo() {
  // evita múltiplas inicializações
  if (initBasicointerativo._iniciado) return;
  initBasicointerativo._iniciado = true;

  const powerBotao = document.getElementById("power-botao");
  const cpuImagem = document.getElementById("cpu-imagem");
  const balao = document.getElementById("balao-explicativo");
  const btnProxima = document.getElementById("btn-proxima-etapa");
  const btnPular = document.getElementById("btn-pular");

  if (!powerBotao || !cpuImagem || !balao || !btnProxima || !btnPular) {
    // elementos não encontrados (pode ocorrer se o HTML não estiver no container);
    // isso evita erros no console.
    return;
  }

  let etapa = 0; // 0 = desligado, 1 = ligado, 2 = windows

  // remove event listeners antigos (caso o script seja reinjetado) — opcional proteção
  powerBotao.replaceWith(powerBotao.cloneNode(true));
  const newPower = document.getElementById("power-botao");
  // se preferir, referencie newPower abaixo em vez de powerBotao
  // mas para simplicidade, iremos pegar de novo:
  const power = document.getElementById("power-botao");

  // Clique Power
  power.addEventListener("click", () => {
    if (etapa === 0) {
      cpuImagem.src = "/img/computadorliga.png";
      power.classList.add("ligado");
      balao.textContent = "O computador está ligando... clique em 'Próxima Etapa' para continuar.";
      btnProxima.style.display = "inline-block";
      etapa = 1;
    }
  });

  // Próxima Etapa
  btnProxima.addEventListener("click", () => {
    if (etapa === 1) {
      cpuImagem.src = "/img/TelaInicial.png";
      balao.textContent = "O Windows foi iniciado com sucesso!";
      power.style.display = "none";
      btnProxima.style.display = "none";
      btnPular.disabled = true;
      btnPular.textContent = "✅ Atividade concluída";
      etapa = 2;
    }
  });

  // Pular Etapa
  btnPular.addEventListener("click", () => {
    cpuImagem.src = "/img/windows.png";
    balao.textContent = "Você pulou as etapas e o Windows foi iniciado com sucesso!";
    power.style.display = "none";
    btnProxima.style.display = "none";
    btnPular.disabled = true;
    btnPular.textContent = "✅ Atividade concluída";
    etapa = 2;
  });
}

// Expor a função globalmente (nome padrão)
window.initBasicointerativo = initBasicointerativo;

// Auto-executa se o documento já tiver carregado (útil quando o arquivo é aberto direto)
if (document.readyState !== "loading") {
  initBasicointerativo();
} else {
  document.addEventListener("DOMContentLoaded", initBasicointerativo);
}
