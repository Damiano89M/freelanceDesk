'use client';

import { Plus } from "lucide-react";
import { useState } from "react";
import TableProjects from "./_components/TableProjects";
import AddProjectForm from "./_components/AddProjectForm";
//import AddForm from "./_components/AddForm";

const page = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpenModal = () => {
        setIsOpen(!isOpen);
    }
    return (
        <>
            <div className="container mx-auto min-h-screen flex flex-col justify-center">
                <div>
                    <div className="flex! justify-between! max-w-7xl mx-auto mb-4">
                        <h1 className="text-3xl font-bold border-b tracking-tight text-center">Progetti</h1>
                        <button onClick={handleOpenModal} className="flex gap-2 border text-[#171717]! px-4 py-2 rounded-md hover:bg-[#2d3748]">
                            <Plus />
                            Crea un progetto
                        </button>
                    </div>
                    <div className="w-full h-120 max-w-7xl mx-auto overflow-x-auto rounded-lg border border-[#d9d7cf] bg-white text-sm shadow-md">
                        <TableProjects />
                    </div>
                </div>
            </ div>
            {isOpen && (
                <div onClick={handleOpenModal} className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 bg-opacity-50">
                    <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">Aggiungi Progetto</h2>
                        <AddProjectForm />
                    </div>
                </div>
            )}
        </>
    )
}

export default page
