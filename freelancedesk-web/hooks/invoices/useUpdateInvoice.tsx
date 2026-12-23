'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateInvoice } from "@/services/invoices";
import { CreateInvoice } from "@/types";

export function useUpdateInvoice() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            invoiceId: id,
            data
        }: {
            invoiceId: number,
            data: CreateInvoice
        }) => updateInvoice(id, data), 

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["invoices"]
            });
        }
    })
}