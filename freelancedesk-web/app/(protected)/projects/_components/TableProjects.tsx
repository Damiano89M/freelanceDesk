'use client';

import { useCallback } from 'react';
import { ChevronDown } from 'lucide-react';
import LoadingTable from '../../clients/_components/LoadingTable';
import { Column, DataTable } from '@/components/table/DataTable';
import { StatusBadge } from '@/components/table/StatusBadge';
import { Project } from '@/types';
import EditButton from '../../../../components/table/EditButton';
import DeleteButton from '../../../../components/table/DeleteButton';
import { useDeleteProject } from '@/hooks/project/useDeleteProject';
import UpdateProjectForm from './UpdateProjectForm';
import { formatDate } from '@/utils/formatDate';
import { formatRate } from '@/utils/formatRate';
import DetailsButton from '@/components/table/DetailsButton';
import { useIsOpen } from '@/hooks/useIsOpen';
import StatusDropDownMenu from '@/components/table/StatusDropDownMenu';
import StatusHeader from '@/components/table/StatusHeader';

interface TableProjectsProps {
    projects: Project[] | undefined;
    isLoading: boolean;
    isError: boolean;
    setStatus: (value: string) => void;
}


const TableProjects = ({ projects, isError, isLoading, setStatus }: TableProjectsProps) => {
    // Colonne statiche: dichiarate fuori dal componente
    const columns: Column<Project>[] = [
        { key: 'id', header: 'Id', className: 'w-16 text-gray-500' },
        { key: 'client', header: 'Cliente', render: (p) => p.client?.name ?? '—' },
        { key: 'name', header: 'Nome', className: 'font-medium' },
        {
            key: 'description',
            header: 'Descrizione',
            render: (p) => (
                <span className="line-clamp-2 max-w-xs text-gray-600">
                    {p.description || '—'}
                </span>
            ),
        },
        {
            key: 'status',
            header: 'Stato',
            headerRender: () => (
                <StatusHeader setStatus={setStatus} />
            ),
            render: (p) => <StatusBadge status={p.status} />,
        },
        {
            key: 'hourlyRate',
            header: 'Tariffa oraria',
            className: 'whitespace-nowrap tabular-nums',
            render: (p) => formatRate(p.hourlyRate),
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

    const { mutate: deleteProject } = useDeleteProject();

    // Riferimento stabile alla funzione
    const handleDelete = useCallback((id: number) => {
        deleteProject(id);
    }, [deleteProject]);

    // Riferimento stabile alla funzione
    const getRowKey = useCallback(
        (p: Project) => p.id ?? p.name ?? 'unknown',
        []
    );

    // Riferimento stabile alla funzione
    const renderActions = useCallback((p: Project) => (
        <>
            <EditButton title="Modifica Progetto">
                <UpdateProjectForm project={p} />
            </EditButton>

            <DeleteButton
                itemId={p.id}
                handelDelete={handleDelete}
            />

            <DetailsButton href={`/projects/${p.id}`} />
        </>
    ), [handleDelete]);

    return (
        <DataTable
            columns={columns}
            data={projects}
            getRowKey={getRowKey}
            isLoading={isLoading}
            isError={isError}
            errorMessage="Errore nel caricamento dei progetti."
            emptyMessage="Nessun progetto presente."
            loadingFallback={<LoadingTable />}
            actions={renderActions}
        />
    );
};

export default TableProjects;
