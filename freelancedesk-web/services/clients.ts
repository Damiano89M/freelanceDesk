import { http } from "@/api/http";
import { Client, Paginated, CreateClient } from "@/types";

export async function fetchClients(): Promise<Client[]> {
    const response = await http.get<Paginated<Client>>("/api/clients");

    return response.data.data;
}

export async function addClient(client: CreateClient): Promise<Client> {
    const response = await http.post<Client>("/api/clients", client);
    return response.data;
}

export async function updateClient(clientId: number, client: CreateClient): Promise<Client> {
    const response = await http.put<Client>(`/api/clients/${clientId}`, client);
    return response.data;
}

export async function deleteClient(clientId: number): Promise<void> {
    await http.delete<Client>(`/api/clients/${clientId}`);
}