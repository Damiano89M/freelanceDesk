import { http } from "@/api/http";
import { CreateInvoice, Invoice } from "@/types";

export async function fetchInvoices(): Promise<Invoice[]> {
    const response = await http.get<{ data: Invoice[] }>(`/api/invoices`);
    return response.data.data;
}

export async function addInvoice(clientId: number, invoice: CreateInvoice): Promise<Invoice> {
    const response = await http.post<Invoice>(`/api/clients/${clientId}/invoices`, invoice);
    return response.data;
}

export async function updateInvoice(invoiceId: number, invoice: CreateInvoice): Promise<Invoice> {
    const response = await http.put<Invoice>(`/api/invoices/${invoiceId}`, invoice);
    return response.data;
}

export async function deleteInvoice(invoiceId: number): Promise<void> {
    await http.delete<Invoice>(`/api/invoices/${invoiceId}`);
}
export async function getInvoiceById(invoiceId: number): Promise<Invoice> {
    const response = await http.get<Invoice>(`/api/invoices/${invoiceId}`);
    return response.data;
}

export const downloadInvoicePdf = async (invoiceId: number) => {
    const response = await http.get(
        `/api/invoices/${invoiceId}/pdf`, {
        responseType: 'blob'
    }
    );

    const url = window.URL.createObjectURL(
        new Blob([response.data], { type: 'application/pdf' })
    );
    
    const link = document.createElement('a');

    link.href = url;
    link.download = `fattura-${invoiceId}.pdf`;

    document.body.appendChild(link);
    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);
};
