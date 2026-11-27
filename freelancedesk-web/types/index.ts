export interface User {id: number; name: string; email: string;}

export interface Client {id: number; name: string; company: string | null; email: string | null; phone: string | null; notes: string | null;}
export type CreateClient = Omit<Client, "id">;
export interface ClientDetail extends Client {
    projects: Project[];
}

export type ProjectStatus = 'draft' | 'active' | 'completed' | 'cancelled';

export interface Project {id: number; name: string; description: string | null; status: ProjectStatus; hourlyRate: string | null; startedAt: string | null; deadline: string | null; client?: Client;}
export type CreateProject = Omit<Project, "id" | "client"> 
export type ProjectFormData = CreateProject & {
    clientId: string;
};

export interface Dashboard {clients: number; activeProjects: number; workedHoursThisMonth: number; expensesThisMonth: number; potentialRevenue: number;}

export interface PaginationLinks {first: string | null; last: string | null; prev: string| null; next: string | null }
export interface PaginationMeta {currentPage: number; lastPage: number; perPage: number; total: number;}
export interface Paginated<T> {data: T[]; links: PaginationLinks; meta: PaginationMeta;}

export interface Task {id: number; title: string; description: string | null; status: ProjectStatus; estimatedHours: string | null; project?: Project;}
export type CreateTask = Omit<Task, "id" | "project">;

export interface TimeTracking {id: number; taskId?: number; description: string; startedAt: string; endedAt: string; durationSeconds: number}
export interface CreateTimeTracking {taskId?: number; description?: string;}