function Produto(nome, preco, estoqueee, cod){
    this.nome = nome;
    this.preco = preco
    this.cod = cod
    let _estoque = estoqueee
    const codigo = (num) =>{
        if (num === 1){
            this.cod = 1
            return 1
        }
        this.cod = 0
    }

    Object.defineProperty(this, 'estoquee', {
        enumerable: true, //mostra a chave em um indice
        configurable: false, //ninguem alltera a chave pu apagar
        get: function(){
            return _estoque
        },
        set: function(valor){
            if(typeof valor === 'number' && valor >= 0){
                _estoque = valor
                
            }else{
                console.log("bad value")
            }
            
        }

    });
    Object.defineProperties(this,{
        nome:{
            enumerable: true,
            value: nome,
            writable: false,
            configurable: false
        },
        preco:{
            enumerable: true,
            value: preco,
            writable: false,
            configurable: true,
            get: function(){
                return this.preco
            },
            set: function(novoPreco){
                if(typeof novoPreco !== 'number' || novoPreco <=0){
                    console.log("verifique e tente novamente")
                }else{
                    this.preco = novoPreco
                }
            }

        }
    })
}

Produto.prototype.alterarPreco = function (novoPreco){
    this.preco = novoPreco
}



const p1 = new Produto("caixa", 10, 10)

p1.estoquee = 25
p1.alterarPreco(20)
console.log(p1.preco)