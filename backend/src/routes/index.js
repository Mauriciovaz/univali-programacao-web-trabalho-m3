import { Router } from "express";
import * as auth from "../controllers/authController";
import * as venda from "../controllers/vendaController";

const router = Router();

// Auth
router.post('/auth/login', auth.login);
router.post('/auth/logout', auth.logout);


// Vendas
router.get('/vendas', venda.listar);
router.post('/vendas/:id', venda.buscaPorId);

export default router;