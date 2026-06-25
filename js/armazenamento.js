/**********************************************************************
 * ARQUIVO: armazenamento.js
 *
 * Responsabilidade:
 * Salvar e recuperar dados do jogo no LocalStorage.
 *
 * Este arquivo controla:
 * - total de questões
 * - total de acertos
 * - total de erros
 * - histórico de respostas
 *
 *********************************************************************/

const CHAVE_DADOS_JOGO = "laboratorio_fracoes";

const LIMITE_HISTORICO = 300;


/**********************************************************************
 * ESTRUTURA PADRÃO
 *********************************************************************/

function criarEstruturaPadrao(){

    return {
        totalQuestoes: 0,
        totalAcertos: 0,
        totalErros: 0,
        historico: []
    };

}


/**********************************************************************
 * NORMALIZAR DADOS
 *
 * Garante compatibilidade caso existam dados antigos salvos.
 *********************************************************************/

function normalizarDados(dados){

    let padrao = criarEstruturaPadrao();

    if(!dados || typeof dados !== "object"){

        return padrao;

    }

    if(typeof dados.totalQuestoes !== "number"){

        dados.totalQuestoes = 0;

    }

    if(typeof dados.totalAcertos !== "number"){

        dados.totalAcertos = 0;

    }

    if(typeof dados.totalErros !== "number"){

        dados.totalErros = 0;

    }

    if(!Array.isArray(dados.historico)){

        dados.historico = [];

    }

    return dados;

}


/**********************************************************************
 * OBTER DADOS
 *********************************************************************/

function obterDados(){

    let dados = localStorage.getItem(CHAVE_DADOS_JOGO);

    if(!dados){

        let estrutura = criarEstruturaPadrao();

        salvarDados(estrutura);

        return estrutura;

    }

    try{

        let dadosConvertidos = JSON.parse(dados);

        return normalizarDados(dadosConvertidos);

    }catch(erro){

        localStorage.removeItem(CHAVE_DADOS_JOGO);

        let estrutura = criarEstruturaPadrao();

        salvarDados(estrutura);

        return estrutura;

    }

}


/**********************************************************************
 * SALVAR DADOS
 *********************************************************************/

function salvarDados(dados){

    dados = normalizarDados(dados);

    if(dados.historico.length > LIMITE_HISTORICO){

        dados.historico = dados.historico.slice(0, LIMITE_HISTORICO);

    }

    localStorage.setItem(
        CHAVE_DADOS_JOGO,
        JSON.stringify(dados)
    );

}


/**********************************************************************
 * CRIAR REGISTRO DE HISTÓRICO
 *********************************************************************/

function criarRegistroHistorico(tipo, questao, resposta){

    let perfil = obterPerfilAtual();

    if(!perfil){

        perfil = {
            id: "sem_perfil",
            nome: "Sem perfil",
            turma: "Não informada",
            avatar: "👤",
            modo: "não definido"
        };

    }

    let estrelas = obterEstrelasUltimaMissao();

    if(tipo === "erro"){

        estrelas = "Ainda não avaliadas";

    }

    return {
        data: new Date().toLocaleString(),

        tipo: tipo,

        alunoId: perfil.id,
        alunoNome: perfil.nome,
        turma: perfil.turma,
        avatar: perfil.avatar,
        modo: perfil.modo,

        trilhaId: obterTrilhaIdAtual(),
        trilhaNome: obterNomeTrilhaAtual(),

        missaoNumero: obterNumeroMissaoParaHistorico(),
        totalMissoes: obterTotalMissoesParaHistorico(),

        estrelas: estrelas,

        tipoErro: obterTipoErroUltimaTentativa(),

        questao: questao,
        resposta: resposta,

        nivelMatematico: nomeNivel(obterNivelMatematico()),
        tipoApoio: nomeApoio(obterTipoApoio()),

        tempo: obterTempoFormatado(),
        tempoSegundos: obterTempoEmSegundos(),

        tentativas: obterTentativas()
    };

}


/**********************************************************************
 * REGISTRAR ACERTO
 *********************************************************************/

function registrarAcerto(questao, resposta){

    let dados = obterDados();

    dados.totalQuestoes++;

    dados.totalAcertos++;

    let registro = criarRegistroHistorico(
        "acerto",
        questao,
        resposta
    );

    dados.historico.unshift(registro);

    salvarDados(dados);

    atualizarPainelDesempenho();

    atualizarHistorico();

    if(typeof atualizarDiagnostico === "function"){

        atualizarDiagnostico();

    }

}


