import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppErros.js';


const prisma = new PrismaClient();

async function listar(token) {

    const { id } = jwt.decode(token);

    if (!id){
        throw new AppError('Usuário não encontrado', 401);
    }

    const vendas = await prisma.venda.findMany({
        where: {
            vendedorId: id
        }
    });

    return vendas;
}

function buscaPorId() {

}

export { listar, buscaPorId }