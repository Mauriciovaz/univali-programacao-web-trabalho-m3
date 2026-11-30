import * as vendaService from '../services/vendaService.js';

async function listar(req, res, next){
    try {
        const userId = req.user.id
        const vendas = await vendaService.listar(userId);
        
        res.status(200).json(vendas);
    } catch(err) {
        next(err);
    }
}

function buscaPorId(req, res, next){
    try {
        // TODO
    } catch(err) {
        next(err);
    }
}

export {listar, buscaPorId}