/**********************************************************************
 *
 * ARQUIVO: interface.js
 *
 * RESPONSABILIDADE:
 *
 * Interface visual.
 *
 *********************************************************************/


/**********************************************************************
 * LIMPA ÁREA DO JOGO
 *********************************************************************/
function limparAreaJogo(){

    let area =

        document.getElementById(
            "area-jogo"
        );

    area.innerHTML = "";

}



/**********************************************************************
 * CRIA TÍTULO
 *********************************************************************/
function criarTituloQuestao(texto){

    let titulo =

        document.createElement(
            "div"
        );

    titulo.className =

        "questao";

    titulo.textContent =

        texto;

    return titulo;

}



/**********************************************************************
 * MENSAGEM
 *********************************************************************/
function mostrarMensagem(

    texto,
    classe

){

    let area =

        document.getElementById(
            "area-jogo"
        );

    let mensagem =

        document.createElement(
            "div"
        );

    mensagem.className =

        "feedback " + classe;

    mensagem.textContent =

        texto;

    area.appendChild(
        mensagem
    );

}



/**********************************************************************
 * BARRA DE FRAÇÃO
 *********************************************************************/
function desenharBarraFracao(

    numerador,
    denominador

){

    let barra =

        document.createElement(
            "div"
        );

    barra.className =

        "barra";

    for(

        let i = 0;

        i < denominador;

        i++

    ){

        let bloco =

            document.createElement(
                "div"
            );

        bloco.className =

            "bloco";

        if(i < numerador){

            bloco.classList.add(
                "preenchido"
            );

        }

        else{

            bloco.classList.add(
                "vazio"
            );

        }

        barra.appendChild(
            bloco
        );

    }

    return barra;

}



/**********************************************************************
 * PAINEL DE OPÇÕES
 *********************************************************************/
function criarPainelAlternativas(){

    let painel =

        document.createElement(
            "div"
        );

    painel.className =

        "opcoes";

    return painel;

}



/**********************************************************************
 * BOTÃO
 *********************************************************************/
function criarBotaoAlternativa(

    texto,
    clique

){

    let botao =

        document.createElement(
            "div"
        );

    botao.className =

        "opcao";

    botao.textContent =

        texto;

    botao.addEventListener(

        "click",

        clique

    );

    return botao;

}



/**********************************************************************
 * EMBARALHAMENTO
 *********************************************************************/
function embaralhar(lista){

    for(

        let i =
        lista.length - 1;

        i > 0;

        i--

    ){

        let j =

            Math.floor(

                Math.random()

                *

                (i + 1)

            );

        [
            lista[i],
            lista[j]

        ] = [

            lista[j],
            lista[i]

        ];

    }

    return lista;

}



/**********************************************************************
 * ALTERNATIVAS FRAÇÃO
 *********************************************************************/
function gerarAlternativasFracao(

    resposta

){

    let alternativas = [];

    alternativas.push(

        formatarFracao(
            resposta
        )

    );

    while(

        alternativas.length < 4

    ){

        let n =

            Math.floor(
                Math.random()*9
            ) + 1;

        let d =

            Math.floor(
                Math.random()*9
            ) + 2;

        let texto =

            n + "/" + d;

        if(

            !alternativas.includes(
                texto
            )

        ){

            alternativas.push(
                texto
            );

        }

    }

    return embaralhar(
        alternativas
    );

}