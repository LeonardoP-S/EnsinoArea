const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("senhalogin").value.trim();

  if (!email || !password) {
    alert("⚠️ Preencha todos os campos!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5037/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("aluno", JSON.stringify(data.user));
      alert("✅ Login bem-sucedido!");
      window.location.href = "/paginas/index.html";
    } else {
      alert("❌ Erro: " + (data.message || "Falha no login."));
    }
  } catch (error) {
    console.error("Erro ao logar:", error);
    alert("Falha na conexão com o servidor. Verifique se o Node está rodando.");
  }
});
