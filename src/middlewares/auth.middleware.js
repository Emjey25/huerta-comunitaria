import jwt from 'jsonwebtoken';
import User from '../models/user.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export const verificarToken = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.usuario = await User.findById(decoded.id).select('-password');

            if (!req.usuario) {
                return res.status(HTTP_STATUS.NOT_FOUND).json({ msg: 'Usuario no encontrado con este token' });
            }

            return next();
        } catch (error) {
            console.error(error);
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({ msg: 'Token no válido o expirado' });
        }
    }

    if (!token) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json({ msg: 'No hay token, autorización denegada' });
    }
};

export const verificarAdmin = (req, res, next) => {
    if (req.usuario && req.usuario.rol === 'admin') {
        next();
    } else {
        return res.status(HTTP_STATUS.FORBIDDEN).json({ msg: 'No autorizado como administrador' });
    }
};
