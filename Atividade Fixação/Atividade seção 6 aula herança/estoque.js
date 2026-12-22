    function ItemEstoque(codigo, nome, quantidadeInicial){
        let _quantidade = quantidadeInicial
        this.nome = nome;
        this.codigo = codigo;
        Object.defineProperty(this,'codigo',{
            enumerable: true, //Permite a visibilidade da propriedade ao percorrer as chave dde um objeto
            writable: false, //O valor não pode ser alterado
            configurable: false, //não permite configurar ou alterar
        });

        Object.defineProperty(this, 'quantidade',{ //cria o objeto this.quantidade
            enumerable: true,
            get: function(){
                return _quantidade //retorna o valor da quantidade (this.quantidade)
            },
            set: function(valor){
                if(typeof(valor) === 'number' && valor >= 0){
                    _quantidade = valor //dado manipulavel desse objeto (this.quantidade)
                }else{
                    console.log("bad value")
                }
            }
        })
    }

    ItemEstoque.prototype.adicionar = function (quantidade){
            if(typeof quantidade !== 'number' || quantidade <= 0){
                console.log("Quantidade ou numero inválido")
                return;
            }
            this.quantidade += quantidade
    }
    ItemEstoque.prototype.retirar = function (quantidade){
        if(this.quantidade >= quantidade){
            this.quantidade -= quantidade
        }else{
            console.log("Quantidade insuficiente no estoque")
        }
    }
    /*Entendendo o relacionamento de _quantidade, quantidadeInicial, e this.quantidade. Usamos _quantidade
      para não mecher com o parametro vindo direto do objeto e não perder o valor, alem disso ele trabalha como "dado" de uso para a manipulação do this.quantidade (criado no property).
    */
    function ItemPerecivel(codigo, nome, QtdInicial, diasPVencer){
        ItemEstoque.call(this, codigo, nome, QtdInicial)
        let _dia = diasPVencer

        Object.defineProperty(this, 'diasPVencer',{
            get: function(){
                return _dia
            }
        })
    }

    ItemPerecivel.prototype = Object.create(ItemEstoque.prototype) //recebendo os prototypes do ItemEstoque
    ItemPerecivel.prototype.constructor = ItemPerecivel //transformando a estrutura construtura itemEstoque
    ItemPerecivel.prototype.retirar = function (qtd){
    let diasPVencer = 1
        if(this.diasPVencer <= 0){ // esse objeto 'diasPvencer', relaciona-se com o objeto criado no propertye da função ItemPerecivel
            console.log("Produto não pode ser retirado")
            return;
        }
        ItemEstoque.prototype.retirar.call(this, qtd); //chama a função "retirar" do prototype de itemEstoque
    }

    const armazem = [
        new ItemEstoque(2, 'bolo', 10),
        new ItemEstoque(3, 'feijão', 15),
        new ItemEstoque(4, 'refrigerante', 5),
        new ItemEstoque(5, 'arroz', 10)
    ]

    const qtdCritica = (armazem.filter(critico => critico.quantidade < 10)) /*Filtra os produtos com quantidade abaixo de 10, note que usamos armazem.filter e apartir dele o parametro virou uma 'copia' dos seus valores.*/
    console.log(qtdCritica)

    const relatorio = armazem.map(item => `[${item.codigo}] ${item.nome} - Qtd: ${item.quantidade}`);
    console.log("Relatório Geral:", relatorio) /*Retorna os itens selecionados pelo armazem.map, precisa acompanhar a ordem. */
    console.log(relatorio)
    /*let p2 = new ItemPerecivel(22323, 'queijo', 6, 15)
    let p1 = new ItemEstoque(10, 'qualquer', 15)
    p2.retirar(5)
    p1.quantidade = 11
    p1.retirar(5)
    console.log(p2.quantidade)*/