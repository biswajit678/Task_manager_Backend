import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/mongodb.config.js"
import userRouter from "./src/user/router/user.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/api/v1/users", userRouter);

app.listen(PORT, () => {
    connectDB()
    console.log("Server is Running on :", PORT);
})