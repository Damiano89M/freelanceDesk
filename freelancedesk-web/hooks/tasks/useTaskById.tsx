"use client";

import { useQuery } from "@tanstack/react-query";
import { getTaskById } from "@/services/tasks";

export function useTaskById(taskId: number) {
    return useQuery({
        queryKey: ["tasks", taskId],
        queryFn: () => getTaskById(taskId),
    });
}