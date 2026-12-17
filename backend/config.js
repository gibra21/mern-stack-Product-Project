import mongoose from "mongoose";


// allows us to connect to our database from the data stirng we were givin from mongodb -> "mongodb+srv://rainthe54_db_user:Z1YvtGVki0ETTioG@cluster0.8lrmih0.mongodb.net/"
export const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`)
    } catch (error) {
        console.log(`Error: ${error.message}`)
        process.exit(1)// process code 1 code means exit with a failure
    }
}