/**********************************************************************
 * ARQUIVO: mundos/fracaoParaVerbal.js
 *
 * Submundo 1.5 — Fração → Verbal
 *
 * O estudante vê uma fração e escolhe o texto que representa
 * corretamente essa fração.
 *********************************************************************/

let missaoFracaoVerbalAtual = null;

let alternativaFracaoVerbalEscolhida = null;

let missaoFracaoVerbalConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoFracaoParaVerbal(){

    novaQuestao();

    iniciarCronometro();

    alternativaFracaoVerbalEscolhida = null;

    missaoFracaoVerbalConcluida = false;

    missaoFracaoVerbalAtual =
        obterMissaoFracaoVerbalPorIndice(
            obterIndiceMissaoFracaoVerbalAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoFracaoVerbal();

    desenharMundoFracaoParaVerbal();

    tutorialInicialFracaoParaVerbal(missaoFracaoVerbalAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoFracaoParaVerbal(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoFracaoVerbalAtual.id +
        ": escolha a leitura de " +
        missaoFracaoVerbalAtual.numerador +
        "/" +
        missaoFracaoVerbalAtual.denominador
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoFracaoVerbalAtual.objetivo;

    area.appendChild(objetivo);

    let fracao = document.createElement("div");

    fracao.className = "fracao-destaque";

    fracao.textContent =
        missaoFracaoVerbalAtual.numerador +
        "/" +
        missaoFracaoVerbalAtual.denominador;

    area.appendChild(fracao);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Escolha o texto que representa corretamente essa fração.";

    area.appendChild(instrucao);

    area.appendChild(
        criarAlternativasFracaoVerbal()
    );

    area.appendChild(
        criarBotoesFracaoParaVerbal()
    );

}

/**********************************************************************
 * ALTERNATIVAS
 *********************************************************************/

function criarAlternativasFracaoVerbal(){

    let container = document.createElement("div");

    container.className = "alternativas-verbal";

    missaoFracaoVerbalAtual.alternativas.forEach(function(alternativa, indice){

        let botao = document.createElement("button");

        botao.className = "alternativa-verbal";

        botao.textContent = alternativa.texto;

        botao.onclick = function(){

            escolherAlternativaFracaoVerbal(indice);

        };

        container.appendChild(botao);

    });

    return container;

}

function escolherAlternativaFracaoVerbal(indice){

    if(missaoFracaoVerbalConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    alternativaFracaoVerbalEscolhida =
        missaoFracaoVerbalAtual.alternativas[indice];

    let botoes =
        document.querySelectorAll(".alternativa-verbal");

    botoes.forEach(function(botao){

        botao.classList.remove("selecionada");

    });

    botoes[indice].classList.add("selecionada");

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesFracaoParaVerbal(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarFracaoParaVerbal;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoFracaoVerbalConcluida){

            avancarMissaoFracaoVerbal();

        }else{

            mostrarMensagem(
                "Conclua a missão atual antes de avançar.",
                "errado"
            );

        }

    };

    container.appendChild(botaoVerificar);

    container.appendChild(botaoProxima);

    return container;

}

/**********************************************************************
 * VERIFICAR
 *********************************************************************/

function verificarFracaoParaVerbal(){

    if(missaoFracaoVerbalConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(alternativaFracaoVerbalEscolhida === null){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoFracaoVerbal(),
            montarTextoRespostaFracaoVerbal()
        );

        mostrarMensagem(
            "Escolha uma alternativa antes de verificar.",
            "errado"
        );

        tutorialRespostaIncompletaFracaoVerbal();

        return;

    }

    if(alternativaFracaoVerbalEscolhida.tipoErro === "sem_erro"){

        missaoFracaoVerbalConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoFracaoVerbalAposAcerto();

        registrarAcerto(
            montarTextoMissaoFracaoVerbal(),
            montarTextoRespostaFracaoVerbal()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoFracaoParaVerbal(
            missaoFracaoVerbalAtual
        );

    }else{

        definirTipoErroUltimaTentativa(
            alternativaFracaoVerbalEscolhida.tipoErro
        );

        registrarErro(
            montarTextoMissaoFracaoVerbal(),
            montarTextoRespostaFracaoVerbal()
        );

        mostrarMensagem(
            "✖ Essa leitura ainda não corresponde à fração.",
            "errado"
        );

        tutorialErroFracaoParaVerbal(
            alternativaFracaoVerbalEscolhida.tipoErro
        );

    }

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoFracaoVerbal(){

    return (
        "Trilha 1.5 — Fração → Verbal | " +
        "Missão " +
        missaoFracaoVerbalAtual.id +
        " | Interpretar " +
        missaoFracaoVerbalAtual.numerador +
        "/" +
        missaoFracaoVerbalAtual.denominador +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaFracaoVerbal(){

    if(alternativaFracaoVerbalEscolhida === null){

        return "Sem alternativa escolhida";

    }

    return alternativaFracaoVerbalEscolhida.texto;

}