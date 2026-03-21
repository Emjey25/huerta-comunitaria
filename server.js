import app from "./src/app.js";
import dotenv from 'dotenv';
import connectDB from "./src/db/connection.js";


const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log(`Error al iniciar el servidor: ${error.message}`);
        process.exit(1);
    }
};

startServer();