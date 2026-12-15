'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useProjectById } from '@/hooks/project/useProjectById';
import { formatDate } from '@/utils/formatDate';
import { formatRate } from '@/utils/formatRate';
import { StatusBadge } from '@/components/StatusBadge';
import { useTasks } from '@/hooks/tasks/useTasks';
import { Plus } from 'lucide-react'
import { useIsOpen } from '@/hooks/useIsOpen';
import AddTaskForm from '../../tasks/_components/AddTaskForm';
import TaskList from '../../tasks/_components/TaskList';
import { useCreateTime } from '@/hooks/timeTracking/useCreateTime';
import { useUpdateTime } from '@/hooks/timeTracking/useUpdateTime';
import { useTimes } from '@/hooks/timeTracking/useTimes';
import { useNow } from '@/hooks/useNow';
import { formatDuration, getTotalSeconds, getTimerSeconds } from '@/utils/time';
import { formatHour } from '@/utils/formatHour';
import { getTotalSecondsInEuro } from '@/utils/time';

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

const ProjectDetailPage = () => {
    const params = useParams();
    const { data: project, isLoading, isError } = useProjectById(Number(params.slug));
    const { data: tasks } = useTasks(Number(params.slug));
    const { data: timesTracking } = useTimes(Number(params.slug));
    const { isOpen, open } = useIsOpen(false);
    const createTimeMutation = useCreateTime();
    const updateTimeMutation = useUpdateTime();

    const activeTimer = timesTracking?.find((t) => t.endedAt === null);
    const now = useNow(Boolean(activeTimer));
    const totalSeconds = getTotalSeconds(timesTracking, now);
    const totalEarnings = getTotalSecondsInEuro(totalSeconds, Number(project?.hourlyRate));



    const handleStartTime = (projectId: number, taskId?: number) => {
        createTimeMutation.mutate({ projectId, data: { taskId } })
    }

    const handleStopTime = (timeId: number) => {
        updateTimeMutation.mutate({ timeId })
    }

    if (isLoading) {
        return (
            <div className="mx-auto max-w-5xl p-6">
                <div className="h-8 w-1/3 animate-pulse rounded bg-gray-200" />
                <div className="mt-6 h-40 animate-pulse rounded bg-gray-100" />
            </div>
        );
    }

    if (isError || !project) {
        return (
            <div className="mx-auto max-w-5xl p-6">
                <p className="text-gray-900">Non è stato possibile caricare il progetto.</p>
                <Link href="/projects" className="mt-3 inline-block text-blue-600 hover:underline">
                    Torna ai progetti
                </Link>
            </div>
        );
    }

    const { client } = project;
    const isOverdue =
        project.deadline &&
        project.status !== 'completed' &&
        new Date(project.deadline) < new Date();

    return (
        <div className="mx-auto max-w-5xl p-6 text-gray-900">

            <Link href="/projects" className="text-sm text-gray-500 hover:text-gray-900">
                ← Tutti i progetti
            </Link>

            <header className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-semibold">{project.name}</h1>
                    <p className="mt-1 text-sm text-gray-500">Progetto #{project.id}</p>
                </div>
                <StatusBadge status={project.status} />
            </header>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="space-y-6 md:col-span-2">

                    <ContainerSection>
                        <h2 className="text-lg font-semibold">Descrizione</h2>
                        <div className='bg-black/10 w-full p-2 rounded-md mt-2'>
                            <p className="mt-2 whitespace-pre-line text-gray-700">
                                {project.description || 'Nessuna descrizione inserita.'}
                            </p>
                        </div>

                    </ContainerSection>

                    <ContainerSection>
                        <h2 className="text-lg font-semibold">Dettagli</h2>
                        <dl className="mt-2 grid gap-4 sm:grid-cols-3 bg-black/10 w-full p-2 rounded-md">
                            <Field label="Data di inizio">{formatDate(project.startedAt)}</Field>
                            <Field label="Scadenza">
                                {formatDate(project.deadline) && (
                                    <span className={isOverdue ? 'font-medium text-red-600' : undefined}>
                                        {formatDate(project.deadline)}
                                        {isOverdue && ' (scaduto)'}
                                    </span>
                                )}
                            </Field>
                            <Field label="Tariffa oraria">{formatRate(project.hourlyRate)}</Field>
                        </dl>
                    </ContainerSection>

                    <ContainerSection>
                        <div className='flex justify-between items-center'>
                            <div className='flex justify-center items-center gap-2'>
                                <h2 className="text-lg font-semibold">TimeTracker</h2>
                                {!activeTimer ? (

                                    <div className="w-3 h-3 rounded-full border drop-shadow-[0_0_2px_rgba(76,175,80,0.5)]" />
                                ) : (
                                    <div className="w-3 h-3 rounded-full border drop-shadow-[0_0_2px_rgba(76,175,80,0.5)] bg-green-500" />

                                )}
                            </div>
                            <span>Guadagni: {totalEarnings}€</span>
                        </div>
                        <div className="flex flex-col justify-center items-center gap-2">
                            <span className="text-sm text-gray-500 font-medium">
                                Totale ore lavorate
                            </span>

                            <span className="text-4xl font-mono tabular-nums drop-shadow-[0_0_2px_rgba(0,0,0,0.3)]">
                                {formatDuration(totalSeconds)}
                            </span>

                            <span className="text-xs text-gray-400">
                                Ore : minuti : secondi
                            </span>

                            <hr className="my-2 w-full border-gray-300" />
                            {/* opzionale: elenco delle singole sessioni */}
                            {timesTracking && timesTracking.length > 0 && (
                                <ul className="w-full space-y-1 text-sm text-gray-600 overflow-auto max-h-40">
                                    {timesTracking.map((t) => (
                                        <li key={t.id} className="flex justify-between bg-black/10 w-full p-2 rounded-md mt-2">
                                            <div>
                                                <span>Inizio sessione: {formatDate(t.startedAt)} </span>
                                                <span>Ora: {formatHour(t.startedAt)}</span>
                                            </div>
                                            {t.endedAt === null ? (
                                                <span>Sessione in corso</span>
                                            ) : (

                                                <div>
                                                    <span>Fine sessione: {formatHour(t.endedAt)}</span>
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </ContainerSection>

                    <ContainerSection>
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Tasks</h2>
                            <button
                                type="button"
                                onClick={open}
                                aria-label="Aggiungi task"
                                className="rounded p-1 text-[#16213e] transition-all duration-75 hover:text-[#16213e]/60 cursor-pointer"
                            >
                                <Plus className="h-8 w-8" />
                            </button>
                        </div>

                        {isOpen && (
                            <div onClick={open} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                                <div onClick={(e) => e.stopPropagation()} className="rounded-lg bg-white p-6 shadow-lg w-full max-w-xl">
                                    <h3 className="mb-4 text-lg font-semibold">Aggiungi Task</h3>

                                    <AddTaskForm
                                        projectId={project.id}
                                    />
                                </div>
                            </div>
                        )}

                        {tasks && tasks.length > 0 ? (
                            <ul className="mt-4 space-y-2">
                                <TaskList
                                    tasks={tasks}
                                    onStartTimer={handleStartTime}
                                    onStopTimer={handleStopTime}
                                    activeTimer={activeTimer}
                                    projectId={project.id}
                                    timesTracking={timesTracking}
                                    now={now}
                                />
                            </ul>
                        ) : (
                            <p className="mt-2 text-gray-500">Nessun task associato a questo progetto.</p>
                        )}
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
        </div>
    );
};

export default ProjectDetailPage;