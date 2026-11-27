'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useClientById } from '@/hooks/client/useClientById';
import ClientsList from '../_components/ClientsList';

const Field = ({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) => (
    <div>
        <dt className="text-sm text-gray-500">{label}</dt>
        <dd className="mt-1 text-base text-gray-900">
            {children ?? <span className="text-gray-400">Non indicato</span>}
        </dd>
    </div>
);

const ContainerSection = ({ children }: { children: React.ReactNode }) => (
    <section className="rounded-lg border bg-white p-5">
        {children}
    </section>
);

const ClientDetailPage = () => {
    const params = useParams();
    const { data: client, isLoading, isError } = useClientById(Number(params.slug));

    if (isLoading) {
        return (
            <div className="mx-auto max-w-5xl p-6">
                <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200" />
                <div className="mt-6 h-40 animate-pulse rounded bg-gray-100" />
            </div>
        );
    }

    if (isError || !client) {
        return (
            <div className="mx-auto max-w-5xl p-6">
                <p className="text-gray-900">Non è stato possibile caricare il cliente.</p>
                <Link href="/clients" className="mt-3 inline-block text-blue-600 hover:underline">
                    Torna ai clienti
                </Link>
            </div>
        );
    }

    /* const { client } = project;
    const isOverdue =
        project.deadline &&
        project.status !== 'completed' &&
        new Date(project.deadline) < new Date();
 */
    return (
        <div className="mx-auto max-w-5xl p-6 text-gray-900">

            <Link href="/clients" className="text-sm text-gray-500 hover:text-gray-900">
                ← Tutti i clienti
            </Link>
            {/* 
            <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-semibold">{client.project.name}</h1>
                    <p className="mt-1 text-sm text-gray-500">Progetto #{project.id}</p>
                </div>
                <StatusBadge status={project.status} />
            </header> */}

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="space-y-6 md:col-span-2">


                    <ContainerSection>
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold">
                                Progetti ({client.projects?.length ?? 0})
                            </h2>
                        </div>

                        <ClientsList
                            client={client}
                            
                        />
                    </ContainerSection>
                </div>

                <aside>
                    <ContainerSection>
                        <h2 className="text-lg font-semibold">Cliente</h2>
                        {client ? (
                            <dl className="mt-4 space-y-4">
                                <Field label="Nome">{client.name}</Field>
                                <Field label="Azienda">{client.company}</Field>
                                <Field label="Email">
                                    {client.email && (
                                        <a href={`mailto:${client.email}`} className="text-blue-600 hover:underline">
                                            {client.email}
                                        </a>
                                    )}
                                </Field>
                                <Field label="Telefono">
                                    {client.phone && (
                                        <a href={`tel:${client.phone}`} className="text-blue-600 hover:underline">
                                            {client.phone}
                                        </a>
                                    )}
                                </Field>
                                {client.notes && <Field label="Note">{client.notes}</Field>}
                            </dl>
                        ) : (
                            <p className="mt-2 text-gray-500">Nessun cliente associato.</p>
                        )}
                    </ContainerSection>
                </aside>
            </div>
        </div >
    );
};

export default ClientDetailPage;