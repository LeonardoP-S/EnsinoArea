document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/inicialpg/login.html";
    return;
  }

  try {
    const response = await fetch("http://localhost:5037/api/auth/verify", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Token inválido");
    }

    const data = await response.json();

    // Se vier um usuário, significa que o token é válido
    if (!data.user) {
      throw new Error("Token inválido");
    }

    console.log("✅ Token válido:", data.user);

    // Se quiser exibir nome/email:
    if (document.getElementById("userName"))
      document.getElementById("userName").textContent = data.user.firstName || "Usuário";
    if (document.getElementById("userEmail"))
      document.getElementById("userEmail").textContent = data.user.email || "—";
    if (document.getElementById("userRole"))
      document.getElementById("userRole").textContent = data.user.role || "—";

  } catch (error) {
    console.error("Erro na verificação do token:", error);
    localStorage.removeItem("token");
    window.location.href = "/inicialpg/login.html";
  }
});
