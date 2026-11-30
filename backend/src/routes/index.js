import { Router } from "express";
import * as auth from "../controllers/authController.js";
import * as venda from "../controllers/vendaController.js";
import * as verifyToken from "../utils/DecodedToken.js";
import * as acl from "../utils/AuthorizeRoles.js";

const router = Router();

// Auth
router.post('/auth/login', auth.login);
router.post('/auth/logout', auth.logout);


// Vendas
router.get('/vendas', verifyToken.decodedToken, acl.authorizeRoles('admin', 'vendedor'), venda.listar);
router.get('/vendas/:id', verifyToken.decodedToken, acl.authorizeRoles('admin'), venda.buscaPorId);

export default router;