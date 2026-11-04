"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/services/projects";

export function useProjects() {
    return useQuery({
        queryKey: ["projects"],
        queryFn: fetchProjects,
    });
}