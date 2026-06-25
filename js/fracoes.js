/**********************************************************************
 *
 * ARQUIVO: fracoes.js
 *
 * RESPONSABILIDADE:
 *
 * Todas as operações matemáticas.
 *
 * Este módulo NÃO desenha telas.
 * Este módulo NÃO gera questões.
 * Este módulo NÃO salva dados.
 *
 *********************************************************************/


/**********************************************************************
 * MDC
 *
 * Máximo Divisor Comum
 *
 *********************************************************************/
function calcularMDC(a, b){

    while(b !== 0){

        let resto = a % b;

        a = b;

        b = resto;

    }

    return Math.abs(a);

}



/**********************************************************************
 * Simplificação
 *
 *********************************************************************/
function simplificarFracao(
    numerador,
    denominador
){

    let mdc = calcularMDC(

        numerador,
        denominador

    );

    return {

        numerador:
            numerador / mdc,

        denominador:
            denominador / mdc

    };

}



/**********************************************************************
 * Soma
 *
 * Mesmo denominador
 *
 *********************************************************************/
function somarFracoesMesmoDenominador(

    numerador1,
    numerador2,
    denominador

){

    let resultado =

        simplificarFracao(

            numerador1 +
            numerador2,

            denominador

        );

    return resultado;

}



/**********************************************************************
 * Subtração
 *
 *********************************************************************/
function subtrairFracoesMesmoDenominador(

    numerador1,
    numerador2,
    denominador

){

    let resultado =

        simplificarFracao(

            numerador1 -
            numerador2,

            denominador

        );

    return resultado;

}



/**********************************************************************
 * Comparação
 *
 *********************************************************************/
function compararFracoes(

    numerador1,
    denominador1,

    numerador2,
    denominador2

){

    let valor1 =

        numerador1 /
        denominador1;

    let valor2 =

        numerador2 /
        denominador2;

    if(valor1 > valor2){

        return ">";

    }

    if(valor1 < valor2){

        return "<";

    }

    return "=";

}



/**********************************************************************
 * Transforma fração em texto
 *
 *********************************************************************/
function formatarFracao(fracao){

    return (

        fracao.numerador +
        "/" +
        fracao.denominador

    );

}