'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addClient } from "@/services/clients";

export function useCreateClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addClient,
        
        onSuccess: () => {
            queryClient.invalidateQueries({
               queryKey: ["clients"]
            });
        }
    })
}
