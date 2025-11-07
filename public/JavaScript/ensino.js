// =============================
// Inicializa progresso do aluno
// =============================
function inicializarProgresso() {
  if (!localStorage.getItem("aluno")) {
    const progressoPadrao = {
      modulos: {
        basico: {
          concluido: false,
          liberado: true,
          quizIntroducaoConcluido: false,
          quizMeioConcluido: false,
          quizFinalConcluido: false,
        },
        intermediario: {
          concluido: false,
          liberado: false,
          quizIntroducaoConcluido: false,
          quizMeioConcluido: false,
          quizFinalConcluido: false,
        },
        avancado: {
          concluido: false,
          liberado: false,
        },
      },
    };
    localStorage.setItem("aluno", JSON.stringify(progressoPadrao));
  }
}

// =============================
// Atualiza botões de módulos
// =============================
function atualizarBotoes() {
  const aluno = JSON.parse(localStorage.getItem("aluno"));
  if (!aluno) return;

  // Garante que os níveis comecem ocultos
  document.getElementById("nivel-basico").style.display = "none";
  document.getElementById("nivel-intermediario").style.display = "none";

  document.getElementById("btn-basico").disabled = !aluno.modulos.basico.liberado;
  document.getElementById("btn-inter").disabled = !aluno.modulos.intermediario.liberado;
  document.getElementById("btn-avancado").disabled = !aluno.modulos.avancado.liberado;
}

// =============================
// Função genérica de carregamento (corrigida)
// =============================
function carregarNoContainer(caminho) {
  const container = document.getElementById("modulo-container");
  mostrarLoading();

  fetch(caminho)
    .then(response => {
      if (!response.ok) throw new Error("Erro ao carregar: " + response.status);
      return response.text();
    })
    .then(html => {
      // insere o HTML no container
      container.innerHTML = html;
      window.scrollTo({ top: 0, behavior: "smooth" });

      // ---- Executa scripts externos e inline do conteúdo carregado ----
      // seleciona scripts no conteúdo recém-inserido
      const scripts = Array.from(container.querySelectorAll("script"));

      // processa cada script: recria para forçar execução
      scripts.forEach(old => {
        const newScript = document.createElement("script");

        if (old.src) {
          // script externo
          newScript.src = old.src;
          // garantir execução em ordem
          newScript.async = false;
        } else {
          // script inline
          newScript.textContent = old.textContent;
        }

        // substitui o antigo (isso evita que o mesmo script permaneça duas vezes)
        old.parentNode.replaceChild(newScript, old);
      });

      ocultarLoading();

      // ---- Chama init padrão se existir (padrão opcional) ----
      // se o HTML carregar definir uma função global de inicialização
      // com nome padrão, tente chamá-la.
      // Ex.: basico.html pode expor window.initModuloBasico = function(){...}
      try {
        // tenta detectar um atributo data-init no container root
        const initName = container.querySelector("[data-init]")?.getAttribute("data-init");
        if (initName && typeof window[initName] === "function") {
          window[initName]();
        }
      } catch (e) {
        // não crítico — segue em frente
        console.warn("init automático falhou:", e);
      }
    })
    .catch(error => {
      container.innerHTML = `<p style="color:red;">⚠️ ${error.message}</p>`;
      ocultarLoading();
    });
}

// =============================
// Módulo Básico
// =============================
function abrirBasico() {
  document.getElementById("nivel-basico").style.display = "block";
  document.getElementById("nivel-intermediario").style.display = "none";

  document.getElementById("btn-basico-introducao").onclick = () => {
    carregarNoContainer("/paginas/modulos/basico.html");
  };
  document.getElementById("btn-basico-meio").onclick = () => {
    carregarNoContainer("/paginas/modulos/basicoMeio.html");
  };
  document.getElementById("btn-basico-final").onclick = () => {
    carregarNoContainer("/paginas/modulos/basicoFim.html");
  };
}

// =============================
// Módulo Intermediário
// =============================
function abrirIntermediario() {
  const aluno = JSON.parse(localStorage.getItem("aluno"));
  if (!aluno.modulos.intermediario.liberado) return;

  document.getElementById("nivel-intermediario").style.display = "block";
  document.getElementById("nivel-basico").style.display = "none";

  document.getElementById("btn-inter-introducao").onclick = () => {
    carregarNoContainer("/paginas/modulos/intermediario.html");
  };
  document.getElementById("btn-inter-meio").onclick = () => {
    carregarNoContainer("/paginas/modulos/intermediarioMeio.html");
  };
  document.getElementById("btn-inter-final").onclick = () => {
    carregarNoContainer("/paginas/modulos/intermediarioFim.html");
  };
}

// =============================
// Loading visual
// =============================
function mostrarLoading() {
  if (document.getElementById("loading-overlay")) return;
  const div = document.createElement("div");
  div.id = "loading-overlay";
  Object.assign(div.style, {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "1.2em",
    zIndex: 9999
  });
  div.textContent = "Carregando...";
  document.body.appendChild(div);
}

function ocultarLoading() {
  const div = document.getElementById("loading-overlay");
  if (div) div.remove();
}

// =============================
// Inicialização automática
// =============================
document.addEventListener("DOMContentLoaded", () => {
  inicializarProgresso();
  atualizarBotoes();

  // Eventos principais
  document.getElementById("btn-basico")?.addEventListener("click", abrirBasico);
  document.getElementById("btn-inter")?.addEventListener("click", abrirIntermediario);

  // Garante que comece oculto
  document.getElementById("nivel-basico").style.display = "none";
  document.getElementById("nivel-intermediario").style.display = "none";
});
