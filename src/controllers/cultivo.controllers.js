import Cultivo from '../models/cultivos.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export const getCultivos = async (req, res) => {
    try {
        const cultivos = await Cultivo.find().populate('huerta', 'nombre');
        res.status(HTTP_STATUS.OK).json({ ok: true, data: cultivos });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const getCultivoId = async (req, res) => {
    try {
        const cultivo = await Cultivo.findById(req.params.id).populate('huerta', 'nombre');
        if (!cultivo) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Cultivo no encontrado' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: cultivo });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const createCultivo = async (req, res) => {
    try {
        const cultivo = new Cultivo(req.body);
        const cultivoGuardado = await cultivo.save();
        res.status(HTTP_STATUS.CREATED).json({ ok: true, data: cultivoGuardado });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const updateCultivo = async (req, res) => {
    try {
        const cultivo = await Cultivo.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!cultivo) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Cultivo no encontrado' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: cultivo });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const deleteCultivo = async (req, res) => {
    try {
        const cultivo = await Cultivo.findByIdAndDelete(req.params.id);
        if (!cultivo) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Cultivo no encontrado' });
        res.status(HTTP_STATUS.OK).json({ ok: true, msg: 'Cultivo eliminado con éxito' });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};
