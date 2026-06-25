/**********************************************************************
 * ARQUIVO: js/dados/comparacao.js
 *
 * Trilha 3.2 — Comparação de Frações
 *********************************************************************/

const TRILHA_COMPARACAO = [

    {
        id:1,
        tipo:"mesmo_denominador",
        objetivo:"Comparar frações com o mesmo denominador.",
        pergunta:"Qual fração é maior?",
        fracaoA:"1/4",
        fracaoB:"3/4",
        correta:"3/4",
        explicacao:"Quando os denominadores são iguais, a maior fração é a que tem maior numerador.",
        alternativas:[
            { texto:"1/4", tipoErro:"erro_comparou_menor_numerador" },
            { texto:"3/4", tipoErro:"sem_erro" }
        ]
    },

    {
        id:2,
        tipo:"mesmo_denominador",
        objetivo:"Identificar a menor fração com mesmo denominador.",
        pergunta:"Qual fração é menor?",
        fracaoA:"2/5",
        fracaoB:"4/5",
        correta:"2/5",
        explicacao:"Como as duas frações têm denominador 5, comparamos os numeradores. 2/5 é menor que 4/5.",
        alternativas:[
            { texto:"2/5", tipoErro:"sem_erro" },
            { texto:"4/5", tipoErro:"erro_comparou_maior_numerador" }
        ]
    },

    {
        id:3,
        tipo:"mesmo_numerador",
        objetivo:"Comparar frações com o mesmo numerador.",
        pergunta:"Qual fração é maior?",
        fracaoA:"1/2",
        fracaoB:"1/4",
        correta:"1/2",
        explicacao:"Quando os numeradores são iguais, a fração com menor denominador é maior.",
        alternativas:[
            { texto:"1/2", tipoErro:"sem_erro" },
            { texto:"1/4", tipoErro:"erro_comparou_maior_denominador" }
        ]
    },

    {
        id:4,
        tipo:"mesmo_numerador",
        objetivo:"Identificar a menor fração com mesmo numerador.",
        pergunta:"Qual fração é menor?",
        fracaoA:"2/3",
        fracaoB:"2/7",
        correta:"2/7",
        explicacao:"Com o mesmo numerador, quanto maior o denominador, menor é cada parte.",
        alternativas:[
            { texto:"2/3", tipoErro:"erro_comparou_menor_denominador" },
            { texto:"2/7", tipoErro:"sem_erro" }
        ]
    },

    {
        id:5,
        tipo:"comparacao_com_metade",
        objetivo:"Comparar frações usando 1/2 como referência.",
        pergunta:"Qual fração é maior que 1/2?",
        fracaoA:"2/5",
        fracaoB:"3/5",
        correta:"3/5",
        explicacao:"3/5 é maior que 1/2, pois passa da metade da unidade.",
        alternativas:[
            { texto:"2/5", tipoErro:"erro_referencia_metade" },
            { texto:"3/5", tipoErro:"sem_erro" }
        ]
    },

    {
        id:6,
        tipo:"comparacao_com_unidade",
        objetivo:"Comparar frações com a unidade.",
        pergunta:"Qual fração é maior que 1?",
        fracaoA:"3/4",
        fracaoB:"5/4",
        correta:"5/4",
        explicacao:"5/4 é maior que 1 porque o numerador é maior que o denominador.",
        alternativas:[
            { texto:"3/4", tipoErro:"erro_referencia_unidade" },
            { texto:"5/4", tipoErro:"sem_erro" }
        ]
    }

];

function obterTotalMissoesComparacao(){

    return TRILHA_COMPARACAO.length;

}

function obterMissaoComparacaoPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_COMPARACAO.length){
        indice = TRILHA_COMPARACAO.length - 1;
    }

    return TRILHA_COMPARACAO[indice];

}