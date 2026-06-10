//Referência parra o campo jde tela display
const tela = document.getElementById("tela")

function adicionarValor(valor){
    tela.value += valor
}
function limparTela(){
    tela.value = ""
}
function deLete(){
    tela.value = tela.value.slice(0, -1)
}
function  calcularResultado(){
    try{
        tela.value = eval(tela.value)
}
catch(erro){
    tela.value = "Errou 🤬😡"
}
}
//Eventos

//perimite executar um código quando algo acontece 

//Nesse caso o teclado
document.addEventListener("keydown", function
    (evento){
    const tecla = evento.key//evento guarda a tecla que foi precionada
    if("0123456789/*-+.".includes(tecla)){
            adicionarValor(tecla)
    }
    if(tecla === "Enter"|| tecla === "="){
        calcularResultado(tecla)
    }
    if(tecla === "Backspace"){
        deLete()
    }
    if(tecla === "Escape"){
        limparTela()
    }
})
