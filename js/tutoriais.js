/**********************************************************************
 * ARQUIVO: tutoriais.js
 *
 * Tutoriais para:
 * 1. Construção de frações
 * 2. Visual → Fração
 * 3. Fração → Visual
 * 4. Verbal → Fração
 * 5. Fração → Verbal
 * 6. Fração como Quociente
 * 7. Fração como Operador
 * 8. Fração como Razão
 * 9. Fração como Medida
 * 10. Fração como Número
 * 11. Frações Equivalentes
 *********************************************************************/

let ultimaOrientacaoProfessor = "";

function mostrarTutorialAluno(texto){

    let painel = document.getElementById("tutorial-aluno");

    if(painel){
        painel.innerHTML = texto;
    }

}

function definirOrientacaoProfessor(texto){
    ultimaOrientacaoProfessor = texto;
}

function mostrarOrientacaoProfessor(){

    let painel = document.getElementById("tutorial-professor");

    if(!painel){
        return;
    }

    painel.style.display = "block";

    if(ultimaOrientacaoProfessor === ""){
        painel.innerHTML = "Ainda não há orientação específica disponível.";
    }else{
        painel.innerHTML = ultimaOrientacaoProfessor;
    }

}

/**********************************************************************
 * TRILHA 1.1 — CONSTRUÇÃO DE FRAÇÕES
 *********************************************************************/

function tutorialInicialConstrucao(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar?</strong><br>" +
        "A fração pedida é <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>.<br><br>" +
        "O denominador mostra em quantas partes iguais a unidade foi dividida.<br>" +
        "O numerador mostra quantas partes devem ser colocadas."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Observe se o estudante compreende a relação entre unidade, numerador e denominador."
    );

}

function tutorialPoucasPecas(missao, quantidadeAtual){

    mostrarTutorialAluno(
        "<strong>Ainda faltam partes.</strong><br>" +
        "Você colocou " +
        quantidadeAtual +
        " parte(s), mas a fração pede " +
        missao.numerador +
        "."
    );

}

function tutorialMuitasPecas(missao, quantidadeAtual){

    mostrarTutorialAluno(
        "<strong>Você passou da quantidade.</strong><br>" +
        "A missão pede " +
        missao.numerador +
        " parte(s), mas você colocou " +
        quantidadeAtual +
        "."
    );

}

function tutorialAcerto(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "Você construiu corretamente a fração " +
        missao.numerador +
        "/" +
        missao.denominador +
        "."
    );

}

function tutorialUnidadeCompleta(missao){

    mostrarTutorialAluno(
        "<strong>Observe:</strong><br>" +
        missao.denominador +
        "/" +
        missao.denominador +
        " representa exatamente uma unidade inteira."
    );

}

function tutorialFracaoImpropria(missao){

    mostrarTutorialAluno(
        "<strong>Fração imprópria.</strong><br>" +
        "Quando o numerador é maior que o denominador, a fração representa mais de uma unidade."
    );

}

/**********************************************************************
 * TRILHA 1.2 — VISUAL → FRAÇÃO
 *********************************************************************/

function tutorialInicialVisualParaFracao(){

    mostrarTutorialAluno(
        "<strong>Como identificar a fração?</strong><br>" +
        "Conte as partes pintadas para encontrar o numerador.<br>" +
        "Conte todas as partes da figura para encontrar o denominador."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Observe se o estudante diferencia partes pintadas e total de partes."
    );

}

function tutorialRespostaIncompletaVisual(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Você precisa preencher numerador e denominador."
    );

}

function tutorialErroInversaoVisual(){

    mostrarTutorialAluno(
        "<strong>Atenção.</strong><br>" +
        "As partes pintadas ficam no numerador. O total de partes fica no denominador."
    );

}

function tutorialErroNumeradorVisual(){

    mostrarTutorialAluno(
        "<strong>Revise o numerador.</strong><br>" +
        "Conte novamente apenas as partes pintadas."
    );

}

function tutorialErroDenominadorVisual(){

    mostrarTutorialAluno(
        "<strong>Revise o denominador.</strong><br>" +
        "Conte todas as partes da unidade."
    );

}

