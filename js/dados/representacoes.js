/**********************************************************************
 * ARQUIVO: js/dados/representacoes.js
 *
 * Guarda as missões envolvendo múltiplas representações.
 *********************************************************************/

/**********************************************************************
 * TRILHA 1.2 — VISUAL → FRAÇÃO
 *********************************************************************/

const TRILHA_VISUAL_FRACAO = [

    { id:1, preenchidos:1, total:2, tipo:"propria", objetivo:"Identificar metade a partir de uma representação visual." },
    { id:2, preenchidos:1, total:3, tipo:"propria", objetivo:"Reconhecer uma parte de uma unidade dividida em três partes iguais." },
    { id:3, preenchidos:2, total:3, tipo:"propria", objetivo:"Identificar duas partes selecionadas em uma unidade dividida em três." },
    { id:4, preenchidos:3, total:4, tipo:"propria", objetivo:"Relacionar três partes pintadas com quatro partes totais." },
    { id:5, preenchidos:4, total:5, tipo:"propria", objetivo:"Identificar uma fração própria próxima da unidade." },
    { id:6, preenchidos:2, total:2, tipo:"unidade", objetivo:"Reconhecer que todas as partes pintadas representam uma unidade inteira." },
    { id:7, preenchidos:3, total:3, tipo:"unidade", objetivo:"Compreender que 3/3 representa um inteiro." },
    { id:8, preenchidos:5, total:5, tipo:"unidade", objetivo:"Generalizar a ideia de fração igual a 1." },
    { id:9, preenchidos:5, total:4, tipo:"impropria", objetivo:"Identificar uma representação visual maior que uma unidade." },
    { id:10, preenchidos:7, total:5, tipo:"impropria", objetivo:"Reconhecer fração imprópria a partir de mais de uma unidade visual." },
    { id:11, preenchidos:8, total:6, tipo:"impropria", objetivo:"Relacionar unidades completas e partes adicionais à fração imprópria." }

];

function obterTotalMissoesVisualFracao(){

    return TRILHA_VISUAL_FRACAO.length;

}

function obterMissaoVisualFracaoPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_VISUAL_FRACAO.length){
        indice = TRILHA_VISUAL_FRACAO.length - 1;
    }

    return TRILHA_VISUAL_FRACAO[indice];

}

/**********************************************************************
 * TRILHA 1.3 — FRAÇÃO → VISUAL
 *********************************************************************/

const TRILHA_FRACAO_VISUAL = [

    { id:1, numerador:1, denominador:2, tipo:"propria", objetivo:"Construir visualmente a metade de uma unidade." },
    { id:2, numerador:1, denominador:3, tipo:"propria", objetivo:"Representar uma parte de uma unidade dividida em três." },
    { id:3, numerador:2, denominador:3, tipo:"propria", objetivo:"Construir duas partes de uma unidade dividida em três." },
    { id:4, numerador:3, denominador:4, tipo:"propria", objetivo:"Construir uma fração própria próxima de uma unidade." },
    { id:5, numerador:4, denominador:4, tipo:"unidade", objetivo:"Perceber que 4/4 representa uma unidade inteira." },
    { id:6, numerador:5, denominador:4, tipo:"impropria", objetivo:"Construir uma fração maior que uma unidade." },
    { id:7, numerador:7, denominador:4, tipo:"impropria", objetivo:"Representar visualmente uma fração imprópria usando mais de uma unidade." },
    { id:8, numerador:8, denominador:6, tipo:"impropria", objetivo:"Construir uma quantidade maior que um inteiro com unidades divididas em sextos." }

];

function obterTotalMissoesFracaoVisual(){

    return TRILHA_FRACAO_VISUAL.length;

}

function obterMissaoFracaoVisualPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_FRACAO_VISUAL.length){
        indice = TRILHA_FRACAO_VISUAL.length - 1;
    }

    return TRILHA_FRACAO_VISUAL[indice];

}

/**********************************************************************
 * TRILHA 1.4 — VERBAL → FRAÇÃO
 *
 * O estudante lê uma descrição em linguagem natural
 * e precisa montar a fração correspondente.
 *********************************************************************/

const TRILHA_VERBAL_FRACAO = [

    {
        id:1,
        numerador:1,
        denominador:2,
        texto:"Uma parte de uma unidade dividida em duas partes iguais.",
        tipo:"propria",
        objetivo:"Relacionar a expressão verbal 'uma parte de duas' à fração 1/2."
    },

    {
        id:2,
        numerador:1,
        denominador:3,
        texto:"Uma parte de uma unidade dividida em três partes iguais.",
        tipo:"propria",
        objetivo:"Identificar o numerador e o denominador a partir da linguagem natural."
    },

    {
        id:3,
        numerador:2,
        denominador:3,
        texto:"Duas partes de uma unidade dividida em três partes iguais.",
        tipo:"propria",
        objetivo:"Converter uma descrição verbal em escrita fracionária."
    },

    {
        id:4,
        numerador:3,
        denominador:4,
        texto:"Três partes de uma unidade dividida em quatro partes iguais.",
        tipo:"propria",
        objetivo:"Reconhecer que a quantidade mencionada primeiro corresponde ao numerador."
    },

    {
        id:5,
        numerador:4,
        denominador:5,
        texto:"Quatro partes de uma unidade dividida em cinco partes iguais.",
        tipo:"propria",
        objetivo:"Construir a escrita simbólica a partir da descrição de partes e total."
    },

    {
        id:6,
        numerador:4,
        denominador:4,
        texto:"Quatro partes de uma unidade dividida em quatro partes iguais.",
        tipo:"unidade",
        objetivo:"Compreender verbalmente uma fração que representa uma unidade inteira."
    },

    {
        id:7,
        numerador:5,
        denominador:4,
        texto:"Cinco partes, considerando unidades divididas em quatro partes iguais.",
        tipo:"impropria",
        objetivo:"Identificar uma fração maior que uma unidade a partir da linguagem verbal."
    },

    {
        id:8,
        numerador:7,
        denominador:5,
        texto:"Sete partes, considerando unidades divididas em cinco partes iguais.",
        tipo:"impropria",
        objetivo:"Relacionar uma quantidade verbal maior que uma unidade à fração imprópria."
    }

];

function obterTotalMissoesVerbalFracao(){

    return TRILHA_VERBAL_FRACAO.length;

}

function obterMissaoVerbalFracaoPorIndice(indice){

    if(indice < 0){
        indice = 0;
    }

    if(indice >= TRILHA_VERBAL_FRACAO.length){
        indice = TRILHA_VERBAL_FRACAO.length - 1;
    }

    return TRILHA_VERBAL_FRACAO[indice];

}