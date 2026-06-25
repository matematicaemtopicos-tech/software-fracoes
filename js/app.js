/**********************************************************************
 * ARQUIVO: app.js
 *
 * Coordena o sistema.
 *
 * Trilhas integradas:
 * 1.1 Construção de Frações
 * 1.2 Visual → Fração
 * 1.3 Fração → Visual
 * 1.4 Verbal → Fração
 * 1.5 Fração → Verbal
 * 2.1 Fração como Quociente
 * 2.2 Fração como Operador
 * 2.3 Fração como Razão
 * 2.4 Fração como Medida
 * 2.5 Fração como Número
 * 3.1 Frações Equivalentes
 * 3.2 Comparação de Frações
 *********************************************************************/

let modoAtual = "";
let segundos = 0;
let intervalo = null;

let indiceMissaoAtual = 0;
let indiceMissaoVisual = 0;
let indiceMissaoFracaoVisual = 0;
let indiceMissaoVerbal = 0;
let indiceMissaoFracaoVerbal = 0;
let indiceMissaoQuociente = 0;
let indiceMissaoOperador = 0;
let indiceMissaoRazao = 0;
let indiceMissaoMedida = 0;
let indiceMissaoNumero = 0;
let indiceMissaoEquivalencia = 0;
let indiceMissaoComparacao = 0;

let estrelasUltimaMissao = "";
let tipoErroUltimaTentativa = "não_classificado";

const CHAVE_PROGRESSO_TRILHAS =
    "laboratorio_fracoes_progresso_trilhas";

function criarProgressoPadrao(){

    return {
        construcao: 0,
        visual: 0,
        fracaoVisual: 0,
        verbal: 0,
        fracaoVerbal: 0,
        quociente: 0,
        operador: 0,
        razao: 0,
        medida: 0,
        numero: 0,
        equivalencia: 0,
        comparacao: 0,
        ultimaTrilha: null
    };

}

function salvarProgressoTrilhas(){

    let progressoAnterior = carregarProgressoTrilhas();

    let dados = {
        construcao: indiceMissaoAtual,
        visual: indiceMissaoVisual,
        fracaoVisual: indiceMissaoFracaoVisual,
        verbal: indiceMissaoVerbal,
        fracaoVerbal: indiceMissaoFracaoVerbal,
        quociente: indiceMissaoQuociente,
        operador: indiceMissaoOperador,
        razao: indiceMissaoRazao,
        medida: indiceMissaoMedida,
        numero: indiceMissaoNumero,
        equivalencia: indiceMissaoEquivalencia,
        comparacao: indiceMissaoComparacao,
        ultimaTrilha: modoAtual || progressoAnterior.ultimaTrilha || null
    };

    localStorage.setItem(
        CHAVE_PROGRESSO_TRILHAS,
        JSON.stringify(dados)
    );

}

function carregarProgressoTrilhas(){

    let dados = localStorage.getItem(CHAVE_PROGRESSO_TRILHAS);

    if(!dados){
        return criarProgressoPadrao();
    }

    try{

        let convertido = JSON.parse(dados);

        return {
            construcao: Number(convertido.construcao) || 0,
            visual: Number(convertido.visual) || 0,
            fracaoVisual: Number(convertido.fracaoVisual) || 0,
            verbal: Number(convertido.verbal) || 0,
            fracaoVerbal: Number(convertido.fracaoVerbal) || 0,
            quociente: Number(convertido.quociente) || 0,
            operador: Number(convertido.operador) || 0,
            razao: Number(convertido.razao) || 0,
            medida: Number(convertido.medida) || 0,
            numero: Number(convertido.numero) || 0,
            equivalencia: Number(convertido.equivalencia) || 0,
            comparacao: Number(convertido.comparacao) || 0,
            ultimaTrilha: convertido.ultimaTrilha || null
        };

    }catch(erro){

        localStorage.removeItem(CHAVE_PROGRESSO_TRILHAS);
        return criarProgressoPadrao();

    }

}

