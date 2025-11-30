export const validateTask = (task) => {
    if (!task.title) return "Title is required";
    if (!task.due_date) return "Due date is required";
    if (task.estimated_hours <= 0) return "Estimated hours must be > 0";
    if (task.importance < 1 || task.importance > 10)
        return "Importance must be between 1 and 10";
    return null;
};
