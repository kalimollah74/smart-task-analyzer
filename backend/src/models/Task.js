import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    due_date: { type: Date, required: true },
    estimated_hours: { type: Number, required: true, min: 0 },
    importance: { type: Number, required: true, min: 1, max: 10 },
    dependencies: [{ type: String }],
});

export const Task = mongoose.model("Task", taskSchema);