function restaurarProgressoTrilhas(){

    let dados = carregarProgressoTrilhas();

    indiceMissaoAtual = Number(dados.construcao) || 0;
    indiceMissaoVisual = Number(dados.visual) || 0;
    indiceMissaoFracaoVisual = Number(dados.fracaoVisual) || 0;
    indiceMissaoVerbal = Number(dados.verbal) || 0;
    indiceMissaoFracaoVerbal = Number(dados.fracaoVerbal) || 0;
    indiceMissaoQuociente = Number(dados.quociente) || 0;
    indiceMissaoOperador = Number(dados.operador) || 0;
    indiceMissaoRazao = Number(dados.razao) || 0;
    indiceMissaoMedida = Number(dados.medida) || 0;
    indiceMissaoNumero = Number(dados.numero) || 0;
    indiceMissaoEquivalencia = Number(dados.equivalencia) || 0;
    indiceMissaoComparacao = Number(dados.comparacao) || 0;

}

function limparProgressoTrilhas(){

    indiceMissaoAtual = 0;
    indiceMissaoVisual = 0;
    indiceMissaoFracaoVisual = 0;
    indiceMissaoVerbal = 0;
    indiceMissaoFracaoVerbal = 0;
    indiceMissaoQuociente = 0;
    indiceMissaoOperador = 0;
    indiceMissaoRazao = 0;
    indiceMissaoMedida = 0;
    indiceMissaoNumero = 0;
    indiceMissaoEquivalencia = 0;
    indiceMissaoComparacao = 0;

    modoAtual = "";

    localStorage.setItem(
        CHAVE_PROGRESSO_TRILHAS,
        JSON.stringify(criarProgressoPadrao())
    );

}

function abrirMundo(mundo){

    modoAtual = mundo;
    estrelasUltimaMissao = "";
    tipoErroUltimaTentativa = "não_classificado";

    salvarProgressoTrilhas();

    if(mundo === "construcao"){
        atualizarTituloTrilha("Trilha 1.1 — Construção de Frações");
        iniciarMundoConstrucao();
        return;
    }

    if(mundo === "visual-fracao"){
        atualizarTituloTrilha("Trilha 1.2 — Visual → Fração");
        iniciarMundoVisualParaFracao();
        return;
    }

    if(mundo === "fracao-visual"){
        atualizarTituloTrilha("Trilha 1.3 — Fração → Visual");
        iniciarMundoFracaoParaVisual();
        return;
    }

    if(mundo === "verbal-fracao"){
        atualizarTituloTrilha("Trilha 1.4 — Verbal → Fração");
        iniciarMundoVerbalParaFracao();
        return;
    }

    if(mundo === "fracao-verbal"){
        atualizarTituloTrilha("Trilha 1.5 — Fração → Verbal");
        iniciarMundoFracaoParaVerbal();
        return;
    }

    if(mundo === "quociente"){
        atualizarTituloTrilha("Trilha 2.1 — Fração como Quociente");
        iniciarMundoQuociente();
        return;
    }

    if(mundo === "operador"){
        atualizarTituloTrilha("Trilha 2.2 — Fração como Operador");
        iniciarMundoOperador();
        return;
    }

    if(mundo === "razao"){
        atualizarTituloTrilha("Trilha 2.3 — Fração como Razão");
        iniciarMundoRazao();
        return;
    }

    if(mundo === "medida"){
        atualizarTituloTrilha("Trilha 2.4 — Fração como Medida");
        iniciarMundoMedida();
        return;
    }

    if(mundo === "numero"){
        atualizarTituloTrilha("Trilha 2.5 — Fração como Número");
        iniciarMundoNumero();
        return;
    }

    if(mundo === "equivalencia"){
        atualizarTituloTrilha("Trilha 3.1 — Frações Equivalentes");
        iniciarMundoEquivalencia();
        return;
    }

    if(mundo === "comparacao"){
        atualizarTituloTrilha("Trilha 3.2 — Comparação de Frações");
        iniciarMundoComparacao();
        return;
    }

}

