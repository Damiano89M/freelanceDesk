'use client';
import TableClients from "./_components/TableClients";
import { Plus } from "lucide-react";
import { useIsOpen } from "@/hooks/useIsOpen";
import AddForm from "./_components/AddForm";
import { useGlobalSearch } from '@/hooks/useGlobalSearch';
import { useClients } from '@/hooks/client/useClients';
import GlobalSearch from "@/components/GlobalSearch";
import Pagination from "@/components/Pagination";
import { useEffect, useState } from "react";

const page = () => {
    const { isOpen, open } = useIsOpen(false);
    const { search, setSearch } = useGlobalSearch()
    const [page, setPage] = useState(1);
    const { data: clients, isLoading, isError, isPlaceholderData } = useClients(search, page);
    const clientsList = clients?.data ?? [];
    const pagination = clients?.meta;

    useEffect(() => {
        setPage(1)
    }, [search])

    return (
        <>
            <section className="container mx-auto min-h-screen flex flex-col justify-center">

                <div>
                    <div className="flex! justify-between! max-w-7xl mx-auto">
                        <h1 className="text-3xl font-bold border-b tracking-tight text-center">Clienti</h1>
                        <button onClick={open} className="flex gap-2 border text-[#171717]! px-4 py-2 rounded-md hover:shadow-lg cursor-pointer">
                            <Plus />
                            Aggiungi Cliente
                        </button>

                    </div>
                    <div className="flex! justify-between! max-w-7xl mx-auto items-center">
                        <GlobalSearch
                            value={search}
                            onChange={setSearch}
                        />
                        <span className="text-gray-700">Totale clienti {pagination?.total}</span>
                    </div>
                    <div className="w-full h-120 max-w-7xl mx-auto overflow-x-auto rounded-lg border border-[#d9d7cf] bg-white text-sm shadow-md">
                        <TableClients
                            clients={clientsList}
                            isLoading={isLoading}
                            isError={isError}
                        />
                    </div>
                    <div>
                        <Pagination
                            currentPage={pagination?.currentPage ?? 1}
                            lastPage={pagination?.lastPage ?? 1}
                            onPageChange={setPage}
                            total={clients?.meta.total ?? 0}
                            disabled={isPlaceholderData}
                        />
                    </div>
                </div>
            </section>
            {isOpen && (
                <section onClick={open} className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 bg-opacity-50">
                    <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">Aggiungi Cliente</h2>
                        <AddForm />
                    </div>
                </section>
            )}
        </>
    )
}

export default page