/**********************************************************************
 * REGISTRAR ERRO
 *********************************************************************/

function registrarErro(questao, resposta){

    let dados = obterDados();

    dados.totalErros++;

    let registro = criarRegistroHistorico(
        "erro",
        questao,
        resposta
    );

    dados.historico.unshift(registro);

    salvarDados(dados);

    atualizarPainelDesempenho();

    atualizarHistorico();

    if(typeof atualizarDiagnostico === "function"){

        atualizarDiagnostico();

    }

}


/**********************************************************************
 * LIMPAR DADOS
 *
 * Atenção:
 * Esta função limpa desempenho e histórico.
 * Perfil e pontuação possuem chaves próprias.
 *********************************************************************/

function limparDados(){

    localStorage.removeItem(CHAVE_DADOS_JOGO);

    salvarDados(criarEstruturaPadrao());

    atualizarPainelDesempenho();

    atualizarHistorico();

    if(typeof atualizarDiagnostico === "function"){

        atualizarDiagnostico();

    }

}


/**********************************************************************
 * OBTER ESTATÍSTICAS
 *********************************************************************/

function obterEstatisticas(){

    return obterDados();

}


/**********************************************************************
 * ATUALIZAR PAINEL DE DESEMPENHO
 *********************************************************************/

function atualizarPainelDesempenho(){

    let dados = obterDados();

    let campoAcertos = document.getElementById("totalAcertos");

    let campoErros = document.getElementById("totalErros");

    let campoQuestoes = document.getElementById("totalQuestoes");

    if(campoAcertos){

        campoAcertos.textContent = dados.totalAcertos;

    }

    if(campoErros){

        campoErros.textContent = dados.totalErros;

    }

    if(campoQuestoes){

        campoQuestoes.textContent = dados.totalQuestoes;

    }

}


/**********************************************************************
 * ATUALIZAR HISTÓRICO VISUAL
 *********************************************************************/

function atualizarHistorico(){

    let painel = document.getElementById("historico");

    if(!painel){

        return;

    }

    let dados = obterDados();

    if(dados.historico.length === 0){

        painel.innerHTML = "Nenhum registro encontrado.";

        return;

    }

    painel.innerHTML = "";

    dados.historico.forEach(function(item){

        let linha = document.createElement("div");

        linha.className =
            "item-historico " +
            (
                item.tipo === "acerto"
                ? "item-acerto"
                : "item-erro"
            );

        let resultadoTexto =
            item.tipo === "acerto"
            ? "Acerto"
            : "Erro";

        linha.innerHTML =
            "<strong>" + (item.avatar || "👤") + " " + (item.alunoNome || "Sem nome") + "</strong><br>" +

            "Turma: " + (item.turma || "Não informada") + "<br>" +

            "Modo: " + (item.modo || "não definido") + "<br>" +

            "Data: " + (item.data || "Sem data") + "<br><br>" +

            "<strong>Trilha:</strong> " + (item.trilhaNome || "Não informada") + "<br>" +

            "<strong>Missão:</strong> " +
            (item.missaoNumero || "?") +
            " de " +
            (item.totalMissoes || "?") +
            "<br>" +

            "<strong>Atividade:</strong> " + (item.questao || "Não informada") + "<br>" +

            "<strong>Resposta:</strong> " + (item.resposta || "Não informada") + "<br>" +

            "<strong>Resultado:</strong> " + resultadoTexto + "<br>" +

            "<strong>Tipo de erro:</strong> " + (item.tipoErro || "não_classificado") + "<br>" +

            "<strong>Estrelas:</strong> " + (item.estrelas || "Não avaliadas") + "<br>" +

            "<strong>Nível:</strong> " + (item.nivelMatematico || "Não informado") + "<br>" +

            "<strong>Apoio:</strong> " + (item.tipoApoio || "Não informado") + "<br>" +

            "<strong>Tempo:</strong> " + (item.tempo || "00:00") + "<br>" +

            "<strong>Tentativas:</strong> " + (item.tentativas || 0);

        painel.appendChild(linha);

    });

}


/**********************************************************************
 * INICIALIZAÇÃO
 *
 * Ao abrir a página, restaura:
 * - painel de desempenho
 * - histórico
 * - diagnóstico
 *********************************************************************/

window.addEventListener("load", function(){

    atualizarPainelDesempenho();

    atualizarHistorico();

    if(typeof atualizarDiagnostico === "function"){

        atualizarDiagnostico();

    }

});