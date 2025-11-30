import axios from "axios";

const API_BASE = "http://localhost:5000/api/tasks";

export const analyzeTasksApi = (tasks, strategy) =>
    axios.post(`${API_BASE}/analyze`, { tasks, strategy });

export const suggestTasksApi = (tasks, strategy) =>
    axios.post(`${API_BASE}/suggest`, { tasks, strategy });
