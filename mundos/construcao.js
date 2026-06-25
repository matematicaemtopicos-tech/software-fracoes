/**********************************************************************
 * ARQUIVO: mundos/construcao.js
 *
 * Mundo 1 — Construindo Frações
 *
 * Nesta versão, as missões vêm da trilha definida em:
 *
 * js/dados/missoes.js
 *********************************************************************/

let missaoConstrucao = null;

let pecasNaArea = 0;

let missaoConcluida = false;

/**********************************************************************
 * INICIAR MUNDO
 *********************************************************************/
function iniciarMundoConstrucao(){

    novaQuestao();

    iniciarCronometro();

    pecasNaArea = 0;

    missaoConcluida = false;

    missaoConstrucao =
        obterMissaoConstrucaoPorIndice(
            obterIndiceMissaoAtual()
        );

    estrelasUltimaMissao = "";

    atualizarPainelProgresso();

    desenharMundoConstrucao();

    tutorialInicialConstrucao(missaoConstrucao);

}

/**********************************************************************
 * DESENHAR TELA
 *********************************************************************/
function desenharMundoConstrucao(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoConstrucao.id +
        ": monte a fração " +
        missaoConstrucao.numerador +
        "/" +
        missaoConstrucao.denominador
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");

    objetivo.className = "subtitulo-missao";

    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoConstrucao.objetivo;

    area.appendChild(objetivo);

    let instrucao = document.createElement("p");

    instrucao.className = "subtitulo-missao";

    instrucao.textContent =
        "Arraste as peças para a área azul até formar a fração pedida.";

    area.appendChild(instrucao);

    area.appendChild(criarTextoNivelAtual());

    area.appendChild(criarPecasDisponiveis());

    area.appendChild(criarAreaDeSoltar());

    area.appendChild(criarVisualizacaoUnidades());

    area.appendChild(criarBotoesConstrucao());

    if(missaoConstrucao.tipo === "unidade"){

        tutorialUnidadeCompleta(missaoConstrucao);

    }

    if(missaoConstrucao.tipo === "impropria"){

        tutorialFracaoImpropria(missaoConstrucao);

    }

}

/**********************************************************************
 * TEXTO DE NÍVEL
 *********************************************************************/
function criarTextoNivelAtual(){

    let caixa = document.createElement("p");

    caixa.className = "subtitulo-missao";

    caixa.innerHTML =
        "<strong>Nível:</strong> " +
        nomeNivel(obterNivelMatematico()) +
        " | <strong>Apoio:</strong> " +
        nomeApoio(obterTipoApoio());

    return caixa;

}

/**********************************************************************
 * PEÇAS DISPONÍVEIS
 *********************************************************************/
function criarPecasDisponiveis(){

    let container = document.createElement("div");

    container.className = "area-arrastar";

    let quantidadePecas = missaoConstrucao.numerador;

    if(quantidadePecas < missaoConstrucao.denominador){

        quantidadePecas = missaoConstrucao.denominador;

    }

    for(let i = 0; i < quantidadePecas; i++){

        let peca = document.createElement("div");

        peca.className = "peca-fracao";

        peca.textContent =
            "1/" + missaoConstrucao.denominador;

        peca.draggable = true;

        peca.addEventListener("dragstart", function(event){

            event.dataTransfer.setData("text/plain", "peca");

        });

        container.appendChild(peca);

    }

    return container;

}

/**********************************************************************
 * ÁREA DE SOLTAR
 *********************************************************************/
function criarAreaDeSoltar(){

    let areaSoltar = document.createElement("div");

    areaSoltar.className = "area-soltar";

    areaSoltar.id = "area-soltar";

    areaSoltar.textContent = "Solte as peças aqui";

    areaSoltar.addEventListener("dragover", function(event){

        event.preventDefault();

        areaSoltar.classList.add("destaque");

    });

    areaSoltar.addEventListener("dragleave", function(){

        areaSoltar.classList.remove("destaque");

    });

    areaSoltar.addEventListener("drop", function(event){

        event.preventDefault();

        areaSoltar.classList.remove("destaque");

        adicionarPecaNaConstrucao();

    });

    return areaSoltar;

}

/**********************************************************************
 * ADICIONAR PEÇA
 *********************************************************************/