function tutorialAcertoVisual(missao){

    mostrarTutorialAluno(
        "<strong>Excelente!</strong><br>" +
        "A figura representa " +
        missao.preenchidos +
        "/" +
        missao.total +
        "."
    );

}

/**********************************************************************
 * TRILHA 1.3 — FRAÇÃO → VISUAL
 *********************************************************************/

function tutorialInicialFracaoParaVisual(missao){

    if(missao.tipo === "impropria"){

        mostrarTutorialAluno(
            "<strong>Fração maior que uma unidade.</strong><br>" +
            "Primeiro complete unidades inteiras e depois represente as partes restantes."
        );

    }else{

        mostrarTutorialAluno(
            "<strong>Como representar?</strong><br>" +
            "Pinte exatamente " +
            missao.numerador +
            " parte(s) de uma unidade dividida em " +
            missao.denominador +
            " partes."
        );

    }

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Observe se o estudante associa corretamente o numerador à quantidade de partes pintadas."
    );

}

function tutorialErroFaltaFracaoParaVisual(missao, quantidadeAtual){

    mostrarTutorialAluno(
        "<strong>Ainda faltam partes.</strong><br>" +
        "Você pintou " +
        quantidadeAtual +
        " parte(s), mas a fração pede " +
        missao.numerador +
        "."
    );

}

function tutorialErroExcessoFracaoParaVisual(missao, quantidadeAtual){

    mostrarTutorialAluno(
        "<strong>Você pintou partes demais.</strong><br>" +
        "A fração pede " +
        missao.numerador +
        " parte(s), mas você pintou " +
        quantidadeAtual +
        "."
    );

}

function tutorialAcertoFracaoParaVisual(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "Você representou corretamente a fração " +
        missao.numerador +
        "/" +
        missao.denominador +
        "."
    );

}

/**********************************************************************
 * TRILHA 1.4 — VERBAL → FRAÇÃO
 *********************************************************************/

function tutorialInicialVerbalParaFracao(missao){

    mostrarTutorialAluno(
        "<strong>Como interpretar o texto?</strong><br>" +
        "Procure duas informações:<br><br>" +
        "1. Quantas partes estão sendo consideradas → numerador.<br>" +
        "2. Em quantas partes iguais a unidade foi dividida → denominador."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta atividade desenvolve a conversão da linguagem natural para a representação simbólica da fração."
    );

}

function tutorialRespostaIncompletaVerbal(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Preencha numerador e denominador."
    );

}

function tutorialErroInversaoVerbal(){

    mostrarTutorialAluno(
        "<strong>Atenção à ordem.</strong><br>" +
        "O numerador representa a quantidade de partes consideradas.<br>" +
        "O denominador representa em quantas partes a unidade foi dividida."
    );

}

function tutorialErroNumeradorVerbal(){

    mostrarTutorialAluno(
        "<strong>Revise o numerador.</strong><br>" +
        "Procure no texto quantas partes estão sendo consideradas."
    );

}

function tutorialErroDenominadorVerbal(){

    mostrarTutorialAluno(
        "<strong>Revise o denominador.</strong><br>" +
        "Procure no texto em quantas partes iguais a unidade foi dividida."
    );

}

function tutorialAcertoVerbalParaFracao(missao){

    mostrarTutorialAluno(
        "<strong>Excelente!</strong><br>" +
        "O texto representa a fração " +
        missao.numerador +
        "/" +
        missao.denominador +
        "."
    );

}

/**********************************************************************
 * TRILHA 1.5 — FRAÇÃO → VERBAL
 *********************************************************************/

function tutorialInicialFracaoParaVerbal(missao){

    mostrarTutorialAluno(
        "<strong>Como escolher a leitura correta?</strong><br>" +
        "Leia a fração <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong> e procure a alternativa que respeita duas ideias:<br><br>" +
        "1. O numerador indica quantas partes estão sendo consideradas.<br>" +
        "2. O denominador indica em quantas partes iguais a unidade foi dividida."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta atividade trabalha a conversão da escrita fracionária para a linguagem natural. " +
        "Observe se o estudante mantém a função do numerador e do denominador ao verbalizar a fração."
    );

}

function tutorialRespostaIncompletaFracaoVerbal(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Escolha uma alternativa antes de clicar em verificar."
    );

}

