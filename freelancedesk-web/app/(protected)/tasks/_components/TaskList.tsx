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
    return (
        <>
            <Accordion defaultValue={[]} className="w-full">
                {tasks.map((task) => {
                    const totalSeconds = getTotalTaskSeconds(timesTracking, now, task.id);

                    return < AccordionItem value={String(task.id)} key={task.id}>
                        <AccordionTrigger>
                            <span>{task.title}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className='flex flex-col justify-center items-center gap-4'>
                                <div>
                                    {formatDuration(totalSeconds)}
                                </div>
                                {!activeTimer ? (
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

