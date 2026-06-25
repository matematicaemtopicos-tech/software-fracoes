/**********************************************************************
 * ARQUIVO: mundos/fracaoParaVisual.js
 *
 * Submundo 1.3 — Fração → Visual
 *
 * O estudante recebe uma fração e precisa construir a representação
 * visual correspondente.
 *
 * Exemplo:
 *
 * Fração: 3/5
 *
 * Construção esperada:
 *
 * ■ ■ ■ □ □
 *
 *********************************************************************/

let missaoFracaoVisualAtual = null;

let partesPintadasFracaoVisual = 0;

let missaoFracaoVisualConcluida = false;

/**********************************************************************
 * INICIAR SUBMUNDO
 *********************************************************************/

function iniciarMundoFracaoParaVisual(){

    novaQuestao();

    iniciarCronometro();

    partesPintadasFracaoVisual = 0;

    missaoFracaoVisualConcluida = false;

    missaoFracaoVisualAtual =
        obterMissaoFracaoVisualPorIndice(
            obterIndiceMissaoFracaoVisualAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoFracaoVisual();

    desenharMundoFracaoParaVisual();

    tutorialInicialFracaoParaVisual(missaoFracaoVisualAtual);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/

function desenharMundoFracaoParaVisual(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoFracaoVisualAtual.id +
        ": construa " +
        missaoFracaoVisualAtual.numerador +
        "/" +
        missaoFracaoVisualAtual.denominador
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoFracaoVisualAtual.objetivo;

    area.appendChild(objetivo);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste a tinta azul para pintar a quantidade correspondente à fração.";

    area.appendChild(instrucao);

    area.appendChild(
        criarTintaArrastavel()
    );

    area.appendChild(
        criarVisualizacaoFracaoParaVisual()
    );

    area.appendChild(
        criarBotoesFracaoParaVisual()
    );

}

/**********************************************************************
 * TINTA ARRASTÁVEL
 *********************************************************************/

function criarTintaArrastavel(){

    let container = document.createElement("div");

    container.className = "area-arrastar";

    let tinta = document.createElement("div");

    tinta.className = "numero-arrastavel";

    tinta.textContent = "🎨";

    tinta.draggable = true;

    tinta.addEventListener("dragstart", function(event){

        event.dataTransfer.setData(
            "text/plain",
            "tinta"
        );

    });

    container.appendChild(tinta);

    return container;

}

/**********************************************************************
 * VISUALIZAÇÃO
 *********************************************************************/

function criarVisualizacaoFracaoParaVisual(){

    let container = document.createElement("div");

    container.id = "visualizacao-fracao-visual";

    atualizarVisualizacaoFracaoParaVisualDentro(container);

    return container;

}

function atualizarVisualizacaoFracaoParaVisual(){

    let container =
        document.getElementById("visualizacao-fracao-visual");

    if(!container){
        return;
    }

    atualizarVisualizacaoFracaoParaVisualDentro(container);

}

function atualizarVisualizacaoFracaoParaVisualDentro(container){

    container.innerHTML = "";

    let numerador =
        missaoFracaoVisualAtual.numerador;

    let denominador =
        missaoFracaoVisualAtual.denominador;

    let quantidadeUnidades =
        Math.ceil(numerador / denominador);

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

        for(let parte = 0; parte < denominador; parte++){

            let indiceGlobal =
                unidade * denominador + parte;

            let bloco = document.createElement("div");

            bloco.className = "bloco";

            if(indiceGlobal < partesPintadasFracaoVisual){

                bloco.classList.add("preenchido");

            }else{

                bloco.classList.add("vazio");

            }

            bloco.addEventListener("dragover", function(event){

                event.preventDefault();

            });

            bloco.addEventListener("drop", function(event){

                event.preventDefault();

                pintarParteFracaoParaVisual();

            });

            barra.appendChild(bloco);

        }

        container.appendChild(barra);

    }

}

/**********************************************************************
 * PINTAR PARTE
 *********************************************************************/

function pintarParteFracaoParaVisual(){

    if(missaoFracaoVisualConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    let limite =
        missaoFracaoVisualAtual.numerador +
        missaoFracaoVisualAtual.denominador;

    if(partesPintadasFracaoVisual >= limite){

        mostrarMensagem(
            "Você já pintou muitas partes. Tente verificar ou limpar.",
            "errado"
        );

        return;

    }

    partesPintadasFracaoVisual++;

    atualizarVisualizacaoFracaoParaVisual();

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/

function criarBotoesFracaoParaVisual(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick =
        verificarFracaoParaVisual;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar";

    botaoLimpar.onclick =
        limparFracaoParaVisual;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoFracaoVisualConcluida){

            avancarMissaoFracaoVisual();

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

function verificarFracaoParaVisual(){

    if(missaoFracaoVisualConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    let alvo =
        missaoFracaoVisualAtual.numerador;

    if(partesPintadasFracaoVisual === alvo){

        missaoFracaoVisualConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoFracaoVisualAposAcerto();

        registrarAcerto(
            montarTextoMissaoFracaoVisual(),
            montarTextoRespostaFracaoVisual()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcertoFracaoParaVisual(
            missaoFracaoVisualAtual
        );

    }else{

        analisarErroFracaoParaVisual(alvo);

        registrarErro(
            montarTextoMissaoFracaoVisual(),
            montarTextoRespostaFracaoVisual()
        );

        if(partesPintadasFracaoVisual < alvo){

            mostrarMensagem(
                "✖ Ainda faltam partes para pintar.",
                "errado"
            );

        }else{

            mostrarMensagem(
                "✖ Você pintou partes demais.",
                "errado"
            );

        }

    }

}

/**********************************************************************
 * ANALISAR ERRO
 *********************************************************************/

function analisarErroFracaoParaVisual(alvo){

    if(partesPintadasFracaoVisual < alvo){

        definirTipoErroUltimaTentativa("erro_falta");

        tutorialErroFaltaFracaoParaVisual(
            missaoFracaoVisualAtual,
            partesPintadasFracaoVisual
        );

        return;

    }

    if(partesPintadasFracaoVisual > alvo){

        definirTipoErroUltimaTentativa("erro_excesso");

        tutorialErroExcessoFracaoParaVisual(
            missaoFracaoVisualAtual,
            partesPintadasFracaoVisual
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

function limparFracaoParaVisual(){

    if(missaoFracaoVisualConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    partesPintadasFracaoVisual = 0;

    atualizarVisualizacaoFracaoParaVisual();

    mostrarTutorialAluno(
        "A construção foi limpa. Arraste novamente a tinta para pintar a fração pedida."
    );

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/

function montarTextoMissaoFracaoVisual(){

    return (
        "Trilha 1.3 — Fração → Visual | " +
        "Missão " +
        missaoFracaoVisualAtual.id +
        " | Construir " +
        missaoFracaoVisualAtual.numerador +
        "/" +
        missaoFracaoVisualAtual.denominador +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaFracaoVisual(){

    return (
        partesPintadasFracaoVisual +
        "/" +
        missaoFracaoVisualAtual.denominador
    );

}