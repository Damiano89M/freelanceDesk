'use client';

import { Plus } from "lucide-react";
import { useIsOpen } from "@/hooks/useIsOpen";
import AddInvoiceForm from "./_components/AddInvoiceForm";
import { useInvoices } from "@/hooks/invoices/useInvoices";
import InvoiceList from "./_components/InvoiceList";

const page = () => {
    const { isOpen, open } = useIsOpen(false);
    const { data: invoices, isLoading, isError } = useInvoices();

    if (isLoading) return <p>Caricamento...</p>;

    if (isError) return <p>Errore nel caricamento dei preventivi.</p>;
    return (
        <>
            <section className="container mx-auto min-h-screen flex flex-col py-4 gap-4">
                <div>
                    <div className="flex! justify-between! items-center! max-w-7xl mx-auto ">
                        <h1 className="text-3xl font-bold tracking-tight text-center border-b">Preventivi</h1>
                        <button onClick={open} className="flex gap-2 border text-[#171717]! px-4 py-2 rounded-md hover:shadow-lg cursor-pointer">
                            <Plus />
                            Crea preventivo
                        </button>
                    </div>
                    <div className="max-w-7xl mx-auto mt-4">
                        <InvoiceList invoices={invoices ?? []} />
                    </div>
                </div>
            </section>
            {isOpen && (
                <section
                    onClick={open}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-7xl max-h-[90vh] overflow-y-auto"
                    >
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">
                            Aggiungi Preventivo
                        </h2>

                        <AddInvoiceForm />
                    </div>
                </section>
            )}
        </>
    )
}

export default page
