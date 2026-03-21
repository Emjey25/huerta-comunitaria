import mongoose from "mongoose";

const tareaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: [true, 'el titulo es obligatorio'],
        trim: true
    },
    descripcion: {
        type: String,
    },
    huerta: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Huerta',
        required: true
    },
    asignadoA: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'voluntario',
        required: true
    },
    cultivo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cultivo',
        required: true
    },
    tipo_tarea: {
        type: String,
        enum: ['riego', 'fertilizacion', 'poda', 'siembra', 'cosecha', 'limpieza', 'otros'],
        default: 'siembra'
    },
    estado: {
        type: String,
        enum: ['pendiente', 'en progreso', 'completada'],
        default: 'pendiente'
    },
    prioridad: {
        type: String,
        enum: ['baja', 'media', 'alta'],
        default: 'media'
    },
    fecha_inicio: {
        type: Date,
        default: Date.now
    },
    fecha_fin: {
        type: Date,
        default: Date.now
    },

}, { timestamps: true });

export default mongoose.model('Tarea', tareaSchema);


