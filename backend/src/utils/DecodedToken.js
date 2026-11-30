import 'dotenv/config';
import AppError from '../utils/AppErros.js';
import jwt from 'jsonwebtoken';

const decodedToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const [scheme, token] = (authHeader ?? "").trim().split(/\s+/);

        if(scheme !== 'Bearer' || !token){
            throw new AppError('Token ausente ou malformado', 401);
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = decoded;

        return next();
    } catch (err) {
        if (err instanceof AppError) {
            return next(err);
        }
        if (err.name === 'TokenExpiredError') {
            return next(new AppError('O token expirou', 401));
        }
        if (err.name === 'JsonWebTokenError') {
            return next(new AppError('Assinatura inválida ou token malformado', 401));
        }
        return next(new AppError('Erro na verificação do token', 401));
    }
}



export { decodedToken }