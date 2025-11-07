// === Sistema de Loading ===
function mostrarLoading() {
  const loader = document.getElementById("loading-screen");
  if (loader) {
    loader.style.display = "flex";
    loader.style.opacity = "1";
  }
}

function ocultarLoading() {
  const loader = document.getElementById("loading-screen");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
  }
}

// Mostra loading quando a página é carregada
window.addEventListener("load", () => {
  ocultarLoading();
});

// Mostra loading quando o usuário tenta sair
function sairDoSite() {
  mostrarLoading();
  setTimeout(() => {
    window.location.href = "/inicialpg/login.html";
  }, 800);
}
