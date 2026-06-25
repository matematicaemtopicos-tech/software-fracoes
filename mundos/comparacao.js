/**********************************************************************
 * ARQUIVO: mundos/comparacao.js
 *
 * Trilha 3.2 — Comparação de Frações
 *********************************************************************/

let missaoComparacaoAtual = null;
let alternativaComparacaoSelecionada = null;
let tipoErroComparacaoSelecionado = "não_classificado";
let missaoComparacaoConcluida = false;

function iniciarMundoComparacao(){

    novaQuestao();
    iniciarCronometro();

    alternativaComparacaoSelecionada = null;
    tipoErroComparacaoSelecionado = "não_classificado";
    missaoComparacaoConcluida = false;

    missaoComparacaoAtual =
        obterMissaoComparacaoPorIndice(
            obterIndiceMissaoComparacaoAtual()
        );

    estrelasUltimaMissao = "";

    definirTipoErroUltimaTentativa("não_classificado");

    atualizarPainelProgressoComparacao();

    desenharMundoComparacao();

    tutorialInicialComparacao(missaoComparacaoAtual);

}

function desenharMundoComparacao(){

    limparAreaJogo();

    let area = document.getElementById("area-jogo");

    let titulo = criarTituloQuestao(
        "Missão " +
        missaoComparacaoAtual.id +
        ": comparação de frações"
    );

    area.appendChild(titulo);

    let objetivo = document.createElement("p");
    objetivo.className = "subtitulo-missao";
    objetivo.innerHTML =
        "<strong>Objetivo:</strong> " +
        missaoComparacaoAtual.objetivo;

    area.appendChild(objetivo);

    let pergunta = document.createElement("div");
    pergunta.className = "enunciado-verbal";
    pergunta.innerHTML =
        "<strong>" +
        missaoComparacaoAtual.pergunta +
        "</strong><br><br>" +
        missaoComparacaoAtual.fracaoA +
        " ou " +
        missaoComparacaoAtual.fracaoB +
        "?";

    area.appendChild(pergunta);

    area.appendChild(criarAlternativasComparacao());
    area.appendChild(criarBotoesComparacao());

}

function criarAlternativasComparacao(){

    let container = document.createElement("div");
    container.className = "alternativas";

    missaoComparacaoAtual.alternativas.forEach(function(alternativa){

        let botao = document.createElement("button");
        botao.className = "alternativa";
        botao.textContent = alternativa.texto;

        botao.onclick = function(){

            selecionarAlternativaComparacao(alternativa, botao);

        };

        container.appendChild(botao);

    });

    return container;

}

function selecionarAlternativaComparacao(alternativa, elemento){

    if(missaoComparacaoConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída.",
            "correto"
        );

        return;

    }

    document.querySelectorAll(".alternativa").forEach(function(item){

        item.classList.remove("alternativa-selecionada");

    });

    elemento.classList.add("alternativa-selecionada");

    alternativaComparacaoSelecionada = alternativa.texto;
    tipoErroComparacaoSelecionado = alternativa.tipoErro;

}

function criarBotoesComparacao(){

    let container = document.createElement("div");
    container.className = "botoes-missao";

    let verificar = document.createElement("button");
    verificar.textContent = "Verificar";
    verificar.onclick = verificarComparacao;

    let limpar = document.createElement("button");
    limpar.textContent = "Limpar resposta";
    limpar.onclick = limparRespostaComparacao;

    let proxima = document.createElement("button");
    proxima.textContent = "Próxima missão";

    proxima.onclick = function(){

        if(missaoComparacaoConcluida){

            avancarMissaoComparacao();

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

function verificarComparacao(){

    if(missaoComparacaoConcluida){

        mostrarMensagem(
            "Missão já concluída.",
            "correto"
        );

        return;

    }

    registrarTentativa();

    if(alternativaComparacaoSelecionada === null){

        definirTipoErroUltimaTentativa("resposta_incompleta");

        registrarErro(
            montarTextoMissaoComparacao(),
            "Sem resposta"
        );

        tutorialRespostaIncompletaComparacao();

        mostrarMensagem(
            "Escolha uma alternativa.",
            "errado"
        );

        return;

    }

    if(alternativaComparacaoSelecionada === missaoComparacaoAtual.correta){

        missaoComparacaoConcluida = true;

        definirTipoErroUltimaTentativa("sem_erro");

        pararCronometro();

        adicionarPontos();

        let estrelas = calcularEstrelas();

        definirEstrelasUltimaMissao(estrelas);

        atualizarPainelProgressoComparacaoAposAcerto();

        registrarAcerto(
            montarTextoMissaoComparacao(),
            alternativaComparacaoSelecionada
        );

        tutorialAcertoComparacao(missaoComparacaoAtual);

        mostrarMensagem(
            "🎉 Missão concluída! " + estrelas,
            "correto"
        );

    }else{

        definirTipoErroUltimaTentativa(
            tipoErroComparacaoSelecionado
        );

        registrarErro(
            montarTextoMissaoComparacao(),
            alternativaComparacaoSelecionada
        );

        tutorialErroComparacao(
            tipoErroComparacaoSelecionado,
            missaoComparacaoAtual
        );

        mostrarMensagem(
            "✖ Resposta incorreta.",
            "errado"
        );

    }

}

function limparRespostaComparacao(){

    if(missaoComparacaoConcluida){

        mostrarMensagem(
            "Esta missão já foi concluída.",
            "correto"
        );

        return;

    }

    alternativaComparacaoSelecionada = null;
    tipoErroComparacaoSelecionado = "não_classificado";

    document.querySelectorAll(".alternativa").forEach(function(item){

        item.classList.remove("alternativa-selecionada");

    });

}

function montarTextoMissaoComparacao(){

    return (
        "Trilha 3.2 — Comparação de Frações | " +
        "Missão " +
        missaoComparacaoAtual.id +
        " | " +
        missaoComparacaoAtual.pergunta +
        " | " +
        missaoComparacaoAtual.fracaoA +
        " ou " +
        missaoComparacaoAtual.fracaoB +
        " | Nível: " +
        nomeNivel(obterNivelMatematico()) +
        " | Apoio: " +
        nomeApoio(obterTipoApoio()) +
        " | Estrelas: " +
        obterEstrelasUltimaMissao()
    );

}