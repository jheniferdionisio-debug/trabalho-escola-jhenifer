const historia = {
    0: {
        texto: "Você está em uma cidade antiga e encontra um mapa de uma cidade perdida dizendo dois caminhos.",
        opcoes: [
            { texto: "Aceitar a missão", proximo: 1 },
            { texto: "Pesquisar mais sobre a cidade", proximo: 2 }
        ]
    },
    1: {
        texto: "Você decide aceitar a missão sem perder tempo. Com o mapa em mãos e os equipamentos preparados, parte em direção ao local onde a aventura começa, disposto a encontrar a cidade perdida.",
        opcoes: [
            { texto: "Entrar na floresta", proximo: 3 },
            { texto: "Desistir e voltar para casa", proximo: 4 }
        ]
    },
    2: {
        texto: "Antes de iniciar a viagem, você resolve pesquisar mais sobre a cidade perdida. Após ler livros antigos e conversar com pessoas experientes, reúne informações que podem facilitar sua aventura.",
        opcoes: [
            { texto: "Ir à biblioteca", proximo: 5 },
            { texto: "Conversar com um explorador", proximo: 6 }
        ]
    },
    3: {
        texto: "Você segue por uma floresta densa, onde encontra trilhas antigas, animais silvestres e pistas que podem levar à cidade perdida.",
        opcoes: [
            { texto: "Seguir para o Amazonas", proximo: 7 }
        ]
    },
    4: {
        texto: "Você decide que a aventura é grande demais e volta para casa, mas sempre se pergunta o que teria encontrado.",
        opcoes: [
            { texto: "Recomeçar aventura", proximo: 0 }
        ]
    },
    5: {
        texto: "Você encontra um livro antigo com mapas e anotações que revelam um possível caminho até a cidade perdida.",
        opcoes: [
            { texto: "Viajar para o Amazonas", proximo: 7 }
        ]
    },
    6: {
        texto: "Um explorador experiente compartilha histórias e entrega uma bússola especial, dizendo que ela pode ajudar a encontrar o destino correto.",
        opcoes: [
            { texto: "Voltar e explorar as igrejas", proximo: 8 }
        ]
    },
    7: {
        texto: "No Amazonas, a busca pela cidade perdida se intensifica. Você se depara com um rio bifurcado.",
        opcoes: [
            { texto: "O rio das sombras", proximo: 9 },
            { texto: "Seguir pelo rio à direita", proximo: 10 }
        ]
    },
    8: {
        texto: "De volta às igrejas, você finalmente encontra o mapa antigo. Agora, para o Amazonas!",
        opcoes: [
            { texto: "Seguir para o Amazonas", proximo: 7 }
        ]
    },
    9: {
        texto: "O rio das sombras leva você a uma cachoeira escondida com inscrições antigas que revelam a entrada da cidade perdida.",
        opcoes: [
            { texto: "Explorar a cidade perdida", proximo: 11 }
        ]
    },
    10: {
        texto: "O rio à direita termina em uma área pantanosa. Apesar de belas vistas, não há sinais da cidade perdida aqui.",
        opcoes: [
            { texto: "Retornar e tentar o outro rio", proximo: 12 }
        ]
    },
    11: {
        texto: "Uma construção enorme de pedra no centro da cidade. Figuras desconhecidas guardando as entradas. Tesouros escondidos: ouro, pedras preciosas e objetos antigos. Árvores e raízes crescendo sobre as construções, um local onde parece ter acontecido algum ritual. Câmara secreta: uma passagem escondida dentro do templo. Um símbolo estranho, uma marca repetida por toda a cidade, indicando que ela ainda guarda algum mistério.",
        opcoes: [
            { texto: "Jogar novamente", proximo: 0 }
        ]
    },
    12: {
        texto: "Retornando e escolhendo o rio das sombras, você finalmente encontra a cachoeira escondida e as inscrições que levam à cidade perdida.",
        opcoes: [
            { texto: "Explorar a cidade perdida", proximo: 11 }
        ]
    }
};

function mostrarPasso(passoId) {
    const passo = historia[passoId];
    const elementoTexto = document.getElementById("texto-descricao");
    const elementoBotoes = document.getElementById("botoes-opcoes");

    elementoTexto.innerText = passo.texto;
    elementoBotoes.innerHTML = "";

    passo.opcoes.forEach(opcao => {
        const botao = document.createElement("button");
        botao.innerText = opcao.texto;
        botao.onclick = () => mostrarPasso(opcao.proximo);
        elementoBotoes.appendChild(botao);
    });
}

// Inicia o jogo no passo 0
mostrarPasso(0);