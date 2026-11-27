import { TimeTracking } from '@/types';

export function getTimerSeconds(timer: TimeTracking, now: number): number {
    // Se la sessione è terminata, usa la durata salvata nel database
    if (timer.endedAt && timer.durationSeconds !== null) {
        return timer.durationSeconds;
    }

    // Se è ancora attiva, calcola la durata in tempo reale
    const start = new Date(timer.startedAt).getTime();

    return Math.max(
        0,
        Math.floor((now - start) / 1000)
    );
}

export function getTotalSeconds(timers: TimeTracking[] | undefined, now: number): number {
    return (timers ?? []).reduce((sum, t) => sum + getTimerSeconds(t, now), 0);
}

/* export function getTotalTaskSeconds(timers: TimeTracking[] | undefined, now: number, taskId: number): number {
    const activeTaskTimer = timers?.filter((t) => t.taskId === taskId);
    return (activeTaskTimer ?? []).reduce((sum, t) => sum + getTimerSeconds(t, now), 0);
} */

export function getTotalTaskSeconds(timers: TimeTracking[] | undefined, now: number, taskId: number): number {
    const taskTimers = timers?.filter((t) => t.taskId === taskId);

    return getTotalSeconds(taskTimers, now);
}

export function formatDuration(totalSeconds: number): string {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
}