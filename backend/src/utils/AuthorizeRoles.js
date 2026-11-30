import AppError from './AppErros.js';

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        
        if(!req.user || !allowedRoles.includes(req.user.papel)){
            return next(new AppError('Acesso negado: permissão insuficiente', 403));
        }

        return next();
    }
}

export { authorizeRoles }