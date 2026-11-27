"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTimesTracking } from "@/services/timeTracking";

export function useTimes(projectId: number) {
    return useQuery({
        queryKey: ["timeTrackings", projectId],
        queryFn:() => fetchTimesTracking(projectId),
    });
}