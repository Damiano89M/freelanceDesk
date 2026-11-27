'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateClient } from "@/services/clients";
import { CreateClient } from "@/types";

export function useUpdateClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number,
            data: CreateClient
        }) => updateClient(id, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["clients"]
            });
        }
    })
}
