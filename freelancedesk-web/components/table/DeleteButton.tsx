'use client';
import { useDeleteClient } from "@/hooks/client/useDeleteClient";

interface DeleteButtonProps {
    itemId: number;
    handelDelete: (id: number) => void;
}

const DeleteButton = ({itemId, handelDelete}: DeleteButtonProps) => {
    
    return (
        <>
            <button
            onClick={ () => handelDelete(itemId)}
             className="bg-red-500 px-4 py-2 cursor-pointer hover:text-white rounded shadow-lg">
                Delete
            </button>
        </>
    )
}

export default DeleteButton
