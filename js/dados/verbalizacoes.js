/**********************************************************************
 * ARQUIVO: js/dados/verbalizacoes.js
 *
 * Trilha 1.5 — Fração → Verbal
 *
 * O estudante vê uma fração e escolhe o texto que representa
 * corretamente essa fração.
 *********************************************************************/

const TRILHA_FRACAO_VERBAL = [

    {
        id:1,
        numerador:1,
        denominador:2,
        tipo:"propria",
        objetivo:"Relacionar a fração 1/2 à leitura verbal correspondente.",
        correta:"Uma parte de uma unidade dividida em duas partes iguais.",
        alternativas:[
            {
                texto:"Uma parte de uma unidade dividida em duas partes iguais.",
                tipoErro:"sem_erro"
            },
            {
                texto:"Duas partes de uma unidade dividida em uma parte igual.",
                tipoErro:"erro_inversao"
            },
            {
                texto:"Uma unidade inteira dividida em duas partes.",
                tipoErro:"erro_numerador"
            },
            {
                texto:"Duas unidades divididas ao meio.",
                tipoErro:"erro_unidade"
            }
        ]
    },

    {
        id:2,
        numerador:2,
        denominador:3,
        tipo:"propria",
        objetivo:"Converter a fração 2/3 para linguagem natural.",
        correta:"Duas partes de uma unidade dividida em três partes iguais.",
        alternativas:[
            {
                texto:"Duas partes de uma unidade dividida em três partes iguais.",
                tipoErro:"sem_erro"
            },
            {
                texto:"Três partes de uma unidade dividida em duas partes iguais.",
                tipoErro:"erro_inversao"
            },
            {
                texto:"Duas unidades divididas em três partes iguais.",
                tipoErro:"erro_unidade"
            },
            {
                texto:"Três partes pintadas de duas unidades.",
                tipoErro:"erro_denominador"
            }
        ]
    },

    {
        id:3,
        numerador:3,
        denominador:4,
        tipo:"propria",
        objetivo:"Interpretar verbalmente a fração 3/4.",
        correta:"Três partes de uma unidade dividida em quatro partes iguais.",
        alternativas:[
            {
                texto:"Três partes de uma unidade dividida em quatro partes iguais.",
                tipoErro:"sem_erro"
            },
            {
                texto:"Quatro partes de uma unidade dividida em três partes iguais.",
                tipoErro:"erro_inversao"
            },
            {
                texto:"Três unidades divididas em quatro partes iguais.",
                tipoErro:"erro_unidade"
            },
            {
                texto:"Quatro partes escolhidas de três partes iguais.",
                tipoErro:"erro_numerador"
            }
        ]
    },

    {
        id:4,
        numerador:4,
        denominador:4,
        tipo:"unidade",
        objetivo:"Reconhecer verbalmente uma fração que representa uma unidade inteira.",
        correta:"Quatro partes de uma unidade dividida em quatro partes iguais.",
        alternativas:[
            {
                texto:"Quatro partes de uma unidade dividida em quatro partes iguais.",
                tipoErro:"sem_erro"
            },
            {
                texto:"Quatro unidades inteiras sem divisão.",
                tipoErro:"erro_unidade"
            },
            {
                texto:"Uma parte de uma unidade dividida em quatro partes iguais.",
                tipoErro:"erro_numerador"
            },
            {
                texto:"Quatro partes de quatro unidades diferentes.",
                tipoErro:"erro_unidade"
            }
        ]
    },

    {
        id:5,
        numerador:5,
        denominador:4,
        tipo:"impropria",
        objetivo:"Interpretar verbalmente uma fração maior que uma unidade.",
        correta:"Cinco partes, considerando unidades divididas em quatro partes iguais.",
        alternativas:[
            {
                texto:"Cinco partes, considerando unidades divididas em quatro partes iguais.",
                tipoErro:"sem_erro"
            },
            {
                texto:"Quatro partes, considerando unidades divididas em cinco partes iguais.",
                tipoErro:"erro_inversao"
            },
            {
                texto:"Cinco unidades divididas em quatro grupos.",
                tipoErro:"erro_unidade"
            },
            {
                texto:"Quatro unidades e cinco partes.",
                tipoErro:"erro_denominador"
            }
        ]
    }

];

function obterTotalMissoesFracaoVerbal(){

    return TRILHA_FRACAO_VERBAL.length;

}

function obterMissaoFracaoVerbalPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_FRACAO_VERBAL.length){
        indice = TRILHA_FRACAO_VERBAL.length - 1;
    }

    return TRILHA_FRACAO_VERBAL[indice];

}