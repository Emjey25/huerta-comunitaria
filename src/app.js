import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors';
import loggersMiddleware from './middlewares/loggers.js';
import authRoutes from './routes/auth.routes.js';
import huertasRoutes from './routes/huerta.routes.js';
import cultivosRoutes from './routes/cultivos.routes.js';
import tareasRoutes from './routes/tareas.routes.js';
import donacionesRoutes from './routes/donaciones.routes.js';

const config = dotenv.config();
const app = express();

//middlewares
app.use(cors()); // Permitir conexiones desde Angular y otros orígenes
app.use(express.json());
app.use(loggersMiddleware);


//rutas publicas 
app.use('/api/auth', authRoutes);

//rutas privadas
app.use('/api/huertas', huertasRoutes);
app.use('/api/cultivos', cultivosRoutes);
app.use('/api/tareas', tareasRoutes);
app.use('/api/donaciones', donacionesRoutes);


// rutas para inicial la API

app.get('/', (req, res) => {
    res.json({ message: 'API Huertas comunitarias funcionando correctamente' })
});

export default app;

