'use client';

import { Plus } from "lucide-react";
import { useIsOpen } from "@/hooks/useIsOpen";
import AddQuoteForm from "./_components/AddQuoteForm";
import { useQuotes } from "@/hooks/quotes/useQuote";
import QuoteList from "./_components/QuoteList";

const page = () => {
    const { isOpen, open } = useIsOpen(false);
    const { data: quotes, isLoading, isError } = useQuotes();
console.log('quotes', quotes);
    if (isLoading) return <p>Caricamento...</p>;

    if (isError) return <p>Errore nel caricamento dei preventivi.</p>;
    return (
        <>
            <section className="container mx-auto min-h-screen">
                <h1 className="text-3xl font-bold border-b tracking-tight text-center mb-4">Preventivi</h1>
                <div className="flex! justify-center! items-center max-w-7xl mx-auto h-screen">
                    <button onClick={open} className="flex gap-2 border text-[#171717]! px-4 py-2 rounded-md hover:shadow-lg cursor-pointer">
                        <Plus />
                        Crea preventivo
                    </button>
                </div>
                <QuoteList quotes={quotes ?? []} />
                {/* <AddQuoteForm /> */}
            </section>
            {isOpen && (
                <section onClick={open} className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 bg-opacity-50">
                    <div onClick={(e) => e.stopPropagation()} className="bg-white p-6 rounded-lg shadow-lg w-full max-w-7xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">Aggiungi Preventivo</h2>
                        <AddQuoteForm />
                    </div>
                </section>
            )}
        </>
    )
}

export default page