function tutorialErroFracaoParaVerbal(tipoErro){

    if(tipoErro === "erro_inversao"){

        mostrarTutorialAluno(
            "<strong>Atenção à inversão.</strong><br>" +
            "Você escolheu uma leitura que troca a função do numerador e do denominador.<br>" +
            "Lembre-se: o numerador indica quantas partes são consideradas; o denominador indica em quantas partes a unidade foi dividida."
        );

        return;

    }

    if(tipoErro === "erro_numerador"){

        mostrarTutorialAluno(
            "<strong>Revise o numerador.</strong><br>" +
            "A leitura escolhida não representa corretamente a quantidade de partes consideradas."
        );

        return;

    }

    if(tipoErro === "erro_denominador"){

        mostrarTutorialAluno(
            "<strong>Revise o denominador.</strong><br>" +
            "A leitura escolhida não representa corretamente em quantas partes a unidade foi dividida."
        );

        return;

    }

    if(tipoErro === "erro_unidade"){

        mostrarTutorialAluno(
            "<strong>Revise a ideia de unidade.</strong><br>" +
            "A alternativa escolhida pode estar confundindo partes de uma unidade com unidades inteiras."
        );

        return;

    }

    mostrarTutorialAluno(
        "<strong>Revise a leitura da fração.</strong><br>" +
        "Compare novamente a fração com o texto escolhido."
    );

}

function tutorialAcertoFracaoParaVerbal(missao){

    mostrarTutorialAluno(
        "<strong>Excelente!</strong><br>" +
        "A fração " +
        missao.numerador +
        "/" +
        missao.denominador +
        " pode ser lida como:<br><br>" +
        "<strong>" +
        missao.correta +
        "</strong>"
    );

}

/**********************************************************************
 * TRILHA 2.1 — FRAÇÃO COMO QUOCIENTE
 *********************************************************************/

function tutorialInicialQuociente(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar na fração como quociente?</strong><br>" +
        "Aqui a fração representa uma divisão.<br><br>" +
        "No problema, observe:<br><br>" +
        "1. A quantidade que será dividida → numerador.<br>" +
        "2. Entre quantas pessoas ou grupos será feita a divisão → denominador.<br><br>" +
        "Então, se temos <strong>" +
        missao.numerador +
        "</strong> objeto(s) dividido(s) entre <strong>" +
        missao.denominador +
        "</strong> pessoa(s), cada pessoa recebe <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha a fração como quociente, isto é, como resultado de uma divisão. " +
        "Observe se o estudante identifica corretamente o dividendo como numerador e o divisor como denominador. " +
        "Esse significado amplia a compreensão para além do modelo parte-todo."
    );

}

function tutorialRespostaIncompletaQuociente(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Preencha o numerador e o denominador para representar a divisão."
    );

}

function tutorialAcertoQuociente(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A situação representa a fração <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>.<br><br>" +
        (missao.explicacao || "")
    );

}

function tutorialErroQuocienteInversao(missao){

    mostrarTutorialAluno(
        "<strong>Atenção ao sentido da divisão.</strong><br>" +
        "Você parece ter invertido a divisão.<br><br>" +
        "A quantidade que será dividida fica no numerador.<br>" +
        "A quantidade de pessoas ou grupos fica no denominador.<br><br>" +
        "Neste problema, a fração correta é <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>."
    );

}

function tutorialErroNumeradorQuociente(missao){

    mostrarTutorialAluno(
        "<strong>Revise o numerador.</strong><br>" +
        "O numerador deve representar a quantidade total que será dividida.<br><br>" +
        "Procure no problema quantos objetos foram repartidos."
    );

}

function tutorialErroDenominadorQuociente(missao){

    mostrarTutorialAluno(
        "<strong>Revise o denominador.</strong><br>" +
        "O denominador deve representar entre quantas pessoas ou grupos a quantidade foi dividida.<br><br>" +
        "Procure no problema entre quantas crianças ou pessoas foi feita a divisão."
    );

}

/**********************************************************************
 * TRILHA 2.2 — FRAÇÃO COMO OPERADOR
 *********************************************************************/

