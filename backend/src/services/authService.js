import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import AppError from '../utils/AppErros.js';
import 'dotenv/config';

const prisma = new PrismaClient();


async function login(email, senha) {
    const usuario = await prisma.usuario.findUnique({
        where: {
            email: email,
        },
    });

    if (!usuario) {
        throw new AppError('E-mail ou senha inválidos', 401);
    }

    const senhaValida = await bcrypt.compare(
        senha,
        usuario.senhaHash
    );

    if (!senhaValida) {
        throw new AppError('E-mail ou senha inválidos', 401);
    };

    const token = jwt.sign(
        {
            papel: usuario.papel
        },
        process.env.JWT_SECRET,
        {
            subject: String(usuario.id),
            expiresIn: process.env.JWT_EXPIRES_IN || '2h',
            algorithm: 'HS256'
        }
    );

    return {
        usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            papel: usuario.papel
        },
        token
    };
}

function logout() {

}

export { login, logout }