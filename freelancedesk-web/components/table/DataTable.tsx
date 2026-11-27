'use client';

import { memo, ReactNode } from 'react';

export type Column<T> = {
    key: string;
    header: string;
    /** Come renderizzare la cella. Se omesso, usa row[key]. */
    render?: (row: T) => ReactNode;
    headerRender?: () => ReactNode;
    className?: string;       // classi extra per la cella
    headerClassName?: string; // classi extra per l'intestazione
};

type DataTableProps<T> = {
    columns: Column<T>[];
    data: T[] | undefined;
    getRowKey: (row: T) => string | number;
    isLoading?: boolean;
    isError?: boolean;
    errorMessage?: string;
    emptyMessage?: string;
    loadingFallback?: ReactNode;
    actions?: (row: T) => ReactNode; // colonna azioni (modifica/elimina)
};

function DataTableComponents<T>({
    columns,
    data,
    getRowKey,
    isLoading,
    isError,
    errorMessage = 'Errore nel caricamento dei dati.',
    emptyMessage = 'Nessun elemento trovato.',
    loadingFallback,
    actions,
}: DataTableProps<T>) {
    if (isLoading) return <>{loadingFallback ?? <p className="py-10 text-center text-sm text-gray-500">Caricamento…</p>}</>;

    if (isError) {
        return (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center text-sm text-red-700">
                {errorMessage}
            </div>
        );
    }


    return (
        <div className="h-full overflow-x-auto rounded-xl border border-[#d9d7cf] bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                    <tr className="bg-[#f3f2ee] text-left text-xs font-semibold uppercase tracking-wide text-gray-600">
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                scope="col"
                                className={`px-4 py-3 ${col.headerClassName ?? ''}`}
                            >
                                {col.headerRender ?
                                    col.headerRender() 
                                    : col.header 
                                }
                            </th>
                        ))}
                        {actions && (
                            <th scope="col" className="px-4 py-3 text-right">
                                Azioni
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#ebe9e2]">
                    {data && data.length > 0 ? (
                        data.map((row) => (
                            <tr
                                key={getRowKey(row)}
                                className="transition-colors hover:bg-[#faf9f6]"
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={`px-4 py-3 text-gray-800 ${col.className ?? ''}`}
                                    >
                                        {col.render
                                            ? col.render(row)
                                            : String((row as Record<string, unknown>)[col.key] ?? '—')}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">{actions(row)}</div>
                                    </td>
                                )}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length + (actions ? 1 : 0)}
                                className="px-4 py-10 text-center text-gray-500"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export const DataTable = memo(DataTableComponents) as typeof DataTableComponents;