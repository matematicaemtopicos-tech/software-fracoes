/**********************************************************************
 * ARQUIVO: mundos/visualParaFracao.js
 *
 * Submundo 1.2 — Visual → Fração
 *
 * O estudante observa uma representação visual
 * e monta a fração correspondente arrastando números.
 *********************************************************************/

let missaoVisualAtual = null;

let numeradorEscolhido = null;

let denominadorEscolhido = null;

let missaoVisualConcluida = false;


/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/
function iniciarMundoVisualParaFracao(){

    novaQuestao();

    iniciarCronometro();

    numeradorEscolhido = null;

    denominadorEscolhido = null;

    missaoVisualConcluida = false;

    missaoVisualAtual =
        obterMissaoVisualFracaoPorIndice(
            obterIndiceMissaoVisualAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoVisual();

    desenharMundoVisualParaFracao();

    tutorialInicialVisualParaFracao();

}


/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/
function desenharMundoVisualParaFracao(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoVisualAtual.id +
        ": observe a figura e monte a fração"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoVisualAtual.objetivo;

    area.appendChild(objetivo);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste os números para o numerador e para o denominador.";

    area.appendChild(instrucao);

    area.appendChild(
        criarRepresentacaoVisual()
    );

    area.appendChild(
        criarAreaRespostaFracao()
    );

    area.appendChild(
        criarNumerosArrastaveis()
    );

    area.appendChild(
        criarBotoesVisualParaFracao()
    );

}


/**********************************************************************
 * REPRESENTAÇÃO VISUAL
 *********************************************************************/
function criarRepresentacaoVisual(){

    let container = document.createElement("div");

    container.id = "representacao-visual-fracao";

    let totalPartes = missaoVisualAtual.total;

    let partesPreenchidas = missaoVisualAtual.preenchidos;

    let quantidadeUnidades =
        Math.ceil(partesPreenchidas / totalPartes);

    if(quantidadeUnidades < 1){

        quantidadeUnidades = 1;

    }

    for(let unidade = 0; unidade < quantidadeUnidades; unidade++){

        let tituloUnidade = document.createElement("p");

        tituloUnidade.className = "subtitulo-missao";

        tituloUnidade.textContent =
            "Unidade " + (unidade + 1);

        container.appendChild(tituloUnidade);

        let barra = document.createElement("div");

        barra.className = "unidade-visual";

        for(let parte = 0; parte < totalPartes; parte++){

            let indiceGlobal =
                unidade * totalPartes + parte;

            let bloco = document.createElement("div");

            bloco.className = "bloco";

            if(indiceGlobal < partesPreenchidas){

                bloco.classList.add("preenchido");

            }else{

                bloco.classList.add("vazio");

            }

            barra.appendChild(bloco);

        }

        container.appendChild(barra);

    }

    return container;

}


/**********************************************************************
 * ÁREA DA RESPOSTA
 *********************************************************************/
function criarAreaRespostaFracao(){

    let container = document.createElement("div");

    container.className = "area-resposta-fracao";

    let caixaNumerador =
        criarCaixaNumeroFracao(
            "numerador",
            "Numerador"
        );

    let linha = document.createElement("div");

    linha.className = "linha-fracao";

    let caixaDenominador =
        criarCaixaNumeroFracao(
            "denominador",
            "Denominador"
        );

    container.appendChild(caixaNumerador);

    container.appendChild(linha);

    container.appendChild(caixaDenominador);

    return container;

}


function criarCaixaNumeroFracao(tipo, texto){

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

        receberNumeroNaCaixa(tipo, valor);

    });

    return caixa;

}


/**********************************************************************
 * NÚMEROS ARRASTÁVEIS
 *********************************************************************/
