'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteInvoice } from "@/services/invoices";

export function useDeleteInvoice() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteInvoice,
        
        onSuccess: () => {
            queryClient.invalidateQueries({
               queryKey: ["invoices"]
            });
        }
    })
}
