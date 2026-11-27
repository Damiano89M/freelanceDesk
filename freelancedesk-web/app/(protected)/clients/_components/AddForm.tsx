import { FormField } from "@/components/form/FormField";
import { FormFeedback } from "@/components/form/FormFeedBack";
import { useCreateClient } from "../../../../hooks/client/useCreateClient";
import { useState } from "react";

const AddForm = () => {
    const useCreateMutation = useCreateClient();
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        phone: "",
        notes: ""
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
        useCreateMutation.mutate(formData, {
            onSuccess: () => {
                setFormData({
                    name: "",
                    company: "",
                    email: "",
                    phone: "",
                    notes: ""
                });
                setTimeout(() => useCreateMutation.reset(), 3000);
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
                    Aggiungi
                </button>
                <FormFeedback
                    mutation={useCreateMutation}
                    successMessage="Cliente aggiunto con successo"
                    errorMessage="Qualcosa nella creazione è andato storto"
                />
            </form>
        </>
    )
}

export default AddForm