function iniciarCronometro(){

    pararCronometro();
    segundos = 0;
    atualizarCronometro();

    intervalo = setInterval(function(){
        segundos++;
        atualizarCronometro();
    }, 1000);

}

function pararCronometro(){
    clearInterval(intervalo);
}

function atualizarCronometro(){

    let minutos = Math.floor(segundos / 60);
    let resto = segundos % 60;

    let texto =
        String(minutos).padStart(2, "0") +
        ":" +
        String(resto).padStart(2, "0");

    let campo = document.getElementById("cronometro");

    if(campo){
        campo.textContent = texto;
    }

}

function obterTempoFormatado(){

    let minutos = Math.floor(segundos / 60);
    let resto = segundos % 60;

    return (
        String(minutos).padStart(2, "0") +
        ":" +
        String(resto).padStart(2, "0")
    );

}

function obterTempoEmSegundos(){
    return segundos;
}

/**********************************************************************
 * 1.1 CONSTRUÇÃO
 *********************************************************************/

function obterIndiceMissaoAtual(){
    return indiceMissaoAtual;
}

function obterNumeroMissaoAtual(){
    return indiceMissaoAtual + 1;
}

function avancarMissao(){

    let total = obterTotalMissoesConstrucao();

    if(indiceMissaoAtual < total - 1){
        indiceMissaoAtual++;
        salvarProgressoTrilhas();
        iniciarMundoConstrucao();
    }else{
        finalizarTrilhaConstrucao();
    }

}

/**********************************************************************
 * 1.2 VISUAL → FRAÇÃO
 *********************************************************************/

function obterIndiceMissaoVisualAtual(){
    return indiceMissaoVisual;
}

function obterNumeroMissaoVisualAtual(){
    return indiceMissaoVisual + 1;
}

function avancarMissaoVisual(){

    let total = obterTotalMissoesVisualFracao();

    if(indiceMissaoVisual < total - 1){
        indiceMissaoVisual++;
        salvarProgressoTrilhas();
        iniciarMundoVisualParaFracao();
    }else{
        finalizarTrilhaVisualParaFracao();
    }

}

/**********************************************************************
 * 1.3 FRAÇÃO → VISUAL
 *********************************************************************/

function obterIndiceMissaoFracaoVisualAtual(){
    return indiceMissaoFracaoVisual;
}

function obterNumeroMissaoFracaoVisualAtual(){
    return indiceMissaoFracaoVisual + 1;
}

function avancarMissaoFracaoVisual(){

    let total = obterTotalMissoesFracaoVisual();

    if(indiceMissaoFracaoVisual < total - 1){
        indiceMissaoFracaoVisual++;
        salvarProgressoTrilhas();
        iniciarMundoFracaoParaVisual();
    }else{
        finalizarTrilhaFracaoParaVisual();
    }

}

/**********************************************************************
 * 1.4 VERBAL → FRAÇÃO
 *********************************************************************/

function obterIndiceMissaoVerbalAtual(){
    return indiceMissaoVerbal;
}

function obterNumeroMissaoVerbalAtual(){
    return indiceMissaoVerbal + 1;
}

function avancarMissaoVerbal(){

    let total = obterTotalMissoesVerbalFracao();

    if(indiceMissaoVerbal < total - 1){
        indiceMissaoVerbal++;
        salvarProgressoTrilhas();
        iniciarMundoVerbalParaFracao();
    }else{
        finalizarTrilhaVerbalParaFracao();
    }

}

/**********************************************************************
 * 1.5 FRAÇÃO → VERBAL
 *********************************************************************/

function obterIndiceMissaoFracaoVerbalAtual(){
    return indiceMissaoFracaoVerbal;
}

