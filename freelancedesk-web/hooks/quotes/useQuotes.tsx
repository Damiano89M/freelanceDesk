"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchQuotes } from "@/services/quotes";

export function useQuotes() {
    return useQuery({
        queryKey: ["quotes"],
        queryFn: () => fetchQuotes(),
    });
}