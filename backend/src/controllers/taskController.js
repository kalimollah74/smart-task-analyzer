import { Task } from "../models/Task.js";
import {
    fastestWinsScore,
    highImpactScore,
    deadlineDrivenScore,
    smartBalanceScore,
    explainScore,
} from "../utils/scoring.js";

const getStrategyFunction = (strategy) => {
    switch (strategy) {
        case "fastest": return fastestWinsScore;
        case "impact": return highImpactScore;
        case "deadline": return deadlineDrivenScore;
        default: return smartBalanceScore;
    }
};

export const createTask = async (req, res, next) => {
    try {
        const task = new Task(req.body);
        const saved = await task.save();
        res.status(201).json(saved);
    } catch (err) {
        next(err);
    }
};

export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        next(err);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const updated = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updated) return res.status(404).json({ message: "Task not found" });
        res.json(updated);
    } catch (err) {
        next(err);
    }
};

export const analyzeTasks = async (req, res, next) => {
    try {
        const { tasks, strategy = "smart" } = req.body;
        if (!tasks?.length) return res.status(400).json({ message: "Tasks required" });

        const scoreFn = getStrategyFunction(strategy);
        const scored = tasks.map(task => ({
            ...task,
            score: scoreFn(task),
            explanation: explainScore(task, strategy),
        })).sort((a, b) => b.score - a.score);

        res.json({ strategy, tasks: scored });
    } catch (err) {
        next(err);
    }
};

export const suggestTasks = async (req, res, next) => {
    try {
        const { tasks, strategy = "smart" } = req.body;
        if (!tasks?.length) return res.status(400).json({ message: "Tasks required" });

        const scoreFn = getStrategyFunction(strategy);
        const scored = tasks.map(task => ({
            ...task,
            score: scoreFn(task),
            explanation: explainScore(task, strategy),
        }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        res.json({ strategy, tasks: scored });
    } catch (err) {
        next(err);
    }
};
