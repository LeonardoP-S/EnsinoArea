const barraProgresso = document.getElementById('barra-progresso');

function atualizarBarraProgresso() {
    const capitulos = JSON.parse(localStorage.getItem("capitulos")) || {}; // ✅ evita erro
    const total = Object.keys(capitulos).length * 2; // vídeo + texto

    let concluido = 0;

    Object.values(capitulos).forEach(c => {
        if (c.video) concluido++;
        if (c.texto) concluido++;
    });

    const progressoPercentual = total > 0 ? Math.round((concluido / total) * 100) : 0;
    
    if (barraProgresso) {
        barraProgresso.value = progressoPercentual;
    }
}

// Atualiza barra quando capítulo é concluído
setInterval(atualizarBarraProgresso, 1000);
