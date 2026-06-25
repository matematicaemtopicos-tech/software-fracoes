/**********************************************************************
 * ARQUIVO: mundos/razao.js
 *
 * Submundo 2.3 — Fração como Razão
 *
 * O estudante lê uma situação de comparação entre dois grupos
 * e monta a razão correspondente.
 *
 * Exemplo:
 * 2 meninos e 4 meninas.
 *
 * Razão meninos : meninas = 2/4
 *********************************************************************/

let missaoRazaoAtual = null;

let numeradorRazaoEscolhido = null;

let denominadorRazaoEscolhido = null;

let missaoRazaoConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoRazao(){

    novaQuestao();

    iniciarCronometro();

    numeradorRazaoEscolhido = null;

    denominadorRazaoEscolhido = null;

    missaoRazaoConcluida = false;

    missaoRazaoAtual =
        obterMissaoRazaoPorIndice(
            obterIndiceMissaoRazaoAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoRazao();

    desenharMundoRazao();

    tutorialInicialRazao(missaoRazaoAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoRazao(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoRazaoAtual.id +
        ": fração como razão"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoRazaoAtual.objetivo;

    area.appendChild(objetivo);

    let enunciado = document.createElement("div");

    enunciado.className = "enunciado-verbal";

    enunciado.innerHTML =
        "Há <strong>" +
        missaoRazaoAtual.quantidadeA +
        "</strong> " +
        missaoRazaoAtual.grupoA +
        " e <strong>" +
        missaoRazaoAtual.quantidadeB +
        "</strong> " +
        missaoRazaoAtual.grupoB +
        ".<br><br>" +
        "Qual é a razão <strong>" +
        missaoRazaoAtual.grupoA +
        " : " +
        missaoRazaoAtual.grupoB +
        "</strong>?";

    area.appendChild(enunciado);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste os números para formar a razão pedida.";

    area.appendChild(instrucao);

    area.appendChild(
        criarAreaRespostaRazao()
    );

    area.appendChild(
        criarNumerosArrastaveisRazao()
    );

    area.appendChild(
        criarBotoesRazao()
    );

}

/**********************************************************************
 * ÁREA DE RESPOSTA
 *********************************************************************/

function criarAreaRespostaRazao(){

    let container = document.createElement("div");

    container.className = "area-resposta-fracao";

    let caixaNumerador =
        criarCaixaNumeroRazao(
            "numerador-razao",
            "1º termo"
        );

    let linha = document.createElement("div");

    linha.className = "linha-fracao";

    let caixaDenominador =
        criarCaixaNumeroRazao(
            "denominador-razao",
            "2º termo"
        );

    container.appendChild(caixaNumerador);

    container.appendChild(linha);

    container.appendChild(caixaDenominador);

    return container;

}

function criarCaixaNumeroRazao(tipo, texto){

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

        receberNumeroNaCaixaRazao(tipo, valor);

    });

    return caixa;

}

/**********************************************************************
 * NÚMEROS ARRASTÁVEIS
 *********************************************************************/

function criarNumerosArrastaveisRazao(){

    let container = document.createElement("div");

    container.className = "area-arrastar";

    for(let numero = 1; numero <= 12; numero++){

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

function receberNumeroNaCaixaRazao(tipo, valor){

    if(missaoRazaoConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    if(tipo === "numerador-razao"){

        numeradorRazaoEscolhido = Number(valor);

    }else{

        denominadorRazaoEscolhido = Number(valor);

    }

    let caixa =
        document.getElementById("caixa-" + tipo);

    if(caixa){

        caixa.textContent = valor;

    }

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesRazao(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarRazao;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar resposta";

    botaoLimpar.onclick =
        limparRespostaRazao;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoRazaoConcluida){

            avancarMissaoRazao();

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

function verificarRazao(){

    if(missaoRazaoConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(
        numeradorRazaoEscolhido === null ||
        denominadorRazaoEscolhido === null
    ){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoRazao(),
            montarTextoRespostaRazao()
        );

        mostrarMensagem(
            "Arraste um número para cada termo da razão.",
            "errado"
        );

        tutorialRespostaIncompletaRazao();

        return;

    }

    let numeradorCorreto =
        missaoRazaoAtual.numerador;

    let denominadorCorreto =
        missaoRazaoAtual.denominador;

    if(
        numeradorRazaoEscolhido === numeradorCorreto &&
        denominadorRazaoEscolhido === denominadorCorreto
    ){

        missaoRazaoConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoRazaoAposAcerto();

        registrarAcerto(
            montarTextoMissaoRazao(),
            montarTextoRespostaRazao()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoRazao(missaoRazaoAtual);

    }else{

        analisarErroRazao(
            numeradorCorreto,
            denominadorCorreto
        );

        registrarErro(
            montarTextoMissaoRazao(),
            montarTextoRespostaRazao()
        );

        mostrarMensagem(
            "✖ A razão ainda não corresponde à comparação pedida.",
            "errado"
        );

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroRazao(numeradorCorreto, denominadorCorreto){

    let total =
        missaoRazaoAtual.quantidadeA +
        missaoRazaoAtual.quantidadeB;

    if(
        numeradorRazaoEscolhido === denominadorCorreto &&
        denominadorRazaoEscolhido === numeradorCorreto
    ){

        definirTipoErroUltimaTentativa(
            "erro_inversao"
        );

        tutorialErroInversaoRazao(
            missaoRazaoAtual
        );

        return;

    }

    if(
        denominadorRazaoEscolhido === total ||
        numeradorRazaoEscolhido === total
    ){

        definirTipoErroUltimaTentativa(
            "erro_parte_todo"
        );

        tutorialErroParteTodoRazao(
            missaoRazaoAtual
        );

        return;

    }

    if(numeradorRazaoEscolhido !== numeradorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_numerador"
        );

        tutorialErroNumeradorRazao(
            missaoRazaoAtual
        );

        return;

    }

    if(denominadorRazaoEscolhido !== denominadorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_denominador"
        );

        tutorialErroDenominadorRazao(
            missaoRazaoAtual
        );

        return;

    }

    definirTipoErroUltimaTentativa(
        "erro_nao_classificado"
    );

}

/**********************************************************************
 * LIMPAR RESPOSTA
 *********************************************************************/

function limparRespostaRazao(){

    if(missaoRazaoConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    numeradorRazaoEscolhido = null;

    denominadorRazaoEscolhido = null;

    let caixaNumerador =
        document.getElementById("caixa-numerador-razao");

    let caixaDenominador =
        document.getElementById("caixa-denominador-razao");

    if(caixaNumerador){

        caixaNumerador.textContent = "1º termo";

    }

    if(caixaDenominador){

        caixaDenominador.textContent = "2º termo";

    }

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoRazao(){

    return (
        "Trilha 2.3 — Fração como Razão | " +
        "Missão " +
        missaoRazaoAtual.id +
        " | Razão " +
        missaoRazaoAtual.grupoA +
        " : " +
        missaoRazaoAtual.grupoB +
        " | Quantidades: " +
        missaoRazaoAtual.quantidadeA +
        " e " +
        missaoRazaoAtual.quantidadeB +
        " | Identificar " +
        missaoRazaoAtual.numerador +
        "/" +
        missaoRazaoAtual.denominador +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaRazao(){

    let n =
        numeradorRazaoEscolhido === null
        ? "?"
        : numeradorRazaoEscolhido;

    let d =
        denominadorRazaoEscolhido === null
        ? "?"
        : denominadorRazaoEscolhido;

    return n + "/" + d;

}