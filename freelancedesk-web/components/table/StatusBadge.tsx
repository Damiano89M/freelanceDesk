import { ProjectStatus } from '@/types';

const STYLES: Record<ProjectStatus, string> = {
    active: 'bg-green-100 text-green-800 ring-green-200',
    completed: 'bg-blue-100 text-blue-800 ring-blue-200',
    draft: 'bg-amber-100 text-amber-800 ring-amber-200',
    cancelled: 'bg-red-100 text-red-800 ring-red-200',
};

const LABELS: Record<ProjectStatus, string> = {
    active: 'Attivo',
    completed: 'Completato',
    draft: 'Bozza',
    cancelled: 'Annullato',
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
    const style = STYLES[status] ?? 'bg-gray-100 text-gray-700 ring-gray-200';
    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style}`}
        >
            {LABELS[status] ?? status}
        </span>
    );
}