import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppErros.js';


const prisma = new PrismaClient();

async function listar(userId) {

    try{
        const vendas = await prisma.venda.findMany({
            where: {
                vendedorId: userId
            }
        });

        return vendas;
    }catch(err){
        throw new AppError('Erro ao consultar vendas no banco de dados', 500);
    }
}

function buscaPorId() {

}

export { listar, buscaPorId }