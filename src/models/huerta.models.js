
import mongoose from "mongoose";

const huertaSchema = new mongoose.Schema({
    nombre: { type: String, required: [true, 'el nombre es obligatorio'], trim: true },
    descripcion: { type: String, required: [true, 'la descripcion es obligatoria'], trim: true },
    ubicacion: {
        direccion: { type: String, require: true },
        ciudad: { type: String, require: true },
        provincia: { type: String, require: true },
        coordenadas: {
            latitud: { type: Number, require: true },
            longitud: { type: Number, require: true }
        }
    },
    Encargado: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    volutarios: [{
        type: mongoose.Schema.Types.ObjectId, ref: 'User'
    }],
    estado: {
        type: String,
        enum: ['activo', 'inactivo'],
        default: 'activo'
    }
},
    {
        timestamps: true,
        versionKey: false,
        toJSON: { virtuals: true }
    }

);

huertaSchema.virtual('voluntariosCount').get(function () {
    return this.voluntarios?.length ?? 0;
})

const Huerta = mongoose.model('Huerta', huertaSchema);

export default Huerta;







