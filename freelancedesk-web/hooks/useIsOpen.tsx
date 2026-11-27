import { useState } from 'react';

export function useIsOpen(initialState: boolean = false) {
    const [isOpen, setIsOpen] = useState(initialState);
    const open = () => setIsOpen(!isOpen);

    return { isOpen, open };
}
