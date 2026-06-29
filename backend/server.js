import dns from "dns";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";

// Set DNS resolver before any MongoDB operations
dns.setServers(['8.8.8.8', '8.8.4.4']);

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.join(__dirname, ".env");
const dotenvResult = dotenv.config({ path: envPath });
if (dotenvResult.error) {
    console.error("Failed to load .env file:", dotenvResult.error);
    process.exit(1);
}

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import orderRouter from "./routes/orderRoute.js";
import cartRouter from "./routes/cartRoute.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/product", productRouter);
app.use("/api/order", orderRouter);
app.use("/api/cart", cartRouter);

app.get("/", (req, res) => {
    res.send("API is running...");
});

app.get("/api/test", (req, res) => {
    res.json({ message: "Backend is working fine 🚀" });
});

const PORT = process.env.PORT || 4000;

const startServer = async() => {
    await connectDB();
    await connectCloudinary();

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Server failed to start:", error);
    process.exit(1);
});