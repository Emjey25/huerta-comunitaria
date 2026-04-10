import express from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { getDonaciones, getDonacionId, createDonacion, updateDonacion, deleteDonacion } from '../controllers/donaciones.controllers.js';

const router = express.Router();

router.route('/')
    .get(getDonaciones)
    .post(verificarToken, createDonacion);

router.route('/:id')
    .get(getDonacionId)
    .put(verificarToken, updateDonacion)
    .delete(verificarToken, deleteDonacion);

export default router;