function obterNumeroMissaoFracaoVerbalAtual(){
    return indiceMissaoFracaoVerbal + 1;
}

function avancarMissaoFracaoVerbal(){

    let total = obterTotalMissoesFracaoVerbal();

    if(indiceMissaoFracaoVerbal < total - 1){
        indiceMissaoFracaoVerbal++;
        salvarProgressoTrilhas();
        iniciarMundoFracaoParaVerbal();
    }else{
        finalizarTrilhaFracaoParaVerbal();
    }

}

/**********************************************************************
 * 2.1 QUOCIENTE
 *********************************************************************/

function obterIndiceMissaoQuocienteAtual(){
    return indiceMissaoQuociente;
}

function obterNumeroMissaoQuocienteAtual(){
    return indiceMissaoQuociente + 1;
}

function avancarMissaoQuociente(){

    let total = obterTotalMissoesQuociente();

    if(indiceMissaoQuociente < total - 1){
        indiceMissaoQuociente++;
        salvarProgressoTrilhas();
        iniciarMundoQuociente();
    }else{
        finalizarTrilhaQuociente();
    }

}

/**********************************************************************
 * 2.2 OPERADOR
 *********************************************************************/

function obterIndiceMissaoOperadorAtual(){
    return indiceMissaoOperador;
}

function obterNumeroMissaoOperadorAtual(){
    return indiceMissaoOperador + 1;
}

function avancarMissaoOperador(){

    let total = obterTotalMissoesOperador();

    if(indiceMissaoOperador < total - 1){
        indiceMissaoOperador++;
        salvarProgressoTrilhas();
        iniciarMundoOperador();
    }else{
        finalizarTrilhaOperador();
    }

}

/**********************************************************************
 * 2.3 RAZÃO
 *********************************************************************/

function obterIndiceMissaoRazaoAtual(){
    return indiceMissaoRazao;
}

function obterNumeroMissaoRazaoAtual(){
    return indiceMissaoRazao + 1;
}

function avancarMissaoRazao(){

    let total = obterTotalMissoesRazao();

    if(indiceMissaoRazao < total - 1){
        indiceMissaoRazao++;
        salvarProgressoTrilhas();
        iniciarMundoRazao();
    }else{
        finalizarTrilhaRazao();
    }

}

/**********************************************************************
 * 2.4 MEDIDA
 *********************************************************************/

function obterIndiceMissaoMedidaAtual(){
    return indiceMissaoMedida;
}

function obterNumeroMissaoMedidaAtual(){
    return indiceMissaoMedida + 1;
}

function avancarMissaoMedida(){

    let total = obterTotalMissoesMedida();

    if(indiceMissaoMedida < total - 1){
        indiceMissaoMedida++;
        salvarProgressoTrilhas();
        iniciarMundoMedida();
    }else{
        finalizarTrilhaMedida();
    }

}

/**********************************************************************
 * 2.5 NÚMERO
 *********************************************************************/

function obterIndiceMissaoNumeroAtual(){
    return indiceMissaoNumero;
}

function obterNumeroMissaoNumeroAtual(){
    return indiceMissaoNumero + 1;
}

function avancarMissaoNumero(){

    let total = obterTotalMissoesNumero();

    if(indiceMissaoNumero < total - 1){
        indiceMissaoNumero++;
        salvarProgressoTrilhas();
        iniciarMundoNumero();
    }else{
        finalizarTrilhaNumero();
    }

}

/**********************************************************************
 * 3.1 EQUIVALÊNCIA
 *********************************************************************/

function obterIndiceMissaoEquivalenciaAtual(){
    return indiceMissaoEquivalencia;
}

function obterNumeroMissaoEquivalenciaAtual(){
    return indiceMissaoEquivalencia + 1;
}

