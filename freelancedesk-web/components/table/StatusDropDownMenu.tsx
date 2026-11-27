
interface StatusDropDownMenuProps {
    setStatus: (value: string) => void;
}

const StatusDropDownMenu = ({ setStatus }: StatusDropDownMenuProps) => {

    const buttonStatus = [
        { name: 'Tutti', value: '' },
        { name: 'Attivo', value: 'active' },
        { name: 'Completato', value: 'completed' },
        { name: 'Bozza', value: 'draft' },
        { name: 'Annullato', value: 'cancelled' }
    ];

    return (
        <div className="w-36 bg-white border rounded shadow-lg absolute top-7 left-0 z-50 flex flex-col">
            {buttonStatus.map((button) => (
                <button
                    type="button"
                    key={button.value || 'all'}
                    onClick={() => setStatus(button.value)}
                    className="border-b w-full p-2 hover:bg-gray-100 text-left"
                >
                    {button.name}
                </button>
            ))}
        </div>
    );
};

export default StatusDropDownMenu;