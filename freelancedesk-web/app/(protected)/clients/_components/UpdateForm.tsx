import { Client } from "@/types";
import { useUpdateClient } from "../../../../hooks/client/useUpdateClient";
import { useState } from "react";
import { FormField } from "@/components/form/FormField";
import { FormFeedback } from "@/components/form/FormFeedBack";

interface UpdateFormProps {
    client: Client;
}

const UpdateForm = ({ client }: UpdateFormProps) => {
    const useUpdateMutation = useUpdateClient();
    const [formData, setFormData] = useState({
        name: client.name,
        company: client.company ?? "",
        email: client.email ?? "",
        phone: client.phone?.toString() ?? "",
        notes: client.notes ?? "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        useUpdateMutation.mutate({
            id: client.id,
            data: formData,
        },
            {
                onSuccess: () => {
                    setFormData({
                        name: "",
                        company: "",
                        email: "",
                        phone: "",
                        notes: ""
                    });
                    setTimeout(() => useUpdateMutation.reset(), 3000);
                }
            });
    };

    return (
        <>
            <form className="" onSubmit={handleSubmit}>
                <div className="mb-4">
                    <FormField label="Nome" name="name" value={formData.name} onChange={handleInputChange} />
                </div>
                <div className="mb-4">
                    <FormField label="Azienda" name="company" value={formData.company} onChange={handleInputChange} />
                </div>
                <div className="mb-4">

                    <FormField label="Email" name="email" value={formData.email} onChange={handleInputChange} />

                </div>
                <div className="mb-4">
                    <FormField label="Telefono" name="phone" type="number" value={formData.phone} onChange={handleInputChange} />

                </div>
                <div className="mb-4">
                    <FormField label="Note" name="notes" as="textarea" value={formData.notes} onChange={handleInputChange} />

                </div>
                <button type="submit" className="w-full text-center cursor-pointer bg-[#16213e] text-white px-4 py-2 rounded-md hover:bg-[#2d3748]">
                    Aggiorna
                </button>
                <FormFeedback
                    mutation={useUpdateMutation}
                    successMessage="Cliente aggiornato con successo"
                    errorMessage="Qualcosa nell'aggiornamento è andato storto"
                />
            </form>
        </>
    )
}

export default UpdateForm
