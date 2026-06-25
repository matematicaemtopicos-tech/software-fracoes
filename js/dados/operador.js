/**********************************************************************
 * ARQUIVO: js/dados/operador.js
 *
 * Trilha 2.2 — Fração como Operador
 *
 * Nesta trilha, a fração atua sobre uma quantidade.
 *
 * Exemplo:
 * 1/2 de 8 maçãs = 4 maçãs
 *********************************************************************/

const TRILHA_OPERADOR = [

    {
        id:1,
        numerador:1,
        denominador:2,
        quantidade:8,
        resposta:4,
        tipo:"metade",
        objeto:"maçãs",
        texto:"Calcule 1/2 de 8 maçãs.",
        objetivo:"Compreender a fração 1/2 como operador que seleciona metade de uma quantidade.",
        explicacao:"Para calcular 1/2 de 8, dividimos 8 em 2 partes iguais. Cada parte tem 4 maçãs."
    },

    {
        id:2,
        numerador:1,
        denominador:3,
        quantidade:9,
        resposta:3,
        tipo:"terco",
        objeto:"figurinhas",
        texto:"Calcule 1/3 de 9 figurinhas.",
        objetivo:"Interpretar 1/3 como operador sobre uma quantidade discreta.",
        explicacao:"Para calcular 1/3 de 9, dividimos 9 em 3 grupos iguais. Cada grupo tem 3 figurinhas."
    },

    {
        id:3,
        numerador:1,
        denominador:4,
        quantidade:12,
        resposta:3,
        tipo:"quarto",
        objeto:"balas",
        texto:"Calcule 1/4 de 12 balas.",
        objetivo:"Reconhecer que 1/4 de uma quantidade significa dividir essa quantidade em quatro partes iguais.",
        explicacao:"Para calcular 1/4 de 12, dividimos 12 em 4 partes iguais. Cada parte tem 3 balas."
    },

    {
        id:4,
        numerador:2,
        denominador:3,
        quantidade:12,
        resposta:8,
        tipo:"propria",
        objeto:"cartões",
        texto:"Calcule 2/3 de 12 cartões.",
        objetivo:"Compreender que 2/3 de uma quantidade exige dividir por 3 e considerar 2 partes.",
        explicacao:"Primeiro dividimos 12 em 3 partes iguais: cada parte tem 4. Depois consideramos 2 partes: 4 + 4 = 8."
    },

    {
        id:5,
        numerador:3,
        denominador:4,
        quantidade:20,
        resposta:15,
        tipo:"propria",
        objeto:"adesivos",
        texto:"Calcule 3/4 de 20 adesivos.",
        objetivo:"Aplicar a fração 3/4 como operador sobre uma quantidade.",
        explicacao:"Primeiro dividimos 20 em 4 partes iguais: cada parte tem 5. Depois consideramos 3 partes: 5 + 5 + 5 = 15."
    },

    {
        id:6,
        numerador:2,
        denominador:5,
        quantidade:25,
        resposta:10,
        tipo:"propria",
        objeto:"livros",
        texto:"Calcule 2/5 de 25 livros.",
        objetivo:"Relacionar denominador, numerador e quantidade total em uma situação de operador.",
        explicacao:"Dividimos 25 em 5 partes iguais: cada parte tem 5. Considerando 2 partes, temos 10 livros."
    },

    {
        id:7,
        numerador:3,
        denominador:5,
        quantidade:30,
        resposta:18,
        tipo:"propria",
        objeto:"bolinhas",
        texto:"Calcule 3/5 de 30 bolinhas.",
        objetivo:"Usar fração como operador em quantidade maior.",
        explicacao:"Dividimos 30 em 5 partes iguais: cada parte tem 6. Considerando 3 partes, temos 18 bolinhas."
    },

    {
        id:8,
        numerador:4,
        denominador:6,
        quantidade:36,
        resposta:24,
        tipo:"equivalente",
        objeto:"peças",
        texto:"Calcule 4/6 de 36 peças.",
        objetivo:"Trabalhar fração como operador mesmo quando a fração pode ser simplificada.",
        explicacao:"Dividimos 36 em 6 partes iguais: cada parte tem 6. Considerando 4 partes, temos 24 peças."
    },

    {
        id:9,
        numerador:5,
        denominador:10,
        quantidade:40,
        resposta:20,
        tipo:"equivalente",
        objeto:"cartas",
        texto:"Calcule 5/10 de 40 cartas.",
        objetivo:"Perceber que frações equivalentes também podem atuar como operadores.",
        explicacao:"Dividimos 40 em 10 partes iguais: cada parte tem 4. Considerando 5 partes, temos 20 cartas."
    },

    {
        id:10,
        numerador:3,
        denominador:2,
        quantidade:8,
        resposta:12,
        tipo:"impropria",
        objeto:"metros de fita",
        texto:"Calcule 3/2 de 8 metros de fita.",
        objetivo:"Compreender uma fração imprópria como operador que amplia a quantidade.",
        explicacao:"Primeiro calculamos 1/2 de 8, que é 4. Como queremos 3/2, fazemos 3 partes de 4: 12."
    }

];

function obterTotalMissoesOperador(){

    return TRILHA_OPERADOR.length;

}

function obterMissaoOperadorPorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_OPERADOR.length){

        indice = TRILHA_OPERADOR.length - 1;

    }

    return TRILHA_OPERADOR[indice];

}