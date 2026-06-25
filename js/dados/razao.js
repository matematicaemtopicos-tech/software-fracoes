/**********************************************************************
 * ARQUIVO: js/dados/razao.js
 *
 * TRILHA 2.3 — FRAÇÃO COMO RAZÃO
 *
 * A razão compara duas quantidades.
 *
 * Exemplo:
 * 4 meninos para 8 meninas
 *
 * razão meninos : meninas
 *
 * 4/8
 *********************************************************************/

const TRILHA_RAZAO = [

    {
        id:1,
        numerador:2,
        denominador:4,

        grupoA:"meninos",
        grupoB:"meninas",

        quantidadeA:2,
        quantidadeB:4,

        objetivo:
            "Compreender razão entre dois grupos.",

        explicacao:
            "A razão compara a quantidade de meninos com a quantidade de meninas."
    },

    {
        id:2,
        numerador:3,
        denominador:6,

        grupoA:"bolinhas azuis",
        grupoB:"bolinhas vermelhas",

        quantidadeA:3,
        quantidadeB:6,

        objetivo:
            "Representar uma razão usando fração.",

        explicacao:
            "A razão azul : vermelha é 3/6."
    },

    {
        id:3,
        numerador:5,
        denominador:10,

        grupoA:"meninos",
        grupoB:"meninas",

        quantidadeA:5,
        quantidadeB:10,

        objetivo:
            "Comparar dois grupos por meio da razão.",

        explicacao:
            "Existem 5 meninos para cada 10 meninas."
    },

    {
        id:4,
        numerador:4,
        denominador:7,

        grupoA:"carrinhos",
        grupoB:"bonecas",

        quantidadeA:4,
        quantidadeB:7,

        objetivo:
            "Identificar razão entre quantidades diferentes.",

        explicacao:
            "A razão carrinhos : bonecas é 4/7."
    },

    {
        id:5,
        numerador:7,
        denominador:4,

        grupoA:"meninos",
        grupoB:"meninas",

        quantidadeA:7,
        quantidadeB:4,

        objetivo:
            "Reconhecer razão maior que uma unidade.",

        explicacao:
            "Há mais meninos do que meninas."
    },

    {
        id:6,
        numerador:8,
        denominador:2,

        grupoA:"lápis",
        grupoB:"borrachas",

        quantidadeA:8,
        quantidadeB:2,

        objetivo:
            "Comparar quantidades muito diferentes.",

        explicacao:
            "A razão lápis : borrachas é 8/2."
    },

    {
        id:7,
        numerador:6,
        denominador:6,

        grupoA:"alunos presentes",
        grupoB:"alunos ausentes",

        quantidadeA:6,
        quantidadeB:6,

        objetivo:
            "Reconhecer razão equivalente a 1.",

        explicacao:
            "As duas quantidades são iguais."
    },

    {
        id:8,
        numerador:9,
        denominador:3,

        grupoA:"flores amarelas",
        grupoB:"flores vermelhas",

        quantidadeA:9,
        quantidadeB:3,

        objetivo:
            "Razão entre grupos de tamanhos distintos.",

        explicacao:
            "Existem três vezes mais flores amarelas."
    },

    {
        id:9,
        numerador:1,
        denominador:5,

        grupoA:"gatos",
        grupoB:"cachorros",

        quantidadeA:1,
        quantidadeB:5,

        objetivo:
            "Interpretar razão menor que 1.",

        explicacao:
            "Há menos gatos do que cachorros."
    },

    {
        id:10,
        numerador:12,
        denominador:8,

        grupoA:"meninas",
        grupoB:"meninos",

        quantidadeA:12,
        quantidadeB:8,

        objetivo:
            "Consolidar o conceito de razão.",

        explicacao:
            "A razão meninas : meninos é 12/8."
    }

];

/**********************************************************************
 * TOTAL DE MISSÕES
 *********************************************************************/

function obterTotalMissoesRazao(){

    return TRILHA_RAZAO.length;

}

/**********************************************************************
 * BUSCAR MISSÃO
 *********************************************************************/

function obterMissaoRazaoPorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_RAZAO.length){

        indice =
            TRILHA_RAZAO.length - 1;

    }

    return TRILHA_RAZAO[indice];

}