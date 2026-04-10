import express from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { getHuertas, getHuertaId, createHuerta, updateHuerta, deleteHuerta } from '../controllers/huerta.controllers.js';

const router = express.Router();

router.route('/')
    .get(getHuertas)
    .post(verificarToken, createHuerta);

router.route('/:id')
    .get(getHuertaId)
    .put(verificarToken, updateHuerta)
    .delete(verificarToken, deleteHuerta);

export default router;
