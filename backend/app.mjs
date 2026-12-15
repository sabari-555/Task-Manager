import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./config/db.mjs";
import taskRoutes from "./routes/taskRoute.mjs";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "https://task-manager-frontend-lovat-psi.vercel.app/"
}));

app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;

app.use("/api/tasks", taskRoutes);

//checking render is working
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Manager API is running"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on ${PORT}`);
});