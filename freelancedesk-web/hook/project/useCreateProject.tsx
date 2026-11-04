'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProject } from "@/services/projects";
import { CreateProject } from "@/types";

export function useCreateProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            clientId: id,
            data
        }: {
            clientId: number,
            data: CreateProject
        }) => addProject(id, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"]
            });
        }
    })
}