function criarNumerosArrastaveis(){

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
function receberNumeroNaCaixa(tipo, valor){

    if(missaoVisualConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    if(tipo === "numerador"){

        numeradorEscolhido = Number(valor);

    }else{

        denominadorEscolhido = Number(valor);

    }

    let caixa =
        document.getElementById("caixa-" + tipo);

    caixa.textContent = valor;

}


/**********************************************************************
 * BOTÕES
 *********************************************************************/
function criarBotoesVisualParaFracao(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarVisualParaFracao;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar resposta";

    botaoLimpar.onclick =
        limparRespostaVisual;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoVisualConcluida){

            avancarMissaoVisual();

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
 * VERIFICAÇÃO
 *********************************************************************/
function verificarVisualParaFracao(){

    if(missaoVisualConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(
        numeradorEscolhido === null ||
        denominadorEscolhido === null
    ){

        definirTipoErroUltimaTentativa(
            "resposta_incompleta"
        );

        mostrarMensagem(
            "Arraste um número para o numerador e outro para o denominador.",
            "errado"
        );

        tutorialRespostaIncompletaVisual();

        registrarErro(
            montarTextoMissaoVisual(),
            montarTextoRespostaVisual()
        );

        return;

    }

    let numeradorCorreto =
        missaoVisualAtual.preenchidos;

    let denominadorCorreto =
        missaoVisualAtual.total;

    if(
        numeradorEscolhido === numeradorCorreto &&
        denominadorEscolhido === denominadorCorreto
    ){

        missaoVisualConcluida = true;

        definirTipoErroUltimaTentativa(
            "sem_erro"
        );

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoVisualAposAcerto();

        registrarAcerto(
            montarTextoMissaoVisual(),
            montarTextoRespostaVisual()
        );

        mostrarMensagem(
            "🎉 Missão concluída! A fração é " +
            numeradorCorreto +
            "/" +
            denominadorCorreto +
            ". " +
            estrelas,
            "correto"
        );

        tutorialAcertoVisual(missaoVisualAtual);

    }else{

        analisarErroVisual(
            numeradorCorreto,
            denominadorCorreto
        );

        registrarErro(
            montarTextoMissaoVisual(),
            montarTextoRespostaVisual()
        );

        mostrarMensagem(
            "✖ A fração ainda não corresponde à figura.",
            "errado"
        );

    }

}


/**********************************************************************
 * ANÁLISE DE ERRO
 *********************************************************************/
function analisarErroVisual(numeradorCorreto, denominadorCorreto){

    if(
        numeradorEscolhido === denominadorCorreto &&
        denominadorEscolhido === numeradorCorreto
    ){

        definirTipoErroUltimaTentativa(
            "erro_inversao"
        );

        tutorialErroInversaoVisual(
            missaoVisualAtual
        );

        return;

    }

    if(numeradorEscolhido !== numeradorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_numerador"
        );

        tutorialErroNumeradorVisual(
            missaoVisualAtual,
            numeradorEscolhido
        );

        return;

    }

    if(denominadorEscolhido !== denominadorCorreto){

        definirTipoErroUltimaTentativa(
            "erro_denominador"
        );

        tutorialErroDenominadorVisual(
            missaoVisualAtual,
            denominadorEscolhido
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
function limparRespostaVisual(){

    if(missaoVisualConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    numeradorEscolhido = null;

    denominadorEscolhido = null;

    let caixaNumerador =
        document.getElementById("caixa-numerador");

    let caixaDenominador =
        document.getElementById("caixa-denominador");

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
function montarTextoMissaoVisual(){

    return (
        "Trilha 1.2 — Visual → Fração | " +
        "Missão " +
        missaoVisualAtual.id +
        " | Identificar " +
        missaoVisualAtual.preenchidos +
        "/" +
        missaoVisualAtual.total +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}


function montarTextoRespostaVisual(){

    let n =
        numeradorEscolhido === null
        ? "?"
        : numeradorEscolhido;

    let d =
        denominadorEscolhido === null
        ? "?"
        : denominadorEscolhido;

    return n + "/" + d;

}