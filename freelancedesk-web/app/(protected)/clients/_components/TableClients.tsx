'use client';

import { Column, DataTable } from '@/components/table/DataTable';
import { Client } from '@/types';
import LoadingTable from './LoadingTable';
import DeleteButton from '../../../../components/table/DeleteButton';
import EditButton from '../../../../components/table/EditButton';
import { useDeleteClient } from "@/hooks/client/useDeleteClient";
import UpdateForm from './UpdateForm';
import { useCallback} from 'react';
import DetailsButton from '@/components/table/DetailsButton';



interface TableClientsProps {
    clients: Client[] | undefined;
    isLoading: boolean ;
    isError: boolean;
}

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

const loadingFallback = <LoadingTable />;

const TableClients = ({ clients, isLoading, isError }: TableClientsProps) => {

    const { mutate: deleteClient } = useDeleteClient();

    const handleDelete = useCallback((id: number) => {
        deleteClient(id);
    }, [deleteClient]);

    // Riferimento stabile alla funzione
    const getRowKey = useCallback(
        (c: Client) => c.id ?? c.name ?? 'unknown',
        []
    );

    // Riferimento stabile alla funzione
    const renderActions = useCallback((c: Client) => (
        <>
            <EditButton title="Modifica Progetto">
                <UpdateForm client={c} />
            </EditButton>

            <DeleteButton
                itemId={c.id}
                handelDelete={handleDelete}
            />

            <DetailsButton href={`/clients/${c.id}`} />
        </>
    ), [handleDelete]);


    return (
        <>
            
            <DataTable
                columns={columns}
                data={clients}
                getRowKey={getRowKey}
                isLoading={isLoading}
                isError={isError}
                errorMessage="Errore nel caricamento dei clienti."
                emptyMessage="Nessun cliente presente."
                loadingFallback={loadingFallback}
                actions={renderActions}
            />
        </>
    );
};

export default TableClients;