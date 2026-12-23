import { FormField } from "@/components/form/FormField";
import { FormFeedback } from "@/components/form/FormFeedBack";
import { useState } from "react";
import { useClients } from "@/hooks/client/useClients";
import { useUpdateInvoice } from "@/hooks/invoices/useUpdateInvoice";
import { Invoice } from "@/types";

interface UpdateQuoteFormProps {
    invoice: Invoice;
}

const UpdateInvoiceForm = ({ invoice }: UpdateQuoteFormProps) => {
    console.log(invoice)
    const { data: clients } = useClients();
    const useUpdateMutation = useUpdateInvoice();
    const [formData, setFormData] = useState({
        client: invoice.client?.name ?? "",
        status: invoice.status as "draft" | "sent" | "paid" | "overdue" | "cancelled",
        issued_at: invoice.issuedAt ?? "",
        due_at: invoice.dueAt ?? "",
        notes: invoice.notes ?? "",
        items: [
            {
                description: invoice.items?.[0]?.description ?? "",
                quantity: invoice.items?.[0]?.quantity ?? 1,
                unit_price: invoice.items?.[0]?.unitPrice ?? 0,
                tax_rate: invoice.items?.[0]?.taxRate ?? 0
            }
        ]
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleItemChange = (index: number, field: string, value: string | number) => {
        const updatedItems = [...formData.items];
        updatedItems[index] = {
            ...updatedItems[index],
            [field]: value
        };

        setFormData(prevState => ({
            ...prevState,
            items: updatedItems
        }));
    };

    const addItem = () => {
        setFormData(prevState => ({
            ...prevState,
            items: [
                ...prevState.items,
                {
                    description: "",
                    quantity: 1,
                    unit_price: 0,
                    tax_rate: 0
                }
            ]
        }));
    };

    const removeItem = (index: number) => {
        setFormData(prevState => ({
            ...prevState,
            items: prevState.items.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        useUpdateMutation.mutate({
            invoiceId: invoice.id,
            data: {
                status: formData.status,
                issuedAt: formData.issued_at,
                dueAt: formData.due_at,
                notes: formData.notes,
                items: formData.items.map(item => ({
                    description: item.description,
                    quantity: Number(item.quantity),
                    unitPrice: Number(item.unit_price),
                    taxRate: Number(item.tax_rate)
                }))
            }

        }, {
            onSuccess: () => {
                setFormData({
                    client: "",
                    status: "draft",
                    issued_at: "",
                    due_at: "",
                    notes: "",
                    items: [
                        {
                            description: "",
                            quantity: 1,
                            unit_price: 0,
                            tax_rate: 0
                        }
                    ]
                });
                setTimeout(() => useUpdateMutation.reset(), 3000);
            }
        });
    };

    return (
        <>

            <form className="w-full mx-auto max-w-2xl border p-4 rounded shadow" onSubmit={handleSubmit}>
                {/* <select
                    value={formData.clientId}
                    onChange={handleInputChange}
                    name="clientId"
                    className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700 mb-4 p-2"
                >
                    <option value="">Seleziona un cliente</option>

                    {clients?.data?.map((client) => (
                        <option key={client.id} value={client.id}>
                            {client.name}
                        </option>
                    ))}
                </select> */}
                <div className="mb-4">
                    <FormField
                        label="Cliente"
                        name="name"
                        type="text"
                        value={formData.client}
                        onChange={handleInputChange}
                        disabled
                    />
                </div>

                {/* Stato preventivo */}
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stato</label>
                    <select
                        name="status"
                        onChange={handleInputChange}
                        value={formData.status}
                        className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700 p-2"
                    >
                        <option value="draft">Bozza</option>
                        <option value="sent">Inviato</option>
                        <option value="paid">Pagata</option>
                        <option value="overdue">In Ritardo</option>
                        <option value="cancelled">Cancellata</option>
                    </select>
                </div>

                {/* Data emissione */}
                <div className="mb-4">
                    <FormField
                        label="Data emissione"
                        name="issued_at"
                        type="date"
                        value={formData.issued_at}
                        onChange={handleInputChange}
                    />
                </div>

                {/* Data scadenza */}
                <div className="mb-4">
                    <FormField
                        label="Data scadenza"
                        name="due_at"
                        type="date"
                        value={formData.due_at}
                        onChange={handleInputChange}
                    />
                </div>

                {/* Note */}
                <div className="mb-4">
                    <FormField
                        label="Note"
                        name="notes"
                        as="textarea"
                        value={formData.notes}
                        onChange={handleInputChange}
                    />
                </div>


                {/* Voci preventivo */}
                <div className="mb-4">
                    <h3 className="font-semibold mb-3">Voci del preventivo</h3>

                    {formData.items.map((item, index) => (
                        <div key={index} className="border rounded-lg p-4 mb-3">

                            <div className="flex justify-between items-center mb-3">
                                <h4 className="font-medium">Voce {index + 1}</h4>

                                {formData.items.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        className="text-red-600 text-sm hover:underline"
                                    >
                                        Rimuovi
                                    </button>
                                )}
                            </div>

                            <div className="mb-3">
                                <label>Descrizione</label>
                                <input
                                    type="text"
                                    value={item.description}
                                    onChange={(e) =>
                                        handleItemChange(index, 'description', e.target.value)
                                    }
                                    className="w-full border rounded p-2"
                                    required
                                    maxLength={255}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label>Quantità</label>
                                    <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            handleItemChange(index, 'quantity', e.target.value)
                                        }
                                        className="w-full border rounded p-2"
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Prezzo unitario (€)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={item.unit_price}
                                        onChange={(e) =>
                                            handleItemChange(index, 'unit_price', e.target.value)
                                        }
                                        className="w-full border rounded p-2"
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tassazione</label>
                                    <select
                                        name="tax_rate"
                                        onChange={(e) =>
                                            handleItemChange(index, 'tax_rate', e.target.value)
                                        }
                                        className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700 p-2"
                                    >
                                        <option value="0">0</option>
                                        <option value="10">10</option>
                                        <option value="15">15</option>
                                        <option value="22">22</option>
                                    </select>
                                </div>
                            </div>

                            <div className="text-right mt-3 text-sm font-medium">
                                Subtotale: € {(Number(item.quantity) * Number(item.unit_price)).toFixed(2)}
                            </div>

                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addItem}
                        className="border border-[#16213e] text-[#16213e] px-4 py-2 rounded-md hover:bg-gray-100"
                    >
                        + Aggiungi voce
                    </button>
                </div>


                {/* Totale */}
                <div className="text-right font-bold text-lg mb-4">
                    Totale: € {formData.items.reduce(
                        (total, item) =>
                            total + Number(item.quantity) * Number(item.unit_price),
                        0
                    ).toFixed(2)}
                </div>

                <button
                    type="submit"
                    className="w-full text-center cursor-pointer bg-[#16213e] text-white px-4 py-2 rounded-md hover:bg-[#2d3748]"
                >
                    Aggiorna Fattura
                </button>

                <FormFeedback
                    mutation={useUpdateMutation}
                    successMessage="Fattura Aggiornata con successo"
                    errorMessage="Qualcosa nell'aggiornamento è andato storto"
                />

            </form>

        </>
    )
}

export default UpdateInvoiceForm
