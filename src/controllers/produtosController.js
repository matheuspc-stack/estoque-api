class produtosController {

    static criarProduto(req,res)  {
    }

    static  alterarProduto(req,res)  {
        let id = req.params.id
        let produto = req.body
        res.status(200).json({
        "status" : "alterado",
        "codigo" : 200,
        "mensagem" : `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`
        })
    }
}    
export default produtosController

