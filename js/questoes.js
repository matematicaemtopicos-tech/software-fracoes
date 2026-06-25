/**********************************************************************
 *
 * ARQUIVO: questoes.js
 *
 * RESPONSABILIDADE:
 *
 * Gerar questões aleatórias.
 *
 *********************************************************************/


/**********************************************************************
 * Número aleatório
 *
 *********************************************************************/
function numeroAleatorio(

    minimo,
    maximo

){

    return Math.floor(

        Math.random()
        *
        (
            maximo -
            minimo +
            1
        )

    ) + minimo;

}



/**********************************************************************
 * Denominadores permitidos
 *
 *********************************************************************/
function gerarDenominador(){

    let lista = [

        2,
        3,
        4,
        5,
        6,
        8,
        10

    ];

    let indice =

        numeroAleatorio(

            0,
            lista.length - 1

        );

    return lista[indice];

}



/**********************************************************************
 * Questão de soma
 *
 *********************************************************************/
function gerarQuestaoSoma(){

    let denominador =

        gerarDenominador();

    let numerador1 =

        numeroAleatorio(

            1,
            denominador - 1

        );

    let numerador2 =

        numeroAleatorio(

            1,
            denominador - 1

        );

    let resposta =

        somarFracoesMesmoDenominador(

            numerador1,

            numerador2,

            denominador

        );

    return {

        tipo:"soma",

        numerador1:
            numerador1,

        numerador2:
            numerador2,

        denominador:
            denominador,

        resposta:
            resposta

    };

}



/**********************************************************************
 * Questão de subtração
 *
 *********************************************************************/
function gerarQuestaoSubtracao(){

    let denominador =

        gerarDenominador();

    let numerador1 =

        numeroAleatorio(

            1,
            denominador - 1

        );

    let numerador2 =

        numeroAleatorio(

            1,
            denominador - 1

        );

    if(

        numerador2 >
        numerador1

    ){

        let aux =
            numerador1;

        numerador1 =
            numerador2;

        numerador2 =
            aux;

    }

    let resposta =

        subtrairFracoesMesmoDenominador(

            numerador1,

            numerador2,

            denominador

        );

    return {

        tipo:"subtracao",

        numerador1:
            numerador1,

        numerador2:
            numerador2,

        denominador:
            denominador,

        resposta:
            resposta

    };

}



/**********************************************************************
 * Questão de comparação
 *
 *********************************************************************/
function gerarQuestaoComparacao(){

    let denominador1 =

        gerarDenominador();

    let denominador2 =

        gerarDenominador();

    let numerador1 =

        numeroAleatorio(

            1,
            denominador1 - 1

        );

    let numerador2 =

        numeroAleatorio(

            1,
            denominador2 - 1

        );

    let resposta =

        compararFracoes(

            numerador1,
            denominador1,

            numerador2,
            denominador2

        );

    return {

        tipo:"comparacao",

        numerador1:
            numerador1,

        denominador1:
            denominador1,

        numerador2:
            numerador2,

        denominador2:
            denominador2,

        resposta:
            resposta

    };

}