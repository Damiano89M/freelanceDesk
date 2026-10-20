"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchClients } from "@/services/clients";

export function useClients() {
    return useQuery({
        queryKey: ["clients"],
        queryFn: fetchClients,
    });
}