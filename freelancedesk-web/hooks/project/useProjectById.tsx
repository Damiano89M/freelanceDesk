"use client";

import { useQuery } from "@tanstack/react-query";
import { getProjectById } from "@/services/projects";

export function useProjectById(projectId: number) {
    return useQuery({
        queryKey: ["projects", projectId],
        queryFn: () => getProjectById(projectId),
    });
}