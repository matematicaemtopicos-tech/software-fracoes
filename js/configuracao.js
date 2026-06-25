/**********************************************************************
 * ARQUIVO: configuracao.js
 *
 * Este arquivo controla as configurações cognitivas do jogo.
 *
 * Aqui ficam:
 *
 * 1. nível matemático
 * 2. tipo de apoio
 *
 * Isso permite adaptar a mesma atividade a estudantes diferentes.
 *********************************************************************/

let nivelMatematicoAtual = "basico";

let tipoApoioAtual = "guiado";

/*
 * Define o nível matemático.
 *
 * básico:
 * frações simples, menores que 1.
 *
 * intermediário:
 * denominadores maiores, frações iguais a 1.
 *
 * avançado:
 * preparação para frações impróprias.
 */
function definirNivelMatematico(nivel){

    nivelMatematicoAtual = nivel;

    atualizarResumoConfiguracao();

}

/*
 * Define o tipo de apoio.
 *
 * descoberta:
 * poucas dicas.
 *
 * guiado:
 * dicas moderadas.
 *
 * intensivo:
 * passo a passo.
 */
function definirTipoApoio(tipo){

    tipoApoioAtual = tipo;

    atualizarResumoConfiguracao();

}

/*
 * Retorna o nível matemático atual.
 */
function obterNivelMatematico(){

    return nivelMatematicoAtual;

}

/*
 * Retorna o tipo de apoio atual.
 */
function obterTipoApoio(){

    return tipoApoioAtual;

}

/*
 * Transforma os nomes internos em nomes amigáveis.
 */
function nomeNivel(nivel){

    if(nivel === "basico"){
        return "Básico";
    }

    if(nivel === "intermediario"){
        return "Intermediário";
    }

    return "Avançado";

}

/*
 * Transforma os nomes internos em nomes amigáveis.
 */
function nomeApoio(tipo){

    if(tipo === "descoberta"){
        return "Descoberta";
    }

    if(tipo === "guiado"){
        return "Guiado";
    }

    return "Intensivo";

}

/*
 * Atualiza o texto que aparece no painel de configuração.
 */
function atualizarResumoConfiguracao(){

    let campo = document.getElementById("resumo-configuracao");

    if(!campo){
        return;
    }

    campo.textContent =
        "Nível atual: " +
        nomeNivel(nivelMatematicoAtual) +
        " | Apoio atual: " +
        nomeApoio(tipoApoioAtual);

}