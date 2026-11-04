import { useState, ReactNode } from "react";

interface EditButtonProps {
    children: ReactNode;
    title: string;
}

const EditButton = ({ children, title }: EditButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpenModal = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <button
                onClick={handleOpenModal}
                className="bg-amber-300 px-4 py-2 cursor-pointer hover:text-white rounded shadow-lg"
            >
                Edit
            </button>

            {isOpen && (
                <div
                    onClick={handleOpenModal}
                    className="fixed inset-0 flex items-center justify-center z-50 bg-black/80"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl"
                    >
                        <h2 className="text-xl font-bold mb-4 text-gray-700 text-center">
                            {title}
                        </h2>

                        {children}
                    </div>
                </div>
            )}
        </>
    );
};

export default EditButton;