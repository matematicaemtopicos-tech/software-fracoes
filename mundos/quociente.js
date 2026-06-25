/**********************************************************************
 * ARQUIVO: mundos/quociente.js
 *
 * Submundo 2.1 — Fração como Quociente
 *
 * O estudante lê uma situação de divisão e monta a fração
 * correspondente arrastando números para numerador e denominador.
 *
 * Exemplo:
 * 3 pizzas divididas igualmente entre 4 crianças.
 *
 * Resposta:
 * 3/4
 *********************************************************************/

let missaoQuocienteAtual = null;

let numeradorQuocienteEscolhido = null;

let denominadorQuocienteEscolhido = null;

let missaoQuocienteConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoQuociente(){

    novaQuestao();

    iniciarCronometro();

    numeradorQuocienteEscolhido = null;

    denominadorQuocienteEscolhido = null;

    missaoQuocienteConcluida = false;

    missaoQuocienteAtual =
        obterMissaoQuocientePorIndice(
            obterIndiceMissaoQuocienteAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoQuociente();

    desenharMundoQuociente();

    tutorialInicialQuociente(missaoQuocienteAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoQuociente(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoQuocienteAtual.id +
        ": fração como quociente"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoQuocienteAtual.objetivo;

    area.appendChild(objetivo);

    let enunciado = document.createElement("div");

    enunciado.className = "enunciado-verbal";

    enunciado.textContent =
        missaoQuocienteAtual.texto +
        " Quanto cada criança recebe?";

    area.appendChild(enunciado);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste os números para formar a fração que representa a parte de cada criança.";

    area.appendChild(instrucao);

    area.appendChild(
        criarAreaRespostaQuociente()
    );

    area.appendChild(
        criarNumerosArrastaveisQuociente()
    );

    area.appendChild(
        criarBotoesQuociente()
    );

}

/**********************************************************************
 * ÁREA DE RESPOSTA
 *********************************************************************/

function criarAreaRespostaQuociente(){

    let container = document.createElement("div");

    container.className = "area-resposta-fracao";

    let caixaNumerador =
        criarCaixaNumeroQuociente(
            "numerador-quociente",
            "Numerador"
        );

    let linha = document.createElement("div");

    linha.className = "linha-fracao";

    let caixaDenominador =
        criarCaixaNumeroQuociente(
            "denominador-quociente",
            "Denominador"
        );

    container.appendChild(caixaNumerador);

    container.appendChild(linha);

    container.appendChild(caixaDenominador);

    return container;

}

function criarCaixaNumeroQuociente(tipo, texto){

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

        receberNumeroNaCaixaQuociente(tipo, valor);

    });

    return caixa;

}

/**********************************************************************
 * NÚMEROS ARRASTÁVEIS
 *********************************************************************/

function criarNumerosArrastaveisQuociente(){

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

function receberNumeroNaCaixaQuociente(tipo, valor){

    if(missaoQuocienteConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    if(tipo === "numerador-quociente"){

        numeradorQuocienteEscolhido = Number(valor);

    }else{

        denominadorQuocienteEscolhido = Number(valor);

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

function criarBotoesQuociente(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarQuociente;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar resposta";

    botaoLimpar.onclick =
        limparRespostaQuociente;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoQuocienteConcluida){

            avancarMissaoQuociente();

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

function verificarQuociente(){

    if(missaoQuocienteConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(
        numeradorQuocienteEscolhido === null ||
        denominadorQuocienteEscolhido === null
    ){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoQuociente(),
            montarTextoRespostaQuociente()
        );

        mostrarMensagem(
            "Arraste um número para o numerador e outro para o denominador.",
            "errado"
        );

        tutorialRespostaIncompletaQuociente();

        return;

    }

    let numeradorCorreto =
        missaoQuocienteAtual.numerador;

    let denominadorCorreto =
        missaoQuocienteAtual.denominador;

    if(
        numeradorQuocienteEscolhido === numeradorCorreto &&
        denominadorQuocienteEscolhido === denominadorCorreto
    ){

        missaoQuocienteConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoQuocienteAposAcerto();

        registrarAcerto(
            montarTextoMissaoQuociente(),
            montarTextoRespostaQuociente()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoQuociente(missaoQuocienteAtual);

    }else{

        analisarErroQuociente(
            numeradorCorreto,
            denominadorCorreto
        );

        registrarErro(
            montarTextoMissaoQuociente(),
            montarTextoRespostaQuociente()
        );

        mostrarMensagem(
            "✖ A fração ainda não representa a divisão do problema.",
            "errado"
        );

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroQuociente(numeradorCorreto, denominadorCorreto){

    if(
        numeradorQuocienteEscolhido === denominadorCorreto &&
        denominadorQuocienteEscolhido === numeradorCorreto
    ){

        definirTipoErroUltimaTentativa(
            "erro_quociente"
        );

        tutorialErroQuocienteInversao(
            missaoQuocienteAtual
        );

        return;

    }

    if(numeradorQuocienteEscolhido !== numeradorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_numerador"
        );

        tutorialErroNumeradorQuociente(
            missaoQuocienteAtual
        );

        return;

    }

    if(denominadorQuocienteEscolhido !== denominadorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_denominador"
        );

        tutorialErroDenominadorQuociente(
            missaoQuocienteAtual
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

function limparRespostaQuociente(){

    if(missaoQuocienteConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    numeradorQuocienteEscolhido = null;

    denominadorQuocienteEscolhido = null;

    let caixaNumerador =
        document.getElementById("caixa-numerador-quociente");

    let caixaDenominador =
        document.getElementById("caixa-denominador-quociente");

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

function montarTextoMissaoQuociente(){

    return (
        "Trilha 2.1 — Fração como Quociente | " +
        "Missão " +
        missaoQuocienteAtual.id +
        " | " +
        missaoQuocienteAtual.texto +
        " | Identificar " +
        missaoQuocienteAtual.numerador +
        "/" +
        missaoQuocienteAtual.denominador +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaQuociente(){

    let n =
        numeradorQuocienteEscolhido === null
        ? "?"
        : numeradorQuocienteEscolhido;

    let d =
        denominadorQuocienteEscolhido === null
        ? "?"
        : denominadorQuocienteEscolhido;

    return n + "/" + d;

}