function adicionarPecaNaConstrucao(){

    if(missaoConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    let limite =
        missaoConstrucao.numerador +
        missaoConstrucao.denominador;

    if(pecasNaArea >= limite){

        mostrarMensagem(
            "Você já colocou muitas peças. Tente verificar ou limpar a construção.",
            "errado"
        );

        return;

    }

    pecasNaArea++;

    atualizarAreaSoltar();

    atualizarVisualizacaoUnidades();

}

/**********************************************************************
 * ATUALIZAR ÁREA DE SOLTAR
 *********************************************************************/
function atualizarAreaSoltar(){

    let areaSoltar =
        document.getElementById("area-soltar");

    areaSoltar.innerHTML = "";

    for(let i = 0; i < pecasNaArea; i++){

        let peca = document.createElement("div");

        peca.className = "peca-fracao";

        peca.textContent =
            "1/" + missaoConstrucao.denominador;

        areaSoltar.appendChild(peca);

    }

    if(pecasNaArea === 0){

        areaSoltar.textContent =
            "Solte as peças aqui";

    }

}

/**********************************************************************
 * VISUALIZAÇÃO DAS UNIDADES
 *********************************************************************/
function criarVisualizacaoUnidades(){

    let container = document.createElement("div");

    container.id = "visualizacao-unidades";

    atualizarVisualizacaoDentroDoContainer(container);

    return container;

}

function atualizarVisualizacaoUnidades(){

    let container =
        document.getElementById("visualizacao-unidades");

    if(!container){

        return;

    }

    atualizarVisualizacaoDentroDoContainer(container);

}

function atualizarVisualizacaoDentroDoContainer(container){

    container.innerHTML = "";

    let quantidadeUnidades =
        Math.ceil(
            Math.max(
                missaoConstrucao.numerador,
                missaoConstrucao.denominador
            )
            /
            missaoConstrucao.denominador
        );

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

        for(let parte = 0; parte < missaoConstrucao.denominador; parte++){

            let indiceGlobal =
                unidade * missaoConstrucao.denominador + parte;

            let bloco = document.createElement("div");

            bloco.className = "bloco";

            if(indiceGlobal < pecasNaArea){

                bloco.classList.add("preenchido");

            }else{

                bloco.classList.add("vazio");

            }

            barra.appendChild(bloco);

        }

        container.appendChild(barra);

    }

}

/**********************************************************************
 * BOTÕES
 *********************************************************************/
function criarBotoesConstrucao(){

    let container = document.createElement("div");

    container.className = "botoes-missao";

    let botaoVerificar = document.createElement("button");

    botaoVerificar.textContent = "Verificar";

    botaoVerificar.onclick = verificarConstrucao;

    let botaoLimpar = document.createElement("button");

    botaoLimpar.textContent = "Limpar construção";

    botaoLimpar.onclick = limparConstrucao;

    let botaoProxima = document.createElement("button");

    botaoProxima.textContent = "Próxima missão";

    botaoProxima.onclick = function(){

        if(missaoConcluida){

            avancarMissao();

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
function verificarConstrucao(){

    if(missaoConcluida){

        mostrarMensagem(
            "Você já concluiu esta missão. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    let alvo = missaoConstrucao.numerador;

    if(pecasNaArea === alvo){

        missaoConcluida = true;

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoAposAcerto();

        registrarAcerto(
            montarTextoMissao(),
            montarTextoRespostaAluno()
        );

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

        tutorialAcerto(missaoConstrucao);

    }else{

        registrarErro(
            montarTextoMissao(),
            montarTextoRespostaAluno()
        );

        if(pecasNaArea < alvo){

            mostrarMensagem(
                "✖ Ainda faltam peças.",
                "errado"
            );

            tutorialPoucasPecas(
                missaoConstrucao,
                pecasNaArea
            );

        }else{

            mostrarMensagem(
                "✖ Você colocou peças demais.",
                "errado"
            );

            tutorialMuitasPecas(
                missaoConstrucao,
                pecasNaArea
            );

        }

    }

}

/**********************************************************************
 * LIMPAR
 *********************************************************************/
function limparConstrucao(){

    if(missaoConcluida){

        mostrarMensagem(
            "A missão já foi concluída. Clique em Próxima missão.",
            "correto"
        );

        return;

    }

    pecasNaArea = 0;

    atualizarAreaSoltar();

    atualizarVisualizacaoUnidades();

    mostrarTutorialAluno(
        "A construção foi limpa. Arraste novamente as peças para montar a fração pedida."
    );

}

/**********************************************************************
 * TEXTOS PARA HISTÓRICO
 *********************************************************************/
function montarTextoMissao(){

    return (
        "Trilha 1 — Construindo Frações | " +
        "Missão " +
        missaoConstrucao.id +
        " | Construir " +
        missaoConstrucao.numerador +
        "/" +
        missaoConstrucao.denominador +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}

function montarTextoRespostaAluno(){

    return (
        pecasNaArea +
        "/" +
        missaoConstrucao.denominador
    );

}