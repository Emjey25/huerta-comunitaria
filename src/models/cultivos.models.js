import mongoose from "mongoose";

const cultivosSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'el nombre es obligatorio'],
        trim: true
    },
    tipo: {
        type: String,
        enum: ['hortaliza', 'fruta', 'legumbre', 'cereales', 'hierbas', 'flores', 'otros'],
        default: 'hortaliza'
    },
    huerta: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Huerta',
        required: true
    },
    estado: {
        type: String,
        enum: ['semillas', 'germinacion', 'crecimiento', 'floracion', 'fructificacion', 'cosecha', 'maduracion', 'enfermedad', 'plaga', 'muerte'],
        default: 'semillas'
    },
    fecha_siembra: {
        type: Date,
        default: Date.now
    },
    fecha_cosecha: {
        type: Date,
        default: Date.now
    },
    unidad: {
        type: String,
        enum: ['kg', 'unidad', 'litros', 'metros', 'gramos', 'onzas', 'libras', 'toneladas', 'paquetes', 'cajas', 'botellas', 'latas', 'otros'],
        default: 'kg'
    },
    cantidad: {
        type: Number,
        required: true
    },
    precio: {
        type: Number,
        required: true
    },

}, {
    timestamps: true
})


export default mongoose.model('Cultivo', cultivosSchema);
