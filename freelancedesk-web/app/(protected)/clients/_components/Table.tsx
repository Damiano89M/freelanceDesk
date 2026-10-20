'use client';

import { useClients } from "@/hook/client/useClients";
import LoadingTable from "./LoadingTable";

const Table = () => {

    const {
        data: clients,
        isLoading,
        isError,
    } = useClients();

    if (isLoading) {
        return (
            <LoadingTable />
        )
    }

    if (isError) {
        return <p className="text-center h-screen">Errore nel caricamento dei clienti.</p>;
    }
    return (
        <>
            <table className="w-full border-collapse border border-[#d9d7cf]">
                <thead>
                    <tr className="bg-[#e0e0e0]">
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Id</th>
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Nome</th>
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Company</th>
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Email</th>
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Phone</th>
                        <th className="border border-[#d9d7cf] px-4 py-2 text-left">Notes</th>
                    </tr>
                </thead>
                <tbody>
                    {clients?.map((client) => (
                        <tr key={client.id}>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.id}</td>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.name}</td>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.company}</td>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.email}</td>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.phone}</td>
                            <td className="border border-[#d9d7cf] px-4 py-2">{client.notes}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default Table
