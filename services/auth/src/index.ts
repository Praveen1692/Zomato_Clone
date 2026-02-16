import express from "express";
import dotenv from "dotenv";
import { connectToDb } from "./config/db.js";

import authRoutes from "./routes/auth.js";
dotenv.config();
connectToDb();

const PORT = process.env.PORT || 5000;

console.log("Port Number:", PORT);


const app = express();


// Middleware for JSON parsing with limit of 10mb   
app.use(express.json({ limit: "10mb" }));

// Routes
app.use("/api/auth", authRoutes);





// Global Error Handler Middleware
app.use((err: any, req: any, res: any, next: any) => {
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
