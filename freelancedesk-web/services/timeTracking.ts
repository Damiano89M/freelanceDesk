import { http } from "@/api/http";
import { TimeTracking, CreateTimeTracking } from "@/types";

export async function fetchTimesTracking(projectId: number): Promise<TimeTracking[]> {
    const response = await http.get<{data: TimeTracking[]}>(`/api/projects/${projectId}/time-entries`);
    return response.data.data
}

export async function startTimeTracking(projectId: number, timeTracking?: CreateTimeTracking): Promise<CreateTimeTracking> {
    const response = await http.post<CreateTimeTracking>(`/api/projects/${projectId}/time-entries/start`, timeTracking);
    return response.data
}

export async function stopTimeTracking(timeTrackingId: number): Promise<TimeTracking> {
    const response = await http.post<TimeTracking>(`/api/time-entries/${timeTrackingId}/stop`);
    return response.data;
}