function tutorialInicialOperador(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar na fração como operador?</strong><br>" +
        "Aqui a fração age sobre uma quantidade.<br><br>" +
        "Para calcular <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        " de " +
        missao.quantidade +
        "</strong>, pense em duas etapas:<br><br>" +
        "1. Divida " +
        missao.quantidade +
        " em " +
        missao.denominador +
        " partes iguais.<br>" +
        "2. Pegue " +
        missao.numerador +
        " dessas partes."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha a fração como operador, isto é, a fração atuando sobre uma quantidade. " +
        "Observe se o estudante primeiro divide a quantidade pelo denominador e depois multiplica pelo numerador."
    );

}

function tutorialRespostaIncompletaOperador(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Digite o resultado antes de clicar em verificar."
    );

}

function tutorialAcertoOperador(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A resposta correta é <strong>" +
        missao.resposta +
        "</strong>.<br><br>" +
        (missao.explicacao || "")
    );

}

function tutorialErroOperador(missao){

    mostrarTutorialAluno(
        "<strong>Vamos revisar.</strong><br>" +
        "Para calcular <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        " de " +
        missao.quantidade +
        "</strong>, primeiro divida " +
        missao.quantidade +
        " por " +
        missao.denominador +
        ". Depois multiplique o resultado por " +
        missao.numerador +
        "."
    );

}

function tutorialErroOperadorMetade(missao){

    mostrarTutorialAluno(
        "<strong>Revise a parte que foi pedida.</strong><br>" +
        "Quando o numerador é 1, você precisa encontrar apenas uma parte da quantidade.<br><br>" +
        "Neste caso, divida " +
        missao.quantidade +
        " por " +
        missao.denominador +
        "."
    );

}

function tutorialErroNumeradorOperador(missao){

    mostrarTutorialAluno(
        "<strong>Você encontrou apenas uma parte.</strong><br>" +
        "Parece que você dividiu a quantidade pelo denominador, mas ainda precisa considerar o numerador.<br><br>" +
        "Depois de dividir por " +
        missao.denominador +
        ", pegue " +
        missao.numerador +
        " parte(s)."
    );

}

function tutorialErroDenominadorOperador(missao){

    mostrarTutorialAluno(
        "<strong>Atenção ao denominador.</strong><br>" +
        "O denominador indica em quantas partes iguais a quantidade deve ser dividida.<br><br>" +
        "Não basta multiplicar diretamente pela parte de cima da fração."
    );

}

/**********************************************************************
 * TRILHA 2.3 — FRAÇÃO COMO RAZÃO
 *********************************************************************/

function tutorialInicialRazao(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar na fração como razão?</strong><br>" +
        "A razão compara duas quantidades.<br><br>" +
        "Neste caso, a pergunta pede a razão:<br><br>" +
        "<strong>" +
        missao.grupoA +
        " : " +
        missao.grupoB +
        "</strong><br><br>" +
        "Então o primeiro grupo fica no numerador e o segundo grupo fica no denominador."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha a fração como razão, isto é, como comparação entre duas quantidades. " +
        "Observe se o estudante respeita a ordem da razão e se não confunde razão parte-parte com fração parte-todo."
    );

}

function tutorialRespostaIncompletaRazao(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Preencha os dois termos da razão antes de verificar."
    );

}

function tutorialAcertoRazao(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A razão <strong>" +
        missao.grupoA +
        " : " +
        missao.grupoB +
        "</strong> é <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>.<br><br>" +
        (missao.explicacao || "")
    );

}

function tutorialErroInversaoRazao(missao){

    mostrarTutorialAluno(
        "<strong>Atenção à ordem da razão.</strong><br>" +
        "A pergunta pede <strong>" +
        missao.grupoA +
        " : " +
        missao.grupoB +
        "</strong>.<br><br>" +
        "Por isso, a quantidade de " +
        missao.grupoA +
        " deve aparecer no numerador e a quantidade de " +
        missao.grupoB +
        " deve aparecer no denominador."
    );

}

function tutorialErroParteTodoRazao(missao){

    mostrarTutorialAluno(
        "<strong>Cuidado com a confusão parte-todo.</strong><br>" +
        "Aqui não estamos comparando uma parte com o total.<br><br>" +
        "Estamos comparando <strong>" +
        missao.grupoA +
        "</strong> com <strong>" +
        missao.grupoB +
        "</strong>."
    );

}

