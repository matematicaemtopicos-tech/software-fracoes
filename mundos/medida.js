/**********************************************************************
 * ARQUIVO: mundos/medida.js
 *
 * Submundo 2.4 — Fração como Medida
 *
 * O estudante deve localizar uma fração na reta numérica.
 *********************************************************************/

let missaoMedidaAtual = null;

let valorSelecionadoMedida = null;

let missaoMedidaConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoMedida(){

    novaQuestao();

    iniciarCronometro();

    valorSelecionadoMedida = null;

    missaoMedidaConcluida = false;

    missaoMedidaAtual =
        obterMissaoMedidaPorIndice(
            obterIndiceMissaoMedidaAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa(
        "não_classificado"
    );

    atualizarPainelProgressoMedida();

    desenharMundoMedida();

    tutorialInicialMedida(
        missaoMedidaAtual
    );

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoMedida(){

    limparAreaJogo();

    let area =
        document.getElementById(
            "area-jogo"
        );

    let titulo =
        criarTituloQuestao(
            "Missão " +
            missaoMedidaAtual.id +
            ": fração como medida"
        );

    area.appendChild(titulo);

    let objetivo =
        document.createElement("p");

    objetivo.className =
        "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoMedidaAtual.objetivo;

    area.appendChild(objetivo);

    let fracao =
        document.createElement("div");

    fracao.className =
        "questao";

    fracao.textContent =
        "Localize " +
        missaoMedidaAtual.numerador +
        "/" +
        missaoMedidaAtual.denominador +
        " na reta numérica.";

    area.appendChild(fracao);

    let instrucao =
        document.createElement("p");

    instrucao.className =
        "subtitulo-missao";

    instrucao.textContent =
        "Clique no ponto que melhor representa a fração.";

    area.appendChild(instrucao);

    area.appendChild(
        criarRetaNumericaMedida()
    );

    area.appendChild(
        criarBotoesMedida()
    );

}

/**********************************************************************
 * RETA NUMÉRICA
 *
 * A reta vai de 0 até 2, com marcações de 0,05 em 0,05.
 * Assim aparecem pontos como:
 * 0,25 | 0,50 | 0,75 | 1,25 | 1,50
 *********************************************************************/

function criarRetaNumericaMedida(){

    let container =
        document.createElement("div");

    container.className =
        "reta-medida";

    for(let i = 0; i <= 40; i++){

        let ponto =
            document.createElement("button");

        ponto.type = "button";

        ponto.className =
            "ponto-reta";

        let valor =
            Number((i / 20).toFixed(2));

        ponto.dataset.valor =
            String(valor);

        ponto.textContent =
            formatarValorMedida(valor);

        ponto.onclick = function(){

            selecionarPontoMedida(
                valor,
                ponto
            );

        };

        container.appendChild(ponto);

    }

    return container;

}

/**********************************************************************
 * FORMATAR VALOR
 *********************************************************************/

function formatarValorMedida(valor){

    let texto =
        String(valor).replace(".", ",");

    return texto;

}

/**********************************************************************
 * SELEÇÃO
 *********************************************************************/

function selecionarPontoMedida(valor, elemento){

    if(missaoMedidaConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    valorSelecionadoMedida =
        valor;

    document
        .querySelectorAll(".ponto-reta")
        .forEach(function(item){

            item.classList.remove(
                "ponto-selecionado"
            );

        });

    elemento.classList.add(
        "ponto-selecionado"
    );

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesMedida(){

    let container =
        document.createElement("div");

    container.className =
        "botoes-missao";

    let botaoVerificar =
        document.createElement("button");

    botaoVerificar.textContent =
        "Verificar";

    botaoVerificar.onclick =
        verificarMedida;

    let botaoLimpar =
        document.createElement("button");

    botaoLimpar.textContent =
        "Limpar resposta";

    botaoLimpar.onclick =
        limparRespostaMedida;

    let botaoProxima =
        document.createElement("button");

    botaoProxima.textContent =
        "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoMedidaConcluida){

            avancarMissaoMedida();

        }else{

            mostrarMensagem(
                "Resolva a missão primeiro.",
                "errado"
            );

        }

    };

    container.appendChild(botaoVerificar);

    container.appendChild(botaoLimpar);

    container.appendChild(botaoProxima);

    return container;

}

/**********************************************************************
 * VERIFICAR
 *********************************************************************/

function verificarMedida(){

    if(missaoMedidaConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(valorSelecionadoMedida === null){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoMedida(),
            montarTextoRespostaMedida()
        );

        mostrarMensagem(
            "Escolha um ponto da reta antes de verificar.",
            "errado"
        );

        tutorialRespostaIncompletaMedida();

        return;

    }

    let correto =
        Number(missaoMedidaAtual.valor);

    let diferenca =
        Math.abs(
            valorSelecionadoMedida -
            correto
        );

    if(diferenca <= 0.001){

        missaoMedidaConcluida = true;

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

        atualizarPainelProgressoMedidaAposAcerto();

        registrarAcerto(
            montarTextoMissaoMedida(),
            montarTextoRespostaMedida()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " +
            estrelas,
            "correto"
        );

        tutorialAcertoMedida(
            missaoMedidaAtual
        );

    }else{

        analisarErroMedida();

        registrarErro(
            montarTextoMissaoMedida(),
            montarTextoRespostaMedida()
        );

        mostrarMensagem(
            "✖ A localização ainda não representa a fração pedida.",
            "errado"
        );

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroMedida(){

    if(valorSelecionadoMedida === null){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        return;

    }

    let correto =
        Number(missaoMedidaAtual.valor);

    if(valorSelecionadoMedida < correto){

        definirTipoErroUltimaTentativa(
            "erro_medida_falta"
        );

        tutorialErroMedidaFalta(
            missaoMedidaAtual
        );

        return;

    }

    if(valorSelecionadoMedida > correto){

        definirTipoErroUltimaTentativa(
            "erro_medida_excesso"
        );

        tutorialErroMedidaExcesso(
            missaoMedidaAtual
        );

        return;

    }

    definirTipoErroUltimaTentativa(
        "erro_medida"
    );

    tutorialErroMedida(
        missaoMedidaAtual
    );

}

/**********************************************************************
 * LIMPAR RESPOSTA
 *********************************************************************/

function limparRespostaMedida(){

    if(missaoMedidaConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    valorSelecionadoMedida = null;

    document
        .querySelectorAll(".ponto-reta")
        .forEach(function(item){

            item.classList.remove(
                "ponto-selecionado"
            );

        });

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoMedida(){

    return (
        "Trilha 2.4 — Fração como Medida | " +
        "Missão " +
        missaoMedidaAtual.id +
        " | Localizar " +
        missaoMedidaAtual.numerador +
        "/" +
        missaoMedidaAtual.denominador +
        " | Valor correto: " +
        missaoMedidaAtual.valor +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaMedida(){

    if(valorSelecionadoMedida === null){

        return "Sem resposta";

    }

    return String(valorSelecionadoMedida);

}