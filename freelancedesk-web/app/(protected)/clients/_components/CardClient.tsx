import { formatDate } from '@/utils/formatDate';
import { formatRate } from '@/utils/formatRate';
import { StatusBadge } from '@/components/table/StatusBadge';
import { ClientDetail } from '@/types';
import Link from 'next/link';

interface CardClientProps {
    client: ClientDetail
}

const CardClient = ({ client }: CardClientProps) => {
    return (
        <>
            <ul className="divide-y divide-gray-200">
                {client.projects.map((project) => (
                    <li key={project.id} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <span className='mr-3'>#{project.id}</span>
                                <Link
                                    href={`/projects/${project.id}`}
                                    className="font-semibold text-gray-900 hover:text-blue-600"
                                >
                                    {project.name}
                                </Link>

                                <p className="mt-1 text-sm text-gray-500">
                                    Progetto #{project.id}
                                </p>
                            </div>

                            <StatusBadge status={project.status} />
                        </div>

                        <p className="mt-3 text-sm text-gray-600">
                            {project.description || 'Nessuna descrizione disponibile.'}
                        </p>

                        <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">

                            <div>
                                <dt className="text-sm text-gray-500">Tariffa oraria</dt>
                                <dd className="mt-1 text-base text-gray-900">
                                    {formatRate(project.hourlyRate) ?? '-'}
                                </dd>
                            </div>

                            <div>
                                <dt className="text-sm text-gray-500">Data inizio</dt>
                                <dd className="mt-1 text-base text-gray-900">
                                    {project.startedAt
                                        ? formatDate(project.startedAt)
                                        : null}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-sm text-gray-500">Scadenza</dt>
                                <dd className="mt-1 text-base text-gray-900">
                                    {project.deadline
                                        ? formatDate(project.deadline)
                                        : null}
                                </dd>
                            </div>

                        </dl>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default CardClient
