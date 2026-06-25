/**********************************************************************
 * ARQUIVO: perfil.js
 *
 * Responsabilidade:
 * Controlar o perfil do usuário.
 *
 * Este módulo salva e restaura:
 * - nome ou apelido
 * - turma
 * - avatar
 * - modo de uso
 *
 * Também controla a tela:
 * - Continuar de onde parei
 *********************************************************************/

const CHAVE_PERFIL = "laboratorio_fracoes_perfil";

let avatarAtual = "🐱";

/**********************************************************************
 * SELECIONAR AVATAR
 *********************************************************************/

function selecionarAvatar(avatar){

    avatarAtual = avatar;

    let campo = document.getElementById("avatarSelecionado");

    if(campo){

        campo.textContent = "Avatar selecionado: " + avatarAtual;

    }

}

/**********************************************************************
 * CRIAR ID DO PERFIL
 *********************************************************************/

function criarIdPerfil(){

    return "PERFIL_" + Date.now();

}

/**********************************************************************
 * ENTRAR NO SISTEMA
 *********************************************************************/

function entrarNoSistema(){

    let campoNome = document.getElementById("nomeAluno");

    let campoTurma = document.getElementById("turmaAluno");

    let erro = document.getElementById("erroPerfil");

    if(!campoNome || !campoTurma){

        return;

    }

    let nome = campoNome.value.trim();

    let turma = campoTurma.value.trim();

    let modoSelecionado = "estudante";

    let radioSelecionado = document.querySelector(
        "input[name='modoUso']:checked"
    );

    if(radioSelecionado){

        modoSelecionado = radioSelecionado.value;

    }

    if(nome === ""){

        if(erro){

            erro.textContent =
                "Digite um nome ou apelido para continuar.";

        }

        return;

    }

    if(turma === ""){

        turma = "Turma não informada";

    }

    let perfilAnterior = carregarPerfil();

    let idPerfil = criarIdPerfil();

    if(perfilAnterior && perfilAnterior.id){

        idPerfil = perfilAnterior.id;

    }

    let perfil = {
        id: idPerfil,
        nome: nome,
        turma: turma,
        avatar: avatarAtual,
        modo: modoSelecionado
    };

    salvarPerfil(perfil);

    mostrarSistemaComPerfil(perfil);

}

/**********************************************************************
 * SALVAR PERFIL
 *********************************************************************/

function salvarPerfil(perfil){

    localStorage.setItem(
        CHAVE_PERFIL,
        JSON.stringify(perfil)
    );

}

/**********************************************************************
 * CARREGAR PERFIL
 *********************************************************************/

function carregarPerfil(){

    let dados = localStorage.getItem(CHAVE_PERFIL);

    if(!dados){

        return null;

    }

    try{

        return JSON.parse(dados);

    }catch(erro){

        localStorage.removeItem(CHAVE_PERFIL);

        return null;

    }

}

/**********************************************************************
 * MOSTRAR SISTEMA COM PERFIL
 *********************************************************************/

function mostrarSistemaComPerfil(perfil){

    let telaLogin = document.getElementById("tela-login");

    let telaRetorno = document.getElementById("tela-retorno");

    let sistema = document.getElementById("sistema");

    if(telaLogin){

        telaLogin.classList.add("oculto");

    }

    if(telaRetorno){

        telaRetorno.classList.add("oculto");

    }

    if(sistema){

        sistema.classList.remove("oculto");

    }

    atualizarPerfilNaTela(perfil);

}

/**********************************************************************
 * MOSTRAR TELA DE RETORNO
 *********************************************************************/

function mostrarTelaRetorno(perfil){

    let telaLogin = document.getElementById("tela-login");

    let telaRetorno = document.getElementById("tela-retorno");

    let sistema = document.getElementById("sistema");

    if(telaLogin){

        telaLogin.classList.add("oculto");

    }

    if(sistema){

        sistema.classList.add("oculto");

    }

    if(telaRetorno){

        telaRetorno.classList.remove("oculto");

    }

    preencherTelaRetorno(perfil);

}

