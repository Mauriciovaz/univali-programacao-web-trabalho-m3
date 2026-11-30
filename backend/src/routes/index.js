import { Router } from "express";
import * as auth from "../controllers/authController.js";
import * as venda from "../controllers/vendaController.js";
import * as verifyToken from "../utils/DecodedToken.js";

const router = Router();

// Auth
router.post('/auth/login', auth.login);
router.post('/auth/logout', auth.logout);


// Vendas
router.get('/vendas', verifyToken.decodedToken, venda.listar);
router.post('/vendas/:id', venda.buscaPorId);

export default router;