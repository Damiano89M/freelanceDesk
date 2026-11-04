'use client';

import { useClients } from '@/hook/client/useClients';
import { Column, DataTable } from '@/components/table/DataTable';
import { Client } from '@/types';
import LoadingTable from './LoadingTable';
import DeleteButton from '../../../../components/table/DeleteButton';
import EditButton from '../../../../components/table/EditButton';
import { useDeleteClient } from "@/hook/client/useDeleteClient";
import UpdateForm from './UpdateForm';

const columns: Column<Client>[] = [
    { key: 'id', header: 'Id', className: 'w-16 text-gray-500' },
    { key: 'name', header: 'Nome', className: 'font-medium' },
    { key: 'company', header: 'Azienda' },
    {
        key: 'email',
        header: 'Email',
        render: (c) =>
            c.email ? (
                <a href={`mailto:${c.email}`} className="text-blue-700 hover:underline">
                    {c.email}
                </a>
            ) : (
                '—'
            ),
    },
    {
        key: 'phone',
        header: 'Telefono',
        className: 'whitespace-nowrap',
        render: (c) =>
            c.phone ? (
                <a href={`tel:${c.phone}`} className="hover:underline">
                    {c.phone}
                </a>
            ) : (
                '—'
            ),
    },
    {
        key: 'notes',
        header: 'Note',
        render: (c) => (
            <span className="line-clamp-2 max-w-xs text-gray-600">{c.notes || '—'}</span>
        ),
    },
];

const TableClients = () => {
    const { data: clients, isLoading, isError } = useClients();
    console.log(clients);

    const deleleteMutation = useDeleteClient();

    const handleDelete = (id: number) => {
        deleleteMutation.mutate(id);
    }

    return (
        <DataTable
            columns={columns}
            data={clients}
            getRowKey={(c) => c.id}
            isLoading={isLoading}
            isError={isError}
            errorMessage="Errore nel caricamento dei clienti."
            emptyMessage="Nessun cliente presente."
            loadingFallback={<LoadingTable />}
            actions={(c) => (
                <>
                    <EditButton title="Modifica Cliente">
                        <UpdateForm client={c} />
                    </EditButton>
                    <DeleteButton
                        itemId={c.id}
                        handelDelete={handleDelete}
                    />
                </>
            )}
        />
    );
};

export default TableClients;