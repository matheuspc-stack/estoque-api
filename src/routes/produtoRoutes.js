import {Router} from 'express'

const router = Router();

import produtosController from '../controllers/produtosController.js';

router.post('/', produtosController.criarProduto);

router.put('/:id', (req,res) => {
    let id = req.params.id;
    let produto = req.body;

    res.status(200).json({
    "status" : "alterado",
    "codigo" : 200,
    "mensagem" : `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`
    })
})

router.delete('/:id', (req,res) => {
    let id = req.params.id;
    
    res.status(200).json({
    "status" : "deletado",
    "codigo" : 200,
    "mensagem" : `O produto ${id} foi deletado!`
    })
})

router.get('/', (req,res) => {
    res.status(200).json({
    "status" : "sucesso",
    "codigo" : 200,
    "mensagem" : `Lista de produtos`
    })
})

export default router