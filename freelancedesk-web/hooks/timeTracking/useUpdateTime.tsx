'use client';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { stopTimeTracking } from "@/services/timeTracking";

export function useUpdateTime() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            timeId,
        }: {
            timeId: number,
        }) => stopTimeTracking(timeId),
        
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["timeTrackings"]
            });
        }
    })
}