function avancarMissaoEquivalencia(){

    let total = obterTotalMissoesEquivalencia();

    if(indiceMissaoEquivalencia < total - 1){
        indiceMissaoEquivalencia++;
        salvarProgressoTrilhas();
        iniciarMundoEquivalencia();
    }else{
        finalizarTrilhaEquivalencia();
    }

}

/**********************************************************************
 * 3.2 COMPARAÇÃO
 *********************************************************************/

function obterIndiceMissaoComparacaoAtual(){
    return indiceMissaoComparacao;
}

function obterNumeroMissaoComparacaoAtual(){
    return indiceMissaoComparacao + 1;
}

function avancarMissaoComparacao(){

    let total = obterTotalMissoesComparacao();

    if(indiceMissaoComparacao < total - 1){
        indiceMissaoComparacao++;
        salvarProgressoTrilhas();
        iniciarMundoComparacao();
    }else{
        finalizarTrilhaComparacao();
    }

}

/**********************************************************************
 * ESTRELAS E ERROS
 *********************************************************************/

function calcularEstrelas(){

    let tentativas = obterTentativas();

    if(tentativas === 1){
        return "⭐⭐⭐";
    }

    if(tentativas <= 3){
        return "⭐⭐";
    }

    return "⭐";

}

function definirEstrelasUltimaMissao(estrelas){

    estrelasUltimaMissao = estrelas;

    let campo = document.getElementById("estrelasMissao");

    if(campo){
        campo.textContent = "Estrelas: " + estrelas;
    }

}

function obterEstrelasUltimaMissao(){
    return estrelasUltimaMissao;
}

function definirTipoErroUltimaTentativa(tipoErro){
    tipoErroUltimaTentativa = tipoErro;
}

function obterTipoErroUltimaTentativa(){
    return tipoErroUltimaTentativa;
}

/**********************************************************************
 * PAINEL DE PROGRESSO
 *********************************************************************/

function atualizarTituloTrilha(texto){

    let titulo = document.getElementById("tituloTrilha");

    if(titulo){
        titulo.textContent = texto;
    }

}

function atualizarPainelGenerico(indice, total){

    let texto = document.getElementById("textoProgresso");
    let barra = document.getElementById("progresso-preenchido");
    let estrelas = document.getElementById("estrelasMissao");

    if(!texto || !barra || !estrelas){
        return;
    }

    texto.textContent = "Missão " + (indice + 1) + " de " + total;
    barra.style.width = ((indice / total) * 100) + "%";

    if(estrelasUltimaMissao === ""){
        estrelas.textContent = "Estrelas: ainda não avaliadas";
    }else{
        estrelas.textContent = "Estrelas: " + estrelasUltimaMissao;
    }

}

function atualizarPainelGenericoAposAcerto(indice, total){

    let barra = document.getElementById("progresso-preenchido");

    if(barra){
        barra.style.width = (((indice + 1) / total) * 100) + "%";
    }

}

function atualizarPainelProgresso(){
    atualizarPainelGenerico(indiceMissaoAtual, obterTotalMissoesConstrucao());
}

function atualizarPainelProgressoAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoAtual, obterTotalMissoesConstrucao());
}

function atualizarPainelProgressoVisual(){
    atualizarPainelGenerico(indiceMissaoVisual, obterTotalMissoesVisualFracao());
}

function atualizarPainelProgressoVisualAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoVisual, obterTotalMissoesVisualFracao());
}

function atualizarPainelProgressoFracaoVisual(){
    atualizarPainelGenerico(indiceMissaoFracaoVisual, obterTotalMissoesFracaoVisual());
}

function atualizarPainelProgressoFracaoVisualAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoFracaoVisual, obterTotalMissoesFracaoVisual());
}

function atualizarPainelProgressoVerbal(){
    atualizarPainelGenerico(indiceMissaoVerbal, obterTotalMissoesVerbalFracao());
}

function atualizarPainelProgressoVerbalAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoVerbal, obterTotalMissoesVerbalFracao());
}

