'use client';

import { Plus } from "lucide-react";
import TableProjects from "./_components/TableProjects";
import AddProjectForm from "./_components/AddProjectForm";
import { useIsOpen } from "@/hooks/useIsOpen";
import { useGlobalSearch } from "@/hooks/useGlobalSearch";
import { useProjects } from "@/hooks/project/useProjects";
import GlobalSearch from "@/components/GlobalSearch";
import { useState, useEffect } from "react";
import Pagination from "@/components/Pagination";

const page = () => {
    const { isOpen, open } = useIsOpen(false);
    const { search, setSearch } = useGlobalSearch();
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);
    const { data: projects, isLoading, isError, isPlaceholderData } = useProjects({search, status, page});
    const projectsList = projects?.data?? [];
    const pagination = projects?.meta;

    useEffect(() => {
        setPage(1);
    }, [search, status]);

    return (
        <>
            <section className="container mx-auto min-h-screen flex flex-col justify-center">
                <div>
                    <div className="flex! justify-between! max-w-7xl mx-auto">
                        <h1 className="text-3xl font-bold border-b tracking-tight text-center">Progetti</h1>
                        <button onClick={open} className="flex gap-2 border text-[#171717]! px-4 py-2 rounded-md hover:shadow-lg cursor-pointer">
                            <Plus />
                            Crea un progetto
                        </button>
                    </div>
                    <div className="flex! justify-between! max-w-7xl mx-auto items-center">
                        <GlobalSearch
                            value={search}
                            onChange={setSearch}
                        />
                        <span className="text-gray-700">Totale progetti {pagination?.total}</span>
                    </div>
                    <div className="w-full h-120 max-w-7xl mx-auto overflow-x-auto rounded-lg border border-[#d9d7cf] bg-white text-sm shadow-md">
                        <TableProjects
                            projects={projectsList}
                            isError={isError}
                            isLoading={isLoading}
                            setStatus={setStatus}
                        />
                    </div>
                    <div>
                        <Pagination
                            currentPage={pagination?.currentPage ?? 1}
                            lastPage={pagination?.lastPage ?? 1}
                            onPageChange={setPage}
                            total={projects?.meta.total ?? 0} 
                            disabled={isPlaceholderData}
                        />
                    </div>
                </div>
            </section>
            {isOpen && (
                <section onClick={open} className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 bg-opacity-50">
                    <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">Aggiungi Progetto</h2>
                        <AddProjectForm />
                    </div>
                </section>
            )}
        </>
    )
}

export default page
