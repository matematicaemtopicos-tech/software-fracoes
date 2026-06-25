/**********************************************************************
 *
 * ARQUIVO: pontuacao.js
 *
 * RESPONSABILIDADE:
 *
 * Controlar e salvar:
 *
 * - Pontuação
 * - Número da questão
 * - Tentativas
 *
 * Nesta versão, os dados são salvos no LocalStorage.
 *
 *********************************************************************/


/**********************************************************************
 * CHAVE DE ARMAZENAMENTO
 *********************************************************************/

const CHAVE_PONTUACAO = "laboratorio_fracoes_pontuacao";


/**********************************************************************
 * ESTADO DO JOGO
 *********************************************************************/

let pontos = 0;

let numeroQuestao = 0;

let tentativas = 0;


/**********************************************************************
 * CRIAR ESTRUTURA PADRÃO
 *********************************************************************/

function criarPontuacaoPadrao(){

    return {
        pontos: 0,
        numeroQuestao: 0,
        tentativas: 0
    };

}


/**********************************************************************
 * SALVAR PONTUAÇÃO
 *********************************************************************/

function salvarPontuacao(){

    let dados = {
        pontos: pontos,
        numeroQuestao: numeroQuestao,
        tentativas: tentativas
    };

    localStorage.setItem(
        CHAVE_PONTUACAO,
        JSON.stringify(dados)
    );

}


/**********************************************************************
 * CARREGAR PONTUAÇÃO
 *********************************************************************/

function carregarPontuacao(){

    let dados = localStorage.getItem(CHAVE_PONTUACAO);

    if(!dados){

        return criarPontuacaoPadrao();

    }

    try{

        return JSON.parse(dados);

    }catch(erro){

        localStorage.removeItem(CHAVE_PONTUACAO);

        return criarPontuacaoPadrao();

    }

}


/**********************************************************************
 * RESTAURAR PONTUAÇÃO
 *
 * Carrega os dados salvos e atualiza as variáveis do jogo.
 *********************************************************************/

function restaurarPontuacao(){

    let dados = carregarPontuacao();

    pontos = Number(dados.pontos) || 0;

    numeroQuestao = Number(dados.numeroQuestao) || 0;

    tentativas = Number(dados.tentativas) || 0;

    atualizarPainel();

}


/**********************************************************************
 * REINICIA PONTUAÇÃO
 *
 * Agora também apaga a pontuação salva.
 *********************************************************************/

function iniciarPontuacao(){

    pontos = 0;

    numeroQuestao = 0;

    tentativas = 0;

    salvarPontuacao();

    atualizarPainel();

}


/**********************************************************************
 * NOVA QUESTÃO
 *********************************************************************/

function novaQuestao(){

    numeroQuestao++;

    tentativas = 0;

    salvarPontuacao();

    atualizarPainel();

}


/**********************************************************************
 * REGISTRA TENTATIVA
 *********************************************************************/

function registrarTentativa(){

    tentativas++;

    salvarPontuacao();

    atualizarPainel();

}


/**********************************************************************
 * ADICIONA PONTOS
 *
 * Quanto menos tentativas, mais pontos recebe.
 *********************************************************************/

function adicionarPontos(){

    if(tentativas === 1){

        pontos += 10;

    }

    else if(tentativas === 2){

        pontos += 7;

    }

    else if(tentativas === 3){

        pontos += 5;

    }

    else{

        pontos += 2;

    }

    salvarPontuacao();

    atualizarPainel();

}


/**********************************************************************
 * ATUALIZA O PAINEL VISUAL
 *********************************************************************/

function atualizarPainel(){

    let campoPontos =
        document.getElementById("pontuacao");

    let campoQuestao =
        document.getElementById("numeroQuestao");

    let campoTentativas =
        document.getElementById("tentativas");

    if(campoPontos){

        campoPontos.textContent = pontos;

    }

    if(campoQuestao){

        campoQuestao.textContent = numeroQuestao;

    }

    if(campoTentativas){

        campoTentativas.textContent = tentativas;

    }

}


/**********************************************************************
 * FUNÇÕES DE CONSULTA
 *********************************************************************/

function obterPontuacao(){

    return pontos;

}

function obterNumeroQuestao(){

    return numeroQuestao;

}

function obterTentativas(){

    return tentativas;

}


/**********************************************************************
 * INICIALIZAÇÃO
 *
 * Quando a página abrir, tenta restaurar a pontuação salva.
 *********************************************************************/

window.addEventListener("load", function(){

    restaurarPontuacao();

});