function atualizarPainelProgressoFracaoVerbal(){
    atualizarPainelGenerico(indiceMissaoFracaoVerbal, obterTotalMissoesFracaoVerbal());
}

function atualizarPainelProgressoFracaoVerbalAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoFracaoVerbal, obterTotalMissoesFracaoVerbal());
}

function atualizarPainelProgressoQuociente(){
    atualizarPainelGenerico(indiceMissaoQuociente, obterTotalMissoesQuociente());
}

function atualizarPainelProgressoQuocienteAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoQuociente, obterTotalMissoesQuociente());
}

function atualizarPainelProgressoOperador(){
    atualizarPainelGenerico(indiceMissaoOperador, obterTotalMissoesOperador());
}

function atualizarPainelProgressoOperadorAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoOperador, obterTotalMissoesOperador());
}

function atualizarPainelProgressoRazao(){
    atualizarPainelGenerico(indiceMissaoRazao, obterTotalMissoesRazao());
}

function atualizarPainelProgressoRazaoAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoRazao, obterTotalMissoesRazao());
}

function atualizarPainelProgressoMedida(){
    atualizarPainelGenerico(indiceMissaoMedida, obterTotalMissoesMedida());
}

function atualizarPainelProgressoMedidaAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoMedida, obterTotalMissoesMedida());
}

function atualizarPainelProgressoNumero(){
    atualizarPainelGenerico(indiceMissaoNumero, obterTotalMissoesNumero());
}

function atualizarPainelProgressoNumeroAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoNumero, obterTotalMissoesNumero());
}

function atualizarPainelProgressoEquivalencia(){
    atualizarPainelGenerico(indiceMissaoEquivalencia, obterTotalMissoesEquivalencia());
}

function atualizarPainelProgressoEquivalenciaAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoEquivalencia, obterTotalMissoesEquivalencia());
}

function atualizarPainelProgressoComparacao(){
    atualizarPainelGenerico(indiceMissaoComparacao, obterTotalMissoesComparacao());
}

function atualizarPainelProgressoComparacaoAposAcerto(){
    atualizarPainelGenericoAposAcerto(indiceMissaoComparacao, obterTotalMissoesComparacao());
}

/**********************************************************************
 * HISTÓRICO
 *********************************************************************/

function obterNomeTrilhaAtual(){

    if(modoAtual === "visual-fracao"){
        return "Visual → Fração";
    }

    if(modoAtual === "fracao-visual"){
        return "Fração → Visual";
    }

    if(modoAtual === "verbal-fracao"){
        return "Verbal → Fração";
    }

    if(modoAtual === "fracao-verbal"){
        return "Fração → Verbal";
    }

    if(modoAtual === "quociente"){
        return "Fração como Quociente";
    }

    if(modoAtual === "operador"){
        return "Fração como Operador";
    }

    if(modoAtual === "razao"){
        return "Fração como Razão";
    }

    if(modoAtual === "medida"){
        return "Fração como Medida";
    }

    if(modoAtual === "numero"){
        return "Fração como Número";
    }

    if(modoAtual === "equivalencia"){
        return "Frações Equivalentes";
    }

    if(modoAtual === "comparacao"){
        return "Comparação de Frações";
    }

    return "Construção de Frações";

}

function obterTrilhaIdAtual(){

    if(modoAtual === "visual-fracao"){
        return "1.2";
    }

    if(modoAtual === "fracao-visual"){
        return "1.3";
    }

    if(modoAtual === "verbal-fracao"){
        return "1.4";
    }

    if(modoAtual === "fracao-verbal"){
        return "1.5";
    }

    if(modoAtual === "quociente"){
        return "2.1";
    }

    if(modoAtual === "operador"){
        return "2.2";
    }

    if(modoAtual === "razao"){
        return "2.3";
    }

    if(modoAtual === "medida"){
        return "2.4";
    }

    if(modoAtual === "numero"){
        return "2.5";
    }

    if(modoAtual === "equivalencia"){
        return "3.1";
    }

    if(modoAtual === "comparacao"){
        return "3.2";
    }

    return "1.1";

}

