/**********************************************************************
 * ARQUIVO: diagnostico.js
 *
 * Diagnóstico geral e diagnóstico por aluno.
 *********************************************************************/

function atualizarDiagnostico(){

    let dados = obterDados();

    let errosGerais = criarObjetoErros();

    let alunos = {};

    dados.historico.forEach(function(item){

        let nomeAluno = item.alunoNome || "Sem nome";

        if(!alunos[nomeAluno]){

            alunos[nomeAluno] = {
                nome: nomeAluno,
                turma: item.turma || "Turma não informada",
                avatar: item.avatar || "👤",
                acertos: 0,
                erros: 0,
                errosPorTipo: criarObjetoErros()
            };

        }

        if(item.tipo === "acerto"){

            alunos[nomeAluno].acertos++;

        }

        if(item.tipo === "erro"){

            alunos[nomeAluno].erros++;

            let tipo = item.tipoErro;

            if(!tipo || tipo === "não_classificado" || tipo === "erro_nao_classificado"){

                tipo = inferirTipoErro(item);

            }

            if(errosGerais[tipo] !== undefined){

                errosGerais[tipo]++;

            }else{

                errosGerais.nao_classificado++;

            }

            if(alunos[nomeAluno].errosPorTipo[tipo] !== undefined){

                alunos[nomeAluno].errosPorTipo[tipo]++;

            }else{

                alunos[nomeAluno].errosPorTipo.nao_classificado++;

            }

        }

    });

    atualizarCampoDiagnostico("diagErroInversao", errosGerais.erro_inversao);
    atualizarCampoDiagnostico("diagErroNumerador", errosGerais.erro_numerador);
    atualizarCampoDiagnostico("diagErroDenominador", errosGerais.erro_denominador);
    atualizarCampoDiagnostico("diagRespostaIncompleta", errosGerais.resposta_incompleta);
    atualizarCampoDiagnostico("diagErroFalta", errosGerais.erro_falta);
    atualizarCampoDiagnostico("diagErroExcesso", errosGerais.erro_excesso);

    interpretarDiagnostico(errosGerais, alunos);

}

function criarObjetoErros(){

    return {
        erro_inversao: 0,
        erro_numerador: 0,
        erro_denominador: 0,
        resposta_incompleta: 0,
        erro_falta: 0,
        erro_excesso: 0,
        erro_unidade: 0,
        nao_classificado: 0
    };

}

function inferirTipoErro(item){

    if(!item.resposta || item.resposta.includes("?")){

        return "resposta_incompleta";

    }

    let correta = extrairFracaoCorreta(item.questao);

    let resposta = extrairFracaoResposta(item.resposta);

    if(!correta || !resposta){

        return "nao_classificado";

    }

    if(
        resposta.numerador === correta.denominador &&
        resposta.denominador === correta.numerador
    ){

        return "erro_inversao";

    }

    if(resposta.numerador < correta.numerador){

        return "erro_falta";

    }

    if(resposta.numerador > correta.numerador){

        return "erro_excesso";

    }

    if(resposta.numerador !== correta.numerador){

        return "erro_numerador";

    }

    if(resposta.denominador !== correta.denominador){

        return "erro_denominador";

    }

    return "nao_classificado";

}

function extrairFracaoCorreta(texto){

    if(!texto){

        return null;

    }

    let padrao1 = texto.match(/Identificar\s+(\d+)\/(\d+)/);

    if(padrao1){

        return {
            numerador: Number(padrao1[1]),
            denominador: Number(padrao1[2])
        };

    }

    let padrao2 = texto.match(/Construir\s+(\d+)\/(\d+)/);

    if(padrao2){

        return {
            numerador: Number(padrao2[1]),
            denominador: Number(padrao2[2])
        };

    }

    return null;

}

function extrairFracaoResposta(texto){

    if(!texto){

        return null;

    }

    let resultado = texto.match(/(\d+)\/(\d+)/);

    if(!resultado){

        return null;

    }

    return {
        numerador: Number(resultado[1]),
        denominador: Number(resultado[2])
    };

}

function atualizarCampoDiagnostico(id, valor){

    let campo = document.getElementById(id);

    if(campo){

        campo.textContent = valor;

    }

}

