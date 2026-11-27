"use client";

import { useQuery } from "@tanstack/react-query";
import { getClientById } from "@/services/clients";

export function useClientById(clientId: number) {
    return useQuery({
        queryKey: ["clients", clientId],
        queryFn: () => getClientById(clientId),
    });
}