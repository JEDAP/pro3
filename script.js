
function enviarMensagem() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const mensagem = input.value.trim();

    if (mensagem === "") {
        return;
    }

    // Mensagem do usuário
    const mensagemUsuario = document.createElement("div");
    mensagemUsuario.className = "user-message";
    mensagemUsuario.textContent = mensagem;

    chatBox.appendChild(mensagemUsuario);

    // Resposta do mentor
    const resposta = gerarResposta(mensagem);

    const mensagemBot = document.createElement("div");
    mensagemBot.className = "bot-message";
    mensagemBot.textContent = resposta;

    chatBox.appendChild(mensagemBot);

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;
}

function gerarResposta(mensagem) {

    const texto = mensagem.toLowerCase();

    if (
        texto.includes("programação") ||
        texto.includes("tecnologia") ||
        texto.includes("computador")
    ) {
        return "Excelente! 🚀 A área de tecnologia oferece oportunidades em desenvolvimento de software, programação, inteligência artificial e análise de dados. Recomendo começar estudando lógica de programação, HTML, CSS e JavaScript.";
    }

    if (
        texto.includes("criatividade") ||
        texto.includes("design") ||
        texto.includes("desenhar")
    ) {
        return "Que interessante! 🎨 Você pode explorar carreiras como designer gráfico, UX/UI designer, publicidade e criação de conteúdo. Desenvolver um portfólio será um ótimo começo!";
    }

    if (
        texto.includes("administração") ||
        texto.includes("gestão") ||
        texto.includes("negócios")
    ) {
        return "Ótima escolha! 📊 Você pode explorar administração, gestão de projetos, empreendedorismo e recursos humanos. Invista em comunicação, organização e liderança.";
    }

    if (
        texto.includes("não sei") ||
        texto.includes("dúvida") ||
        texto.includes("indeciso")
    ) {
        return "Não tem problema! 😊 Comece identificando três coisas: o que você gosta de fazer, quais atividades realiza bem e em qual ambiente gostaria de trabalhar. Assim podemos descobrir possibilidades!";
    }

    if (
        texto.includes("obrigado") ||
        texto.includes("obrigada")
    ) {
        return "Por nada! 💜 Estou aqui para ajudar você a construir um futuro profissional de sucesso!";
    }

    return "Interessante! 😊 Para orientar melhor sua carreira, me conte mais sobre seus interesses, suas habilidades e quais são seus objetivos profissionais.";
}

// Permite enviar mensagem pressionando Enter
document.getElementById("userInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        enviarMensagem();
    }
});
