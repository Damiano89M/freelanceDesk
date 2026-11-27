'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { startTimeTracking } from "@/services/timeTracking";
import { TimeTracking, CreateTimeTracking } from "@/types";

export function useCreateTime() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            projectId,
            data
        }: {
            projectId: number,
            data?: CreateTimeTracking
        }) => startTimeTracking(projectId, data),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["timeTrackings"]
            });
        }
    })
}
