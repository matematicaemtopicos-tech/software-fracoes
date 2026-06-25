/**********************************************************************
 * ARQUIVO: js/dados/missoes.js
 *
 * Este arquivo guarda a sequência pedagógica da Trilha 1.
 *
 * A trilha foi organizada para avançar de modo conceitual:
 *
 * 1. partes unitárias
 * 2. frações próprias
 * 3. frações iguais a 1
 * 4. frações maiores que 1
 *********************************************************************/

const TRILHA_CONSTRUCAO = [

    {
        id:1,
        numerador:1,
        denominador:2,
        tipo:"propria",
        objetivo:"Compreender metade como uma parte de duas."
    },

    {
        id:2,
        numerador:1,
        denominador:3,
        tipo:"propria",
        objetivo:"Perceber que a unidade pode ser dividida em três partes iguais."
    },

    {
        id:3,
        numerador:1,
        denominador:4,
        tipo:"propria",
        objetivo:"Relacionar uma parte com uma unidade dividida em quatro."
    },

    {
        id:4,
        numerador:2,
        denominador:3,
        tipo:"propria",
        objetivo:"Construir uma fração própria com mais de uma parte."
    },

    {
        id:5,
        numerador:3,
        denominador:4,
        tipo:"propria",
        objetivo:"Coordenar numerador e denominador em uma fração própria."
    },

    {
        id:6,
        numerador:4,
        denominador:5,
        tipo:"propria",
        objetivo:"Construir uma fração próxima da unidade."
    },

    {
        id:7,
        numerador:2,
        denominador:2,
        tipo:"unidade",
        objetivo:"Perceber que 2/2 representa uma unidade inteira."
    },

    {
        id:8,
        numerador:3,
        denominador:3,
        tipo:"unidade",
        objetivo:"Reconhecer que todas as partes formam um inteiro."
    },

    {
        id:9,
        numerador:5,
        denominador:5,
        tipo:"unidade",
        objetivo:"Generalizar a ideia de fração igual a 1."
    },

    {
        id:10,
        numerador:5,
        denominador:4,
        tipo:"impropria",
        objetivo:"Construir uma quantidade maior que uma unidade."
    },

    {
        id:11,
        numerador:7,
        denominador:5,
        tipo:"impropria",
        objetivo:"Perceber que frações podem ultrapassar o inteiro."
    },

    {
        id:12,
        numerador:8,
        denominador:6,
        tipo:"impropria",
        objetivo:"Explorar frações maiores que 1 em unidades múltiplas."
    }

];

/*
 * Retorna o total de missões da trilha.
 */
function obterTotalMissoesConstrucao(){

    return TRILHA_CONSTRUCAO.length;

}

/*
 * Retorna uma missão pelo índice.
 *
 * O índice começa em 0.
 * A missão 1 está no índice 0.
 */
function obterMissaoConstrucaoPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_CONSTRUCAO.length){
        indice = TRILHA_CONSTRUCAO.length - 1;
    }

    return TRILHA_CONSTRUCAO[indice];

}