function obterNumeroMissaoParaHistorico(){

    if(modoAtual === "visual-fracao"){
        return obterNumeroMissaoVisualAtual();
    }

    if(modoAtual === "fracao-visual"){
        return obterNumeroMissaoFracaoVisualAtual();
    }

    if(modoAtual === "verbal-fracao"){
        return obterNumeroMissaoVerbalAtual();
    }

    if(modoAtual === "fracao-verbal"){
        return obterNumeroMissaoFracaoVerbalAtual();
    }

    if(modoAtual === "quociente"){
        return obterNumeroMissaoQuocienteAtual();
    }

    if(modoAtual === "operador"){
        return obterNumeroMissaoOperadorAtual();
    }

    if(modoAtual === "razao"){
        return obterNumeroMissaoRazaoAtual();
    }

    if(modoAtual === "medida"){
        return obterNumeroMissaoMedidaAtual();
    }

    if(modoAtual === "numero"){
        return obterNumeroMissaoNumeroAtual();
    }

    if(modoAtual === "equivalencia"){
        return obterNumeroMissaoEquivalenciaAtual();
    }

    if(modoAtual === "comparacao"){
        return obterNumeroMissaoComparacaoAtual();
    }

    return obterNumeroMissaoAtual();

}

function obterTotalMissoesParaHistorico(){

    if(modoAtual === "visual-fracao"){
        return obterTotalMissoesVisualFracao();
    }

    if(modoAtual === "fracao-visual"){
        return obterTotalMissoesFracaoVisual();
    }

    if(modoAtual === "verbal-fracao"){
        return obterTotalMissoesVerbalFracao();
    }

    if(modoAtual === "fracao-verbal"){
        return obterTotalMissoesFracaoVerbal();
    }

    if(modoAtual === "quociente"){
        return obterTotalMissoesQuociente();
    }

    if(modoAtual === "operador"){
        return obterTotalMissoesOperador();
    }

    if(modoAtual === "razao"){
        return obterTotalMissoesRazao();
    }

    if(modoAtual === "medida"){
        return obterTotalMissoesMedida();
    }

    if(modoAtual === "numero"){
        return obterTotalMissoesNumero();
    }

    if(modoAtual === "equivalencia"){
        return obterTotalMissoesEquivalencia();
    }

    if(modoAtual === "comparacao"){
        return obterTotalMissoesComparacao();
    }

    return obterTotalMissoesConstrucao();

}

/**********************************************************************
 * FINALIZAÇÕES
 *********************************************************************/

function finalizarTrilhaConstrucao(){
    finalizarTrilhaGenerica(
        "🎉 Trilha concluída!",
        "Você completou a Trilha 1.1 — Construção de Frações.",
        "Essa trilha trabalhou a construção de frações a partir da unidade."
    );
}

function finalizarTrilhaVisualParaFracao(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Visual concluída!",
        "Você completou a Trilha 1.2 — Visual → Fração.",
        "Essa trilha trabalhou a conversão da imagem para a escrita fracionária."
    );
}

function finalizarTrilhaFracaoParaVisual(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Fração → Visual concluída!",
        "Você completou a Trilha 1.3 — Fração → Visual.",
        "Essa trilha trabalhou a construção de imagens a partir da fração."
    );
}

function finalizarTrilhaVerbalParaFracao(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Verbal concluída!",
        "Você completou a Trilha 1.4 — Verbal → Fração.",
        "Essa trilha trabalhou a conversão da linguagem natural para a escrita fracionária."
    );
}

