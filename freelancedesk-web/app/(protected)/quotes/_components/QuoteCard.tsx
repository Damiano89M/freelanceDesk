
'use client';

import { ChevronDown, Download, Pencil, FileText } from 'lucide-react';
import { Quote } from '@/types';
import {downloadQuotePdf} from "@/services/quotes";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

type QuoteCardProps = {
    quote: Quote;
};

const QuoteCard = ({ quote }: QuoteCardProps) => {

    const formatPrice = (value: number | string) => {
        return new Intl.NumberFormat('it-IT', {
            style: 'currency',
            currency: 'EUR',
        }).format(Number(value));
    };

    const statusStyles: Record<string, string> = {
        draft: 'bg-gray-100 text-gray-700',
        sent: 'bg-blue-100 text-blue-700',
        accepted: 'bg-green-100 text-green-700',
        rejected: 'bg-red-100 text-red-700',
        expired: 'bg-orange-100 text-orange-700',
    };

    const handleDownloadPdf = async () => {
        await downloadQuotePdf(quote.id);
    };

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

                                <span className={`text-xs px-2 py-1 rounded-full ${statusStyles[quote.status] ?? statusStyles.draft}`}>
                                    {quote.status}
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
                                {formatPrice(quote.total)}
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
                                                {item.quantity} x {formatPrice(item.unitPrice)}
                                                {' '} · IVA {item.taxRate}%
                                            </p>
                                        </div>

                                        <p className="font-semibold">
                                            {formatPrice(item.total)}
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
                                        {formatPrice(quote.subTotal)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        IVA
                                    </span>
                                    <span>
                                        {formatPrice(quote.taxAmount)}
                                    </span>
                                </div>

                                <div className="flex justify-between border-t pt-2 font-bold text-base">
                                    <span>Totale</span>
                                    <span>
                                        {formatPrice(quote.total)}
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
                            >
                                <Pencil size={16} />
                                Modifica
                            </button>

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