/**********************************************************************
 * PREENCHER TELA DE RETORNO
 *********************************************************************/

function preencherTelaRetorno(perfil){

    let textoPerfil = document.getElementById("textoRetornoPerfil");

    let resumo = document.getElementById("resumoRetorno");

    if(textoPerfil){

        textoPerfil.innerHTML =
            "<strong>" +
            perfil.avatar +
            " " +
            perfil.nome +
            "</strong><br>" +
            "Turma: " +
            perfil.turma +
            "<br>" +
            "Modo: " +
            perfil.modo;

    }

    if(!resumo){

        return;

    }

    let ultimaTrilha = obterUltimaTrilhaSalva();

    let nomeTrilha = traduzirNomeTrilhaRetorno(ultimaTrilha);

    let numeroMissao = obterNumeroMissaoRetorno(ultimaTrilha);

    let totalMissoes = obterTotalMissoesRetorno(ultimaTrilha);

    let pontuacao = 0;

    if(typeof obterPontuacao === "function"){

        pontuacao = obterPontuacao();

    }

    if(!ultimaTrilha){

        resumo.innerHTML =
            "<strong>Progresso:</strong><br>" +
            "Ainda não há uma trilha anterior registrada.<br><br>" +
            "<strong>Pontuação:</strong> " + pontuacao;

        return;

    }

    resumo.innerHTML =
        "<strong>Última trilha acessada:</strong><br>" +
        nomeTrilha +
        "<br><br>" +
        "<strong>Missão:</strong> " +
        numeroMissao +
        " de " +
        totalMissoes +
        "<br><br>" +
        "<strong>Pontuação:</strong> " +
        pontuacao;

}

/**********************************************************************
 * ATUALIZAR PERFIL NA TELA
 *********************************************************************/

function atualizarPerfilNaTela(perfil){

    let nome = document.getElementById("perfilNome");

    let turma = document.getElementById("perfilTurma");

    if(nome){

        nome.textContent =
            perfil.avatar +
            " " +
            perfil.nome +
            " (" +
            perfil.modo +
            ")";

    }

    if(turma){

        turma.textContent =
            "Turma: " + perfil.turma;

    }

}

/**********************************************************************
 * PREENCHER CAMPOS DO LOGIN
 *********************************************************************/

function preencherCamposLogin(perfil){

    let campoNome = document.getElementById("nomeAluno");

    let campoTurma = document.getElementById("turmaAluno");

    let campoAvatar = document.getElementById("avatarSelecionado");

    if(campoNome){

        campoNome.value = perfil.nome || "";

    }

    if(campoTurma){

        campoTurma.value = perfil.turma || "";

    }

    if(perfil.avatar){

        avatarAtual = perfil.avatar;

    }

    if(campoAvatar){

        campoAvatar.textContent =
            "Avatar selecionado: " + avatarAtual;

    }

    if(perfil.modo){

        let radio = document.querySelector(
            "input[name='modoUso'][value='" + perfil.modo + "']"
        );

        if(radio){

            radio.checked = true;

        }

    }

}

/**********************************************************************
 * FUNÇÕES DA TELA DE RETORNO
 *********************************************************************/

function continuarDeOndeParei(){

    let perfil = carregarPerfil();

    if(!perfil){

        return;

    }

    mostrarSistemaComPerfil(perfil);

    let ultimaTrilha = obterUltimaTrilhaSalva();

    if(ultimaTrilha){

        abrirMundo(ultimaTrilha);

    }

}

function abrirMenuInicial(){

    let perfil = carregarPerfil();

    if(!perfil){

        return;

    }

    mostrarSistemaComPerfil(perfil);

    let area = document.getElementById("area-jogo");

    if(area){

        area.innerHTML =
            "<div class='mensagem-inicial'>" +
            "<h2>Bem-vindo(a) de volta!</h2>" +
            "<p>Escolha uma atividade no menu.</p>" +
            "</div>";

    }

}

