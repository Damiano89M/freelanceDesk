'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateQuote } from "@/services/quotes";
import { CreateQuote } from "@/types";

export function useUpdateQuote() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            quoteId: id,
            data
        }: {
            quoteId: number,
            data: CreateQuote
        }) => updateQuote(id, data), 

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["quotes"]
            });
        }
    })
}