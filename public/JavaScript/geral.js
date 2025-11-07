document.addEventListener("DOMContentLoaded", () => {
  const logoutButton = document.getElementById("logoutButton");

  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("token"); // remove o token do usuário
      alert("Você saiu da conta.");
      window.location.href = "/inicialpg/login.html";
    });
  }
});
