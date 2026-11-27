import { http } from "@/api/http";
import { Project, Paginated, CreateTask, Task} from "@/types";

export async function fetchTasks(projectId: number): Promise<Task[]> {
    const response = await http.get<Paginated<Task>>(`/api/projects/${projectId}/tasks`);
    return response.data.data;
}

export async function getTaskById(taskId: number): Promise<Task> {
    const response = await http.get<{ data: Task}>(`/api/tasks/${taskId}`);
    return response.data.data;
}

export async function addTask(projectId: number, task: CreateTask): Promise<Task> {
    const response = await http.post<Task>(`/api/projects/${projectId}/tasks`, task);
    return response.data;
}

export async function updateTask(taskId: number, task: CreateTask): Promise<Task> {
    const response = await http.put<Task>(`/api/tasks/${taskId}`, task);
    return response.data;
}

export async function deleteTask(taskId: number): Promise<void> {
    await http.delete<Task>(`/api/tasks/${taskId}`);
}