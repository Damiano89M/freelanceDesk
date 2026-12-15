'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask } from "@/services/tasks";
import { CreateTask} from "@/types";

export function useUpdateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            taskId,
            data,
        }: {
            taskId: number,
            data: CreateTask
        }) => updateTask(taskId, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["tasks"]
            });
        }
    })
}
