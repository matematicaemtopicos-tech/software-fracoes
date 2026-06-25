/**********************************************************************
 * ARQUIVO: js/dados/equivalencia.js
 *
 * Trilha 3.1 — Frações Equivalentes
 *
 * Nesta trilha, o estudante identifica frações equivalentes,
 * isto é, frações diferentes que representam o mesmo número.
 *********************************************************************/

const TRILHA_EQUIVALENCIA = [

    {
        id:1,
        numerador:1,
        denominador:2,
        correta:"2/4",
        tipo:"equivalencia_basica",
        objetivo:"Reconhecer uma fração equivalente a 1/2.",
        pergunta:"Qual fração é equivalente a 1/2?",
        explicacao:"1/2 e 2/4 representam a mesma quantidade, pois 1 × 2 = 2 e 2 × 2 = 4.",
        alternativas:[
            {
                texto:"2/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"3/5",
                tipoErro:"erro_nao_equivalente"
            },
            {
                texto:"4/7",
                tipoErro:"erro_nao_equivalente"
            },
            {
                texto:"5/8",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:2,
        numerador:2,
        denominador:3,
        correta:"4/6",
        tipo:"equivalencia_basica",
        objetivo:"Reconhecer uma fração equivalente a 2/3.",
        pergunta:"Qual fração é equivalente a 2/3?",
        explicacao:"2/3 e 4/6 são equivalentes porque numerador e denominador foram multiplicados por 2.",
        alternativas:[
            {
                texto:"4/6",
                tipoErro:"sem_erro"
            },
            {
                texto:"3/6",
                tipoErro:"erro_numerador"
            },
            {
                texto:"2/6",
                tipoErro:"erro_denominador"
            },
            {
                texto:"5/6",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:3,
        numerador:3,
        denominador:4,
        correta:"6/8",
        tipo:"equivalencia_basica",
        objetivo:"Reconhecer uma fração equivalente a 3/4.",
        pergunta:"Qual fração é equivalente a 3/4?",
        explicacao:"3/4 e 6/8 são equivalentes porque ambos os termos foram multiplicados por 2.",
        alternativas:[
            {
                texto:"6/8",
                tipoErro:"sem_erro"
            },
            {
                texto:"3/8",
                tipoErro:"erro_denominador"
            },
            {
                texto:"4/8",
                tipoErro:"erro_numerador"
            },
            {
                texto:"5/8",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:4,
        numerador:4,
        denominador:5,
        correta:"8/10",
        tipo:"equivalencia_basica",
        objetivo:"Reconhecer uma fração equivalente a 4/5.",
        pergunta:"Qual fração é equivalente a 4/5?",
        explicacao:"4/5 e 8/10 são equivalentes porque numerador e denominador foram multiplicados por 2.",
        alternativas:[
            {
                texto:"8/10",
                tipoErro:"sem_erro"
            },
            {
                texto:"5/10",
                tipoErro:"erro_numerador"
            },
            {
                texto:"4/10",
                tipoErro:"erro_denominador"
            },
            {
                texto:"6/10",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:5,
        numerador:1,
        denominador:3,
        correta:"3/9",
        tipo:"equivalencia_por_ampliacao",
        objetivo:"Identificar equivalência por ampliação.",
        pergunta:"Qual fração é equivalente a 1/3?",
        explicacao:"1/3 e 3/9 são equivalentes porque 1 × 3 = 3 e 3 × 3 = 9.",
        alternativas:[
            {
                texto:"3/9",
                tipoErro:"sem_erro"
            },
            {
                texto:"2/9",
                tipoErro:"erro_numerador"
            },
            {
                texto:"1/9",
                tipoErro:"erro_denominador"
            },
            {
                texto:"4/9",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:6,
        numerador:2,
        denominador:5,
        correta:"6/15",
        tipo:"equivalencia_por_ampliacao",
        objetivo:"Reconhecer frações equivalentes com multiplicador 3.",
        pergunta:"Qual fração é equivalente a 2/5?",
        explicacao:"2/5 e 6/15 são equivalentes porque numerador e denominador foram multiplicados por 3.",
        alternativas:[
            {
                texto:"6/15",
                tipoErro:"sem_erro"
            },
            {
                texto:"4/15",
                tipoErro:"erro_numerador"
            },
            {
                texto:"2/15",
                tipoErro:"erro_denominador"
            },
            {
                texto:"7/15",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:7,
        numerador:3,
        denominador:6,
        correta:"1/2",
        tipo:"equivalencia_por_simplificacao",
        objetivo:"Reconhecer equivalência por simplificação.",
        pergunta:"Qual fração é equivalente a 3/6?",
        explicacao:"3/6 e 1/2 são equivalentes porque 3/6 pode ser simplificada dividindo numerador e denominador por 3.",
        alternativas:[
            {
                texto:"1/2",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/3",
                tipoErro:"erro_denominador"
            },
            {
                texto:"2/3",
                tipoErro:"erro_numerador"
            },
            {
                texto:"3/3",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:8,
        numerador:4,
        denominador:8,
        correta:"1/2",
        tipo:"equivalencia_por_simplificacao",
        objetivo:"Reconhecer frações equivalentes por simplificação.",
        pergunta:"Qual fração é equivalente a 4/8?",
        explicacao:"4/8 e 1/2 são equivalentes porque 4/8 pode ser simplificada dividindo numerador e denominador por 4.",
        alternativas:[
            {
                texto:"1/2",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/4",
                tipoErro:"erro_denominador"
            },
            {
                texto:"2/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"3/4",
                tipoErro:"erro_nao_equivalente"
            }
        ]
    },

    {
        id:9,
        numerador:6,
        denominador:9,
        correta:"2/3",
        tipo:"equivalencia_por_simplificacao",
        objetivo:"Identificar a forma equivalente simplificada.",
        pergunta:"Qual fração é equivalente a 6/9?",
        explicacao:"6/9 e 2/3 são equivalentes porque 6 e 9 podem ser divididos por 3.",
        alternativas:[
            {
                texto:"2/3",
                tipoErro:"sem_erro"
            },
            {
                texto:"3/6",
                tipoErro:"erro_nao_equivalente"
            },
            {
                texto:"6/3",
                tipoErro:"erro_inversao"
            },
            {
                texto:"1/3",
                tipoErro:"erro_numerador"
            }
        ]
    },

    {
        id:10,
        numerador:5,
        denominador:10,
        correta:"1/2",
        tipo:"equivalencia_por_simplificacao",
        objetivo:"Consolidar a equivalência entre frações diferentes.",
        pergunta:"Qual fração é equivalente a 5/10?",
        explicacao:"5/10 e 1/2 são equivalentes porque representam metade da unidade.",
        alternativas:[
            {
                texto:"1/2",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/5",
                tipoErro:"erro_denominador"
            },
            {
                texto:"5/5",
                tipoErro:"erro_nao_equivalente"
            },
            {
                texto:"10/5",
                tipoErro:"erro_inversao"
            }
        ]
    }

];

/**********************************************************************
 * TOTAL DE MISSÕES
 *********************************************************************/

function obterTotalMissoesEquivalencia(){

    return TRILHA_EQUIVALENCIA.length;

}

/**********************************************************************
 * BUSCAR MISSÃO POR ÍNDICE
 *********************************************************************/

function obterMissaoEquivalenciaPorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_EQUIVALENCIA.length){

        indice =
            TRILHA_EQUIVALENCIA.length - 1;

    }

    return TRILHA_EQUIVALENCIA[indice];

}