function reiniciarTudoDoRetorno(){

    if(typeof reiniciarSistema === "function"){

        reiniciarSistema();

    }

    let perfil = carregarPerfil();

    if(perfil){

        mostrarSistemaComPerfil(perfil);

    }

}

/**********************************************************************
 * TROCAR PERFIL
 *********************************************************************/

function trocarPerfil(){

    localStorage.removeItem(CHAVE_PERFIL);

    location.reload();

}

/**********************************************************************
 * OBTER PERFIL ATUAL
 *********************************************************************/

function obterPerfilAtual(){

    return carregarPerfil();

}

/**********************************************************************
 * FUNÇÕES AUXILIARES PARA RETORNO
 *********************************************************************/

function obterUltimaTrilhaSalva(){

    if(typeof carregarProgressoTrilhas !== "function"){

        return null;

    }

    let dados = carregarProgressoTrilhas();

    if(!dados || !dados.ultimaTrilha){

        return null;

    }

    return dados.ultimaTrilha;

}

function traduzirNomeTrilhaRetorno(trilha){

    if(trilha === "construcao"){

        return "Trilha 1.1 — Construção de Frações";

    }

    if(trilha === "visual-fracao"){

        return "Trilha 1.2 — Visual → Fração";

    }

    if(trilha === "fracao-visual"){

        return "Trilha 1.3 — Fração → Visual";

    }

    if(trilha === "verbal-fracao"){

        return "Trilha 1.4 — Verbal → Fração";

    }

    if(trilha === "fracao-verbal"){

        return "Trilha 1.5 — Fração → Verbal";

    }

    return "Trilha não identificada";

}

function obterNumeroMissaoRetorno(trilha){

    if(typeof carregarProgressoTrilhas !== "function"){

        return 1;

    }

    let dados = carregarProgressoTrilhas();

    if(trilha === "construcao"){

        return (Number(dados.construcao) || 0) + 1;

    }

    if(trilha === "visual-fracao"){

        return (Number(dados.visual) || 0) + 1;

    }

    if(trilha === "fracao-visual"){

        return (Number(dados.fracaoVisual) || 0) + 1;

    }

    if(trilha === "verbal-fracao"){

        return (Number(dados.verbal) || 0) + 1;

    }

    if(trilha === "fracao-verbal"){

        return (Number(dados.fracaoVerbal) || 0) + 1;

    }

    return 1;

}

function obterTotalMissoesRetorno(trilha){

    if(
        trilha === "construcao" &&
        typeof obterTotalMissoesConstrucao === "function"
    ){

        return obterTotalMissoesConstrucao();

    }

    if(
        trilha === "visual-fracao" &&
        typeof obterTotalMissoesVisualFracao === "function"
    ){

        return obterTotalMissoesVisualFracao();

    }

    if(
        trilha === "fracao-visual" &&
        typeof obterTotalMissoesFracaoVisual === "function"
    ){

        return obterTotalMissoesFracaoVisual();

    }

    if(
        trilha === "verbal-fracao" &&
        typeof obterTotalMissoesVerbalFracao === "function"
    ){

        return obterTotalMissoesVerbalFracao();

    }

    if(
        trilha === "fracao-verbal" &&
        typeof obterTotalMissoesFracaoVerbal === "function"
    ){

        return obterTotalMissoesFracaoVerbal();

    }

    return "?";

}

/**********************************************************************
 * RESTAURAR PERFIL AO ABRIR A PÁGINA
 *********************************************************************/

window.addEventListener("load", function(){

    let perfil = carregarPerfil();

    if(perfil){

        preencherCamposLogin(perfil);

        mostrarTelaRetorno(perfil);

    }

});