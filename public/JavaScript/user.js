document.addEventListener("DOMContentLoaded", async () => {
    const nomeInput = document.getElementById("nome-aluno");
    const emailInput = document.getElementById("email-aluno");
    const senhaInput = document.getElementById("senha-aluno");
    const barraProgresso = document.getElementById("barra-progresso");
    const progressoTexto = document.getElementById("progresso-texto");
    const token = localStorage.getItem("token");

    // Logout
    document.getElementById("logoutButton").addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/inicialpg/login.html";
    });

    // Pega dados do usuário
    let userData = JSON.parse(localStorage.getItem("user"));
    if (!userData) {
        try {
            const response = await fetch("http://localhost:5037/api/me", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (!response.ok) throw new Error("Não foi possível obter dados do usuário.");
            userData = await response.json();
            localStorage.setItem("user", JSON.stringify(userData));
        } catch (err) {
            alert("Erro ao carregar dados do usuário. Faça login novamente.");
            localStorage.removeItem("token");
            window.location.href = "/inicialpg/login.html";
            return;
        }
    }

    carregarDadosUsuario(userData);

    // Atualiza a barra de progresso
    atualizarProgresso(userData);

    // Alterna senha
     window.alternarSenha = () => {
        senhaInput.type = senhaInput.type === "password" ? "text" : "password";
    }


     window.alternarEdicao = (habilitar) => {
        nomeInput.readOnly = !habilitar;
        emailInput.readOnly = !habilitar;
        senhaInput.readOnly = !habilitar;

        document.getElementById("btnSalvar").style.display = habilitar ? "inline-block" : "none";
    }

    // Salva edição localmente
    window.SalvarEdição = () => {
        userData.firstName = nomeInput.value;
        userData.email = emailInput.value;
        userData.password = senhaInput.value;

        localStorage.setItem("user", JSON.stringify(userData));
        alternarEdicao(false);
        mostrarNotificacao("Perfil atualizado com sucesso!");
    }
});

// Função para carregar dados na tela
function carregarDadosUsuario(user) {
    document.getElementById("nome-aluno").value = user.firstName || "";
    document.getElementById("email-aluno").value = user.email || "";
    document.getElementById("senha-aluno").value = user.password || "";
}

// Atualiza barra de progresso
function atualizarProgresso(user) {
    let progresso = 0;

    if (user.modulos) {
        const mod = user.modulos;
        // Contabiliza quizzes concluídos
        let totalQuizzes = 0;
        let quizzesConcluidos = 0;

        for (const nivel of ["basico", "intermediario", "avancado"]) {
            if (mod[nivel]) {
                totalQuizzes += 3; // Introdução, Meio, Final
                quizzesConcluidos += mod[nivel].quizIntroducaoConcluido ? 1 : 0;
                quizzesConcluidos += mod[nivel].quizMeioConcluido ? 1 : 0;
                quizzesConcluidos += mod[nivel].quizFinalConcluido ? 1 : 0;
            }
        }

        progresso = totalQuizzes ? Math.round((quizzesConcluidos / totalQuizzes) * 100) : 0;
    }

    const barraProgresso = document.getElementById("barra-progresso");
    const progressoTexto = document.getElementById("progresso-texto");
    barraProgresso.value = progresso;
    progressoTexto.textContent = `${progresso}%`;
}

// Notificação
function mostrarNotificacao(msg) {
    const notificacao = document.getElementById("notificacoes");
    const mensagem = document.getElementById("mensagemNotificacao");
    notificacao.style.display = "flex";
    mensagem.textContent = msg;
    document.getElementById("fecharNotificacao").onclick = () => {
        notificacao.style.display = "none";
    };
}
