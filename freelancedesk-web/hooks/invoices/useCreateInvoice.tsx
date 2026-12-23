'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateInvoice } from "@/types";
import { addInvoice } from "@/services/invoices";

export function useCreateInvoice() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            clientId: id,
            data
        }: {
            clientId: number,
            data: CreateInvoice
        }) => addInvoice(id, data), 

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["invoices"]
            });
        }
    })
}