function interpretarDiagnostico(errosGerais, alunos){

    let painel = document.getElementById("diagnosticoInterpretacao");

    if(!painel){

        return;

    }

    let totalErros = somarErros(errosGerais);

    if(totalErros === 0){

        painel.innerHTML =
            "Ainda não há erros registrados para análise diagnóstica.";

        return;

    }

    let html = "";

    html += "<strong>Resumo diagnóstico geral:</strong><br>";
    html += gerarSugestaoPedagogica(obterErroPredominante(errosGerais));
    html += "<br><br>";

    html += "<strong>Diagnóstico por aluno:</strong><br><br>";

    Object.keys(alunos).forEach(function(nome){

        let aluno = alunos[nome];

        let totalRespostas = aluno.acertos + aluno.erros;

        let percentualAcerto = 0;

        if(totalRespostas > 0){

            percentualAcerto = Math.round(
                (aluno.acertos / totalRespostas) * 100
            );

        }

        let erroPredominante = obterErroPredominante(aluno.errosPorTipo);

        html +=
            "<div style='margin-top:15px; padding:15px; background:white; border-left:5px solid #1565c0; border-radius:8px;'>" +

            "<strong>" + aluno.avatar + " " + aluno.nome + "</strong><br>" +
            "Turma: " + aluno.turma + "<br>" +
            "Acertos: " + aluno.acertos + "<br>" +
            "Erros: " + aluno.erros + "<br>" +
            "Percentual de acerto: " + percentualAcerto + "%<br>" +
            "Erro predominante: " + traduzirTipoErro(erroPredominante) + "<br>" +
            "Ocorrências do erro predominante: " + aluno.errosPorTipo[erroPredominante] + "<br><br>" +

            gerarSugestaoPedagogica(erroPredominante) +

            "</div>";

    });

    painel.innerHTML = html;

}

function somarErros(erros){

    let total = 0;

    Object.keys(erros).forEach(function(tipo){

        total += erros[tipo];

    });

    return total;

}

function obterErroPredominante(erros){

    let maiorTipo = "nao_classificado";

    let maiorValor = -1;

    Object.keys(erros).forEach(function(tipo){

        if(erros[tipo] > maiorValor){

            maiorTipo = tipo;
            maiorValor = erros[tipo];

        }

    });

    return maiorTipo;

}

function traduzirTipoErro(tipo){

    if(tipo === "erro_inversao"){
        return "inversão entre numerador e denominador";
    }

    if(tipo === "erro_numerador"){
        return "erro relacionado ao numerador";
    }

    if(tipo === "erro_denominador"){
        return "erro relacionado ao denominador";
    }

    if(tipo === "resposta_incompleta"){
        return "resposta incompleta";
    }

    if(tipo === "erro_falta"){
        return "faltaram partes na construção";
    }

    if(tipo === "erro_excesso"){
        return "partes pintadas em excesso";
    }

    if(tipo === "erro_unidade"){
        return "dificuldade relacionada à unidade";
    }

    return "não classificado";

}

function gerarSugestaoPedagogica(tipo){

    if(tipo === "erro_inversao"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "Trabalhar a distinção entre as partes pintadas e o total de partes. " +
            "Peça ao estudante que verbalize: 'em cima ficam as partes escolhidas; embaixo fica o total de partes da unidade'."
        );

    }

    if(tipo === "erro_numerador"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "Explorar atividades em que o estudante conte apenas as partes destacadas. " +
            "Use perguntas como: 'quantas partes estão pintadas?' antes de escrever a fração."
        );

    }

    if(tipo === "erro_denominador"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "Retomar a ideia de unidade. Peça ao estudante que conte todas as partes iguais, incluindo as que não estão pintadas."
        );

    }

    if(tipo === "resposta_incompleta"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "Reforçar que a fração possui duas informações: numerador e denominador. Utilize atividades de completar a escrita fracionária."
        );

    }

    if(tipo === "erro_falta"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "O estudante construiu menos partes do que a fração solicitava. Retome o papel do numerador como quantidade de partes consideradas."
        );

    }

    if(tipo === "erro_excesso"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "O estudante construiu mais partes do que a fração solicitava. Oriente a comparar a quantidade pintada com o numerador antes de verificar."
        );

    }

    if(tipo === "erro_unidade"){

        return (
            "<strong>Sugestão pedagógica:</strong><br>" +
            "Retome a ideia de unidade de referência, especialmente em frações maiores que 1."
        );

    }

    return (
        "<strong>Sugestão pedagógica:</strong><br>" +
        "Ainda não há um padrão claro de erro. Continue observando as próximas tentativas."
    );

}

window.addEventListener("load", function(){

    setTimeout(function(){

        atualizarDiagnostico();

    }, 300);

});