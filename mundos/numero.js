/**********************************************************************
 * ARQUIVO: mundos/numero.js
 *
 * Submundo 2.5 — Fração como Número
 *
 * O estudante analisa uma situação envolvendo frações
 * tratadas como números e escolhe a alternativa correta.
 *********************************************************************/

let missaoNumeroAtual = null;

let alternativaNumeroSelecionada = null;

let tipoErroNumeroSelecionado =
    "não_classificado";

let missaoNumeroConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoNumero(){

    novaQuestao();

    iniciarCronometro();

    alternativaNumeroSelecionada = null;

    tipoErroNumeroSelecionado =
        "não_classificado";

    missaoNumeroConcluida = false;

    missaoNumeroAtual =
        obterMissaoNumeroPorIndice(
            obterIndiceMissaoNumeroAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa(
        "não_classificado"
    );

    atualizarPainelProgressoNumero();

    desenharMundoNumero();

    tutorialInicialNumero(
        missaoNumeroAtual
    );

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoNumero(){

    limparAreaJogo();

    let area =
        document.getElementById(
            "area-jogo"
        );

    let titulo =
        criarTituloQuestao(
            "Missão " +
            missaoNumeroAtual.id +
            ": fração como número"
        );

    area.appendChild(titulo);

    let objetivo =
        document.createElement("p");

    objetivo.className =
        "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoNumeroAtual.objetivo;

    area.appendChild(objetivo);

    let pergunta =
        document.createElement("div");

    pergunta.className =
        "enunciado-verbal";

    pergunta.textContent =
        missaoNumeroAtual.pergunta;

    area.appendChild(pergunta);

    area.appendChild(
        criarAlternativasNumero()
    );

    area.appendChild(
        criarBotoesNumero()
    );

}

/**********************************************************************
 * ALTERNATIVAS
 *********************************************************************/

function criarAlternativasNumero(){

    let container =
        document.createElement("div");

    container.className =
        "alternativas";

    missaoNumeroAtual.alternativas
        .forEach(function(alternativa){

        let botao =
            document.createElement("button");

        botao.className =
            "alternativa";

        botao.textContent =
            alternativa.texto;

        botao.onclick = function(){

            selecionarAlternativaNumero(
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

function selecionarAlternativaNumero(
    alternativa,
    elemento
){

    if(missaoNumeroConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída.",
            "correto"
        );

        return;

    }

    document
        .querySelectorAll(
            ".alternativa"
        )
        .forEach(function(item){

            item.classList.remove(
                "alternativa-selecionada"
            );

        });

    elemento.classList.add(
        "alternativa-selecionada"
    );

    alternativaNumeroSelecionada =
        alternativa.texto;

    tipoErroNumeroSelecionado =
        alternativa.tipoErro;

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesNumero(){

    let container =
        document.createElement("div");

    container.className =
        "botoes-missao";

    let verificar =
        document.createElement("button");

    verificar.textContent =
        "Verificar";

    verificar.onclick =
        verificarNumero;

    let limpar =
        document.createElement("button");

    limpar.textContent =
        "Limpar resposta";

    limpar.onclick =
        limparRespostaNumero;

    let proxima =
        document.createElement("button");

    proxima.textContent =
        "Próxima missão";

    proxima.onclick = function(){

        if(missaoNumeroConcluida){

            avancarMissaoNumero();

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

function verificarNumero(){

    if(missaoNumeroConcluida){

        mostrarMensagem(
            "Missão já concluída.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(
        alternativaNumeroSelecionada === null
    ){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        mostrarMensagem(
            "Escolha uma alternativa.",
            "errado"
        );

        tutorialRespostaIncompletaNumero();

        return;

    }

    if(
        alternativaNumeroSelecionada ===
        missaoNumeroAtual.correta
    ){

        missaoNumeroConcluida = true;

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

        atualizarPainelProgressoNumeroAposAcerto();

        registrarAcerto(
            montarTextoMissaoNumero(),
            alternativaNumeroSelecionada
        );

        mostrarMensagem(
            "🎉 Missão concluída! " +
            estrelas,
            "correto"
        );

        tutorialAcertoNumero(
            missaoNumeroAtual
        );

    }else{

        definirTipoErroUltimaTentativa(
            tipoErroNumeroSelecionado
        );

        registrarErro(
            montarTextoMissaoNumero(),
            alternativaNumeroSelecionada
        );

        tutorialErroNumero(
            tipoErroNumeroSelecionado
        );

        mostrarMensagem(
            "✖ Resposta incorreta.",
            "errado"
        );

    }

}

/**********************************************************************
 * LIMPAR
 *********************************************************************/

function limparRespostaNumero(){

    if(missaoNumeroConcluida){

        return;

    }

    alternativaNumeroSelecionada =
        null;

    document
        .querySelectorAll(
            ".alternativa"
        )
        .forEach(function(item){

            item.classList.remove(
                "alternativa-selecionada"
            );

        });

}

/**********************************************************************
 * HISTÓRICO
 *********************************************************************/

function montarTextoMissaoNumero(){

    return (
        "Trilha 2.5 — Fração como Número | " +
        "Missão " +
        missaoNumeroAtual.id +
        " | " +
        missaoNumeroAtual.pergunta +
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