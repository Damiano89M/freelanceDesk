export interface User {id: number; name: string; email: string;}

export interface Client {id: number; name: string; company: string | null; email: string | null; phone: string | null; notes: string | null;}
export type CreateClient = Omit<Client, "id">;

export type ProjectsStatus = 'draft' | 'active' | 'completed' | 'cancelled';

export interface Project {id: number; name: string; description: string | null; status: ProjectsStatus; hourlyRate: string | null; startedAt: string | null; deadline: string | null; client?: Client;}
export type CreateProject = Omit<Project, "id" | "client"> 
export type ProjectFormData = CreateProject & {
    clientId: string;
};

export interface Dashboard {clients: number; activeProjects: number; workedHoursThisMonth: number; expensesThisMonth: number; potentialRevenue: number;}
export interface Paginated<T> {data: T[]; links: unknown; meta: unknown;}