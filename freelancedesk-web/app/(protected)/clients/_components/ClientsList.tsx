import { ClientDetail } from '@/types'
import { memo } from 'react'
import CardClient from './CardClient';

interface ClientProps {
    client: ClientDetail;
}
const ClientsList = memo(({ client }: ClientProps) => {
    return (
        <>
            {client.projects?.length > 0 ? (
                <CardClient
                    client={client}
                />
            ) : (
                <p className="py-6 text-center text-sm text-gray-500">
                    Questo cliente non ha ancora progetti associati.
                </p>
            )}
        </>
    )
})

export default ClientsList
