/**********************************************************************
 * ARQUIVO: js/dados/medida.js
 *
 * Trilha 2.4 — Fração como Medida
 *
 * O estudante localiza frações em uma reta numérica.
 *********************************************************************/

const TRILHA_MEDIDA = [

    {
        id:1,
        numerador:1,
        denominador:2,
        valor:0.5,
        tipo:"propria",
        objetivo:"Localizar 1/2 na reta numérica."
    },

    {
        id:2,
        numerador:1,
        denominador:4,
        valor:0.25,
        tipo:"propria",
        objetivo:"Localizar 1/4 na reta numérica."
    },

    {
        id:3,
        numerador:3,
        denominador:4,
        valor:0.75,
        tipo:"propria",
        objetivo:"Localizar 3/4 na reta numérica."
    },

    {
        id:4,
        numerador:5,
        denominador:4,
        valor:1.25,
        tipo:"impropria",
        objetivo:"Localizar 5/4 na reta numérica."
    },

    {
        id:5,
        numerador:3,
        denominador:2,
        valor:1.5,
        tipo:"impropria",
        objetivo:"Localizar 3/2 na reta numérica."
    }

];

function obterTotalMissoesMedida(){

    return TRILHA_MEDIDA.length;

}

function obterMissaoMedidaPorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_MEDIDA.length){

        indice = TRILHA_MEDIDA.length - 1;

    }

    return TRILHA_MEDIDA[indice];

}