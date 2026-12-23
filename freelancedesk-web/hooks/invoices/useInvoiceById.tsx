"use client";

import { useQuery } from "@tanstack/react-query";
import { getInvoiceById } from "@/services/invoices";

export function useInvoiceById(invoiceId: number) {
    return useQuery({
        queryKey: ["invoices", invoiceId],
        queryFn: () => getInvoiceById(invoiceId),
    });
}