function finalizarQuizBasico() {
  const respostasCorretas = {
    q1: "b", q2: "d", q3: "c", q4: "c",
    q5: "c", q6: "d", q7: "a", q8: "b"
  };
  const total = Object.keys(respostasCorretas).length;
  let acertos = 0;

  // Verifica se todas as perguntas foram respondidas
  for (let i = 1; i <= total; i++) {
    const marcada = document.querySelector(`input[name="q${i}"]:checked`);
    if (!marcada) {
      exibirMensagem("⚠️ Responda todas as perguntas antes de finalizar!", "erro");
      return;
    }
    if (marcada.value === respostasCorretas[`q${i}`]) acertos++;
  }

  const percentual = Math.round((acertos / total) * 100);
  exibirMensagem(`✅ Você acertou ${acertos} de ${total} (${percentual}%).`, "sucesso");

  mostrarLoading();
  setTimeout(() => {
    window.location.href = "/paginas/Ensino.html";
  }, 1800);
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
    zIndex: "9999"
  });
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
}

function mostrarLoading() {
  const div = document.createElement("div");
  div.id = "loading";
  Object.assign(div.style, {
    position: "fixed",
    top: 0, left: 0, width: "100%", height: "100%",
    background: "rgba(0,0,0,0.6)", color: "#fff",
    display: "flex", justifyContent: "center", alignItems: "center",
    fontSize: "1.3em", zIndex: "9998"
  });
  div.textContent = "Carregando...";
  document.body.appendChild(div);
}
