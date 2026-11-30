import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppErros.js';


const prisma = new PrismaClient();

async function listar(userId, userRole) {
    try{
        const sales = await prisma.venda.findMany({
            where: (userRole === 'admin' ? {} : {vendedorId: userId}),
            include: (userRole === 'admin' ? {vendedor: {select: {nome: true}}} : undefined)
        });

        return sales;
    }catch(err){
        if (err instanceof AppError) {
            throw err;
        }
        throw new AppError('Erro ao consultar vendas no banco de dados', 500);
    }
}

async function buscaPorId(saleId) {
    try{
        const sales = await prisma.venda.findMany({
            where: {id: saleId},
            include: {vendedor: {select: {nome: true, email: true}}}
        });

        if(sales.length < 1){
            throw new AppError('Venda inexistente', 404);
        }

        return sales;
    }catch(err){
        if (err instanceof AppError) {
            throw err;
        }
        throw new AppError('Erro ao consultar vendas no banco de dados', 500);
    }
}

export { listar, buscaPorId }