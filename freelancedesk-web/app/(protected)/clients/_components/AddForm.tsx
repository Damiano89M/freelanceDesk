import { useCreateClient } from "../../../../hook/client/useCreateClient";
import { useState } from "react";

const AddForm = () => {
    const useCreateMutation = useCreateClient();
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        phone: 0,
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
                phone: 0,
                notes: ""
            });
        }
    });
    };

    return (
        <>
            <form className="" onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Nome</label>
                    <input 
                    onChange={handleInputChange} 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700" />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Company</label>
                    <input 
                    onChange={handleInputChange} 
                    type="text" 
                    name="company" 
                    value={formData.company}
                    className="w-full 
                    border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700" />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                     onChange={handleInputChange} 
                     type="email" 
                     name="email" 
                     value={formData.email}
                     className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700" />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input 
                    onChange={handleInputChange} 
                    type="tel" 
                    name="phone" 
                    value={formData.phone}
                    className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700" />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Notes</label>
                    <textarea 
                    onChange={handleInputChange}
                    name="notes" 
                    value={formData.notes}
                    className="w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 text-gray-700"></textarea>
                </div>
                <button type="submit" className="w-full text-center cursor-pointer bg-[#16213e] text-white px-4 py-2 rounded-md hover:bg-[#2d3748]">
                    Aggiungi
                </button>
                {
                    useCreateMutation.isSuccess && (
                        <div>
                            <span className="text-sm text-green-500">Cliente Aggiunto con successo</span>
                        </div>
                    )
                }
                {
                    useCreateMutation.isError && (
                        <div>
                            <span className="text-sm text-red-500">Qualcosa nella creazione è andato storto</span>
                        </div>
                    )
                }
            </form>
        </>
    )
}

export default AddForm
