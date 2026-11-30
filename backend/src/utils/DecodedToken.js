import 'dotenv/config';
import AppError from '../utils/AppErros.js';
const jwt = require('jsonwebtoken');

const decodedToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded;
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            throw new AppError('O token expirou', 401);
        } else if (err.name === 'JsonWebTokenError') {
            throw new AppError('Assinatura inválida ou token malformado', 401);
        } else {
            throw new AppError('Erro na verificação do token', 401);
        }
    }
}

export { decodedToken }