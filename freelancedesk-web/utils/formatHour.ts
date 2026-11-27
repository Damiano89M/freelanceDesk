export const formatHour = (value?: string | null ) =>
    value ? new Date(value).toLocaleTimeString('it-IT', {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    }) : ''