import { Task } from '@/types';
import { memo } from 'react';
import { TimeTracking } from '@/types';
import { getTotalTaskSeconds } from '@/utils/time';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { formatDuration } from '@/utils/time';
import { Form, SquarePen, Trash } from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { useIsOpen } from '@/hooks/useIsOpen';
import UpdateTaskForm from './UpdateTaskForm';
import { useDeleteTask } from '@/hooks/tasks/useDeleteTask';
import { FormFeedback } from '@/components/form/FormFeedBack';

interface TaskListProps {
    tasks: Task[];
    onStartTimer: (projectId: number, taskId: number) => void;
    onStopTimer: (timeId: number) => void;
    projectId: number;
    activeTimer?: TimeTracking;
    timesTracking?: TimeTracking[];
    now: number;
}

const TaskList = memo(({ tasks, onStartTimer, onStopTimer, projectId, activeTimer, timesTracking, now }: TaskListProps) => {
    const { isOpen, open } = useIsOpen();
    const useDeleteMutation = useDeleteTask();

    const handleDeleteTask = (taskId: number) => {
        useDeleteMutation.mutate(taskId, {
            onSuccess: () => {
                setTimeout(() => useDeleteMutation.reset(), 3000);
            }
        });
    };

    return (
        <>
            <FormFeedback
                mutation={useDeleteMutation}
                successMessage="Task eliminato con successo"
                errorMessage="Qualcosa nell'eliminazione è andato storto"
            />
            <Accordion defaultValue={[]} className="w-full">
                {tasks.map((task) => {
                    const isActive = activeTimer?.taskId === task.id;
                    const totalSeconds = getTotalTaskSeconds(timesTracking, now, task.id);

                    return < AccordionItem value={String(task.id)} key={task.id}>
                        <AccordionTrigger>
                            <div className='flex justify-between items-center w-full mr-5'>
                                <h3 className='text-md font-semibold'>{task.title}</h3>
                                <StatusBadge status={task.status} />
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className='flex flex-col justify-center items-center gap-4'>
                                <SectionContainer >
                                    <h4 className='text-sm font-semibold'>Descrizione</h4>
                                    <p className='text-sm text-gray-500'>{task.description}</p>
                                </SectionContainer>

                                <SectionContainer >
                                    <div className='flex justify-between items-center pr-50'>
                                        <div>
                                            <h4 className='text-sm font-semibold'>Ore stimate</h4>
                                            <p className='text-sm text-gray-500'>{task.estimatedHours}</p>
                                        </div>
                                        <div className='p-2 rounded-md text-center'>
                                            <h4 className='text-sm font-semibold'>Tempo impiegato</h4>
                                            <span> {formatDuration(totalSeconds)}</span>
                                        </div>
                                    </div>
                                </SectionContainer>

                                <SectionContainer>
                                    <h4 className="text-sm font-semibold mb-3">
                                        Gestione task
                                    </h4>

                                    <div className="w-full max-w-lg mx-auto flex justify-center space-x-30 gap-2">
                                        <div className="flex flex-col items-center gap-2">
                                            <SquarePen className="w-4 h-4" />
                                            <button
                                                type="button"
                                                onClick={open}
                                                className="hover:text-blue-500"
                                            >
                                                Modifica
                                            </button>
                                            {isOpen && (
                                                <div onClick={open} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                                                    <div onClick={(e) => e.stopPropagation()} className="rounded-lg bg-white p-6 shadow-lg w-full max-w-xl">
                                                        <h3 className="mb-4 text-lg font-semibold">Modifica Task</h3>

                                                        <UpdateTaskForm
                                                            task={task}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-center gap-2">
                                            <Trash className="w-4 h-4" />
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteTask(task.id)}
                                                className="hover:text-blue-500"
                                            >
                                                Elimina
                                            </button>
                                        </div>
                                    </div>
                                </SectionContainer>

                                {!isActive ? (
                                    <button
                                        onClick={() => onStartTimer(projectId, task.id)}
                                        type="button"
                                        className="w-full bg-green-500 px-2 py-2 rounded-md shadow text-sm text-white/90 cursor-pointer"
                                    >
                                        Avvia Timer
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => onStopTimer(activeTimer.id)}
                                        type="button"
                                        className="w-full bg-red-500 px-2 py-2 rounded-md shadow text-sm text-white/90 cursor-pointer"
                                    >
                                        Stop Timer
                                    </button>
                                )}

                            </div>
                        </AccordionContent>
                    </AccordionItem>
                })}
            </Accordion >
        </>
    )
})

export default TaskList

const SectionContainer = ({ children }: { children: React.ReactNode }) => {
    return (
        <section className='bg-black/10 w-full p-2 rounded-md'>
            {children}
        </section>
    )
}

