import express from "express";
import {
    createTask,
    getTasks,
    updateTask,
    analyzeTasks,
    suggestTasks,
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id", updateTask);
router.post("/analyze", analyzeTasks);
router.post("/suggest", suggestTasks);

export default router;
