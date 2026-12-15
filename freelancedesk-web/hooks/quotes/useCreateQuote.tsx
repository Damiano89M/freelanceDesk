'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addQuote } from "@/services/quotes";
import { CreateQuote } from "@/types";

export function useCreateQuote() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            clientId: id,
            data
        }: {
            clientId: number,
            data: CreateQuote
        }) => addQuote(id, data), 

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["quotes"]
            });
        }
    })
}