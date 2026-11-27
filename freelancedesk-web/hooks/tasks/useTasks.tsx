"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTasks} from "@/services/tasks";

export function useTasks(projectId: number) {
    return useQuery({
        queryKey: ["tasks", projectId],
        queryFn: () => fetchTasks(projectId),
    });
}