function tutorialErroNumeradorRazao(missao){

    mostrarTutorialAluno(
        "<strong>Revise o primeiro termo da razão.</strong><br>" +
        "A razão começa por <strong>" +
        missao.grupoA +
        "</strong>. Portanto, o numerador deve ser a quantidade desse grupo."
    );

}

function tutorialErroDenominadorRazao(missao){

    mostrarTutorialAluno(
        "<strong>Revise o segundo termo da razão.</strong><br>" +
        "A razão termina com <strong>" +
        missao.grupoB +
        "</strong>. Portanto, o denominador deve ser a quantidade desse grupo."
    );

}

/**********************************************************************
 * TRILHA 2.4 — FRAÇÃO COMO MEDIDA
 *********************************************************************/

function tutorialInicialMedida(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar na fração como medida?</strong><br>" +
        "Aqui a fração indica uma posição na reta numérica.<br><br>" +
        "Para localizar <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>, pense assim:<br><br>" +
        "1. Divida cada unidade da reta em " +
        missao.denominador +
        " partes iguais.<br>" +
        "2. Conte " +
        missao.numerador +
        " partes a partir do zero."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha a fração como medida na reta numérica. " +
        "Observe se o estudante compreende a unidade de referência e se consegue localizar frações próprias e impróprias."
    );

}

function tutorialRespostaIncompletaMedida(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Clique em um ponto da reta numérica antes de verificar."
    );

}

function tutorialAcertoMedida(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A fração <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong> corresponde à posição <strong>" +
        String(missao.valor).replace(".", ",") +
        "</strong> na reta numérica."
    );

}

function tutorialErroMedida(missao){

    mostrarTutorialAluno(
        "<strong>Vamos revisar a localização.</strong><br>" +
        "A fração <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong> deve ser localizada dividindo a unidade em " +
        missao.denominador +
        " partes iguais e contando " +
        missao.numerador +
        " dessas partes."
    );

}

function tutorialErroMedidaFalta(missao){

    mostrarTutorialAluno(
        "<strong>Você ficou antes do ponto correto.</strong><br>" +
        "Conte mais partes na reta numérica até alcançar <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>."
    );

}

function tutorialErroMedidaExcesso(missao){

    mostrarTutorialAluno(
        "<strong>Você passou do ponto correto.</strong><br>" +
        "Volte um pouco na reta e compare novamente a posição com a fração <strong>" +
        missao.numerador +
        "/" +
        missao.denominador +
        "</strong>."
    );

}

/**********************************************************************
 * TRILHA 2.5 — FRAÇÃO COMO NÚMERO
 *********************************************************************/

function tutorialInicialNumero(missao){

    mostrarTutorialAluno(
        "<strong>Frações também são números.</strong><br>" +
        "Nesta trilha, observe se a fração representa um número menor que 1, igual a 1 ou maior que 1.<br><br>" +
        "Uma dica importante:<br><br>" +
        "• Numerador menor que denominador → fração menor que 1.<br>" +
        "• Numerador igual ao denominador → fração igual a 1.<br>" +
        "• Numerador maior que denominador → fração maior que 1."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha a fração como número racional. Observe se o estudante supera a ideia restrita de fração como parte de uma figura e passa a compreendê-la como número comparável à unidade."
    );

}

function tutorialRespostaIncompletaNumero(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Escolha uma alternativa antes de clicar em verificar."
    );

}

function tutorialAcertoNumero(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A resposta correta é <strong>" +
        missao.correta +
        "</strong>.<br><br>" +
        (missao.explicacao || "")
    );

}

