function abrirJogo(nome) {
    const tela = document.getElementById("tela");

    tela.innerHTML = "⏳ Carregando " + nome + "...";

    setTimeout(() => {
        tela.innerHTML = "🎮 Você está jogando: " + nome;
    }, 1500);
}