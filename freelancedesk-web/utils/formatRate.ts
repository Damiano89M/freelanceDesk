export const formatRate = (value?: number | string | null) =>
    value == null || value === ''
        ? '—'
        : new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(Number(value));