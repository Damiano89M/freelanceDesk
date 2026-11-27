import { http } from "@/api/http";
import { Project, Paginated, CreateProject,} from "@/types";

export async function fetchProjects(search: string, status: string, page: number): Promise<Paginated<Project>> {
    const response = await http.get<Paginated<Project>>("/api/projects", {
        params: {search, status, page}
    });
    return response.data;
}

export async function getProjectById(projectId: number): Promise<Project> {
    const response = await http.get<{ data: Project}>(`/api/projects/${projectId}`);
    return response.data.data;
}

export async function addProject(clientId: number, project: CreateProject): Promise<Project> {
    const response = await http.post<Project>(`/api/clients/${clientId}/projects`, project);
    return response.data;
}

export async function updateProject(projectId: number, project: CreateProject): Promise<Project> {
    const response = await http.put<Project>(`/api/projects/${projectId}`, project);
    return response.data;
}

export async function deleteProject(projectId: number): Promise<void> {
    await http.delete<Project>(`/api/projects/${projectId}`);
}