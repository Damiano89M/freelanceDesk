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

export async function updateClient(client: Client): Promise<Client> {
    const response = await http.post<Client>(`/api/clients${client.id}`, client);
    return response.data;
}