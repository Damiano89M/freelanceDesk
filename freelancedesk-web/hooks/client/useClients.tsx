"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClients } from "@/services/clients";

export function useClients(search?: string, page = 1) {
    return useQuery({
        queryKey: ["clients", search, page],
        queryFn: () => fetchClients(search, page),

        placeholderData: (previusData) => previusData
    });
}