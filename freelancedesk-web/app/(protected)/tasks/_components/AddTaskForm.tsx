import { FormField } from '@/components/form/FormField';
import { FormEvent, useState } from 'react';
import { CreateTask } from '@/types';
import { FormFeedback } from '@/components/form/FormFeedBack';
import { useCreateTask } from '@/hooks/tasks/useCreateTask';

interface AddTaskFormProps {
    projectId: number;
}

const AddTaskForm = ({projectId}: AddTaskFormProps) => {
    const useCreateMutation = useCreateTask();
    const [formData, setFormData] = useState<CreateTask>({
        title: "",
        description: "",
        status: "draft",
        estimatedHours: ""

    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const hanldeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        useCreateMutation.mutate({
            projectId: projectId,
            data: {
                title: formData.title,
                description: formData.description,
                status: formData.status,
                estimatedHours: formData.estimatedHours
            }
        }, {
            onSuccess: () => {
                setFormData({
                    title: "",
                    description: "",
                    status: "draft",
                    estimatedHours: ""
                })
                setTimeout(() => useCreateMutation.reset(), 3000);
            }
        }
        )
    }
    return (
        <>
            <form className="mt-4 space-y-4" onSubmit={hanldeSubmit}>
                <FormField label="Titolo" name="title" type="text" as='input' onChange={handleChange} value={formData.title} />
                <FormField label="Descrizione" name="description" type="textarea" as='textarea' value={formData.description || ''} onChange={handleChange} />
                <FormField label="Ore stimate" name="estimatedHours" type="number" as='input' value={formData.estimatedHours || ''} onChange={handleChange} />
                <div className="mb-4">
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                        Stato
                    </label>

                    <select
                        id="status"
                        name="status"
                        className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="draft">Bozza</option>
                        <option value="active">Attivo</option>
                        <option value="completed">Completato</option>
                        <option value="cancelled">Annullato</option>
                    </select>
                </div>
                <div className="flex justify-end space-x-2">

                    <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                        Aggiungi Task
                    </button>
                </div>
                <FormFeedback
                    mutation={useCreateMutation}
                    successMessage="Task aggiunto con successo"
                    errorMessage="Qualcosa nella creazione è andato storto"
                />

            </form>
        </>
    )
}

export default AddTaskForm
