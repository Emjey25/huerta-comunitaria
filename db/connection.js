import mongoose from "mongoose";

const connectDB = async () => {

    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);

        mongoose.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected');
        });



    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error
    }

};

export default connectDB;