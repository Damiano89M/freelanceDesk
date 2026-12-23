
'use client';

import { ChevronDown, Download, Pencil, Trash,  } from 'lucide-react';
import { Quote } from '@/types';
import { downloadQuotePdf } from "@/services/quotes";
import { formatRate } from '@/utils/formatRate';
import { useIsOpen } from '@/hooks/useIsOpen';
import { StatusBadge } from '@/components/StatusBadge';
import { useDeleteQuote } from '@/hooks/quotes/useDeleteQuote';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import UpdateQuoteForm from './UpdateQuoteForm';

type QuoteCardProps = {
    quote: Quote;
};

const QuoteCard = ({ quote }: QuoteCardProps) => {
    const { isOpen, open } = useIsOpen(false);
    const { mutate: deleteQuote } = useDeleteQuote();

    return (
        <Accordion>
            <AccordionItem
                value={`quote-${quote.id}`}
                className="border rounded-xl px-5 shadow-sm bg-white"
            >
                <AccordionTrigger className="hover:no-underline">

                    <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-3 pr-4">

                        <div className="space-y-1 text-left">
                            <div className="flex items-center gap-3">
                                <h3 className="font-semibold text-lg">
                                    {quote.number}
                                </h3>
                                <StatusBadge status={quote.status} />
                            </div>
                            <div>
                                <span className="text-md font-semibold text-gray-500">
                                    <strong className='text-black'>Cliente:</strong> {quote.client?.name ?? 'N/A'}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500">
                                Emesso il {quote.issuedAt}
                            </p>
                        </div>

                        <div className="text-left md:text-right">
                            <p className="text-xs text-gray-500">
                                Totale preventivo
                            </p>

                            <p className="font-bold text-lg">
                                {formatRate(quote.total)}
                            </p>

                        </div>

                    </div>

                </AccordionTrigger>

                <AccordionContent>

                    <div className="border-t pt-4 space-y-5">

                        {/* VOCI DEL PREVENTIVO */}
                        <div>
                            <h4 className="font-semibold mb-3">
                                Dettaglio voci
                            </h4>

                            <div className="space-y-3">
                                {quote.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {item.description}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {item.quantity} x {formatRate(item.unitPrice)}
                                                {' '} · IVA {item.taxRate}%
                                            </p>
                                        </div>

                                        <p className="font-semibold">
                                            {formatRate(item.total)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* RIEPILOGO */}
                        <div className="flex justify-end">
                            <div className="w-full sm:w-72 space-y-2">

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Imponibile
                                    </span>
                                    <span>
                                        {formatRate(quote.subTotal)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        IVA
                                    </span>
                                    <span>
                                        {formatRate(quote.taxAmount)}
                                    </span>
                                </div>

                                <div className="flex justify-between border-t pt-2 font-bold text-base">
                                    <span>Totale</span>
                                    <span>
                                        {formatRate(quote.total)}
                                    </span>
                                </div>

                            </div>
                        </div>

                        {/* NOTE */}
                        {quote.notes && (
                            <div>
                                <h4 className="font-semibold mb-1">
                                    Note
                                </h4>

                                <p className="text-sm text-gray-500">
                                    {quote.notes}
                                </p>
                            </div>
                        )}

                        {/* AZIONI */}
                        <div className="flex flex-wrap justify-end gap-2 border-t pt-4">

                            <button
                                type="button"
                                className="flex items-center gap-2 border rounded-md px-3 py-2 text-sm hover:bg-gray-50"
                                onClick={open}
                            >
                                <Pencil size={16} />
                                Modifica
                            </button>

                            <button
                                onClick={() => { deleteQuote(quote.id) }}
                                type="button"
                                className="flex items-center gap-2 border rounded-md px-3 py-2 text-sm hover:bg-gray-50"
                            >
                                <Trash size={16} />
                                Elimina Preventivo
                            </button>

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

                                        <UpdateQuoteForm quote={quote} />
                                    </div>
                                </section>
                            )}

                            <button
                                type="button"
                                onClick={() => downloadQuotePdf(quote.id)}
                                className="flex items-center gap-2 bg-gray-900 text-white rounded-md px-3 py-2 text-sm hover:bg-gray-700"
                            >
                                <Download size={16} />
                                Scarica PDF
                            </button>

                        </div>

                    </div>

                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
};

export default QuoteCard;
