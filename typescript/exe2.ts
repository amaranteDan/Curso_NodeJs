//Variavel var pode ser acessada dentro da function como fora. Hoisting ou içada para o inicio da função.

let mensagemForaDoIf = 'mensagem fora do if';

if (true){
    let mensagemDentrodoIf = 'mensagem dentro do if';
    console.log(mensagemDentrodoIf)
}
console.log(mensagemForaDoIf)
console.log(mensagemDentrodoIf)