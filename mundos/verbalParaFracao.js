/**********************************************************************
 * ARQUIVO: mundos/verbalParaFracao.js
 *
 * Submundo 1.4 — Verbal → Fração
 *
 * O estudante lê uma descrição em linguagem natural e monta a fração
 * correspondente arrastando números para numerador e denominador.
 *********************************************************************/

let missaoVerbalAtual = null;

let numeradorVerbalEscolhido = null;

let denominadorVerbalEscolhido = null;

let missaoVerbalConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoVerbalParaFracao(){

    novaQuestao();

    iniciarCronometro();

    numeradorVerbalEscolhido = null;

    denominadorVerbalEscolhido = null;

    missaoVerbalConcluida = false;

    missaoVerbalAtual =
        obterMissaoVerbalFracaoPorIndice(
            obterIndiceMissaoVerbalAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoVerbal();

    desenharMundoVerbalParaFracao();

    tutorialInicialVerbalParaFracao(missaoVerbalAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoVerbalParaFracao(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoVerbalAtual.id +
        ": leia e monte a fração"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoVerbalAtual.objetivo;

    area.appendChild(objetivo);

    let enunciado = document.createElement("div");

    enunciado.className = "enunciado-verbal";

    enunciado.textContent = missaoVerbalAtual.texto;

    area.appendChild(enunciado);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste os números para formar a fração descrita no texto.";

    area.appendChild(instrucao);

    area.appendChild(
        criarAreaRespostaVerbal()
    );

    area.appendChild(
        criarNumerosArrastaveisVerbal()
    );

    area.appendChild(
        criarBotoesVerbalParaFracao()
    );

}

/**********************************************************************
 * ÁREA DA RESPOSTA
 *********************************************************************/

function criarAreaRespostaVerbal(){

    let container = document.createElement("div");

    container.className = "area-resposta-fracao";

    let caixaNumerador =
        criarCaixaNumeroVerbal(
            "numerador-verbal",
            "Numerador"
        );

    let linha = document.createElement("div");

    linha.className = "linha-fracao";

    let caixaDenominador =
        criarCaixaNumeroVerbal(
            "denominador-verbal",
            "Denominador"
        );

    container.appendChild(caixaNumerador);

    container.appendChild(linha);

    container.appendChild(caixaDenominador);

    return container;

}

function criarCaixaNumeroVerbal(tipo, texto){

    let caixa = document.createElement("div");

    caixa.className = "caixa-numero-fracao";

    caixa.id = "caixa-" + tipo;

    caixa.textContent = texto;

    caixa.addEventListener("dragover", function(event){

        event.preventDefault();

        caixa.classList.add("destaque");

    });

    caixa.addEventListener("dragleave", function(){

        caixa.classList.remove("destaque");

    });

    caixa.addEventListener("drop", function(event){

        event.preventDefault();

        caixa.classList.remove("destaque");

        let valor =
            event.dataTransfer.getData("text/plain");

        receberNumeroNaCaixaVerbal(tipo, valor);

    });

    return caixa;

}

/**********************************************************************
 * NÚMEROS ARRASTÁVEIS
 *********************************************************************/

function criarNumerosArrastaveisVerbal(){

    let container = document.createElement("div");

    container.className = "area-arrastar";

    for(let numero = 1; numero <= 9; numero++){

        let item = document.createElement("div");

        item.className = "numero-arrastavel";

        item.textContent = numero;

        item.draggable = true;

        item.addEventListener("dragstart", function(event){

            event.dataTransfer.setData(
                "text/plain",
                String(numero)
            );

        });

        container.appendChild(item);

    }

    return container;

}

/**********************************************************************
 * RECEBER NÚMERO
 *********************************************************************/

function receberNumeroNaCaixaVerbal(tipo, valor){

    if(missaoVerbalConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    if(tipo === "numerador-verbal"){

        numeradorVerbalEscolhido = Number(valor);

    }else{

        denominadorVerbalEscolhido = Number(valor);

    }

    let caixa =
        document.getElementById("caixa-" + tipo);

    caixa.textContent = valor;

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesVerbalParaFracao(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarVerbalParaFracao;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar resposta";

    botaoLimpar.onclick =
        limparRespostaVerbal;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoVerbalConcluida){

            avancarMissaoVerbal();

        }else{

            mostrarMensagem(
                "Conclua a missão atual antes de avançar.",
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

function verificarVerbalParaFracao(){

    if(missaoVerbalConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(
        numeradorVerbalEscolhido === null ||
        denominadorVerbalEscolhido === null
    ){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoVerbal(),
            montarTextoRespostaVerbal()
        );

        mostrarMensagem(
            "Arraste um número para o numerador e outro para o denominador.",
            "errado"
        );

        tutorialRespostaIncompletaVerbal();

        return;

    }

    let numeradorCorreto =
        missaoVerbalAtual.numerador;

    let denominadorCorreto =
        missaoVerbalAtual.denominador;

    if(
        numeradorVerbalEscolhido === numeradorCorreto &&
        denominadorVerbalEscolhido === denominadorCorreto
    ){

        missaoVerbalConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoVerbalAposAcerto();

        registrarAcerto(
            montarTextoMissaoVerbal(),
            montarTextoRespostaVerbal()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoVerbalParaFracao(missaoVerbalAtual);

    }else{

        analisarErroVerbal(
            numeradorCorreto,
            denominadorCorreto
        );

        registrarErro(
            montarTextoMissaoVerbal(),
            montarTextoRespostaVerbal()
        );

        mostrarMensagem(
            "✖ A fração ainda não corresponde ao texto.",
            "errado"
        );

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroVerbal(numeradorCorreto, denominadorCorreto){

    if(
        numeradorVerbalEscolhido === denominadorCorreto &&
        denominadorVerbalEscolhido === numeradorCorreto
    ){

        definirTipoErroUltimaTentativa(
            "erro_inversao"
        );

        tutorialErroInversaoVerbal(
            missaoVerbalAtual
        );

        return;

    }

    if(numeradorVerbalEscolhido !== numeradorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_numerador"
        );

        tutorialErroNumeradorVerbal(
            missaoVerbalAtual,
            numeradorVerbalEscolhido
        );

        return;

    }

    if(denominadorVerbalEscolhido !== denominadorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_denominador"
        );

        tutorialErroDenominadorVerbal(
            missaoVerbalAtual,
            denominadorVerbalEscolhido
        );

        return;

    }

    definirTipoErroUltimaTentativa(
        "erro_nao_classificado"
    );

}

/**********************************************************************
 * LIMPAR
 *********************************************************************/

function limparRespostaVerbal(){

    if(missaoVerbalConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    numeradorVerbalEscolhido = null;

    denominadorVerbalEscolhido = null;

    let caixaNumerador =
        document.getElementById("caixa-numerador-verbal");

    let caixaDenominador =
        document.getElementById("caixa-denominador-verbal");

    if(caixaNumerador){

        caixaNumerador.textContent = "Numerador";

    }

    if(caixaDenominador){

        caixaDenominador.textContent = "Denominador";

    }

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoVerbal(){

    return (
        "Trilha 1.4 — Verbal → Fração | " +
        "Missão " +
        missaoVerbalAtual.id +
        " | Identificar " +
        missaoVerbalAtual.numerador +
        "/" +
        missaoVerbalAtual.denominador +
        " | Texto: " +
        missaoVerbalAtual.texto +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaVerbal(){

    let n =
        numeradorVerbalEscolhido === null
        ? "?"
        : numeradorVerbalEscolhido;

    let d =
        denominadorVerbalEscolhido === null
        ? "?"
        : denominadorVerbalEscolhido;

    return n + "/" + d;

}