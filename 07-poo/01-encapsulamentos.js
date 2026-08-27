class contaBancaria{
    #saldo = 0;

    depositar(valor){
        if(valor > 0)this.#saldo += valor; 
    }

consultarSaldo(){
    return this.#saldo
    }
}

const conta = new contaBancaria();
conta.depositar(100);
console.log(conta.consultarSaldo());
conta.depositar(400);
console.log(conta.consultarSaldo());