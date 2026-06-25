/**********************************************************************
 * ARQUIVO: mundos/operador.js
 *
 * Submundo 2.2 — Fração como Operador
 *
 * O estudante lê uma situação em que a fração atua sobre uma
 * quantidade e informa o resultado.
 *
 * Exemplo:
 * 3/4 de 20 adesivos = 15 adesivos
 *********************************************************************/

let missaoOperadorAtual = null;

let respostaOperador = null;

let missaoOperadorConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoOperador(){

    novaQuestao();

    iniciarCronometro();

    respostaOperador = null;

    missaoOperadorConcluida = false;

    missaoOperadorAtual =
        obterMissaoOperadorPorIndice(
            obterIndiceMissaoOperadorAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoOperador();

    desenharMundoOperador();

    tutorialInicialOperador(missaoOperadorAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoOperador(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoOperadorAtual.id +
        ": fração como operador"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoOperadorAtual.objetivo;

    area.appendChild(objetivo);

    let enunciado = document.createElement("div");

    enunciado.className = "enunciado-verbal";

    enunciado.textContent = missaoOperadorAtual.texto;

    area.appendChild(enunciado);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Digite o resultado da fração aplicada à quantidade.";

    area.appendChild(instrucao);

    let campo = document.createElement("input");

    campo.type = "number";

    campo.id = "resposta-operador";

    campo.className = "campo-resposta-operador";

    campo.placeholder = "Digite sua resposta";

    area.appendChild(campo);

    area.appendChild(
        criarBotoesOperador()
    );

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesOperador(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick = verificarOperador;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar resposta";

    botaoLimpar.onclick = limparRespostaOperador;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoOperadorConcluida){

            avancarMissaoOperador();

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

function verificarOperador(){

    if(missaoOperadorConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    let campo =
        document.getElementById("resposta-operador");

    if(!campo || campo.value === ""){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        registrarErro(
            montarTextoMissaoOperador(),
            "Sem resposta"
        );

        mostrarMensagem(
            "Digite uma resposta antes de verificar.",
            "errado"
        );

        tutorialRespostaIncompletaOperador();

        return;

    }

    respostaOperador = Number(campo.value);

    if(respostaOperador === missaoOperadorAtual.resposta){

        missaoOperadorConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoOperadorAposAcerto();

        registrarAcerto(
            montarTextoMissaoOperador(),
            montarTextoRespostaOperador()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoOperador(missaoOperadorAtual);

    }else{

        analisarErroOperador();

        registrarErro(
            montarTextoMissaoOperador(),
            montarTextoRespostaOperador()
        );

        mostrarMensagem(
            "✖ O resultado ainda não corresponde à fração aplicada.",
            "errado"
        );

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroOperador(){

    if(respostaOperador === null){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        return;

    }

    let missao = missaoOperadorAtual;

    let parteUnitaria =
        missao.quantidade / missao.denominador;

    let erroSomenteDividiu =
        parteUnitaria;

    let erroMultiplicouDireto =
        missao.quantidade * missao.numerador;

    let erroUsouDenominador =
        missao.quantidade / missao.numerador;

    if(
        missao.numerador === 1 &&
        respostaOperador !== missao.resposta
    ){

        definirTipoErroUltimaTentativa(
            "erro_metade"
        );

        tutorialErroOperadorMetade(missao);

        return;

    }

    if(respostaOperador === erroSomenteDividiu){

        definirTipoErroUltimaTentativa(
            "erro_numerador"
        );

        tutorialErroNumeradorOperador(missao);

        return;

    }

    if(respostaOperador === erroMultiplicouDireto){

        definirTipoErroUltimaTentativa(
            "erro_denominador"
        );

        tutorialErroDenominadorOperador(missao);

        return;

    }

    if(respostaOperador === erroUsouDenominador){

        definirTipoErroUltimaTentativa(
            "erro_operacao"
        );

        tutorialErroOperador(missao);

        return;

    }

    definirTipoErroUltimaTentativa(
        "erro_operacao"
    );

    tutorialErroOperador(missao);

}

/**********************************************************************
 * LIMPAR RESPOSTA
 *********************************************************************/

function limparRespostaOperador(){

    if(missaoOperadorConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    respostaOperador = null;

    let campo =
        document.getElementById("resposta-operador");

    if(campo){

        campo.value = "";

    }

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoOperador(){

    return (
        "Trilha 2.2 — Fração como Operador | " +
        "Missão " +
        missaoOperadorAtual.id +
        " | " +
        missaoOperadorAtual.texto +
        " | Resposta correta: " +
        missaoOperadorAtual.resposta +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaOperador(){

    if(respostaOperador === null){

        return "Sem resposta";

    }

    return String(respostaOperador);

}