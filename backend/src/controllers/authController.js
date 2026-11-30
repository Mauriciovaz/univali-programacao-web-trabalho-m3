import * as service from '../services/authService.js'
import AppError from '../utils/AppErros.js';

async function login(req, res, next){
    try {
        const login = await service.login(req.body.email, req.body.senha);
        res.status(200).json(login);
    } catch(err) {
        next(err);
    }
}

function logout(req, res, next){
    try {
        // TODO
    } catch(err) {
        next(err);
    }
}

export {login, logout}