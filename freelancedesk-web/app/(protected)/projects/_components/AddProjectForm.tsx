import { FormField } from "@/components/form/FormField";
import { FormFeedback } from "@/components/form/FormFeedBack";
import { useCreateProject } from "../../../../hook/project/useCreateProject";
import { useState } from "react";
import { ProjectFormData } from "@/types";
import { useClients } from "@/hook/client/useClients";

const AddProjectForm = () => {
    const useCreateMutation = useCreateProject();
    const { data: clients } = useClients();
    const [formData, setFormData] = useState<ProjectFormData>({
        name: "",
        description: "",
        status: "draft",
        hourlyRate: "",
        startedAt: "",
        deadline: "",
        clientId: ""
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        useCreateMutation.mutate({
            clientId: Number(formData.clientId),
            data: {
                name: formData.name,
                description: formData.description,
                status: formData.status,
                hourlyRate: formData.hourlyRate,
                startedAt: formData.startedAt,
                deadline: formData.deadline,

            },
        }, {
            onSuccess: () => {
                setFormData({
                    name: "",
                    description: "",
                    status: "draft",
                    hourlyRate: "",
                    startedAt: "",
                    deadline: "",
                    clientId: ""
                });
                setTimeout(() => useCreateMutation.reset(), 3000);
            }
        });
    };
   
    
    return (
        <>
            <form className="" onSubmit={handleSubmit}>
                <select
                    value={formData.clientId}
                    onChange={handleInputChange}
                    name="clientId"
                    className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700 mb-4"
                >
                    <option value="">Seleziona un cliente</option>

                    {clients?.map((client) => (
                        <option key={client.id} value={client.id}>
                            {client.name}
                        </option>
                    ))}
                </select>
                <div className="mb-4">
                    <FormField label="Nome" name="name" value={formData.name} onChange={handleInputChange} />
                </div>
                <div className="mb-4">
                    <FormField label="Descrizione" name="description" value={formData.description || ''} onChange={handleInputChange} />
                </div>
                <div className="mb-4">
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                        Stato
                    </label>

                    <select
                        id="status"
                        name="status"
                        className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700"
                        value={formData.status}
                        onChange={handleInputChange}
                    >
                        <option value="draft">Bozza</option>
                        <option value="active">Attivo</option>
                        <option value="completed">Completato</option>
                        <option value="cancelled">Annullato</option>
                    </select>
                </div>
                <div className="mb-4">
                    <FormField label="Prezzo orario" name="hourlyRate" type="number" value={formData.hourlyRate || ''} onChange={handleInputChange} />

                </div>
                <div className="mb-4">
                    <FormField label="Inizio" name="startedAt" as="input" type="date" value={formData.startedAt || ''} onChange={handleInputChange} />
                </div>

                <div className="mb-4">
                    <FormField label="Scadenza" name="deadline" as="input" type="date" value={formData.deadline || ''} onChange={handleInputChange} />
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

export default AddProjectForm
