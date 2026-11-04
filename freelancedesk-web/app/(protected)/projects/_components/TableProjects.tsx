'use client';

import { useProjects } from '@/hook/project/useProject';
import LoadingTable from '../../clients/_components/LoadingTable';
import { Column, DataTable } from '@/components/table/DataTable';
import { StatusBadge } from '@/components/table/StatusBadge';
import { Project } from '@/types';
import EditButton from '../../../../components/table/EditButton';
import DeleteButton from '../../../../components/table/DeleteButton';
import { useDeleteProject } from '@/hook/project/useDeleteProject';
import UpdateProjectForm from './UpdateProjectForm';

const formatDate = (value?: string | null) =>
    value ? new Date(value).toLocaleDateString('it-IT') : '—';

const formatCurrency = (value?: number | string | null) =>
    value == null || value === ''
        ? '—'
        : new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(Number(value));

const columns: Column<Project>[] = [
    { key: 'id', header: 'Id', className: 'w-16 text-gray-500' },
    { key: 'client', header: 'Cliente', render: (p) => p.client?.name ?? '—' },
    { key: 'name', header: 'Nome', className: 'font-medium' },
    {
        key: 'description',
        header: 'Descrizione',
        render: (p) => (
            <span className="line-clamp-2 max-w-xs text-gray-600">{p.description || '—'}</span>
        ),
    },
    { key: 'status', header: 'Stato', render: (p) => <StatusBadge status={p.status} /> },
    {
        key: 'hourlyRate',
        header: 'Tariffa oraria',
        className: 'whitespace-nowrap tabular-nums',
        render: (p) => formatCurrency(p.hourlyRate),
    },
    {
        key: 'startedAt',
        header: 'Inizio',
        className: 'whitespace-nowrap',
        render: (p) => formatDate(p.startedAt),
    },
    {
        key: 'deadline',
        header: 'Scadenza',
        className: 'whitespace-nowrap',
        render: (p) => formatDate(p.deadline),
    },
];

const TableProjects = () => {
    const { data: projects, isLoading, isError } = useProjects();


    const deleleteMutation = useDeleteProject();

    const handleDelete = (id: number) => {
        deleleteMutation.mutate(id);
    }

    return (
        <DataTable
            columns={columns}
            data={projects}
            getRowKey={(p) => p.id ?? p.name ?? 'unknown'}
            isLoading={isLoading}
            isError={isError}
            errorMessage="Errore nel caricamento dei progetti."
            emptyMessage="Nessun progetto presente."
            loadingFallback={<LoadingTable />}
            actions={(p) => (
                <>
                    <EditButton title="Modifica Progetto">
                       <UpdateProjectForm project={p} />
                    </EditButton>
                    <DeleteButton
                        itemId={p.id}
                        handelDelete={handleDelete}
                    />
                </>
            )}
        />
    );
};

export default TableProjects;