class Pessoa{
    constructor(nome, idade){
        this.nome = nome;
        this.nota = this.nota;

    };

    apresentar(){
    console.log(`Aluno: ${this.nome} - Nota: ${this.nota}`);
    }
}

const aluno1 = new Pessoa("Ana" , 17);
const aluno2 = new Pessoa("Kauan" , 17);
console.log(aluno1.apresentar());
console.log(aluno2.apresentar());