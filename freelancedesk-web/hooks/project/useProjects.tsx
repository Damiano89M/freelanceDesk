"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/services/projects";

interface ProjectsParams {
    search?: string;
    status?: string;
    page?:number;
}

export function useProjects({search= '', status= '', page = 1}: ProjectsParams) {
    return useQuery({
        queryKey: ["projects", search, status, page],
        queryFn:() => fetchProjects(search, status, page),
        
        placeholderData: (previusData) => previusData
    });
}