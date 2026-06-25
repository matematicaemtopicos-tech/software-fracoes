/**********************************************************************
 * ARQUIVO: js/dados/numero.js
 *
 * Trilha 2.5 — Fração como Número
 *
 * Nesta trilha, a fração é tratada como um número que pode
 * ser comparado com a unidade e localizado na reta numérica.
 *********************************************************************/

const TRILHA_NUMERO = [

    {
        id:1,
        numerador:1,
        denominador:2,
        correta:"1/2",
        tipo:"menor_que_um",
        objetivo:"Reconhecer a fração que representa metade da unidade.",
        pergunta:"Qual fração representa exatamente metade da unidade?",
        explicacao:"A metade corresponde a uma das duas partes iguais da unidade.",
        alternativas:[
            {
                texto:"1/2",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/4",
                tipoErro:"erro_referencia_unidade"
            },
            {
                texto:"2/3",
                tipoErro:"erro_comparacao"
            },
            {
                texto:"3/4",
                tipoErro:"erro_comparacao"
            }
        ]
    },

    {
        id:2,
        numerador:2,
        denominador:2,
        correta:"2/2",
        tipo:"igual_a_um",
        objetivo:"Reconhecer a fração que representa exatamente uma unidade.",
        pergunta:"Qual fração representa exatamente uma unidade?",
        explicacao:"Quando numerador e denominador são iguais, a fração representa uma unidade inteira.",
        alternativas:[
            {
                texto:"2/2",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/2",
                tipoErro:"erro_numero_menor_que_um"
            },
            {
                texto:"3/2",
                tipoErro:"erro_numero_maior_que_um"
            },
            {
                texto:"1/3",
                tipoErro:"erro_numero_menor_que_um"
            }
        ]
    },

    {
        id:3,
        numerador:3,
        denominador:4,
        correta:"3/4",
        tipo:"menor_que_um",
        objetivo:"Identificar uma fração menor que a unidade.",
        pergunta:"Qual fração é menor que 1?",
        explicacao:"Quando o numerador é menor que o denominador, a fração é menor que 1.",
        alternativas:[
            {
                texto:"3/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"5/4",
                tipoErro:"erro_numero_maior_que_um"
            },
            {
                texto:"6/4",
                tipoErro:"erro_numero_maior_que_um"
            },
            {
                texto:"7/4",
                tipoErro:"erro_numero_maior_que_um"
            }
        ]
    },

    {
        id:4,
        numerador:5,
        denominador:4,
        correta:"5/4",
        tipo:"maior_que_um",
        objetivo:"Identificar uma fração maior que a unidade.",
        pergunta:"Qual fração é maior que 1?",
        explicacao:"Quando o numerador é maior que o denominador, a fração representa mais de uma unidade.",
        alternativas:[
            {
                texto:"5/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"2/4",
                tipoErro:"erro_numero_menor_que_um"
            },
            {
                texto:"1/2",
                tipoErro:"erro_numero_menor_que_um"
            },
            {
                texto:"3/4",
                tipoErro:"erro_numero_menor_que_um"
            }
        ]
    },

    {
        id:5,
        numerador:3,
        denominador:4,
        correta:"3/4",
        tipo:"comparacao",
        objetivo:"Comparar frações com a unidade.",
        pergunta:"Qual fração está mais próxima de 1?",
        explicacao:"Entre as alternativas, 3/4 é a que possui valor mais próximo de 1.",
        alternativas:[
            {
                texto:"1/4",
                tipoErro:"erro_comparacao"
            },
            {
                texto:"2/4",
                tipoErro:"erro_comparacao"
            },
            {
                texto:"3/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/8",
                tipoErro:"erro_comparacao"
            }
        ]
    },

    {
        id:6,
        numerador:5,
        denominador:4,
        correta:"5/4",
        tipo:"entre_um_e_dois",
        objetivo:"Reconhecer frações localizadas entre uma e duas unidades.",
        pergunta:"Qual fração está entre 1 e 2?",
        explicacao:"5/4 corresponde a uma unidade inteira e mais um quarto.",
        alternativas:[
            {
                texto:"5/4",
                tipoErro:"sem_erro"
            },
            {
                texto:"1/2",
                tipoErro:"erro_numero_menor_que_um"
            },
            {
                texto:"3/4",
                tipoErro:"erro_numero_menor_que_um"
            },
            {
                texto:"1/4",
                tipoErro:"erro_numero_menor_que_um"
            }
        ]
    }

];

/**********************************************************************
 * FUNÇÕES AUXILIARES
 *********************************************************************/

function obterTotalMissoesNumero(){

    return TRILHA_NUMERO.length;

}

function obterMissaoNumeroPorIndice(indice){

    if(indice < 0){

        indice = 0;

    }

    if(indice >= TRILHA_NUMERO.length){

        indice = TRILHA_NUMERO.length - 1;

    }

    return TRILHA_NUMERO[indice];

}