function quizBasicoFinal() {
  const respostasCorretas = {
    q1: "c", q2: "b", q3: "a", q4: "a",
    q5: "d", q6: "b", q7: "c", q8: "b"
  };
  const total = Object.keys(respostasCorretas).length;
  let acertos = 0;

  // Verifica se todas foram respondidas
  for (let i = 1; i <= total; i++) {
    const marcada = document.querySelector(`input[name="q${i}"]:checked`);
    if (!marcada) {
      exibirMensagem("⚠️ Responda todas as perguntas antes de finalizar!", "erro");
      return;
    }
    if (marcada.value === respostasCorretas[`q${i}`]) acertos++;
  }

  const percentual = Math.round((acertos / total) * 100);

  // Mensagem
  if (percentual >= 70) {
    exibirMensagem(`🎉 Parabéns! Você acertou ${acertos} de ${total} (${percentual}%).`, "sucesso");
  } else {
    exibirMensagem(`😕 Você acertou ${acertos} de ${total} (${percentual}%). Tente novamente!`, "alerta");
  }

  // Atualiza progresso do aluno
  let aluno = JSON.parse(localStorage.getItem("aluno")) || { modulos: {} };

  // garante estrutura segura
  if (!aluno.modulos.basico) aluno.modulos.basico = {};
  if (!aluno.modulos.intermediario) aluno.modulos.intermediario = {};
  if (!aluno.modulos.avancado) aluno.modulos.avancado = {};

  aluno.modulos.basico.quizFinalConcluido = percentual >= 70;

  if (percentual >= 70) {
    aluno.modulos.basico.concluido = true;
    aluno.modulos.intermediario.liberado = true;
  }

  localStorage.setItem("aluno", JSON.stringify(aluno));

  // Mostra loading e redireciona
  mostrarLoading();

  setTimeout(() => {
    console.log("Redirecionando para Ensino...");
    window.location.href = "/paginas/Ensino.html";
  }, 1800);
}

/* ====== Funções visuais ====== */
function exibirMensagem(texto, tipo = "info") {
  let msg = document.createElement("div");
  msg.textContent = texto;
  Object.assign(msg.style, {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: tipo === "erro" ? "#e74c3c" :
                     tipo === "sucesso" ? "#27ae60" :
                     tipo === "alerta" ? "#f1c40f" : "#3498db",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "8px",
    fontWeight: "600",
    zIndex: "9999"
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
    top: 0, left: 0,
    width: "100%", height: "100%",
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
