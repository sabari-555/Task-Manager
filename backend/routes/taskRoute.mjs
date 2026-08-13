import express from "express";
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
    getTaskById
} from "../controllers/taskControllers.mjs";

const router = express.Router();

// POST api/tasks
router.post("/", createTask);

//GET api/tasks
router.get("/", getTasks);

//GET task by ID
router.get("/:id", getTaskById);

//PATCH api/tasks/:id
router.patch("/:id", updateTask);

//Delete api/tasks/:id
router.delete("/:id", deleteTask);

export default router;