'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProject } from "@/services/projects";
import { CreateProject } from "@/types";

export function useUpdateProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number,
            data: CreateProject
        }) => updateProject(id, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"]
            });
        }
    })
}
