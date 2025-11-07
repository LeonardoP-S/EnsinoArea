async function cadastrarUsuario(event) {
  event.preventDefault();

  const nome = document.getElementById("nomecadastro").value.trim();
  const email = document.getElementById("emailcadastro").value.trim();
  const senha = document.getElementById("passwordcadastro").value.trim();
  const confirmacaoSenha = document.getElementById("senhacadastro").value.trim();

  if (!nome || !email || !senha || !confirmacaoSenha) {
    alert("⚠️ Preencha todos os campos!");
    return;
  }

  if (senha !== confirmacaoSenha) {
    alert("❌ As senhas não conferem!");
    return;
  }

  try {
    const resposta = await fetch("http://localhost:5037/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: nome,
        email,
        password: senha,
        role: "aluno",
      }),
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      alert("✅ Usuário cadastrado com sucesso!");
      window.location.href = "login.html";
    } else {
      alert(`❌ Erro ao cadastrar: ${dados.message || "Falha no servidor."}`);
    }
  } catch (erro) {
    console.error("Erro de conexão:", erro);
    alert("Erro ao conectar com o servidor. Verifique se o Node está rodando.");
  }
}

document.getElementById("formCadastro").addEventListener("submit", cadastrarUsuario);
