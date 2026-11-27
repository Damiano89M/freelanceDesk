export const formatDate = (value?: string | null) =>
    value ? new Date(value).toLocaleDateString('it-IT') : '—';