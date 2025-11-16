var pessoa = {
    nome: 'Daniel',
    idade: 44,
    profissao: 'Desenvolvedor',
    andar(){
        console.log(this.nome + ' está andando');
    }
}
//Modulo exportado
module.exports = pessoa;