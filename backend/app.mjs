import "dotenv/config";
import express from "express";
import cors from "cors";
import db from "./config/db.mjs";
import taskRoutes from "./routes/taskRoute.mjs";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});