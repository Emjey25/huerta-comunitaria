import Tarea from '../models/tarea.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export const getTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find()
            .populate('huerta', 'nombre')
            .populate('asignadoA', 'nombre email')
            .populate('cultivo', 'nombre tipo');
        res.status(HTTP_STATUS.OK).json({ ok: true, data: tareas });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const getTareaId = async (req, res) => {
    try {
        const tarea = await Tarea.findById(req.params.id)
            .populate('huerta', 'nombre')
            .populate('asignadoA', 'nombre email')
            .populate('cultivo', 'nombre tipo');
        if (!tarea) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Tarea no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: tarea });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const createTarea = async (req, res) => {
    try {
        const tarea = new Tarea(req.body);
        const tareaGuardada = await tarea.save();
        res.status(HTTP_STATUS.CREATED).json({ ok: true, data: tareaGuardada });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const updateTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!tarea) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Tarea no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: tarea });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const deleteTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndDelete(req.params.id);
        if (!tarea) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Tarea no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, msg: 'Tarea eliminada con éxito' });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};
