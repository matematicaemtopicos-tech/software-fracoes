/**********************************************************************
 * ARQUIVO: mundos/equivalencia.js
 *
 * Submundo 3.1 — Frações Equivalentes
 *
 * O estudante analisa uma fração e escolhe qual alternativa
 * representa uma fração equivalente.
 *********************************************************************/

let missaoEquivalenciaAtual = null;

let alternativaEquivalenciaSelecionada = null;

let tipoErroEquivalenciaSelecionado =
    "não_classificado";

let missaoEquivalenciaConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoEquivalencia(){

    novaQuestao();

    iniciarCronometro();

    alternativaEquivalenciaSelecionada = null;

    tipoErroEquivalenciaSelecionado =
        "não_classificado";

    missaoEquivalenciaConcluida = false;

    missaoEquivalenciaAtual =
        obterMissaoEquivalenciaPorIndice(
            obterIndiceMissaoEquivalenciaAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa(
        "não_classificado"
    );

    atualizarPainelProgressoEquivalencia();

    desenharMundoEquivalencia();

    tutorialInicialEquivalencia(
        missaoEquivalenciaAtual
    );

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoEquivalencia(){

    limparAreaJogo();

    let area =
        document.getElementById(
            "area-jogo"
        );

    let titulo =
        criarTituloQuestao(
            "Missão " +
            missaoEquivalenciaAtual.id +
            ": frações equivalentes"
        );

    area.appendChild(titulo);

    let objetivo =
        document.createElement("p");

    objetivo.className =
        "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoEquivalenciaAtual.objetivo;

    area.appendChild(objetivo);

    let pergunta =
        document.createElement("div");

    pergunta.className =
        "enunciado-verbal";

    pergunta.textContent =
        missaoEquivalenciaAtual.pergunta;

    area.appendChild(pergunta);

    area.appendChild(
        criarAlternativasEquivalencia()
    );

    area.appendChild(
        criarBotoesEquivalencia()
    );

}

/**********************************************************************
 * ALTERNATIVAS
 *********************************************************************/

function criarAlternativasEquivalencia(){

    let container =
        document.createElement("div");

    container.className =
        "alternativas";

    missaoEquivalenciaAtual.alternativas
        .forEach(function(alternativa){

        let botao =
            document.createElement("button");

        botao.className =
            "alternativa";

        botao.textContent =
            alternativa.texto;

        botao.onclick = function(){

            selecionarAlternativaEquivalencia(
                alternativa,
                botao
            );

        };

        container.appendChild(botao);

    });

    return container;

}

/**********************************************************************
 * SELEÇÃO
 *********************************************************************/

function selecionarAlternativaEquivalencia(
    alternativa,
    elemento
){

    if(missaoEquivalenciaConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída.",
            "correto"
        );

        return;

    }

    document
        .querySelectorAll(".alternativa")
        .forEach(function(item){

            item.classList.remove(
                "alternativa-selecionada"
            );

        });

    elemento.classList.add(
        "alternativa-selecionada"
    );

    alternativaEquivalenciaSelecionada =
        alternativa.texto;

    tipoErroEquivalenciaSelecionado =
        alternativa.tipoErro;

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesEquivalencia(){

    let container =
        document.createElement("div");

    container.className =
        "botoes-missao";

    let verificar =
        document.createElement("button");

    verificar.textContent =
        "Verificar";

    verificar.onclick =
        verificarEquivalencia;

    let limpar =
        document.createElement("button");

    limpar.textContent =
        "Limpar resposta";

    limpar.onclick =
        limparRespostaEquivalencia;

    let proxima =
        document.createElement("button");

    proxima.textContent =
        "Próxima missão";

    proxima.onclick = function(){

        if(missaoEquivalenciaConcluida){

            avancarMissaoEquivalencia();

        }else{

            mostrarMensagem(
                "Conclua a missão antes de avançar.",
                "errado"
            );

        }

    };

    container.appendChild(verificar);

    container.appendChild(limpar);

    container.appendChild(proxima);

    return container;

}

/**********************************************************************
 * VERIFICAR
 *********************************************************************/

function verificarEquivalencia(){

    if(missaoEquivalenciaConcluida){

        mostrarMensagem(
            "Missão já concluída.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(alternativaEquivalenciaSelecionada === null){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoEquivalencia(),
            "Sem resposta"
        );

        mostrarMensagem(
            "Escolha uma alternativa.",
            "errado"
        );

        tutorialRespostaIncompletaEquivalencia();

        return;

    }

    if(
        alternativaEquivalenciaSelecionada ===
        missaoEquivalenciaAtual.correta
    ){

        missaoEquivalenciaConcluida = true;

        definirTipoErroUltimaTentativa(
            "sem_erro"
        );

        pararCronometro();

        adicionarPontos();

        let estrelas =
            calcularEstrelas();

        definirEstrelasUltimaMissao(
            estrelas
        );

        atualizarPainelProgressoEquivalenciaAposAcerto();

        registrarAcerto(
            montarTextoMissaoEquivalencia(),
            alternativaEquivalenciaSelecionada
        );

        mostrarMensagem(
            "🎉 Missão concluída! " +
            estrelas,
            "correto"
        );

        tutorialAcertoEquivalencia(
            missaoEquivalenciaAtual
        );

    }else{

        definirTipoErroUltimaTentativa(
            tipoErroEquivalenciaSelecionado
        );

        registrarErro(
            montarTextoMissaoEquivalencia(),
            alternativaEquivalenciaSelecionada
        );

        tutorialErroEquivalencia(
            tipoErroEquivalenciaSelecionado,
            missaoEquivalenciaAtual
        );

        mostrarMensagem(
            "✖ Resposta incorreta.",
            "errado"
        );

    }

}

/**********************************************************************
 * LIMPAR RESPOSTA
 *********************************************************************/

function limparRespostaEquivalencia(){

    if(missaoEquivalenciaConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    alternativaEquivalenciaSelecionada = null;

    tipoErroEquivalenciaSelecionado =
        "não_classificado";

    document
        .querySelectorAll(".alternativa")
        .forEach(function(item){

            item.classList.remove(
                "alternativa-selecionada"
            );

        });

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoEquivalencia(){

    return (
        "Trilha 3.1 — Frações Equivalentes | " +
        "Missão " +
        missaoEquivalenciaAtual.id +
        " | " +
        missaoEquivalenciaAtual.pergunta +
        " | Fração de referência: " +
        missaoEquivalenciaAtual.numerador +
        "/" +
        missaoEquivalenciaAtual.denominador +
        " | Nível: " +
        nomeNivel(
            obterNivelMatematico()
        ) +
        " | Apoio: " +
        nomeApoio(
            obterTipoApoio()
        ) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}