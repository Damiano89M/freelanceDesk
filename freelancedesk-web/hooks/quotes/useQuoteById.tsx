"use client";

import { useQuery } from "@tanstack/react-query";
import { getQuoteById } from "@/services/quotes";

export function useQuoteById(quoteId: number) {
    return useQuery({
        queryKey: ["quotes", quoteId],
        queryFn: () => getQuoteById(quoteId),
    });
}