function tutorialErroNumero(tipoErro){

    if(tipoErro === "erro_numero_menor_que_um"){

        mostrarTutorialAluno(
            "<strong>Observe a relação com a unidade.</strong><br>" +
            "A alternativa escolhida representa uma fração menor que 1. Compare numerador e denominador: quando o numerador é menor, a fração fica antes de 1."
        );

        return;

    }

    if(tipoErro === "erro_numero_maior_que_um"){

        mostrarTutorialAluno(
            "<strong>Observe a relação com a unidade.</strong><br>" +
            "A alternativa escolhida representa uma fração maior que 1. Isso acontece quando o numerador é maior que o denominador."
        );

        return;

    }

    if(tipoErro === "erro_referencia_unidade"){

        mostrarTutorialAluno(
            "<strong>Revise a unidade de referência.</strong><br>" +
            "Pense na unidade inteira como 1. A fração deve ser comparada com essa unidade."
        );

        return;

    }

    if(tipoErro === "erro_comparacao"){

        mostrarTutorialAluno(
            "<strong>Revise a comparação entre frações.</strong><br>" +
            "Compare cada fração com 1 e observe qual delas atende melhor à pergunta."
        );

        return;

    }

    if(tipoErro === "erro_posicao_reta"){

        mostrarTutorialAluno(
            "<strong>Revise a posição na reta numérica.</strong><br>" +
            "Toda fração ocupa uma posição na reta. Verifique se ela está antes de 1, em 1 ou depois de 1."
        );

        return;

    }

    mostrarTutorialAluno(
        "<strong>Vamos revisar.</strong><br>" +
        "Compare a fração com a unidade e tente novamente."
    );

}

/**********************************************************************
 * TRILHA 3.1 — FRAÇÕES EQUIVALENTES
 *********************************************************************/

function tutorialInicialEquivalencia(missao){

    mostrarTutorialAluno(
        "<strong>Como pensar em frações equivalentes?</strong><br>" +
        "Frações equivalentes são frações diferentes que representam a mesma quantidade.<br><br>" +
        "Para verificar, observe se o numerador e o denominador foram multiplicados ou divididos pelo mesmo número.<br><br>" +
        "Exemplo:<br>" +
        "<strong>1/2 = 2/4</strong>, porque 1 × 2 = 2 e 2 × 2 = 4."
    );

    definirOrientacaoProfessor(
        "<strong>Orientação ao professor:</strong><br>" +
        "Esta trilha trabalha o reconhecimento de frações equivalentes. " +
        "Observe se o estudante compreende que a quantidade representada pode permanecer a mesma, mesmo quando numerador e denominador mudam proporcionalmente."
    );

}

function tutorialRespostaIncompletaEquivalencia(){

    mostrarTutorialAluno(
        "<strong>Resposta incompleta.</strong><br>" +
        "Escolha uma alternativa antes de clicar em verificar."
    );

}

function tutorialAcertoEquivalencia(missao){

    mostrarTutorialAluno(
        "<strong>Muito bem!</strong><br>" +
        "A fração equivalente correta é <strong>" +
        missao.correta +
        "</strong>.<br><br>" +
        (missao.explicacao || "")
    );

}

function tutorialErroEquivalencia(tipoErro, missao){

    if(tipoErro === "erro_inversao"){

        mostrarTutorialAluno(
            "<strong>Atenção à inversão.</strong><br>" +
            "Trocar numerador e denominador normalmente produz outra fração.<br><br>" +
            "Frações equivalentes mantêm a mesma proporção."
        );

        return;

    }

    if(tipoErro === "erro_numerador"){

        mostrarTutorialAluno(
            "<strong>Revise o numerador.</strong><br>" +
            "Para criar uma fração equivalente, o numerador e o denominador devem ser alterados pelo mesmo fator."
        );

        return;

    }

    if(tipoErro === "erro_denominador"){

        mostrarTutorialAluno(
            "<strong>Revise o denominador.</strong><br>" +
            "Observe se numerador e denominador foram multiplicados ou divididos pelo mesmo número."
        );

        return;

    }

    if(tipoErro === "erro_nao_equivalente"){

        mostrarTutorialAluno(
            "<strong>Essa fração não é equivalente.</strong><br>" +
            "Compare a fração escolhida com <strong>" +
            missao.numerador +
            "/" +
            missao.denominador +
            "</strong>.<br><br>" +
            "Verifique se numerador e denominador foram multiplicados ou divididos pelo mesmo fator."
        );

        return;

    }

    mostrarTutorialAluno(
        "<strong>Vamos revisar.</strong><br>" +
        "Frações equivalentes representam a mesma quantidade, mesmo quando os números são diferentes."
    );

}