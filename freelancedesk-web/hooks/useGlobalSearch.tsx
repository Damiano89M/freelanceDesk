
import { useState } from 'react';

export function useGlobalSearch() {
    const [search, setSearch] = useState<string>('');

    return {
        search,
        setSearch,
    };
}
