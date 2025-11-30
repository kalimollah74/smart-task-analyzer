const daysUntilDue = (dueDate) => {
    const today = new Date();
    const diffMs = new Date(dueDate) - today;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);
    return diffDays;
};

const baseUrgencyScore = (dueDate) => {
    const d = daysUntilDue(dueDate);
    if (isNaN(d)) return 0;
    if (d < 0) return 20;
    if (d <= 1) return 15;
    if (d <= 3) return 10;
    if (d <= 7) return 5;
    return 1;
};

export const fastestWinsScore = (task) => {
    const effort = task.estimated_hours || 1;
    return 10 / effort;
};

export const highImpactScore = (task) => {
    return task.importance || 0;
};

export const deadlineDrivenScore = (task) => {
    return baseUrgencyScore(task.due_date);
};

export const smartBalanceScore = (task) => {
    const urgency = baseUrgencyScore(task.due_date);
    const importance = task.importance || 0;
    const effort = task.estimated_hours || 1;
    const dependencyCount = (task.dependencies || []).length;

    const quickWinBoost = effort <= 2 ? 2 : 0;
    const dependencyBoost = dependencyCount * 1.5;

    return (
        urgency * 1.5 +
        importance * 2 +
        dependencyBoost +
        quickWinBoost -
        effort * 0.5
    );
};

export const explainScore = (task, strategy) => {
    switch (strategy) {
        case "fastest":
            return "Prioritized because it can be done quickly (low estimated hours).";
        case "impact":
            return "Prioritized due to high importance rating.";
        case "deadline":
            return "Prioritized because its deadline is near or overdue.";
        case "smart":
        default:
            return "Balanced urgency, importance, effort, and dependencies.";
    }
};
