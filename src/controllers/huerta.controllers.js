import Huerta from '../models/huerta.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export const getHuertas = async (req, res) => {
    try {
        const huertas = await Huerta.find().populate('Encargado', 'nombre email').populate('voluntarios', 'nombre');
        res.status(HTTP_STATUS.OK).json({ ok: true, data: huertas });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const getHuertaId = async (req, res) => {
    try {
        const huerta = await Huerta.findById(req.params.id).populate('Encargado', 'nombre email');
        if (!huerta) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Huerta no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: huerta });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const createHuerta = async (req, res) => {
    try {
        const huerta = new Huerta({
            ...req.body,
            Encargado: req.usuario._id // Se asigna automáticamente el encargado con el user q hace req
        });
        const huertaGuardada = await huerta.save();
        res.status(HTTP_STATUS.CREATED).json({ ok: true, data: huertaGuardada });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const updateHuerta = async (req, res) => {
    try {
        const huerta = await Huerta.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!huerta) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Huerta no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: huerta });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const deleteHuerta = async (req, res) => {
    try {
        const huerta = await Huerta.findByIdAndDelete(req.params.id);
        if (!huerta) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Huerta no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, msg: 'Huerta eliminada con éxito' });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};
