import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    nombre: { type: String, required: [true, 'el nombre es obligatorio'], trim: true },
    apellido: { type: String, trim: true },
    email: {
        type: String,
        required: [true, 'el email es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Por favor ingresa un email válido']
    },
    password: {
        type: String,
        required: [true, 'la contraseña es obligatoria'],
        minlength: [6, 'la contraseña debe tener al menos 6 caracteres']
    },
    rol: {
        type: String,
        enum: ['admin', 'secretario', 'coordinador', 'voluntario'],
        default: 'voluntario'
    },
    activo: {
        type: Boolean,
        default: true
    },

}, { Timestamp: true, versionKey: false }

);

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

export default User