import express from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { getTareas, getTareaId, createTarea, updateTarea, deleteTarea } from '../controllers/tarea.controllers.js';

const router = express.Router();

router.route('/')
    .get(getTareas)
    .post(verificarToken, createTarea);

router.route('/:id')
    .get(getTareaId)
    .put(verificarToken, updateTarea)
    .delete(verificarToken, deleteTarea);

export default router;
