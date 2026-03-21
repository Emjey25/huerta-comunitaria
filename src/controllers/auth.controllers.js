import jwt from 'jsonwebtoken';
import User from '../models/user.models.js';
import { HTTP_STATUS } from '../constants/http-status.js';

const generarJWT = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    })
}

// METODOS POST PARA LA LOGICA DE AUTH 

// REGISTRO DE USUARIOS - POST /api/auth/registro
export const registro = async (req, res) => {

    try {
        const { nombre, email, password, rol } = req.body;

        const usuarioExistente = await User.findOne({ email });

        if (usuarioExistente) {
            return res.status(400).json({ msg: 'El usuario ya existe' });
        }

        const user = await User.create({ nombre, email, password, rol });

        // PROCEDER A CREAR EL TOKEN

        const token = generarJWT(user._id);

        res.status(HTTP_STATUS.CREATED).json({
            ok: true,
            msg: 'Usuario registrado correctamente',
            _id: user._id,
            nombre: user.nombre,
            email: user.email,
            rol: user.rol,
            token
        });

    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            ok: false,
            error: error.message
        });
    }

}

export const login = async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(HTTP_STATUS.BAD_REQUEST).json({ msg: 'El email y la contraseña son obligatorios' });
        }

        const usuario = await User.findOne({ email }).select('+password');

        if (!usuario || !usuario.comparePassword(password)) {
            return res.status(HTTP_STATUS.NOT_FOUND).json({ msg: 'Usuario no encontrado' });
        }

        if (!usuario.activo) {
            return res.status(HTTP_STATUS.FORBIDDEN).json({ msg: 'Usuario inactivo' });
        }

        const token = generarJWT(usuario._id);

        res.status(HTTP_STATUS.OK).json({
            ok: true,
            msg: 'Usuario logueado correctamente',
            _id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol,
            token
        });

    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            ok: false,
            error: error.message
        });
    }

}


