import { http } from "@/api/http";
import { Quote, CreateQuote } from "@/types";

export async function fetchQuotes(): Promise<Quote[]> {
    const response = await http.get<{ data: Quote[] }>(`/api/quotes`);
    return response.data.data;
}

export async function addQuote(clientId: number, quote: CreateQuote): Promise<Quote> {
    const response = await http.post<Quote>(`/api/clients/${clientId}/quotes`, quote);
    return response.data;
}

export async function updateQuote(quoteId: number, quote: CreateQuote): Promise<Quote> {
    const response = await http.put<Quote>(`/api/quotes/${quoteId}`, quote);
    return response.data;
}

export async function deleteQuote(quoteId: number): Promise<void> {
    await http.delete<Quote>(`/api/quotes/${quoteId}`);
}
export async function getQuoteById(quoteId: number): Promise<Quote> {
    const response = await http.get<Quote>(`/api/quotes/${quoteId}`);
    return response.data;
}

export const downloadQuotePdf = async (quoteId: number) => {
    const response = await http.get(
        `/api/quotes/${quoteId}/pdf`, {
        responseType: 'blob'
    }
    );

    const url = window.URL.createObjectURL(
        new Blob([response.data], { type: 'application/pdf' })
    );
    
    const link = document.createElement('a');

    link.href = url;
    link.download = `preventivo-${quoteId}.pdf`;

    document.body.appendChild(link);
    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);
};
