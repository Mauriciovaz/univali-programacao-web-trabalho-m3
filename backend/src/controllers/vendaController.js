import * as vendaService from '../services/vendaService.js';
import AppError from '../utils/AppErros.js';

async function listar(req, res, next){
    try {
        const [ userId, userRole ] = [ req.user.id, req.user.papel ];

        const vendas = await vendaService.listar(userId, userRole);
        
        res.status(200).json(vendas);
    } catch(err) {
        next(err);
    }
}

async function buscaPorId(req, res, next){
    try {
        const saleId = Number(req.params.id);
        if (Number.isNaN(saleId)) {
            return next(new AppError('ID inválido', 400));
        }
        const vendas = await vendaService.buscaPorId(saleId);
        
        res.status(200).json(vendas);
    } catch(err) {
        next(err);
    }
}

export {listar, buscaPorId}