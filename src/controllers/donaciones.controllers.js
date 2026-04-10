import Donacion from '../models/donaciones.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export const getDonaciones = async (req, res) => {
    try {
        const donaciones = await Donacion.find().populate('huerta', 'nombre');
        res.status(HTTP_STATUS.OK).json({ ok: true, data: donaciones });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const getDonacionId = async (req, res) => {
    try {
        const donacion = await Donacion.findById(req.params.id).populate('huerta', 'nombre');
        if (!donacion) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Donación no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: donacion });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};

export const createDonacion = async (req, res) => {
    try {
        const donacion = new Donacion(req.body);
        const donacionGuardada = await donacion.save();
        res.status(HTTP_STATUS.CREATED).json({ ok: true, data: donacionGuardada });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const updateDonacion = async (req, res) => {
    try {
        const donacion = await Donacion.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!donacion) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Donación no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, data: donacion });
    } catch (error) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({ ok: false, error: error.message });
    }
};

export const deleteDonacion = async (req, res) => {
    try {
        const donacion = await Donacion.findByIdAndDelete(req.params.id);
        if (!donacion) return res.status(HTTP_STATUS.NOT_FOUND).json({ ok: false, msg: 'Donación no encontrada' });
        res.status(HTTP_STATUS.OK).json({ ok: true, msg: 'Donación eliminada con éxito' });
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ ok: false, error: error.message });
    }
};
