/**********************************************************************
 * ARQUIVO: js/dados/quociente.js
 *
 * Trilha 2.1 — Fração como Quociente
 *
 * Nesta trilha, a fração aparece como resultado de uma divisão.
 *********************************************************************/

const TRILHA_QUOCIENTE = [

    {
        id:1,
        numerador:1,
        denominador:2,
        tipo:"propria",
        texto:"Um bolo foi dividido igualmente entre duas crianças.",
        objetivo:"Compreender que 1 dividido por 2 pode ser representado por 1/2.",
        explicacao:"O bolo é a quantidade que será dividida. Como ele foi dividido entre duas crianças, cada criança recebe 1/2."
    },

    {
        id:2,
        numerador:1,
        denominador:4,
        tipo:"propria",
        texto:"Uma pizza foi dividida igualmente entre quatro crianças.",
        objetivo:"Relacionar a divisão 1 ÷ 4 à fração 1/4.",
        explicacao:"A pizza inteira foi repartida entre quatro crianças. Cada criança recebe uma das quatro partes, ou seja, 1/4."
    },

    {
        id:3,
        numerador:2,
        denominador:3,
        tipo:"propria",
        texto:"Duas barras de chocolate foram divididas igualmente entre três crianças.",
        objetivo:"Interpretar 2 dividido por 3 como 2/3.",
        explicacao:"As duas barras são a quantidade dividida. Como foram repartidas entre três crianças, cada criança recebe 2/3."
    },

    {
        id:4,
        numerador:3,
        denominador:4,
        tipo:"propria",
        texto:"Três pizzas foram divididas igualmente entre quatro crianças.",
        objetivo:"Compreender a fração 3/4 como resultado de uma divisão.",
        explicacao:"As três pizzas são divididas igualmente entre quatro crianças. Cada criança recebe 3/4 de pizza."
    },

    {
        id:5,
        numerador:4,
        denominador:4,
        tipo:"unidade",
        texto:"Quatro bolos foram divididos igualmente entre quatro crianças.",
        objetivo:"Reconhecer que 4 dividido por 4 representa uma unidade inteira.",
        explicacao:"Quatro bolos divididos entre quatro crianças significa que cada criança recebe um bolo inteiro, ou seja, 4/4 = 1."
    },

    {
        id:6,
        numerador:5,
        denominador:4,
        tipo:"impropria",
        texto:"Cinco pizzas foram divididas igualmente entre quatro crianças.",
        objetivo:"Interpretar uma fração imprópria como resultado de uma divisão.",
        explicacao:"Cinco pizzas divididas entre quatro crianças resulta em 5/4 para cada criança. Cada criança recebe mais de uma pizza inteira."
    },

    {
        id:7,
        numerador:5,
        denominador:2,
        tipo:"impropria",
        texto:"Cinco barras de chocolate foram divididas igualmente entre duas crianças.",
        objetivo:"Compreender que uma divisão pode gerar uma fração maior que uma unidade.",
        explicacao:"Cinco barras divididas entre duas crianças resultam em 5/2 para cada criança. Isso equivale a duas barras inteiras e meia."
    },

    {
        id:8,
        numerador:7,
        denominador:4,
        tipo:"impropria",
        texto:"Sete pizzas foram divididas igualmente entre quatro crianças.",
        objetivo:"Representar uma divisão com resultado fracionário maior que uma unidade.",
        explicacao:"Sete pizzas divididas entre quatro crianças resultam em 7/4 para cada criança."
    }

];

function obterTotalMissoesQuociente(){

    return TRILHA_QUOCIENTE.length;

}

function obterMissaoQuocientePorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_QUOCIENTE.length){

        indice = TRILHA_QUOCIENTE.length - 1;

    }

    return TRILHA_QUOCIENTE[indice];

}