import mongoose from "mongoose";

const donacionesSchema = new mongoose.Schema({
    donante: {
        nombre: {
            type: String,
            required: true,
        },
        tipo: {
            type: String,
            enum: ['persona', 'empresa', 'organizacion'],
            default: 'empresa'
        },
        contacto: {
            type: String,
            required: true,
        },
    },

    huerta: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Huerta',
    },
    tipo_donacion: {
        type: String,
        enum: ['dinero', 'insumos', 'herramientas', 'semillas', 'planta', 'otros'],
        default: 'semillas',
    },
    descripcion: {
        type: String,
        required: true,
    },
    cantidad: {
        type: Number,
    },
    unidad: {
        type: String,
        enum: ['kg', 'unidad', 'litros', 'metros', 'gramos', 'onzas', 'libras', 'toneladas', 'paquetes', 'cajas', 'botellas', 'latas', 'otros'],
        default: 'unidad',
    },
    valor_estimado: {
        type: Number,
        required: true,
    },
    estado: {
        type: String,
        enum: ['pendiente', 'aceptada', 'rechazada'],
        default: 'pendiente',
    },
    fecha_donacion: {
        type: Date,
        default: Date.now,
    },

}, {
    timestamps: true
});

export default mongoose.model('Donacion', donacionesSchema);