function finalizarTrilhaFracaoParaVerbal(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Fração → Verbal concluída!",
        "Você completou a Trilha 1.5 — Fração → Verbal.",
        "Essa trilha trabalhou a conversão da escrita fracionária para a linguagem natural."
    );
}

function finalizarTrilhaQuociente(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Quociente concluída!",
        "Você completou a Trilha 2.1 — Fração como Quociente.",
        "Essa trilha trabalhou a interpretação da fração como resultado de uma divisão."
    );
}

function finalizarTrilhaOperador(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Operador concluída!",
        "Você completou a Trilha 2.2 — Fração como Operador.",
        "Essa trilha trabalhou a fração atuando sobre uma quantidade."
    );
}

function finalizarTrilhaRazao(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Razão concluída!",
        "Você completou a Trilha 2.3 — Fração como Razão.",
        "Essa trilha trabalhou a fração como comparação entre duas quantidades."
    );
}

function finalizarTrilhaMedida(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Medida concluída!",
        "Você completou a Trilha 2.4 — Fração como Medida.",
        "Essa trilha trabalhou a fração como localização e medida na reta numérica."
    );
}

function finalizarTrilhaNumero(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Número concluída!",
        "Você completou a Trilha 2.5 — Fração como Número.",
        "Essa trilha trabalhou a fração como número racional que pode ser comparado com a unidade."
    );
}

function finalizarTrilhaEquivalencia(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Equivalência concluída!",
        "Você completou a Trilha 3.1 — Frações Equivalentes.",
        "Essa trilha trabalhou o reconhecimento de frações diferentes que representam o mesmo número."
    );
}

function finalizarTrilhaComparacao(){
    finalizarTrilhaGenerica(
        "🎉 Trilha Comparação concluída!",
        "Você completou a Trilha 3.2 — Comparação de Frações.",
        "Essa trilha trabalhou a comparação entre frações usando diferentes estratégias."
    );
}

function finalizarTrilhaGenerica(titulo, texto1, texto2){

    pararCronometro();

    document.getElementById("area-jogo").innerHTML =
        "<div class='mensagem-inicial'>" +
        "<h2>" + titulo + "</h2>" +
        "<p>" + texto1 + "</p>" +
        "<p>" + texto2 + "</p>" +
        "</div>";

    let texto = document.getElementById("textoProgresso");
    let barra = document.getElementById("progresso-preenchido");
    let estrelas = document.getElementById("estrelasMissao");

    if(texto){
        texto.textContent = "Trilha concluída.";
    }

    if(barra){
        barra.style.width = "100%";
    }

    if(estrelas){
        estrelas.textContent = "Parabéns pela conclusão da trilha!";
    }

    mostrarTutorialAluno(
        "<strong>Parabéns!</strong><br>" +
        texto1 + " " + texto2
    );

}

function reiniciarSistema(){

    pararCronometro();

    limparDados();
    iniciarPontuacao();

    segundos = 0;
    atualizarCronometro();

    limparProgressoTrilhas();

    estrelasUltimaMissao = "";
    tipoErroUltimaTentativa = "não_classificado";

    atualizarTituloTrilha("Trilha 1 — Representações de Frações");
    atualizarPainelProgresso();

    document.getElementById("area-jogo").innerHTML =
        "<div class='mensagem-inicial'>" +
        "<h2>Sistema reiniciado</h2>" +
        "<p>Escolha uma atividade no menu.</p>" +
        "</div>";

    mostrarTutorialAluno(
        "As explicações aparecerão aqui quando forem necessárias."
    );

    let painelProfessor =
        document.getElementById("tutorial-professor");

    if(painelProfessor){
        painelProfessor.style.display = "none";
        painelProfessor.innerHTML = "A orientação pedagógica aparecerá aqui.";
    }

}

window.addEventListener("load", function(){

    restaurarProgressoTrilhas();

    atualizarPainelDesempenho();
    atualizarHistorico();
    atualizarResumoConfiguracao();
    atualizarPainelProgresso();

});