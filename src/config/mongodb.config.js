import mongoose from "mongoose";
import dotenv from "dotenv";



const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongodb Connected");
    } catch (error) {
        console.log(("mongodb connection error", error.message));
    }
}

export default connectDB;