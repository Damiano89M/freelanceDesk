import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Dispatch, SetStateAction } from 'react';
import StatusDropDownMenu from '@/components/table/StatusDropDownMenu';
import { useIsOpen } from '@/hooks/useIsOpen';

interface StatusHeaderProps {
    setStatus: (value: string) => void;
}

const StatusHeader = ({ setStatus }: StatusHeaderProps) => {
    const {isOpen, open} = useIsOpen(false);

    return (
        <div className="flex items-center gap-2 relative">
            <span>Stato</span>

            <button
                type="button"
                onClick={open}
            >
                <ChevronDown size={14} />
            </button>

            {isOpen && (
                <StatusDropDownMenu
                    setStatus={(value) => {
                        setStatus(value);
                    }}
                />
            )}
        </div>
    );
};

export default StatusHeader;