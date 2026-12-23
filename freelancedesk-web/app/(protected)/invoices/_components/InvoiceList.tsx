import { memo } from "react";
import InvoiceCard from "./InvoiceCard";
import { Invoice } from "@/types";
import { useDeleteInvoice } from "@/hooks/invoices/useDeleteInvoice";
type InvoiceListProps = {
    invoices: Invoice[];
};

const InvoiceList = memo(({ invoices }: InvoiceListProps) => {
    const useDeleteMutation = useDeleteInvoice();
    return (
        <div className="space-y-4">
            {invoices.map((invoice) => (
                <InvoiceCard
                    key={invoice.id}
                    invoice={invoice}
                />
            ))}
           
        </div>
    );
});

export default InvoiceList;