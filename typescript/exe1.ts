//Variavel var pode ser acessada dentro da function como fora. Hoisting ou içada para o inicio da função.

var mensagemForadoIf = 'mensagem fora do if';

if (true){
    var mensagemDentrodoIf = 'mensagem dentro do if';
    console.log(mensagemDentrodoIf)
}
console.log(mensagemForadoIf)
console.log(mensagemDentrodoIf)