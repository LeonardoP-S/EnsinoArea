// quizEspecial.js (corrigido)
function finalizarQuizEspecial() {
  const respostasCorretas = {
    q1: "b", q2: "d", q3: "b", q4: "c",
    q5: "b", q6: "b", q7: "b", q8: "b"
  };
  const total = Object.keys(respostasCorretas).length;
  let pontos = 0;

  // Verifica respostas
  for (let i = 1; i <= total; i++) {
    const marcada = document.querySelector(`input[name="q${i}"]:checked`);
    if (!marcada) {
      exibirMensagem("⚠️ Responda todas as perguntas antes de finalizar!", "erro");
      return;
    }
    if (marcada.value === respostasCorretas[`q${i}`]) pontos++;
  }

  const percentual = Math.round((pontos / total) * 100);

  // Decide texto exibido e também a chave interna (sem acento)
  let displayLabel = "";
  let key; // 'basico' | 'intermediario' | 'avancado'
  if (pontos <= 3) {
    displayLabel = "BÁSICO";
    key = "basico";
  } else if (pontos <= 6) {
    displayLabel = "INTERMEDIÁRIO";
    key = "intermediario";
  } else {
    displayLabel = "AVANÇADO";
    key = "avancado";
  }

  exibirMensagem(`✅ Você acertou ${pontos} de ${total} (${percentual}%). Módulo sugerido: ${displayLabel}`, "sucesso");

  // Atualiza progresso no localStorage (com proteções)
  let aluno = JSON.parse(localStorage.getItem("aluno")) || {};
  if (!aluno.modulos || typeof aluno.modulos !== "object") {
    aluno.modulos = { basico: {}, intermediario: {}, avancado: {} };
  } else {
    // garante que as três chaves existam
    if (!aluno.modulos.basico) aluno.modulos.basico = {};
    if (!aluno.modulos.intermediario) aluno.modulos.intermediario = {};
    if (!aluno.modulos.avancado) aluno.modulos.avancado = {};
  }

  // libera apenas o módulo correspondente
  aluno.modulos.basico.liberado = (key === "basico");
  aluno.modulos.intermediario.liberado = (key === "intermediario");
  aluno.modulos.avancado.liberado = (key === "avancado");

  // marca o quiz de introdução do módulo sugerido como concluído (cria se necessário)
  alumnoModulo = aluno.modulos[key] || {};
  alumnoModulo.quizIntroducaoConcluido = true;
  aluno.modulos[key] = alumnoModulo;

  // grava
  localStorage.setItem("aluno", JSON.stringify(aluno));

  // debug no console (pode remover)
  console.log("aluno atualizado:", aluno);

  // Loading + redirecionamento
  mostrarLoading();
  setTimeout(() => {
    // redireciona para a página Ensino (caminho absoluto a partir do root)
    window.location.href = "/paginas/Ensino.html";
  }, 1500);
}

/* ====== Mensagem e loading ====== */
function exibirMensagem(texto, tipo = "info") {
  let msg = document.createElement("div");
  msg.textContent = texto;
  msg.className = `mensagem ${tipo}`;
  Object.assign(msg.style, {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: tipo === "erro" ? "#e74c3c" :
                     tipo === "sucesso" ? "#27ae60" : "#3498db",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "8px",
    fontWeight: "600",
    zIndex: "9999",
    textAlign: "center"
  });
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
}

function mostrarLoading() {
  if (document.getElementById("loading")) return;
  const div = document.createElement("div");
  div.id = "loading";
  Object.assign(div.style, {
    position: "fixed",
    top: 0, left: 0, width: "100%", height: "100%",
    background: "rgba(0,0,0,0.6)",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "1.3em",
    zIndex: "9998"
  });
  div.textContent = "Carregando...";
  document.body.appendChild(div);
}
