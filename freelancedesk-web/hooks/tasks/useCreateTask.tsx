'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTask } from "@/services/tasks";
import { CreateTask } from "@/types";

export function useCreateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            projectId: id,
            data
        }: {
            projectId: number,
            data: CreateTask
        }) => addTask(id, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tasks"]
            });
        }
    })
}
