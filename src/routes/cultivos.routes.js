import express from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { getCultivos, getCultivoId, createCultivo, updateCultivo, deleteCultivo } from '../controllers/cultivo.controllers.js';

const router = express.Router();

router.route('/')
    .get(getCultivos)
    .post(verificarToken, createCultivo);

router.route('/:id')
    .get(getCultivoId)
    .put(verificarToken, updateCultivo)
    .delete(verificarToken, deleteCultivo);

export default router;
