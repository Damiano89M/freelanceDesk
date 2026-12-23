export interface User {id: number; name: string; email: string;}

export interface Client {id: number; name: string; company: string | null; email: string | null; phone: string | null; notes: string | null;}
export type CreateClient = Omit<Client, "id">;
export interface ClientDetail extends Client {
    projects: Project[];
}


export interface Project {id: number; name: string; description: string | null; status: ProjectStatus; hourlyRate: string | null; startedAt: string | null; deadline: string | null; client?: Client;}
export type CreateProject = Omit<Project, "id" | "client"> 
export type ProjectFormData = CreateProject & {
    clientId: string;
};
export type ProjectStatus = 'draft' | 'active' | 'completed' | 'cancelled';

export interface Dashboard {clients: number; activeProjects: number; workedHoursThisMonth: number; expensesThisMonth: number; potentialRevenue: number;}

export interface PaginationLinks {first: string | null; last: string | null; prev: string| null; next: string | null }
export interface PaginationMeta {currentPage: number; lastPage: number; perPage: number; total: number;}
export interface Paginated<T> {data: T[]; links: PaginationLinks; meta: PaginationMeta;}

export interface Task {id: number; title: string; description: string | null; status: TaskStatus; estimatedHours: string | null; project?: Project;}
export type CreateTask = Omit<Task, "id" | "project">;
export type TaskStatus = 'todo' | 'draft' |'active'| 'completed' | 'cancelled';

export interface TimeTracking {id: number; taskId?: number; description: string; startedAt: string; endedAt: string; durationSeconds: number}
export interface CreateTimeTracking {taskId?: number; description?: string;}

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
export interface Quote {id: number; number: string; status: QuoteStatus; issuedAt: string; expiresAt: string; notes: string | null; items: QuoteItem[]; subTotal: string | number; taxAmount: string | number; total: string | number; client?: Client;}
export interface QuoteItem {id: number; description: string; quantity: number; unitPrice: number; taxRate: number; subTotal: string | null; taxAmount: string | null; total: string | number; }
export interface CreateQuote {status: QuoteStatus; issuedAt: string; expiresAt: string; notes?: string | null; items: CreateQuoteItem[];}
export interface CreateQuoteItem {description: string; quantity: number; unitPrice: number; taxRate: number;}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
export interface Invoice {id: number; number: string; status: InvoiceStatus; issuedAt: string; dueAt: string; notes: string | null; items: InvoiceItem[]; subTotal: string | number; taxAmount: string | number; total: string | number; client?: Client;}
export interface InvoiceItem {id: number; description: string; quantity: number; unitPrice: number; taxRate: number; subTotal: string | null; taxAmount: string | null; total: string | number; }
export interface CreateInvoice {status: InvoiceStatus; issuedAt: string; dueAt: string; notes?: string | null; items: CreateInvoiceItem[];}
export interface CreateInvoiceItem {description: string; quantity: number; unitPrice: number; taxRate: number;}